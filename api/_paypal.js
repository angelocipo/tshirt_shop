// PayPal REST (Orders v2), condiviso da create-paypal-order.js, paypal-capture.js e paypal-config.js.
// Env su Vercel: PAYPAL_CLIENT_ID, PAYPAL_CLIENT_SECRET (app Live del conto che incassa).
// Opzionale PAYPAL_API_BASE = https://api-m.sandbox.paypal.com per i test sandbox (default Live).
const paypalApi = () => process.env.PAYPAL_API_BASE || 'https://api-m.paypal.com';
const configured = () => !!(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);

async function paypalToken() {
  const id = process.env.PAYPAL_CLIENT_ID, secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!id || !secret) throw new Error('PAYPAL_CLIENT_ID / PAYPAL_CLIENT_SECRET mancanti');
  const r = await fetch(`${paypalApi()}/v1/oauth2/token`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(`${id}:${secret}`).toString('base64'), 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'grant_type=client_credentials',
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new Error('PayPal token: ' + (d.error_description || d.error || r.status));
  return d.access_token;
}

// "12345" centesimi → "123.45"
const value = (cents) => (cents / 100).toFixed(2);
const toCents = (v) => Math.round(parseFloat(v) * 100);

module.exports = { paypalApi, paypalToken, configured, value, toCents };
