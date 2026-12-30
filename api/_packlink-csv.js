// Packlink PRO (pro.packlink.it → Spedizioni → Importa CSV): una riga per collo, con intestazione,
// separatore ";", stesso formato del modello csv_pro.csv di Angelo. Più colli della stessa spedizione =
// più righe con la stessa Reference. Address 2 = numero civico, Region e Country = codice paese (IT, DE…),
// Insurance "yes"/"no", Value in euro, misure in cm e peso in kg.
// Il sito non conosce misure reali del pacco: default da env (come per il file UPS), da controllare in Packlink.

const HEADER = ['Reference', 'First Name', 'Last Name', 'Company', 'Sender Address 1', 'Sender Address 2', 'Sender Postal Code', 'Sender City', 'Sender Region', 'Sender Country', 'Sender Phone', 'Sender Email',
  'Receiver First Name', 'Receiver Last Name', 'Receiver Company name', 'Receiver Address 1', 'Receiver Address 2', 'Receiver Postal Code', 'Receiver City', 'Receiver Region', 'Receiver Country', 'Receiver Phone', 'Receiver Email',
  'Insurance', 'Content', 'Value', 'Width', 'Length', 'Height', 'Weight'];

const clean = (s, max = 80) => String(s ?? '').replace(/[;\r\n"]/g, ' ').replace(/\s+/g, ' ').trim()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7E]/g, '').slice(0, max);

// "Via Roma 12/B" → ["Via Roma", "12/B"]; "Via Roma, 12" → idem. Senza numero: tutto in Address 1.
function splitAddress(a) {
  const s = clean(a, 120);
  const m = /^(.*?)[,\s]+((?:n\.?\s*)?\d+[A-Za-z]?(?:\s*[\/-]\s*\w+)?)$/i.exec(s);
  return m ? [m[1].replace(/[,\s]+$/, ''), m[2].replace(/^n\.?\s*/i, '')] : [s, ''];
}
// "Mario Rossi" → ["Mario", "Rossi"]; un solo nome → [nome, nome] (Packlink vuole entrambi i campi).
function splitName(n) {
  const p = clean(n, 70).split(' ').filter(Boolean);
  if (!p.length) return ['', ''];
  if (p.length === 1) return [p[0], p[0]];
  return [p[0], p.slice(1).join(' ')];
}
const phone = (s) => clean(s, 20).replace(/[^\d+]/g, '').replace(/^(\+|00)39/, '');

// order = oggetto ordine dei webhook, md = metadata (Stripe/Nexi/PayPal/bonifico), extra = { phone, email }
function buildPacklinkCsv(order, md = {}, extra = {}) {
  const warnings = [];
  const c = order.customer || {};
  const same = md.ship_same !== '0';
  const neutral = md.sender_use === '1';

  const from = neutral
    ? { name: md.sender_company, company: md.sender_company, address: md.sender_address, cap: md.sender_cap, city: md.sender_city, phone: md.sender_phone, email: process.env.OWNER_NOTIFICATION_EMAIL || 'info@tshirt-shop.online' }
    : { name: 'Angelo Cipolla', company: 'Tshirt Shop Online', address: 'Via Lorenzo Bonincontri 26', cap: '00147', city: 'Roma', phone: process.env.SHOP_PHONE || '3396021366', email: process.env.OWNER_NOTIFICATION_EMAIL || 'info@tshirt-shop.online' };
  const to = same
    ? { name: c.name, company: c.isCompany ? c.name : '', address: c.address, cap: c.cap, city: c.city, country: c.country || 'IT', phone: extra.phone }
    : { name: md.ship_name, company: '', address: md.ship_address, cap: md.ship_cap, city: md.ship_city, country: md.shipping_zone === 'ue' ? (c.country || '') : 'IT', phone: md.ship_phone || extra.phone };
  const country = clean(to.country, 2).toUpperCase();
  if (!country) warnings.push('Paese di destinazione mancante: da inserire in Packlink.');
  if (!to.phone) warnings.push('Telefono destinatario mancante.');
  if (!to.address || !to.cap || !to.city) warnings.push('Indirizzo di spedizione incompleto.');

  const [fFirst, fLast] = splitName(from.name), [fA1, fA2] = splitAddress(from.address);
  const [tFirst, tLast] = splitName(to.name), [tA1, tA2] = splitAddress(to.address);
  if (!tA2) warnings.push('Numero civico non trovato nell\'indirizzo: controllalo in Packlink.');

  const w = require('./_peso').parcelWeight(order);
  const [L, W, H] = (process.env.PACKLINK_DEFAULT_DIMS_CM || process.env.UPS_DEFAULT_DIMS_CM || '40x30x10').split('x');
  warnings.push(w.exact
    ? `Peso calcolato ${w.kg} kg (scatola 600 g + 500 g a felpa); misure di default ${L}x${W}x${H} cm: controllale in Packlink.`
    : `Peso ${w.kg} kg da verificare (articoli senza peso noto) e misure di default ${L}x${W}x${H} cm: correggili in Packlink.`);
  // Valore dichiarato = merce, senza la riga di spedizione.
  const goods = (order.lines || []).filter((l) => !/^spedizione/i.test(String(l.description || '')))
    .reduce((t, l) => t + (Number(l.unitPrice) || 0) * (Number(l.quantity) || 1), 0);

  const row = [
    clean(order.number, 30), fFirst, fLast, clean(from.company, 60), fA1, fA2, clean(from.cap, 10), clean(from.city, 40), 'IT', 'IT', phone(from.phone), clean(from.email, 80),
    tFirst, tLast, clean(to.company, 60), tA1, tA2, clean(to.cap, 10), clean(to.city, 40), country, country, phone(to.phone), clean(extra.email, 80),
    'no', 'Abbigliamento stampato', String(Math.round(goods)), W, L, H, String(w.kg),
  ];
  return { csv: HEADER.join(';') + '\r\n' + row.join(';') + '\r\n', filename: `PACKLINK_${clean(order.number, 20)}.csv`, warnings };
}

function packlinkEmailParts(r) {
  const li = r.warnings.map((x) => `<li>${x}</li>`).join('');
  return {
    attachment: { filename: r.filename, content: Buffer.from(r.csv, 'latin1').toString('base64') },
    html: `<div style="margin-top:24px;font-family:sans-serif;font-size:14px"><strong>Spedizione Packlink PRO</strong>: file ${r.filename} allegato (pro.packlink.it → Importa CSV).<ul>${li}</ul></div>`,
  };
}

module.exports = { buildPacklinkCsv, packlinkEmailParts, splitAddress, splitName };
