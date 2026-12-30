// Vercel serverless function — POST /api/create-bank-order
// Ordine con pagamento a bonifico. Stesso body di /api/create-checkout-session: i prezzi sono
// ricalcolati dal server. L'ordine viene salvato in Vercel Blob (bank-orders/), poi partono subito
// l'email al cliente (con IBAN, importo e causale) e quella al titolare «Bonifico da verificare».
// Risposta { url } verso grazie.html, dove il cliente vede le coordinate e compila i dati fattura.
// Env: BLOB_READ_WRITE_TOKEN.

const crypto = require('crypto');
const { priceCart } = require('./_price-item');
const G = require('./_checkout-guard');
const { BANK, bankEmailRow } = require('./_bank');
const BANK_ENABLED = false;

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  // Pagamento con bonifico disattivato. Per riattivarlo: BANK_ENABLED = true (e bankEnabled in checkout.html).
  if (!BANK_ENABLED) { res.status(403).json({ error: 'Il pagamento con bonifico non è disponibile. Paga con carta o PayPal.' }); return; }
  if (!process.env.BLOB_READ_WRITE_TOKEN) { res.status(500).json({ error: 'BLOB_READ_WRITE_TOKEN mancante.' }); return; }
  try {
    const { productId, tierIndex, sizeIndex, formula, deliveryIndex, items, customer, shipping, sender, shippingZone, designRef, designFiles, designLink, customerNote, invLater } = req.body || {};
    const c = customer || {}, sh = shipping || {}, sn = sender || {};
    const email = String(c.email || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { res.status(400).json({ error: 'Inserisci un indirizzo email valido: le coordinate per il bonifico arrivano lì.' }); return; }
    const cart = Array.isArray(items) && items.length ? items.slice(0, 20) : [{ productId, tierIndex, sizeIndex, formula, deliveryIndex }];
    const priced = priceCart(cart);

    const lines = priced.map((p) => ({ description: p.description, quantity: 1, unitPrice: p.unitAmountCents / 100, vatRate: 22, ...(p.pieces > 0 ? { pieces: p.pieces } : {}) }));
    const zone = G.shippingZoneFor(shippingZone, customer);
    const shipFee = G.serverShippingFee(priced, zone);
    if (shipFee > 0) lines.push({ description: zone === 'ue' ? 'Spedizione UE' : 'Spedizione Italia', quantity: 1, unitPrice: shipFee, vatRate: 22 });
    const amountCents = Math.round(lines.reduce((t, l) => t + l.unitPrice * l.quantity, 0) * 100);
    if (amountCents <= 0) { res.status(400).json({ error: 'Importo non valido' }); return; }

    // Stesse chiavi dei metadata Stripe/Nexi, così email, DDT e UPS si costruiscono allo stesso modo.
    const md = {
      inv_type: c.invType || 'privato', inv_name: c.name || '', inv_email: email, inv_company: c.company || '',
      inv_vat: c.vat || '', inv_cf: c.cf || '', inv_pec: c.pec || '', inv_sdi: c.sdi || '',
      inv_address: c.address || '', inv_city: c.city || '', inv_cap: c.cap || '', inv_province: c.province || '', inv_country: c.country || 'IT',
      inv_later: invLater ? '1' : '0',
      inv_phone: String(c.phone || '').slice(0, 40),
      ship_same: sh.sameAsBilling ? '1' : '0',
      sender_use: sn.use ? '1' : '0',
      shipping_fee: String(shipFee), shipping_zone: zone,
      pay_method: 'bonifico',
    };
    if (sh.sameAsBilling && sh.notes) md.ship_notes = String(sh.notes).slice(0, 490);
    if (!sh.sameAsBilling) Object.assign(md, { ship_name: sh.name || '', ship_phone: sh.phone || '', ship_address: sh.address || '', ship_city: sh.city || '', ship_cap: sh.cap || '', ship_notes: (sh.notes || '').slice(0, 490) });
    if (sn.use) Object.assign(md, { sender_company: sn.company || '', sender_phone: sn.phone || '', sender_address: sn.address || '', sender_city: sn.city || '', sender_cap: sn.cap || '' });
    if (designRef) md.design_ref = String(designRef).slice(0, 490);
    if (Array.isArray(designFiles) && designFiles.length) md.design_files = designFiles.join(', ').slice(0, 490);
    { const dl = G.safeDesignLink(designLink); if (dl) md.design_link = dl; }
    if (customerNote) md.customer_note = String(customerNote).slice(0, 490);

    // "BW" + lettere/cifre: non indovinabile, distinto dagli ordini Nexi ("TS…").
    const orderId = 'BW' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(6).toString('hex').toUpperCase();
    const { put } = require('@vercel/blob');
    await put(`bank-orders/${orderId}.json`, JSON.stringify({ orderId, amountCents, lines, md, createdAt: new Date().toISOString() }), {
      access: 'public', addRandomSuffix: true, contentType: 'application/json',
    });

    const W = require('./stripe-webhook');
    const total = amountCents / 100;
    const isCompany = md.inv_type === 'azienda';
    const order = {
      number: W.orderRef({ id: orderId }),
      date: new Date(),
      total,
      email,
      payment: { method: 'bonifico', date: new Date() },
      customer: {
        name: isCompany ? (md.inv_company || md.inv_name) : (md.inv_name || 'Cliente'),
        isCompany,
        vatNumber: md.inv_vat || undefined, fiscalCode: md.inv_cf || undefined, pec: md.inv_pec || undefined,
        address: md.inv_address || '', cap: md.inv_cap || '', city: md.inv_city || '', province: md.inv_province || '',
        country: md.inv_country || 'IT', sdiCode: md.inv_sdi || '0000000',
        type: md.inv_type || 'privato', company: md.inv_company || '', vat: md.inv_vat || '', cf: md.inv_cf || '', sdi: md.inv_sdi || '',
      },
      lines,
    };
    console.log('Bank order', order.number, orderId, '€', total.toFixed(2), 'buyer', email);

    const summaryHtml = W.orderEmailHtml(order, total, md);
    try {
      await W.sendEmail({ to: email, subject: `Ordine #${order.number} — coordinate per il bonifico — Tshirt Shop Online`, html: summaryHtml });
    } catch (e) { console.error('Buyer bank email FAILED', orderId, e); }

    // Titolare: stessi allegati di un ordine pagato (DDT, file UPS, file del cliente). La fattura NO:
    // i dati arrivano dal passo 2 e va emessa solo dopo l'accredito.
    let ups = { attachment: null, html: '' };
    try { const U = require('./_ups-csv'); ups = U.upsEmailParts(U.buildUpsCsv(order, md, { phone: md.inv_phone, email })); }
    catch (e) { console.error('UPS file FAILED for', order.number, e); }
    let packlink = { attachment: null, html: '' };
    try { const PL = require('./_packlink-csv'); packlink = PL.packlinkEmailParts(PL.buildPacklinkCsv(order, md, { phone: md.inv_phone, email })); }
    catch (e) { console.error('Packlink file FAILED for', order.number, e); }
    let ddt = { attachment: null, html: '' };
    try { const D = require('./_ddt'); ddt = D.ddtEmailParts(await D.buildDdtPdf(order, md)); }
    catch (e) { console.error('DDT FAILED for', order.number, e); }
    let design = { attachments: [], urls: [] };
    try { design = await W.collectDesignFiles(md.design_ref); } catch (e) { console.error('Design files lookup FAILED', e); }
    const warn = `<div style="margin:16px auto;max-width:600px;padding:14px 18px;background:#fff4d6;border:2px solid #e0a100;font-family:sans-serif;font-size:14px;line-height:1.5;"><strong>BONIFICO DA VERIFICARE</strong>: € ${total.toFixed(2).replace('.', ',')}, causale «Ordine ${order.number}», su IBAN ${BANK.ibanPretty}. Avvia la produzione ed emetti la fattura solo dopo l'accredito. Il cliente ha ${BANK.days} giorni per pagare.</div>`;
    try {
      await W.sendEmail({
        to: W.OWNER_EMAIL,
        subject: `Nuovo ordine #${order.number} (BONIFICO DA VERIFICARE) — € ${total.toFixed(2)}${design.attachments.length ? ` — ${design.attachments.length} file` : ''}`,
        html: summaryHtml.replace(bankEmailRow(order.number, total), '').replace('</body></html>', warn + W.ownerBlockHtml(order, email, { metadata: md }, design.attachments.length) + ddt.html + ups.html + packlink.html + '</body></html>'),
        attachments: [...design.attachments, ddt.attachment, ups.attachment, packlink.attachment].filter(Boolean),
      });
      if (design.urls.length) { try { const { del } = require('@vercel/blob'); await del(design.urls); } catch (e) { console.error('Blob delete failed', e); } }
    } catch (e) { console.error('Owner bank notification FAILED', orderId, e); }

    res.status(200).json({ url: `/grazie.html?session_id=${encodeURIComponent(orderId)}&via=bonifico` });
  } catch (err) {
    console.error('create-bank-order', err);
    if (err && err.status) { res.status(err.status).json({ error: err.message }); return; }
    res.status(500).json({ error: 'Ordine non registrato, riprova o scrivici a info@tshirt-shop.online.' });
  }
};
