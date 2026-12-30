// Vercel serverless function — POST /api/paypal-capture   Body: { orderID, ref }
// Il cliente ha approvato su PayPal. Qui il server:
//  1. legge l'ordine salvato da create-paypal-order.js (paypal-orders/<ref>.json, prezzi del listino server);
//  2. controlla su PayPal che l'ordine sia lo stesso e con lo stesso importo, poi lo incassa;
//  3. manda le stesse email di Nexi: conferma al cliente e "Nuovo ordine" al titolare con DDT, CSV UPS e file;
//  4. scrive paypal-orders/<ref>.sent (serve a invoice-details.js per il passo 2 fattura).
// Risposta { url } verso grazie.html?session_id=<ref>&via=paypal.
const PP = require('./_paypal');

const validRef = (s) => /^PP[A-Z0-9]{18,25}$/.test(String(s || ''));

async function readStored(ref) {
  const { list } = require('@vercel/blob');
  const { blobs } = await list({ prefix: `paypal-orders/${ref}` });
  const own = (ext) => blobs.find((b) => new RegExp(`^paypal-orders/${ref}(-[A-Za-z0-9]+)?\\.${ext}$`).test(b.pathname));
  const json = own('json');
  if (!json) return { stored: null, sent: !!own('sent') };
  const r = await fetch(json.url, { cache: 'no-store' });
  return { stored: r.ok ? await r.json() : null, sent: !!own('sent') };
}

