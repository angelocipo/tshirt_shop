#!/usr/bin/env node
// Controllo prezzi PRIMA di caricare su GitHub:  node scripts/check-prices.js
//
// Per ogni pagina prodotto confronta il prezzo che il cliente VEDE (le funzioni di prezzo
// della pagina: sizeUnitPrice, garmentSizePrice, garmentUnitPrice, cuoreUnitPrice,
// areaUnitPrice × davantiDiscount) con quello che il checkout INCASSA (api/_price-item.js).
// Prova tutte le taglie, i colori bianco/non bianco e le fasce di quantità.
// Esce con codice 1 se trova anche una sola differenza, così si può usare in automatico.

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const { priceCart } = require(path.join(ROOT, 'api', '_price-item'));
const { PRICING } = require(path.join(ROOT, 'api', '_pricing-data'));

const QTYS = [1, 2, 5, 10, 20, 50, 100];
const TOL = 0.011; // € per pezzo: tolleranza per gli arrotondamenti al centesimo

// Estrae le dichiarazioni di primo livello (const ... = ...; e function ...{}) dagli script della
// pagina, senza eseguire la parte che disegna l'interfaccia.
function declarations(src) {
  const out = [];
  const re = /(^|\n)\s*(const [A-Z_][A-Za-z0-9_]* *=|function [A-Za-z0-9_]+ *\()/g;
  let m;
  while ((m = re.exec(src))) {
    const start = m.index + m[1].length;
    let i = start, depth = 0, str = null, seenBody = false;
    for (; i < src.length; i++) {
      const c = src[i];
      if (str) { if (c === '\\') { i++; continue; } if (c === str) str = null; continue; }
      if (c === '"' || c === "'" || c === '`') { str = c; continue; }
      if (c === '{' || c === '[' || c === '(') { depth++; seenBody = true; continue; }
      if (c === '}' || c === ']' || c === ')') {
        depth--;
        if (depth === 0 && src.startsWith('function', start) && c === '}') { i++; break; }
        continue;
      }
      if (depth === 0 && c === ';' && (seenBody || !src.startsWith('function', start))) { i++; break; }
      if (depth === 0 && c === '\n' && seenBody && !src.startsWith('function', start)) break;
    }
    out.push(src.slice(start, i));
    re.lastIndex = i;
  }
  return out;
}

function pageContext(html) {
  const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((x) => x[1]).join('\n');
  const ctx = vm.createContext({ Math, Object, Array, String, Number, parseInt, parseFloat, isNaN, JSON });
  for (const d of declarations(scripts)) {
    try { vm.runInContext(d.replace(/^const /, 'var '), ctx, { timeout: 200 }); } catch (e) { /* dichiarazione che dipende dalla pagina: saltata */ }
  }
  return ctx;
}

const serverUnit = (productId, qty, formula) => {
  const r = priceCart([{ productId, formula: Object.assign({ qty }, formula) }])[0];
  return r.unitAmountCents / 100 / qty;
};

const problems = [];
const checked = [];
const skipped = [];

for (const file of fs.readdirSync(ROOT).filter((f) => f.endsWith('.html') && !f.endsWith('.dc.html')).sort()) {
  const html = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const pid = (html.match(/productId:\s*'([a-z0-9-]+)'/) || [])[1];
  if (!pid) continue;
  const product = PRICING[pid];
  if (!product) { problems.push(`${file}: productId "${pid}" non esiste nel listino server (api/_pricing-data.js)`); continue; }
  if (product.type !== 'tshirt') { skipped.push(`${file} (${product.type})`); continue; }
  const c = pageContext(html);
  const hasGarment = typeof c.sizeUnitPrice === 'function' || typeof c.garmentSizePrice === 'function' || typeof c.garmentUnitPrice === 'function';
  if (!hasGarment) { skipped.push(`${file} (nessuna funzione prezzo riconosciuta)`); continue; }

  const sizes = Array.isArray(c.SIZES) && c.SIZES.length ? c.SIZES : ['M'];
  const minQ = Math.max(1, parseInt(c.MIN_QTY, 10) || 1);
  const qtys = [...new Set([minQ, ...QTYS.filter((q) => q >= minQ)])];
  const colors = Array.isArray(c.COLORS) ? c.COLORS.map((x) => (x && x.name) || x).filter((x) => typeof x === 'string') : [];
  const white = colors.find((n) => /^01\b/.test(n));
  const other = colors.find((n) => !/^01\b/.test(n));
  const byColor = c.BASE_PRICE_BY_COLOR ? Object.keys(c.BASE_PRICE_BY_COLOR).map((code) => colors.find((n) => n.slice(0, 2) === code)).filter(Boolean) : [];
  const testColors = [...new Set([white, other, ...byColor].filter(Boolean))];
  if (!testColors.length) testColors.push('02 Nero');

  let n = 0;
  const seen = new Set();
  const report = (msg) => { if (!seen.has(msg)) { seen.add(msg); problems.push(msg); } };

  for (const color of testColors) {
    const isWhite = color === '01 Bianco' || /^01\b/.test(color);
    for (const q of qtys) {
      for (const s of sizes) {
        let client;
        if (typeof c.sizeUnitPrice === 'function') client = c.sizeUnitPrice(s, q, color);
        else if (typeof c.garmentSizePrice === 'function') client = c.garmentSizePrice(s, isWhite);
        else client = c.garmentUnitPrice(q, isWhite);
        // Supplementi che la pagina somma a parte (es. stampa oro/argento/ologramma).
        client += Number(c.FOIL_SURCHARGE) || 0;
        let server;
        try { server = serverUnit(pid, q, { sizes: { [s]: q }, colorName: color, isWhite, zones: {} }); }
        catch (e) { report(`${file}: taglia ${s} rifiutata dal server (${e.message})`); continue; }
        n++;
        if (Math.abs(client - server) > TOL) report(`${file} [${pid}] capo ${color}, taglia ${s}, ${q} pz: pagina € ${client.toFixed(2)} ≠ checkout € ${server.toFixed(2)}`);
      }
      // Stampa: cuore e davanti, rispetto al solo capo. I capi senza stampa (noPrint) non hanno zone.
      if (PRICING[pid] && PRICING[pid].noPrint) continue;
      const base = serverUnit(pid, q, { sizes: { [sizes[0]]: q }, colorName: color, isWhite, zones: {} });
      if (typeof c.cuoreUnitPrice === 'function') {
        const srv = serverUnit(pid, q, { sizes: { [sizes[0]]: q }, colorName: color, isWhite, zones: { cuore: true } }) - base;
        n++;
        if (Math.abs(c.cuoreUnitPrice(q) - srv) > TOL) report(`${file} [${pid}] stampa cuore, ${q} pz: pagina € ${c.cuoreUnitPrice(q).toFixed(2)} ≠ checkout € ${srv.toFixed(2)}`);
      }
      if (typeof c.areaUnitPrice === 'function' && typeof c.davantiDiscount === 'function') {
        for (const [w, h] of [[0, 0], [3, 3], [6, 8], [9, 11]]) {
          const wi = Math.min(w, c.W_MAX_IDX != null ? c.W_MAX_IDX : 9);
          const srv = serverUnit(pid, q, { sizes: { [sizes[0]]: q }, colorName: color, isWhite, zones: { davanti: true }, davantiWidthIdx: wi, davantiHeightIdx: h }) - base;
          // Le pagine con prezzo minimo DTF usano areaPrintPrice (stessa regola di dtfMinPrice nel server).
          const cli = typeof c.areaPrintPrice === 'function' ? c.areaPrintPrice(wi, h, c.davantiDiscount(q)) : c.areaUnitPrice(wi, h) * c.davantiDiscount(q);
          n++;
          if (Math.abs(cli - srv) > TOL) report(`${file} [${pid}] stampa davanti ${wi}/${h}, ${q} pz: pagina € ${cli.toFixed(2)} ≠ checkout € ${srv.toFixed(2)}`);
        }
      }
    }
  }
  checked.push(`${file} (${n} prezzi)`);
}

console.log(`Pagine controllate: ${checked.length}`);
if (skipped.length) console.log(`Non controllate automaticamente (${skipped.length}): ${skipped.join(', ')}`);
if (problems.length) {
  console.log(`\n✗ ${problems.length} DIFFERENZE tra pagina e checkout:`);
  problems.forEach((p) => console.log('  - ' + p));
  process.exit(1);
}
console.log('\n✓ Nessuna differenza: i prezzi mostrati coincidono con quelli incassati.');
