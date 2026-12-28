// Vercel serverless function — GET /api/paypal-config
// Il checkout carica il pulsante PayPal con lo stesso Client ID che usa il server (PAYPAL_CLIENT_ID),
// così pulsante e incasso puntano sempre allo stesso conto. Il Client ID è pubblico; il secret no.
module.exports = (req, res) => {
  if (req.method !== 'GET') { res.status(405).json({ error: 'Method not allowed' }); return; }
  const clientId = process.env.PAYPAL_CLIENT_ID || '';
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.status(200).json({ clientId: process.env.PAYPAL_CLIENT_SECRET ? clientId : '' });
};