async function sendOrderEmails(ref, stored, paidCents, payer) {
  const W = require('./stripe-webhook');
  const md = stored.md || {};
  const total = paidCents / 100;
  const isCompany = md.inv_type === 'azienda';
  const order = {
    number: W.orderRef({ id: ref }),
    date: new Date(),
    total,
    customer: {
      name: isCompany ? (md.inv_company || md.inv_name) : (md.inv_name || 'Cliente'),
      isCompany,
      vatNumber: md.inv_vat || undefined, fiscalCode: md.inv_cf || undefined, pec: md.inv_pec || undefined,
      address: md.inv_address || '', cap: md.inv_cap || '', city: md.inv_city || '', province: md.inv_province || '',
      country: md.inv_country || 'IT', sdiCode: md.inv_sdi || '0000000',
      type: md.inv_type || 'privato', company: md.inv_company || '', vat: md.inv_vat || '', cf: md.inv_cf || '', sdi: md.inv_sdi || '',
    },
    lines: stored.lines,
  };
  const buyerEmail = md.inv_email || (payer && payer.email_address) || '';
  order.email = buyerEmail;
  order.payment = { method: 'paypal', date: new Date() };
  console.log('Order', order.number, 'paypal', ref, 'buyerEmail:', buyerEmail || 'NONE', '— owner:', W.OWNER_EMAIL);
  const summaryHtml = W.orderEmailHtml(order, total, md);
  if (buyerEmail) {
    try {
      await W.sendEmail({ to: buyerEmail, subject: `Conferma ordine #${order.number} — Tshirt Shop Online`, html: summaryHtml });
      console.log('Buyer confirmation sent to', buyerEmail);
    } catch (e) { console.error('Buyer confirmation FAILED for paypal', ref, e); }
  }
  const invLater = md.inv_later === '1';
  let invoice = null, inv = { attachment: null, html: invLater ? '<div style="margin:16px auto;max-width:600px;padding:14px 18px;background:#fff4d6;font-family:sans-serif;font-size:14px;"><strong>Fattura</strong>: il cliente inserisce i dati di fatturazione dopo il pagamento (passo 2 sulla pagina di conferma). Arrivano in un\'email separata «Dati fattura ordine #' + order.number + '» con la bozza XML.</div>' : '' };
  if (!invLater) {
    try {
      const CI = require('./create-invoice');
      invoice = await CI.prepareInvoiceDraft(order);
      inv = CI.draftEmailParts(invoice);
    } catch (e) { console.error('Invoice draft FAILED for', order.number, e); }
  }
  let ups = { attachment: null, html: '' };
  try { const U = require('./_ups-csv'); ups = U.upsEmailParts(U.buildUpsCsv(order, md, { phone: md.inv_phone, email: buyerEmail })); }
  catch (e) { console.error('UPS file FAILED for', order.number, e); }
  let packlink = { attachment: null, html: '' };
  try { const PL = require('./_packlink-csv'); packlink = PL.packlinkEmailParts(PL.buildPacklinkCsv(order, md, { phone: md.inv_phone, email: buyerEmail })); }
  catch (e) { console.error('Packlink file FAILED for', order.number, e); }
  let ddt = { attachment: null, html: '' };
  try { const D = require('./_ddt'); ddt = D.ddtEmailParts(await D.buildDdtPdf(order, md)); }
  catch (e) { console.error('DDT FAILED for', order.number, e); }
  let design = { attachments: [], urls: [] };
  try { design = await W.collectDesignFiles(md.design_ref); } catch (e) { console.error('Design files lookup FAILED', e); }
  await W.sendEmail({
    to: W.OWNER_EMAIL,
    subject: `Nuovo ordine #${order.number} (PayPal) — € ${total.toFixed(2)}${design.attachments.length ? ` — ${design.attachments.length} file` : ''}${invoice ? ` — bozza fattura ${invoice.invoiceNumber}` : ''}`,
    html: summaryHtml.replace('</body></html>', W.ownerBlockHtml(order, buyerEmail, { metadata: md }, design.attachments.length) + inv.html + ddt.html + ups.html + packlink.html + '</body></html>'),
    attachments: [...design.attachments, inv.attachment, ddt.attachment, ups.attachment, packlink.attachment].filter(Boolean),
  });
  console.log('Owner notification sent to', W.OWNER_EMAIL, 'with', design.attachments.length, 'file(s)');
  if (design.urls.length) { try { const { del } = require('@vercel/blob'); await del(design.urls); } catch (e) { console.error('Blob delete failed', e); } }
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  try {
    const b = req.body || {};
    const orderID = String(b.orderID || ''), ref = String(b.ref || '');
    if (!/^[A-Z0-9]{10,40}$/.test(orderID) || !validRef(ref)) { res.status(400).json({ error: 'Ordine PayPal non valido' }); return; }
    const done = { url: `/grazie.html?session_id=${encodeURIComponent(ref)}&via=paypal` };

    const { stored, sent } = await readStored(ref);
    if (!stored || stored.orderId !== ref || stored.paypalId !== orderID) { res.status(404).json({ error: 'Ordine non trovato.' }); return; }
    if (sent) { res.status(200).json(done); return; } // già incassato ed elaborato (doppio clic, ricarica)

    const token = await PP.paypalToken();
    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` };

    // L'ordine PayPal deve avere ancora l'importo calcolato dal server.
    const g = await fetch(`${PP.paypalApi()}/v2/checkout/orders/${orderID}`, { headers });
    const o = await g.json().catch(() => ({}));
    const pu = (o.purchase_units || [])[0] || {};
    if (!g.ok || pu.custom_id !== ref || (pu.amount || {}).currency_code !== 'EUR' || PP.toCents((pu.amount || {}).value) !== stored.amountCents) {
      console.error('PayPal: ordine o importo non corrispondente, incasso rifiutato', ref, orderID, pu.amount, pu.custom_id);
      res.status(400).json({ error: 'Importo non valido. Pagamento non effettuato.' });
      return;
    }

    let cap;
    if (o.status === 'COMPLETED') cap = o;
    else {
      const c = await fetch(`${PP.paypalApi()}/v2/checkout/orders/${orderID}/capture`, { method: 'POST', headers: { ...headers, 'PayPal-Request-Id': 'cap-' + ref } });
      cap = await c.json().catch(() => ({}));
      if (!c.ok || cap.status !== 'COMPLETED') {
        const issue = (cap.details && cap.details[0] && cap.details[0].issue) || cap.name || '';
        console.error('PayPal capture failed', ref, orderID, c.status, issue, cap.debug_id || '');
        // INSTRUMENT_DECLINED: il cliente può scegliere un altro metodo nella finestra PayPal.
        res.status(402).json({ error: 'Pagamento PayPal non riuscito, riprova o paga con carta.', issue });
        return;
      }
    }
    const capture = ((((cap.purchase_units || [])[0] || {}).payments || {}).captures || [])[0] || {};
    const paidCents = PP.toCents((capture.amount || {}).value || PP.value(stored.amountCents));
    if (paidCents !== stored.amountCents) console.error('PayPal: AMOUNT MISMATCH', ref, 'paid', paidCents, 'expected', stored.amountCents);
    console.log('PayPal captured', ref, 'paypal', orderID, 'capture', capture.id || '-', 'status', capture.status || cap.status, '€', (paidCents / 100).toFixed(2));

    // Il pagamento è incassato: se le email falliscono lo segnaliamo nei log, ma il cliente va comunque avanti.
    try {
      await sendOrderEmails(ref, stored, paidCents, cap.payer);
      const { put } = require('@vercel/blob');
      await put(`paypal-orders/${ref}.sent`, JSON.stringify({ at: new Date().toISOString(), paypalId: orderID, captureId: capture.id || '', status: capture.status || '' }), { access: 'public', addRandomSuffix: true, contentType: 'application/json' });
    } catch (e) { console.error('PayPal: incassato ma email ordine FALLITE', ref, orderID, e); }
    res.status(200).json(done);
  } catch (err) {
    console.error('paypal-capture', err);
    res.status(500).json({ error: 'Errore nel pagamento PayPal. Se ti è stato addebitato, scrivici: verifichiamo subito.' });
  }
};
