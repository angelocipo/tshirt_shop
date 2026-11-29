// Controlli comuni a Stripe (create-checkout-session.js) e Nexi (create-nexi-payment.js).
// Il browser non decide mai: spedizione, indirizzi di ritorno e link file sono ricalcolati qui.

const SITE = 'https://www.tshirt-shop.online';
// Origini da cui il sito può avviare un pagamento: dominio di produzione e anteprime Vercel del progetto.
const ALLOWED_ORIGINS = new Set([
  'https://www.tshirt-shop.online',
  'https://tshirt-shop.online',
  'https://tshirt-shop-flame.vercel.app',
]);
const PREVIEW_ORIGIN = /^https:\/\/tshirt-shop-[a-z0-9-]+-tipografia-online\.vercel\.app$/;

// Base per success_url / cancel_url / url di ritorno Nexi: mai un Origin arbitrario.
function safeOrigin(req) {
  const o = String((req && req.headers && req.headers.origin) || '').toLowerCase();
  return ALLOWED_ORIGINS.has(o) || PREVIEW_ORIGIN.test(o) ? o : SITE;
}

// Zona di spedizione dal paese di destinazione: un indirizzo fuori Italia è sempre "ue",
// anche se il browser manda shippingZone "it".
function shippingZoneFor(shippingZone, customer) {
  const country = String((customer && customer.country) || 'IT').trim().toUpperCase();
  return shippingZone === 'ue' || (country && country !== 'IT') ? 'ue' : 'it';
}

// UE 25 €; Italia gratuita da 50 € di prodotti, altrimenti 8 €. Solo prodotto di test: nessuna spedizione.
function serverShippingFee(priced, zone) {
  if (priced.length && priced.every((p) => p.productId === 'test-settimanale')) return 0;
  if (zone === 'ue') return 25;
  const subtotalCents = priced.reduce((t, p) => t + (p.unitAmountCents || 0), 0);
  return subtotalCents >= 5000 ? 0 : 8;
}

// Link al file del cliente: solo un URL http(s) valido, riscritto in forma normalizzata
// (niente virgolette o markup che finirebbero nelle email d'ordine).
function safeDesignLink(v) {
  if (!v) return '';
  try {
    const u = new URL(String(v).trim());
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    const s = u.href;
    return s.length <= 490 && !/["'<>\s]/.test(s) ? s : '';
  } catch (e) {
    return '';
  }
}

module.exports = { SITE, safeOrigin, shippingZoneFor, serverShippingFee, safeDesignLink };
