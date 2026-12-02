// Coordinate per il bonifico bancario. Le stesse sono scritte in grazie.html (BANK): se cambiano, aggiornarle in entrambi i posti.
const BANK = {
  holder: 'Printing Italy di Cipolla Angelo',
  iban: 'IT33E0344103212CC0560000275',
  ibanPretty: 'IT33E 03441 03212 CC 056 0000 275',
  bic: 'SVTUIT21',
  days: 3,
};

// Blocco email con le coordinate (cliente). ref = codice ordine a 6 caratteri, total in euro.
function bankEmailRow(ref, total) {
  const eur = (n) => '€ ' + Number(n).toFixed(2).replace('.', ',');
  const row = (k, v) => `<tr><td style="padding:7px 0;border-bottom:1px solid #cfcccc;font:600 12px/1.4 Archivo,Helvetica,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#605d5d;width:140px;">${k}</td><td style="padding:7px 0;border-bottom:1px solid #cfcccc;font:400 15px/1.4 Archivo,Helvetica,Arial,sans-serif;color:#201e1d;">${v}</td></tr>`;
  return `<tr><td style="padding:26px 32px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:2px solid #ec3013;border-collapse:separate;">
          <tr><td style="padding:14px 16px 4px;">
            <div style="font:700 11px/1 Archivo,Helvetica,Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#ec3013;">Pagamento con bonifico</div>
            <div style="font:800 20px/1.2 Archivo,Helvetica,Arial,sans-serif;color:#201e1d;padding-top:6px;">Fai il bonifico entro ${BANK.days} giorni</div>
          </td></tr>
          <tr><td style="padding:8px 16px 16px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
              ${row('Intestatario', BANK.holder)}
              ${row('IBAN', `<strong style="font-family:ui-monospace,Menlo,monospace;letter-spacing:.02em;">${BANK.ibanPretty}</strong>`)}
              ${row('BIC / SWIFT', BANK.bic)}
              ${row('Importo', `<strong>${eur(total)}</strong>`)}
              ${row('Causale', `<strong>Ordine ${ref}</strong>`)}
            </table>
            <div style="padding-top:10px;font:400 13px/1.6 Archivo,Helvetica,Arial,sans-serif;color:#605d5d;">Nel codice IBAN «CC» sono lettere e fanno parte del codice. La produzione parte quando l'importo arriva sul nostro conto e dopo il controllo del tuo file: i tempi di consegna si contano da quel momento.</div>
          </td></tr>
        </table>
      </td></tr>`;
}

module.exports = { BANK, bankEmailRow };
