// Vercel serverless function — POST /api/create-paypal-order
// Stesso body di /api/create-nexi-payment. I prezzi sono ricalcolati DAL SERVER, l'ordine viene salvato
// in Vercel Blob (paypal-orders/<ref>.json) e su PayPal si crea un ordine con quell'importo.
// Risposta { id, ref }: id = ordine PayPal per il pulsante, ref = il nostro riferimento per l'incasso.
// Env: PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET, BLOB_READ_WRITE_TOKEN.

const crypto = require('crypto');
const { priceCart } = require('./_price-item');
const PP = require('./_paypal');
const G = require('./_checkout-guard');

module.exports = async (req, res) => {
  if (req.method !== 'POST') { res.status(405).json({ error: 'Method not allowed' }); return; }
  if (!PP.configured()) { res.status(500).json({ error: 'PayPal non è ancora attivo su questo sito. Paga con carta.' }); return; }
  if (!process.env.BLOB_READ_WRITE_TOKEN) { res.status(500).json({ error: 'BLOB_READ_WRITE_TOKEN mancante.' }); return; }

  try {
    const { productId, tierIndex, sizeIndex, formula, deliveryIndex, items, customer, shipping, sender, shippingFee, shippingZone, designRef, designFiles, designLink, customerNote, invLater } = req.body || {};
    const cart = Array.isArray(items) && items.length ? items.slice(0, 20) : [{ productId, tierIndex, sizeIndex, formula, deliveryIndex }];
    const priced = priceCart(cart);

    const lines = priced.map((p) => ({ description: p.description, quantity: 1, unitPrice: p.unitAmountCents / 100, vatRate: 22, ...(p.pieces > 0 ? { pieces: p.pieces } : {}) }));
    const zone = G.shippingZoneFor(shippingZone, customer);
    const shipFee = G.serverShippingFee(priced, zone);
    if (shipFee > 0) lines.push({ description: zone === 'ue' ? 'Spedizione UE' : 'Spedizione Italia', quantity: 1, unitPrice: shipFee, vatRate: 22 });
    const amountCents = Math.round(lines.reduce((t, l) => t + l.unitPrice * l.quantity, 0) * 100);
    if (amountCents <= 0) { res.status(400).json({ error: 'Importo non valido' }); return; }

    // Stesse chiavi dei metadata Stripe/Nexi, così email, DDT e UPS si costruiscono allo stesso modo.
    const c = customer || {}, sh = shipping || {}, sn = sender || {};
    const md = {
      inv_type: c.invType || 'privato', inv_name: c.name || '', inv_email: c.email || '', inv_company: c.company || '',
      inv_vat: c.vat || '', inv_cf: c.cf || '', inv_pec: c.pec || '', inv_sdi: c.sdi || '',
      inv_address: c.address || '', inv_city: c.city || '', inv_cap: c.cap || '', inv_province: c.province || '', inv_country: c.country || 'IT',
      inv_later: invLater ? '1' : '0',
      inv_phone: String(c.phone || '').slice(0, 40),
      ship_same: sh.sameAsBilling ? '1' : '0',
      sender_use: sn.use ? '1' : '0',
      shipping_fee: String(shipFee), shipping_zone: zone,
    };
    if (sh.sameAsBilling && sh.notes) md.ship_notes = String(sh.notes).slice(0, 490);
    if (!sh.sameAsBilling) Object.assign(md, { ship_name: sh.name || '', ship_phone: sh.phone || '', ship_address: sh.address || '', ship_city: sh.city || '', ship_cap: sh.cap || '', ship_notes: (sh.notes || '').slice(0, 490) });
    if (sn.use) Object.assign(md, { sender_company: sn.company || '', sender_phone: sn.phone || '', sender_address: sn.address || '', sender_city: sn.city || '', sender_cap: sn.cap || '' });
    if (designRef) md.design_ref = String(designRef).slice(0, 490);
    if (Array.isArray(designFiles) && designFiles.length) md.design_files = designFiles.join(', ').slice(0, 490);
    { const dl = G.safeDesignLink(designLink); if (dl) md.design_link = dl; }
    if (customerNote) md.customer_note = String(customerNote).slice(0, 490);

    // Nostro riferimento: "PP" + data + 12 caratteri casuali (come gli ordini Nexi "TS…").
    const ref = 'PP' + Date.now().toString(36).toUpperCase() + crypto.randomBytes(6).toString('hex').toUpperCase();

    const token = await PP.paypalToken();
    const r = await fetch(`${PP.paypalApi()}/v2/checkout/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, 'PayPal-Request-Id': ref },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [{
          reference_id: ref, custom_id: ref, invoice_id: ref,
          description: ('Tshirt Shop Online ordine ' + ref).slice(0, 127),
          amount: { currency_code: 'EUR', value: PP.value(amountCents) },
        }],
        application_context: { brand_name: 'Tshirt Shop Online', shipping_preference: 'NO_SHIPPING', user_action: 'PAY_NOW', locale: 'it-IT' },
      }),
    });
    const pp = await r.json().catch(() => ({}));
    if (!r.ok || !pp.id) {
      console.error('PayPal create order', r.status, JSON.stringify(pp).slice(0, 500));
      res.status(502).json({ error: 'PayPal non disponibile in questo momento, riprova o paga con carta.' });
      return;
    }

    const { put } = require('@vercel/blob');
    await put(`paypal-orders/${ref}.json`, JSON.stringify({ orderId: ref, paypalId: pp.id, amountCents, lines, md, createdAt: new Date().toISOString() }), {
      access: 'public', addRandomSuffix: true, contentType: 'application/json',
    });

    console.log('PayPal order created', ref, 'paypal', pp.id, '€', (amountCents / 100).toFixed(2), 'buyer', md.inv_email || 'NONE');
    res.status(200).json({ id: pp.id, ref });
  } catch (err) {
    console.error('create-paypal-order', err);
    if (err && err.status) { res.status(err.status).json({ error: err.message }); return; }
    res.status(500).json({ error: 'Errore nella creazione del pagamento PayPal' });
  }
};
