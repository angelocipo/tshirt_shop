// Server-side pricing mirror of the catalog. Keep in sync with PRODUCTS in index.html.
// Only what's needed to recompute price safely (never trust a price sent from the browser).

const ANGOLI_ARROTONDATI_TIERS = [{qty:100,price:8},{qty:250,price:10},{qty:500,price:14},{qty:1000,price:19},{qty:2500,price:23},{qty:5000,price:29},{qty:7500,price:38},{qty:10000,price:48}];
function angoliArrotondatiPrice(qty) {
  const t = ANGOLI_ARROTONDATI_TIERS.find(t => qty <= t.qty);
  return (t || ANGOLI_ARROTONDATI_TIERS[ANGOLI_ARROTONDATI_TIERS.length - 1]).price;
}

// --- T-Shirt Unisex (mirror of T-Shirt Product Page.html) ---
const TSHIRT_PRICE_TIERS = [
  { min: 1, white: 2.66, other: 3.01 },
];
const TSHIRT_CUORE_TIERS = [
  { min: 1, price: 14 }, { min: 2, price: 10 }, { min: 5, price: 3.5 },
  { min: 10, price: 3 }, { min: 20, price: 2.5 }, { min: 50, price: 2 }, { min: 100, price: 1.8 },
];
const TSHIRT_AREA_TABLE = [
  [9,9,9,13,14,14,14,16,16,16,17,18],[9,9,9,14,14,14,16,16,16,17,18,18],
  [9,9,9,14,14,16,16,16,17,18,18,19],[13,14,14,14,16,16,16,17,18,20.5,22.5,25],
  [14,14,14,16,16,16,17,18,19,22,24.75,26],[14,14,16,16,16,17,18,20,22,25,28,28],
  [14,16,16,16,17,18,20,22,24,26,28,30],[16,16,16,17,18,20,22,24,26,28,30,32],
  [16,16,17,18,19,22,24,26,28,30,32,34],[16,17,18,20.5,22,25,26,28,30,32,34,36],
  [17,18,18,22.5,24.75,28,28,30,32,34,36,38],[18,18,19,25,26,28,30,32,34,36,38,40],
];
// Prezzo minimo stampa DTF: almeno il 50% di margine sul film. Film a 7,36 € al metro IVA incl.
// (costo reale 2026: 780 € per 106 m da 57 cm); stampe per metro dall'area: 6000 cm² utili,
// cioè 15 stampe 20×20 per metro come in laboratorio. Deve coincidere con dtfMinPrice nelle pagine prodotto.
function dtfMinPrice(wCm, hCm) {
  const per = Math.max(1, Math.floor(6000 / (wCm * hCm)));
  return Math.ceil(7.36 * 2 / per * 20) / 20;
}
// Misure stampabili (cm) che corrispondono agli indici delle tabelle area: magliette & co. e, per borse e zaini,
// le stesse di W_BREAKS / H_BREAKS nelle rispettive pagine.
const TSHIRT_BREAKS = { w: [8, 10, 15, 20, 22, 25, 30, 32, 35, 38], h: [8, 10, 15, 20, 22, 25, 30, 32, 35, 40, 45, 48] };
// Borse e zaini: tabella e sconti come nelle pagine (shopper-*.html, zaino-*.html).
const BAG_AREA_TABLE = [
  [12, 12, 12, 13, 14, 14],
  [12, 12, 13, 14, 14, 14],
  [12, 13, 14, 14, 14, 16],
  [13, 14, 14, 14, 16, 16],
  [14, 14, 14, 16, 16, 16],
  [14, 14, 16, 16, 16, 17],
];
const BAG_DISCOUNT_TIERS = [
  { min: 1, mult: 1 }, { min: 2, mult: 0.67 }, { min: 5, mult: 0.61 },
  { min: 10, mult: 0.56 }, { min: 20, mult: 0.44 }, { min: 50, mult: 0.39 }, { min: 100, mult: 0.33 },
];
const TSHIRT_DISCOUNT_TIERS = [
  { min: 1, mult: 1 }, { min: 2, mult: 0.67 }, { min: 5, mult: 0.52 },
  { min: 10, mult: 0.47 }, { min: 20, mult: 0.40 }, { min: 50, mult: 0.39 }, { min: 100, mult: 0.33 },
];
const BAHRAIN_PRICE_TIERS = [
  { min: 1, price: 2.39 },
];
const BAHRAIN_KIDS_PRICE_TIERS = [
  { min: 1, price: 2.3 },
];
const POLO_PRICE_TIERS = [
  { min: 1, price: 8 }, { min: 2, price: 7.5 }, { min: 5, price: 7 },
  { min: 10, price: 6.5 }, { min: 20, price: 6 }, { min: 50, price: 5.5 }, { min: 100, price: 5.2 },
];
const STAR_POLO_PRICE_TIERS = [
  { min: 1, price: 9 }, { min: 2, price: 8.5 }, { min: 5, price: 8 },
  { min: 10, price: 7.5 }, { min: 20, price: 7 }, { min: 50, price: 6.5 }, { min: 100, price: 5.95 },
];
const RUDOLPH_PRICE_TIERS = [
  { min: 1, price: 25 }, { min: 2, price: 24.5 }, { min: 5, price: 24 },
  { min: 10, price: 23.5 }, { min: 20, price: 23 }, { min: 50, price: 22.5 }, { min: 100, price: 22 },
];
const NEBRASKA_PRICE_TIERS = [
  { min: 1, price: 24 }, { min: 2, price: 23.5 }, { min: 5, price: 23 },
  { min: 10, price: 22.5 }, { min: 20, price: 22 }, { min: 50, price: 21.5 }, { min: 100, price: 21 },
];
// Nebraska bambino: 1 € in meno dell'adulto, come in nebraska-kids.html.
const NEBRASKA_KIDS_PRICE_TIERS = NEBRASKA_PRICE_TIERS.map((t) => ({ min: t.min, price: t.price - 1 }));
// Cappellino Basica — capo e stampa fronte 12×8, prezzi IVA compresa. Minimo ordine 10 pz.
const BASICA_CAP_PRICE_TIERS = [
  { min: 1, price: 5 }, { min: 5, price: 4 }, { min: 10, price: 3.1 },
  { min: 20, price: 2.2 }, { min: 50, price: 2 }, { min: 100, price: 1.8 },
];
// Shopper Miso (Stamina 7618) — prezzo shopper senza stampa: costo fornitore 0,7684€ × moltiplicatori Hamelin.
const SHOPPER_MISO_PRICE_TIERS = [
  { min: 1, price: 1.41 }, { min: 2, price: 1.41 }, { min: 5, price: 1.41 },
  { min: 10, price: 1.41 }, { min: 20, price: 1.41 }, { min: 50, price: 1.41 }, { min: 100, price: 1.41 },
  { min: 150, price: 1.41 }, { min: 200, price: 1.41 }, { min: 250, price: 1.41 }, { min: 300, price: 1.41 }, { min: 350, price: 1.41 }, { min: 500, price: 1.41 }, { min: 1000, price: 1.41 },
];
// Sconto stampa Miso: come TSHIRT_DISCOUNT_TIERS + fasce 150–1000 (350 pz × 20×20 = 720 €).
const SHOPPER_MISO_DISCOUNT_TIERS = [...BAG_DISCOUNT_TIERS,
  { min: 150, mult: 0.25928571 }, { min: 200, mult: 0.19428571 }, { min: 250, mult: 0.13642857 }, { min: 300, mult: 0.09642857 }, { min: 350, mult: 0.06836735 }, { min: 500, mult: 0.06428571 }, { min: 1000, mult: 0.06071429 },
];
// Shopper Hill (Stamina 7601) — prezzo shopper senza stampa: costo fornitore 0,3632€ × moltiplicatori Hamelin.
const SHOPPER_HILL_PRICE_TIERS = [
  { min: 1, price: 0.66 }, { min: 2, price: 0.66 }, { min: 5, price: 0.66 },
  { min: 10, price: 0.66 }, { min: 20, price: 0.66 }, { min: 50, price: 0.66 }, { min: 100, price: 0.66 },
  { min: 150, price: 0.66 }, { min: 200, price: 0.66 }, { min: 250, price: 0.66 }, { min: 300, price: 0.66 }, { min: 350, price: 0.66 }, { min: 500, price: 0.66 }, { min: 1000, price: 0.66 },
];
// Sconto stampa Hill: come la Miso fino a 250 pz; da 300 pz tarata su 1.700 pz stampa 20×20 un lato = 3.000 € + IVA (12/2026).
const SHOPPER_HILL_DISCOUNT_TIERS = [...BAG_DISCOUNT_TIERS,
  { min: 150, mult: 0.25928571 }, { min: 200, mult: 0.19428571 }, { min: 250, mult: 0.13642857 }, { min: 300, mult: 0.11 }, { min: 350, mult: 0.109 }, { min: 500, mult: 0.108 }, { min: 1000, mult: 0.10663866 },
];
// Shopper Mika (Stamina BO1689, cotone colorato 180 g/m²) — costo fornitore 0,6263€ × IVA × 1,5 = 1,15 €. Sconti stampa come la Miso.
const SHOPPER_MIKA_PRICE_TIERS = SHOPPER_HILL_PRICE_TIERS.map((t) => ({ min: t.min, price: 1.15 }));
// Zaino Siox (Stamina MO1869) — costo 2,9579 € + IVA = 3,61 € × scala 1,8. Allineato a BAG_PRICE_TIERS in zaino-siox.html.
const ZAINO_SIOX_PRICE_TIERS = [
  { min: 1, price: 5.42 }, { min: 2, price: 5.42 }, { min: 5, price: 5.42 },
  { min: 10, price: 5.42 }, { min: 20, price: 5.42 }, { min: 50, price: 5.42 }, { min: 100, price: 5.42 },
];
// Zaino Hamelin — prezzo zaino (senza stampa), listino fornitore × moltiplicatore fascia qty.
const ZAINO_HAMELIN_PRICE_TIERS = [
  { min: 1, price: 0.55 }, { min: 2, price: 0.55 }, { min: 5, price: 0.55 },
  { min: 10, price: 0.55 }, { min: 20, price: 0.55 }, { min: 50, price: 0.55 }, { min: 100, price: 0.55 },
];
const KARIN_CAP_PRICE_TIERS = [
  { min: 1, price: 7.8 }, { min: 5, price: 6.24 }, { min: 10, price: 4.84 },
  { min: 20, price: 3.43 }, { min: 50, price: 3.12 }, { min: 100, price: 2.81 },
];
const URANUS_CAP_PRICE_TIERS = [
  { min: 1, price: 4.65 }, { min: 5, price: 3.72 }, { min: 10, price: 2.88 },
  { min: 20, price: 2.05 }, { min: 50, price: 1.86 }, { min: 100, price: 1.67 },
];
const BASICA_CAP_PRINT_TIERS = [
  { min: 1, price: 5 }, { min: 2, price: 4.5 }, { min: 5, price: 4.2 },
  { min: 10, price: 3.8 }, { min: 20, price: 3.5 }, { min: 50, price: 3.2 }, { min: 100, price: 3 },
];
// --- Alta visibilità Roly (mirror delle pagine hv-*.html) ---
// Prezzo capo = listino di acquisto della TAGLIA (IVA 22% inclusa: i listini Roly sono IVA esclusa) × moltiplicatore della fascia quantità.
// Dal 18 nov 2026: prezzo capo = costo Roly + 50% + IVA 22%, uguale per ogni quantità (moltiplicatore fisso 1,5).
// Minimo ordine 10 pz per modello.
const HV_QTY_MULT = [
  { min: 1, mult: 1.5 }, { min: 2, mult: 1.5 }, { min: 5, mult: 1.5 },
  { min: 10, mult: 1.5 }, { min: 20, mult: 1.5 }, { min: 50, mult: 1.5 },
  { min: 100, mult: 1.5 },
];
function hvMult(qty) { let t = HV_QTY_MULT[0]; for (const x of HV_QTY_MULT) if (qty >= x.min) t = x; return t.mult; }
const HV_BASE = {
  'hv-delta': {"S":5.67,"M":5.67,"L":5.67,"XL":5.67,"XXL":5.67,"XXXL":5.98,"XXXXL":6.34},
  'hv-tauri': {"S":10.92,"M":10.92,"L":10.92,"XL":10.92,"XXL":10.92,"XXXL":11.9,"XXXXL":12.2},
  'hv-vega': {"S":7.93,"M":7.93,"L":7.93,"XL":7.93,"XXL":7.93,"XXXL":8.42,"XXXXL":8.85},
  'hv-vega-ls': {"S":10.37,"M":10.37,"L":10.37,"XL":10.37,"XXL":10.37,"XXXL":10.92,"XXXXL":11.59},
  'hv-atrio': {"S":12.14,"M":12.14,"L":12.14,"XL":12.14,"XXL":12.14,"XXXL":12.81,"XXXXL":13.42},
  'hv-atrio-ls': {"S":15.25,"M":15.25,"L":15.25,"XL":15.25,"XXL":15.25,"XXXL":16.04,"XXXXL":16.84},
  'prince-donna': {"S":5.98,"M":5.98,"L":5.98,"XL":5.98,"XXL":5.98,"XXXL":7.2},
  'extreme': {"S":3.36,"M":3.36,"L":3.36,"XL":3.36,"XXL":3.36,"XXXL":3.84,"XXXXL":4.21},
  'extreme-donna': {"S":3.36,"M":3.36,"L":3.36,"XL":3.36,"XXL":3.36,"XXXL":3.84},
  'extreme-kids': {"3/4":2.38,"5/6":2.38,"7/8":2.38,"9/10":2.38,"11/12":2.38},
  'prince-polo': {"S":5.98,"M":5.98,"L":5.98,"XL":5.98,"XXL":5.98,"XXXL":7.2},
  // Polo Pegaso Premium (Roly PO6609) — acquisto Gorfactory 09/11/2026 × IVA 22%. 5XL solo in 01, 60, 57, 05, 55, 56, 02.
  // Polo Pegaso Premium Bambino — PROVVISORIO: "da 3,20" Gorfactory × IVA 22%, da confermare per taglia.
  'pegaso-polo-kids': {"1/2":4.27,"3/4":4.27,"5/6":4.27,"7/8":4.27,"9/10":4.27,"11/12":4.27},
  // Polo Pegaso Woman Premium (Roly PO6644) — acquisto Gorfactory 09/11/2026 × IVA 22%.
  'pegaso-donna': {"S":4.88,"M":4.88,"L":4.88,"XL":4.88,"XXL":4.88,"XXXL":6.47},
  // Polo manica lunga Carpe (Roly PO5009) — acquisto Gorfactory 09/11/2026 5,40 × IVA 22%.
  // Polo manica lunga Carpe Child (Roly PO5008) — acquisto Gorfactory 09/11/2026 3,90 × IVA 22%.
  // Polo manica lunga Estrella (Roly PO6635) — acquisto Gorfactory 09/11/2026 × IVA 22%. Grigio 58 con listino suo.
  'estrella-polo': {"S":7.56,"M":7.56,"L":7.56,"XL":7.56,"XXL":7.56,"XXXL":9.03,"XXXXL":9.52,"XXXXXL":10.07},
  'estrella-polo-58': {"S":7.56,"M":7.56,"L":7.56,"XL":7.56,"XXL":7.56,"XXXL":9.03,"XXXXL":9.52,"XXXXXL":10.07},
  'estrella-donna': {"S":7.56,"M":7.56,"L":7.56,"XL":7.56,"XXL":7.56,"XXXL":9.03},
  'estrella-donna-58': {"S":7.56,"M":7.56,"L":7.56,"XL":7.56,"XXL":7.56,"XXXL":9.03},
  'estrella-polo-kids': {"1/2":5.12,"3/4":5.12,"5/6":5.12,"7/8":5.12,"9/10":5.12,"11/12":5.12},
  'carpe-polo-kids': {"1/2":4.76,"3/4":4.76,"5/6":4.76,"7/8":4.76,"9/10":4.76,"11/12":4.76},
  'carpe-polo': {"S":7.93,"M":7.93,"L":7.93,"XL":7.93,"XXL":7.93},
  'carpe-polo-01': {"S":6.59,"M":6.59,"L":6.59,"XL":6.59,"XXL":6.59},
  'estrella-polo-01': {"S":6.83,"M":6.83,"L":6.83,"XL":6.83,"XXL":6.83,"XXXL":8.17,"XXXXL":8.6,"XXXXXL":9.15},
  'estrella-donna-01': {"S":6.83,"M":6.83,"L":6.83,"XL":6.83,"XXL":6.83,"XXXL":8.17},
  'pegaso-polo-01': {"S":4.58,"M":4.58,"L":4.58,"XL":4.58,"XXL":4.58,"XXXL":6.47,"XXXXL":6.89,"XXXXXL":7.56},
  'pegaso-polo-kids-01': {"1/2":3.9,"3/4":3.9,"5/6":3.9,"7/8":3.9,"9/10":3.9,"11/12":3.9},
  'pegaso-polo': {"S":4.88,"M":4.88,"L":4.88,"XL":4.88,"XXL":4.88,"XXXL":6.47,"XXXXL":6.89,"XXXXXL":7.56},
  'aifos': {"S":8.48,"M":8.48,"L":8.48,"XL":8.48,"XXL":8.48,"XXXL":9.33},
  'aifos-ls': {"S":8.85,"M":8.85,"L":8.85,"XL":8.85,"XXL":8.85,"XXXL":9.33},
  'moscu': {"S":12.14,"M":12.14,"L":12.14,"XL":12.14,"XXL":12.14,"XXXL":12.81},
  'vaccine-donna': {"XS":9.7,"S":9.7,"M":9.7,"L":9.7,"XL":9.7,"XXL":9.7},
  'vaccine': {"XS":9.7,"S":9.7,"M":9.7,"L":9.7,"XL":9.7,"XXL":9.7,"XXXL":9.7,"XXXXL":9.7},
  'sofia-ls': {"S":8.85,"M":8.85,"L":8.85,"XL":8.85,"XXL":8.85,"XXXL":8.85},
  'sofia': {"S":7.26,"M":7.26,"L":7.26,"XL":7.26,"XXL":7.26,"XXXL":7.63},
  'moscu-donna': {"S":12.14,"M":12.14,"L":12.14,"XL":12.14,"XXL":12.14,"XXXL":12.14},
  'hv-polaris': {"S":6.04,"M":6.04,"L":6.04,"XL":6.04,"XXL":6.04,"XXXL":6.71,"XXXXL":7.26},
  'hv-foran': {"XS":9.7,"S":9.7,"M":9.7,"L":9.7,"XL":9.7,"XXL":9.7,"XXXL":10.19},
  'serena': {"S":11.29,"M":11.29,"L":11.29,"XL":11.29,"XXL":11.29},
  'murray': {"S":10.55,"M":10.55,"L":10.55,"XL":10.55,"XXL":10.55},
  'slam-donna': {"S":3.17,"M":3.17,"L":3.17,"XL":3.17,"XXL":3.17},
  'slam': {"S":3.17,"M":3.17,"L":3.17,"XL":3.17,"XXL":3.17,"XXXL":3.42},
  'monzha': {"S":3.6,"M":3.6,"L":3.6,"XL":3.6,"XXL":3.6,"XXXL":4.16},
  'tormo': {"S":4.58,"M":4.58,"L":4.58,"XL":4.58,"XXL":4.58,"XXXL":4.82},
  'felpa-badet': {"XS":12.81,"S":12.81,"M":12.81,"L":12.81,"XL":12.81,"XXL":12.81,"XXXL":13.42},
  'felpa-badet-kids': {"3/4":10.55,"5/6":10.55,"7/8":10.55,"9/10":10.55,"11/12":10.55},
  'felpa-urban': {"XS":9.15,"S":9.15,"M":9.15,"L":9.15,"XL":9.15,"XXL":9.15,"XXXL":10.07,"XXXXL":10.68},
  'felpa-urban-kids': {"3/4":7.93,"5/6":7.93,"7/8":7.93,"9/10":7.93,"11/12":7.93},
  'felpa-ulan': {"XS":11.59,"S":11.59,"M":11.59,"L":11.59,"XL":11.59,"XXL":11.59,"XXXL":11.96},
  'felpa-ulan-kids': {"3/4":9.27,"5/6":9.27,"7/8":9.27,"9/10":9.27,"11/12":9.27},
  'felpa-clasica': {"XS":7.26,"S":7.26,"M":7.26,"L":7.26,"XL":7.26,"XXL":7.26,"XXXL":7.93},
  'felpa-clasica-kids': {"1/2":6.04,"3/4":6.04,"5/6":6.04,"7/8":6.04,"9/10":6.04,"11/12":6.04},
  'felpa-aneto': {"XS":10.37,"S":10.37,"M":10.37,"L":10.37,"XL":10.37,"XXL":10.37,"XXXL":11.22},
  // Felpa Montblanc (Roly CQ6421, zip e cappuccio) — acquisto Gorfactory 07/12/2026: 9,95 € XS-XXL, 11,56 € XXXL, bambino 8,00 € × IVA 22%.
  'felpa-montblanc': {"XS":12.14,"S":12.14,"M":12.14,"L":12.14,"XL":12.14,"XXL":12.14,"XXXL":14.1},
  'felpa-montblanc-kids': {"3/4":9.76,"5/6":9.76,"7/8":9.76,"9/10":9.76,"11/12":9.76},
  // Felpa Himalaya (Roly SM1095, micropile, senza stampa) — costo 4,35 € (bambino 3,67 €) × 1,6 × IVA 22%; nessuna scala quantità.
  'felpa-himalaya': {"XS":8.49,"S":8.49,"M":8.49,"L":8.49,"XL":8.49,"XXL":8.49,"XXXL":8.49},
  'felpa-himalaya-kids': {"3/4":7.16,"5/6":7.16,"7/8":7.16,"9/10":7.16,"11/12":7.16},
  // Pile New Artic (Roly CQ6414, senza stampa) — costo 7,90 € S-XXL, 8,75 € 3XL, 9,55 € 4XL, 9,95 € 5XL, bambino 6,80 € × 1,6 × IVA 22%; nessuna scala quantità.
  'pile-new-artic': {"S":15.42,"M":15.42,"L":15.42,"XL":15.42,"XXL":15.42,"XXXL":17.08,"XXXXL":18.64,"XXXXXL":19.42},
  'pile-new-artic-kids': {"2":13.27,"4":13.27,"6":13.27,"8":13.27,"10":13.27,"12":13.27,"14":13.27,"16":13.27},
  'felpa-fuji': {"S":12.99,"M":12.99,"L":12.99,"XL":12.99,"XXL":12.99,"XXXL":13.66},
  'hv-foran-ls': {"XS":12.14,"S":12.14,"M":12.14,"L":12.14,"XL":12.14,"XXL":12.14,"XXXL":12.81},
  'gilet-jannu': {"XS":6.04,"S":6.04,"M":6.04,"L":6.04,"XL":6.04,"XXL":6.04},
};
// Camicie, sport e felpe: scala 1,8 (1,80 → 1,50), uguale a tutti i Roly.
const CAMICIE_QTY_MULT = [
  { min: 1, mult: 1.5 }, { min: 2, mult: 1.5 }, { min: 5, mult: 1.5 },
  { min: 10, mult: 1.5 }, { min: 20, mult: 1.5 }, { min: 50, mult: 1.5 },
  { min: 100, mult: 1.5 },
];
const CAMICIE_SLUGS = ['aifos', 'aifos-ls', 'moscu', 'sofia', 'sofia-ls', 'moscu-donna', 'vaccine', 'vaccine-donna', 'tormo', 'serena', 'murray', 'monzha', 'slam', 'slam-donna', 'felpa-badet', 'felpa-badet-kids', 'felpa-urban', 'felpa-urban-kids', 'felpa-ulan', 'felpa-ulan-kids', 'felpa-clasica', 'felpa-clasica-kids', 'felpa-aneto', 'felpa-montblanc', 'felpa-montblanc-kids'];
// Scala moltiplicatore 1,8: 1,80 a 1 pz → 1,50 da 100 pz (Felpa Fuji, Gilet Jannu).
const ROLY18_QTY_MULT = [
  { min: 1, mult: 1.5 }, { min: 2, mult: 1.5 }, { min: 5, mult: 1.5 },
  { min: 10, mult: 1.5 }, { min: 20, mult: 1.5 }, { min: 50, mult: 1.5 },
  { min: 100, mult: 1.5 },
];
const ROLY18_SLUGS = ['felpa-fuji', 'gilet-jannu'];
// Prezzo già finale in HV_BASE (costo × 1,6 × IVA): moltiplicatore 1 a ogni quantità.
const FLAT_SLUGS = ['felpa-himalaya', 'felpa-himalaya-kids', 'pile-new-artic', 'pile-new-artic-kids'];
// Polo Prince ed Extreme: scala 1,8 (1,80 → 1,50), uguale a tutti i Roly.
const POLO_QTY_MULT = [
  { min: 1, mult: 1.5 }, { min: 2, mult: 1.5 }, { min: 5, mult: 1.5 },
  { min: 10, mult: 1.5 }, { min: 20, mult: 1.5 }, { min: 50, mult: 1.5 },
  { min: 100, mult: 1.5 },
];
const POLO_SLUGS = ['prince-polo', 'estrella-polo', 'estrella-polo-58', 'estrella-polo-kids', 'estrella-donna', 'estrella-donna-58', 'carpe-polo', 'carpe-polo-kids', 'prince-donna', 'extreme', 'extreme-kids', 'extreme-donna'];
// Pegaso: scala polo ridotta. Adulto (pegaso-polo, pegaso-donna) tarato su 6,59 € a 30 pz;
// bambino tarato su 5,02 € a 50 pz (IVA compresa). Deve coincidere con QTY_MULT delle pagine.
const PEGASO_QTY_MULT = [
  { min: 1, mult: 1.5 }, { min: 2, mult: 1.5 }, { min: 5, mult: 1.5 },
  { min: 10, mult: 1.5 }, { min: 20, mult: 1.5 }, { min: 50, mult: 1.5 },
  { min: 100, mult: 1.5 },
];
const PEGASO_KIDS_QTY_MULT = [
  { min: 1, mult: 1.5 }, { min: 2, mult: 1.5 }, { min: 5, mult: 1.5 },
  { min: 10, mult: 1.5 }, { min: 20, mult: 1.5 }, { min: 50, mult: 1.5 },
  { min: 100, mult: 1.5 },
];
const PEGASO_SLUGS = ['pegaso-polo', 'pegaso-donna'];
function slugMult(slug, qty) {
  if (PEGASO_SLUGS.includes(slug) || slug === 'pegaso-polo-kids') {
    const tiers = slug === 'pegaso-polo-kids' ? PEGASO_KIDS_QTY_MULT : PEGASO_QTY_MULT;
    let t = tiers[0]; for (const x of tiers) if (qty >= x.min) t = x; return t.mult;
  }
  if (FLAT_SLUGS.includes(slug)) return 1;
  const tiers = ROLY18_SLUGS.includes(slug) ? ROLY18_QTY_MULT
    : CAMICIE_SLUGS.includes(slug) ? CAMICIE_QTY_MULT
    : POLO_SLUGS.includes(slug) ? POLO_QTY_MULT : HV_QTY_MULT;
  let t = tiers[0]; for (const x of tiers) if (qty >= x.min) t = x; return t.mult;
}
// rateQty: quantità di riferimento per la fascia di prezzo (può essere la somma
// delle righe dello stesso modello nel carrello). qty resta la quantità della riga.
function hvGarmentTotal(slug, qty, sizes, rateQty) {
  const base = HV_BASE[slug];
  const m = slugMult(slug, Math.max(qty, parseInt(rateQty, 10) || 0));
  const unit = (s) => Math.round((base[s] || 0) * m * 100) / 100;
  const map = sizes && typeof sizes === 'object' ? sizes : {};
  const keys = Object.keys(base);
  let total = 0, counted = 0;
  for (const s of keys) {
    const n = Math.max(0, parseInt(map[s], 10) || 0);
    if (n) { total += n * unit(s); counted += n; }
  }
  // Taglie non indicate: prezzo della taglia base (mai un prezzo inferiore).
  const rest = Math.max(0, qty - counted);
  if (rest) total += rest * unit(keys[0]);
  return total;
}

// --- Prezzo capo per taglia, IVA inclusa: costo Roly + 50% + IVA 22%, uguale per ogni quantità (dal 18 nov 2026).
// Deve coincidere con SIZE_PRICE / SIZE_PRICE_WHITE nelle pagine. Il bianco è "01 Bianco".
const SIZE_PRICES = {
  beagle: { col: Object.assign({"S":3.01,"M":3.01,"L":3.01,"XL":3.01,"XXL":3.01,"XXXL":3.66}, {"1/2":2.57,"3/4":2.57,"5/6":2.57,"7/8":2.57,"9/10":2.57,"11/12":2.57}), white: Object.assign({"S":2.66,"M":2.66,"L":2.66,"XL":2.66,"XXL":2.66,"XXXL":3.66}, {"1/2":2.19,"3/4":2.19,"5/6":2.19,"7/8":2.19,"9/10":2.19,"11/12":2.19}) },
  bahrain: { col: Object.assign({"S":2.39,"M":2.39,"L":2.39,"XL":2.39,"XXL":2.39,"XXXL":2.93}, {"4":2.3,"8":2.3,"12":2.3,"16":2.3}), white: Object.assign({"S":2.39,"M":2.39,"L":2.39,"XL":2.39,"XXL":2.39,"XXXL":2.93}, {"4":2.3,"8":2.3,"12":2.3,"16":2.3}) },
};
function sizePriceTotal(table, qty, sizes, colorName, extra) {
  const t = String(colorName || '').slice(0, 2) === '01' ? table.white : table.col;
  const map = sizes && typeof sizes === 'object' ? sizes : {};
  let total = 0, counted = 0;
  for (const s of Object.keys(map)) {
    const n = Math.max(0, parseInt(map[s], 10) || 0);
    if (!n) continue;
    const p = t[s] != null ? t[s] : Math.max(...Object.values(t));
    total += n * (p + (extra || 0)); counted += n;
  }
  // Taglie non indicate: prezzo della taglia più cara (mai un prezzo inferiore).
  const rest = Math.max(0, qty - counted);
  if (rest) total += rest * (Math.max(...Object.values(t)) + (extra || 0));
  return total;
}

function pickTier(tiers, qty) { let t = tiers[0]; for (const x of tiers) if (qty >= x.min) t = x; return t; }

const PRICING = {
  // Prodotto di test interno (test-settimanale.html, non linkato): verifica settimanale del checkout.
  'test-settimanale': { nome: 'Test settimanale', type: 'flat', price: 1 },
  // Solo stampa — il capo lo fornisce il cliente: nessun costo capo, solo tariffe DTF. Minimo 10 pz.
  'solo-stampa': { nome: 'Solo Stampa DTF', type: 'tshirt',
    garmentUnitPrice: () => 0,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'tshirt': { nome: 'Maglietta Unisex', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => sizePriceTotal(SIZE_PRICES.beagle, qty, sizes, colorName),
    garmentUnitPrice: (qty, isWhite) => { const t = pickTier(TSHIRT_PRICE_TIERS, qty); return isWhite ? t.white : t.other; },
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Maglietta effetto jeans (Roly Husky CA6689) — listino Beagle colorata +25%, stesso prezzo per tutti i colori.
  // Allineato a PRICE_TIERS in maglietta-effetto-jeans.html. Stampa = tariffe DTF t-shirt.
  'maglietta-effetto-jeans': { nome: 'Maglietta effetto jeans', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier([{ min: 1, price: 11 }, { min: 5, price: 8.94 }, { min: 10, price: 6.88 }, { min: 20, price: 4.81 }, { min: 50, price: 4 }, { min: 100, price: 3.44 }], qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },
  // Maglietta donna effetto jeans (Roly Husky Woman CA6691) — stesso listino della versione uomo.
  'maglietta-effetto-jeans-donna': { nome: 'Maglietta donna effetto jeans', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier([{ min: 1, price: 11 }, { min: 5, price: 8.94 }, { min: 10, price: 6.88 }, { min: 20, price: 4.81 }, { min: 50, price: 4 }, { min: 100, price: 3.44 }], qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Stampa Oro / Argento / Ologramma — capo Beagle + 5 €/pz di effetto lucido; stampa = tariffe DTF t-shirt. Minimo 10 pz.
  'tshirt-foil': { nome: 'Maglietta Stampa Oro, Argento, Ologramma', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => sizePriceTotal(SIZE_PRICES.beagle, qty, sizes, colorName, 5),
    garmentUnitPrice: (qty, isWhite) => { const t = pickTier(TSHIRT_PRICE_TIERS, qty); return (isWhite ? t.white : t.other) + 5; },
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Polo Austral — listino capi Austral (unico per tutti i colori); stampa = tariffe DTF t-shirt.
  // Polo Star — listino capi Star (tabella 1-1, unico per tutti i colori); stampa = tariffe DTF t-shirt.
  'star-polo': { nome: 'Polo Star', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(STAR_POLO_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Giubbotto Nebraska — listino capi (tabella 1-2, unico per tutti i colori); stampa = tariffe DTF t-shirt.
  'nebraska': { nome: 'Giubbotto Nebraska', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(NEBRASKA_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Giubbotto Rudolph — listino capi (unico per tutti i colori); stampa = tariffe DTF t-shirt.
  'rudolph': { nome: 'Giubbotto Rudolph', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(RUDOLPH_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'nebraska-kids': { nome: 'Giubbotto Nebraska Bambino', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(NEBRASKA_KIDS_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'nebraska-donna': { nome: 'Giubbotto Nebraska Donna', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(NEBRASKA_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Maglietta Tecnica Bahrain — listino capi (unico per colore e taglia); stampa = tariffe DTF t-shirt.
  'bahrain': { nome: 'Maglietta Tecnica Bahrain', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => sizePriceTotal(SIZE_PRICES.bahrain, qty, sizes, colorName),
    garmentUnitPrice: (qty) => pickTier(BAHRAIN_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'bahrain-donna': { nome: 'Maglietta Tecnica Bahrain Donna', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => sizePriceTotal(SIZE_PRICES.bahrain, qty, sizes, colorName),
    garmentUnitPrice: (qty) => pickTier(BAHRAIN_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'bahrain-kids': { nome: 'Maglietta Tecnica Bahrain Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => sizePriceTotal(SIZE_PRICES.bahrain, qty, sizes, colorName),
    garmentUnitPrice: (qty) => pickTier(BAHRAIN_KIDS_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'austral-polo': { nome: 'Polo Austral', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(POLO_PRICE_TIERS, qty).price,
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Promozione 100 Magliette + Stampa — prezzi a matrice (IVA inclusa, magliette bianche;
  // colorate +10%, spedizione inclusa). Fonte: scheda prodotto printeurope.pro.
  'promo100': { nome: 'Promozione 100 Magliette + Stampa', type: 'promo100',
    qtyChoices: [50, 100],
    // Oltre i 100 pz il prezzo è lineare al prezzo unitario della fascia 100 (nessuno scaglione).
    maxQty: 1000,
    // colonne: c8 = 8×8cm · s10 = 25×10cm · s32 = 25×32cm · cr10 = 8×8 + 25×10 · cr32 = 8×8 + 25×32
    matrix: {
      50:  { c8: 145, s10: 186, s32: 290, cr10: 216, cr32: 365 },
      100: { c8: 260, s10: 343, s32: 570, cr10: 393, cr32: 620 },
    },
    printChoices: [
      { key: 'cuore_8x8', label: 'Cuore/manica 8×8 cm', col: 'c8' },
      { key: 'davanti_25x10', label: 'Davanti 25×10 cm', col: 's10' },
      { key: 'retro_25x10', label: 'Retro 25×10 cm', col: 's10' },
      { key: 'davanti_25x32', label: 'Davanti 25×32 cm', col: 's32' },
      { key: 'retro_25x32', label: 'Retro 25×32 cm', col: 's32' },
      { key: 'cuore_retro_25x10', label: 'Cuore + retro 25×10 cm', col: 'cr10' },
      { key: 'cuore_retro_25x32', label: 'Cuore + retro 25×32 cm', col: 'cr32' },
    ],
    coloredSurcharge: 1.1 },

  // Promozione Felpe Urban + stampa lato cuore 8×8 cm. Prezzi al pezzo IVA esclusa (come nella grafica
  // promo); il carrello addebita IVA inclusa: prezzo × 1,22 arrotondato al centesimo. Minimo 10 pz.
  'promo-felpe': { nome: 'Promozione Felpe Personalizzate', type: 'promoTiers',
    minQty: 10, maxQty: 999, vat: 1.22,
    tiers: [ { min: 10, net: 13.10 }, { min: 20, net: 12.60 }, { min: 30, net: 12.30 }, { min: 50, net: 11.55 }, { min: 100, net: 11.10 } ],
    // Tutti i colori della Felpa Urban: deve coincidere con COLORS in promozione-felpe.html.
    colors: ['01 Bianco', '132 Bianco Vintage', '07 Sabbia', '08 Cioccolato', '229 Beige', '03 Giallo', '172 Ocra', '31 Arancione', '60 Rosso', '120 Corallo', '168 Rosa Antico', '169 Malva', '57 Granata', '78 Rosa Fucsia', '48 Rosa Chiaro', '71 Viola', '121 Prugna', '711 Lavanda', '05 Blu Royal', '12 Turchese', '55 Blu Navy', '263 Azzurro Polvere', '170 Blu Petrolio', '430 Verde Petrolio', '264 Verde Menta', '56 Verde Bottiglia', '275 Verde Salvia', '152 Verde Militare', '58 Grigio Vigoré', '108 Grigio Chiaro', '231 Antracite', '02 Nero', '177 Grigio Perla', '0155 Bianco / Nero', '5802 Grigio Vigoré / Nero', '6002 Rosso / Nero', '5758 Granata / Grigio Vigoré', '4858 Rosa / Grigio Vigoré', '0501 Blu Royal / Bianco', '1001 Celeste / Bianco', '5558 Blu Navy / Grigio Vigoré', '2001 Verde Prato / Bianco', '5658 Verde Bottiglia / Grigio Vigoré', '0258 Nero / Grigio Vigoré'],
    printLabel: 'Lato cuore 8×8 cm' },

  // Promozione Polo Austral + stampa lato cuore 8×8 cm. Prezzi al pezzo IVA esclusa; il carrello
  // addebita IVA inclusa: prezzo × 1,22 arrotondato al centesimo. Minimo 10 pz.
  'promo-polo': { nome: 'Promozione Polo Personalizzate', type: 'promoTiers', capo: 'Polo Austral',
    minQty: 10, maxQty: 999, vat: 1.22,
    // Prezzo al pezzo IVA inclusa = listino Polo Austral (capo bianco + stampa) −10%, fasce 10/20/30/50/100.
    tiers: [ { min: 10 }, { min: 20 }, { min: 30 }, { min: 50 }, { min: 100 } ],
    prints: [
      { key: 'cuore_8x8', label: 'Cuore/manica 8×8 cm', gross: [8.55, 7.65, 7.50, 6.75, 6.30] },
      { key: 'davanti_25x10', label: 'Davanti 25×10 cm', gross: [11.77, 10.44, 10.44, 9.86, 8.84] },
      { key: 'retro_25x10', label: 'Retro 25×10 cm', gross: [11.77, 10.44, 10.44, 9.86, 8.84] },
      { key: 'davanti_25x32', label: 'Davanti 25×32 cm', gross: [14.31, 12.60, 12.60, 11.97, 10.62] },
      { key: 'retro_25x32', label: 'Retro 25×32 cm', gross: [14.31, 12.60, 12.60, 11.97, 10.62] },
      { key: 'cuore_retro_25x10', label: 'Cuore + retro 25×10 cm', gross: [14.47, 12.69, 12.69, 11.66, 10.46] },
      { key: 'cuore_retro_25x32', label: 'Cuore + retro 25×32 cm', gross: [17.01, 14.85, 14.85, 13.77, 12.24] },
    ],
    colors: ['01 Bianco', '03 Giallo', '12 Turchese Chiaro', '60 Rosso', '20 Verde Kelly', '05 Blue Royal', '55 Blue Navy', '02 Nero'],
    printLabel: 'Lato cuore 8×8 cm' },

  'hv-delta': { nome: 'T-Shirt Alta Visibilità Delta', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-delta', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-delta', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'hv-tauri': { nome: 'T-Shirt Alta Visibilità Tauri', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-tauri', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-tauri', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'hv-vega': { nome: 'Polo Alta Visibilità Vega', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-vega', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-vega', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'hv-vega-ls': { nome: 'Polo Alta Visibilità Vega Maniche Lunghe', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-vega-ls', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-vega-ls', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'hv-atrio': { nome: 'Polo Alta Visibilità Atrio', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-atrio', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-atrio', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'hv-atrio-ls': { nome: 'Polo Alta Visibilità Atrio Maniche Lunghe', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-atrio-ls', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-atrio-ls', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'prince-donna': { nome: 'Polo da Donna Prince Woman', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('prince-donna', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('prince-donna', 1, null) * slugMult('prince-donna', qty) / slugMult('prince-donna', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'prince-polo': { nome: 'Polo da Uomo Prince', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('prince-polo', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('prince-polo', 1, null) * slugMult('prince-polo', qty) / slugMult('prince-polo', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'pegaso-polo-kids': { nome: 'Polo Pegaso Premium Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => hvGarmentTotal(String(colorName || '').slice(0, 2) === '01' ? 'pegaso-polo-kids-01' : 'pegaso-polo-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('pegaso-polo-kids', 1, null) * slugMult('pegaso-polo-kids', qty) / slugMult('pegaso-polo-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'pegaso-donna': { nome: 'Polo Pegaso Woman Premium', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('pegaso-donna', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('pegaso-donna', 1, null) * slugMult('pegaso-donna', qty) / slugMult('pegaso-donna', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // colorName arriva da _price-item: il bianco 01 usa il listino '<slug>-01' (più basso dei colori).
  'estrella-polo': { nome: 'Polo Manica Lunga Estrella', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => hvGarmentTotal(String(colorName || '').slice(0, 2) === '01' ? 'estrella-polo-01' : 'estrella-polo', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('estrella-polo', 1, null) * slugMult('estrella-polo', qty) / slugMult('estrella-polo', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'estrella-donna': { nome: 'Polo Donna Manica Lunga Estrella', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => hvGarmentTotal(String(colorName || '').slice(0, 2) === '01' ? 'estrella-donna-01' : 'estrella-donna', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('estrella-donna', 1, null) * slugMult('estrella-donna', qty) / slugMult('estrella-donna', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'estrella-polo-kids': { nome: 'Polo Manica Lunga Estrella Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('estrella-polo-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('estrella-polo-kids', 1, null) * slugMult('estrella-polo-kids', qty) / slugMult('estrella-polo-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'carpe-polo-kids': { nome: 'Polo Manica Lunga Carpe Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('carpe-polo-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('carpe-polo-kids', 1, null) * slugMult('carpe-polo-kids', qty) / slugMult('carpe-polo-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'carpe-polo': { nome: 'Polo Manica Lunga Carpe', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => hvGarmentTotal(String(colorName || '').slice(0, 2) === '01' ? 'carpe-polo-01' : 'carpe-polo', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('carpe-polo', 1, null) * slugMult('carpe-polo', qty) / slugMult('carpe-polo', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'pegaso-polo': { nome: 'Polo Pegaso Premium', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty, colorName) => hvGarmentTotal(String(colorName || '').slice(0, 2) === '01' ? 'pegaso-polo-01' : 'pegaso-polo', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('pegaso-polo', 1, null) * slugMult('pegaso-polo', qty) / slugMult('pegaso-polo', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Maglietta manica lunga Extreme (Roly CA1217) — listino per taglia × scala polo.
  'extreme': { nome: 'Maglietta Manica Lunga Extreme', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('extreme', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('extreme', 1, null) * slugMult('extreme', qty) / slugMult('extreme', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },
  'extreme-donna': { nome: 'Maglietta Manica Lunga Donna Extreme', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('extreme-donna', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('extreme-donna', 1, null) * slugMult('extreme-donna', qty) / slugMult('extreme-donna', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'extreme-kids': { nome: 'Maglietta Manica Lunga Extreme Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('extreme-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('extreme-kids', 1, null) * slugMult('extreme-kids', qty) / slugMult('extreme-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'aifos': { nome: 'Camicia Uomo Aifos Manica Corta', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('aifos', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('aifos', 1, null) * slugMult('aifos', qty) / slugMult('aifos', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'aifos-ls': { nome: 'Camicia Uomo Aifos Manica Lunga', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('aifos-ls', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('aifos-ls', 1, null) * slugMult('aifos-ls', qty) / slugMult('aifos-ls', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'moscu': { nome: 'Camicia Uomo Moscu Manica Lunga', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('moscu', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('moscu', 1, null) * slugMult('moscu', qty) / slugMult('moscu', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'vaccine-donna': { nome: 'Camice da Laboratorio Donna Vaccine', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('vaccine-donna', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('vaccine-donna', 1, null) * slugMult('vaccine-donna', qty) / slugMult('vaccine-donna', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'vaccine': { nome: 'Camice da Laboratorio Vaccine', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('vaccine', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('vaccine', 1, null) * slugMult('vaccine', qty) / slugMult('vaccine', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'sofia-ls': { nome: 'Camicia Donna Sofia Manica Lunga', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('sofia-ls', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('sofia-ls', 1, null) * slugMult('sofia-ls', qty) / slugMult('sofia-ls', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'sofia': { nome: 'Camicia Donna Sofia Manica Corta', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('sofia', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('sofia', 1, null) * slugMult('sofia', qty) / slugMult('sofia', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'moscu-donna': { nome: 'Camicia Donna Moscu Manica Lunga', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('moscu-donna', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('moscu-donna', 1, null) * slugMult('moscu-donna', qty) / slugMult('moscu-donna', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'hv-polaris': { nome: 'Polo Alta Visibilità Polaris', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-polaris', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-polaris', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'hv-foran': { nome: 'Polo Foran Maggiore Visibilità', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-foran', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-foran', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'slam-donna': { nome: 'T-Shirt Tecnica Slam Woman', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('slam-donna', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('slam-donna', 1, null) * slugMult('slam-donna', qty) / slugMult('slam-donna', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // T-shirt tecnica Slam (Roly CA0304) — moltiplicatore 3: 3,00 → 2,00.
  'slam': { nome: 'T-Shirt Tecnica Slam', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('slam', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('slam', 1, null) * slugMult('slam', qty) / slugMult('slam', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Polo sport Monzha (Roly PO0404) — moltiplicatore 3: 3,00 → 2,00.
  'monzha': { nome: 'Polo Sport Monzha', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('monzha', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('monzha', 1, null) * slugMult('monzha', qty) / slugMult('monzha', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Gonna sport Serena (Roly PA0307) e short sport Murray (Roly PA0306) — moltiplicatore 3: 3,00 → 2,00.
  'serena': { nome: 'Gonna Sport Serena', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('serena', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('serena', 1, null) * slugMult('serena', qty) / slugMult('serena', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'murray': { nome: 'Short Sport Murray', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('murray', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('murray', 1, null) * slugMult('murray', qty) / slugMult('murray', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Polo sport Tormo (Roly PO0400) — scala moltiplicatore 3: 3,00 a 1 pz → 2,00 da 100 pz.
  'tormo': { nome: 'Polo Sport Tormo', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('tormo', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('tormo', 1, null) * slugMult('tormo', qty) / slugMult('tormo', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Felpa Badet (Roly SU1058) — moltiplicatore 3: 3,00 → 2,00.
  'felpa-badet': { nome: 'Felpa Badet', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-badet', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-badet', 1, null) * slugMult('felpa-badet', qty) / slugMult('felpa-badet', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'felpa-badet-kids': { nome: 'Felpa Badet Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-badet-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-badet-kids', 1, null) * slugMult('felpa-badet-kids', qty) / slugMult('felpa-badet-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Felpa Urban (Roly SU1067) — moltiplicatore 3: 3,00 → 2,00.
  'felpa-urban': { nome: 'Felpa Urban', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-urban', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-urban', 1, null) * slugMult('felpa-urban', qty) / slugMult('felpa-urban', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'felpa-urban-kids': { nome: 'Felpa Urban Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-urban-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-urban-kids', 1, null) * slugMult('felpa-urban-kids', qty) / slugMult('felpa-urban-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'felpa-ulan': { nome: 'Felpa Ulan', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-ulan', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-ulan', 1, null) * slugMult('felpa-ulan', qty) / slugMult('felpa-ulan', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'felpa-ulan-kids': { nome: 'Felpa Ulan Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-ulan-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-ulan-kids', 1, null) * slugMult('felpa-ulan-kids', qty) / slugMult('felpa-ulan-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Felpa Clasica (Roly SU1070) — costo Roly −20% × moltiplicatore 3: 3,00 → 2,00.
  'felpa-clasica': { nome: 'Felpa Clasica', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-clasica', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-clasica', 1, null) * slugMult('felpa-clasica', qty) / slugMult('felpa-clasica', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'felpa-clasica-kids': { nome: 'Felpa Clasica Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-clasica-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-clasica-kids', 1, null) * slugMult('felpa-clasica-kids', qty) / slugMult('felpa-clasica-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'felpa-aneto': { nome: 'Felpa Aneto', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-aneto', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-aneto', 1, null) * slugMult('felpa-aneto', qty) / slugMult('felpa-aneto', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Felpa Montblanc (Roly CQ6421) — zip e cappuccio, con stampa.
  'felpa-montblanc': { nome: 'Felpa Montblanc', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-montblanc', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-montblanc', 1, null) * slugMult('felpa-montblanc', qty) / slugMult('felpa-montblanc', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'felpa-montblanc-kids': { nome: 'Felpa Montblanc Bambino', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-montblanc-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-montblanc-kids', 1, null) * slugMult('felpa-montblanc-kids', qty) / slugMult('felpa-montblanc-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Felpa Himalaya (Roly SM1095) — capo senza stampa: le zone di stampa vengono ignorate (noPrint).
  'felpa-himalaya': { nome: 'Felpa Himalaya', type: 'tshirt', noPrint: true,
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-himalaya', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-himalaya', 1, null) * slugMult('felpa-himalaya', qty) / slugMult('felpa-himalaya', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Felpa Himalaya Bambino (Roly SM1095) — capo senza stampa: le zone di stampa vengono ignorate (noPrint).
  'felpa-himalaya-kids': { nome: 'Felpa Himalaya Bambino', type: 'tshirt', noPrint: true,
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-himalaya-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-himalaya-kids', 1, null) * slugMult('felpa-himalaya-kids', qty) / slugMult('felpa-himalaya-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Pile New Artic (Roly CQ6414) — capo senza stampa: le zone di stampa vengono ignorate (noPrint).
  'pile-new-artic': { nome: 'Pile New Artic', type: 'tshirt', noPrint: true,
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('pile-new-artic', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('pile-new-artic', 1, null) * slugMult('pile-new-artic', qty) / slugMult('pile-new-artic', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Pile New Artic Bambino (Roly CQ6414) — capo senza stampa: le zone di stampa vengono ignorate (noPrint).
  'pile-new-artic-kids': { nome: 'Pile New Artic Bambino', type: 'tshirt', noPrint: true,
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('pile-new-artic-kids', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('pile-new-artic-kids', 1, null) * slugMult('pile-new-artic-kids', qty) / slugMult('pile-new-artic-kids', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Felpa Fuji (Roly SU1105) — costo 10,65 € + IVA −20% = 10,39 (XXXL 11,20 + IVA → 10,93); moltiplicatore 1,8: 1,80 → 1,50.
  'felpa-fuji': { nome: 'Felpa Fuji', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('felpa-fuji', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('felpa-fuji', 1, null) * slugMult('felpa-fuji', qty) / slugMult('felpa-fuji', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  // Gilet Jannu (Roly 6684) — costo 6,04 € IVA incl. (4,95 + IVA) −20% = 4,83; moltiplicatore 1,8: 1,80 → 1,50.
  'gilet-jannu': { nome: 'Gilet Jannu', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('gilet-jannu', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('gilet-jannu', 1, null) * slugMult('gilet-jannu', qty) / slugMult('gilet-jannu', 1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'hv-foran-ls': { nome: 'Polo Foran L/S Maggiore Visibilità', type: 'tshirt',
    garmentTotal: (qty, sizes, rateQty) => hvGarmentTotal('hv-foran-ls', qty, sizes, rateQty),
    garmentUnitPrice: (qty) => hvGarmentTotal('hv-foran-ls', 1, null) * hvMult(qty) / hvMult(1),
    cuoreUnitPrice: (qty) => pickTier(TSHIRT_CUORE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => TSHIRT_AREA_TABLE[wIdx][hIdx],
    discount: (qty) => pickTier(TSHIRT_DISCOUNT_TIERS, qty).mult },

  'basica-cap': { nome: 'Cappellino Basica', type: 'cap',
    garmentUnitPrice: (qty) => pickTier(BASICA_CAP_PRICE_TIERS, qty).price,
    printUnitPrice: (qty) => pickTier(BASICA_CAP_PRINT_TIERS, qty).price },
  'karin-cap': { nome: 'Cappellino Karin', type: 'cap',
    garmentUnitPrice: (qty) => pickTier(KARIN_CAP_PRICE_TIERS, qty).price,
    printUnitPrice: (qty) => pickTier(BASICA_CAP_PRINT_TIERS, qty).price },
  'uranus-cap': { nome: 'Cappellino Uranus', type: 'cap',
    garmentUnitPrice: (qty) => pickTier(URANUS_CAP_PRICE_TIERS, qty).price,
    printUnitPrice: (qty) => pickTier(BASICA_CAP_PRINT_TIERS, qty).price },
  'zaino-siox': { nome: 'Zaino Siox', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(ZAINO_SIOX_PRICE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => BAG_AREA_TABLE[wIdx][hIdx],
    breaks: { w: [8, 10, 15, 20], h: [8, 10, 15, 20, 22, 25] },
    discount: (qty) => pickTier(BAG_DISCOUNT_TIERS, qty).mult },
  'zaino-hamelin': { nome: 'Zaino Hamelin', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(ZAINO_HAMELIN_PRICE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => BAG_AREA_TABLE[wIdx][hIdx],
    breaks: { w: [8, 10, 15, 20, 22, 25], h: [8, 10, 15, 20, 22, 25] },
    discount: (qty) => pickTier(BAG_DISCOUNT_TIERS, qty).mult },
  'shopper-miso': { nome: 'Shopper Miso', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(SHOPPER_MISO_PRICE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => BAG_AREA_TABLE[wIdx][hIdx],
    breaks: { w: [8, 10, 15, 20, 22, 23.5], h: [8, 10, 15, 20, 22, 26.5] },
    discount: (qty) => pickTier(SHOPPER_MISO_DISCOUNT_TIERS, qty).mult },
  'shopper-hill': { nome: 'Shopper Hill', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(SHOPPER_HILL_PRICE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => BAG_AREA_TABLE[wIdx][hIdx],
    breaks: { w: [8, 10, 15, 20, 22, 25], h: [8, 10, 15, 20, 22, 25] },
    discount: (qty) => pickTier(SHOPPER_HILL_DISCOUNT_TIERS, qty).mult },
  'shopper-mika': { nome: 'Shopper Mika', type: 'tshirt',
    garmentUnitPrice: (qty) => pickTier(SHOPPER_MIKA_PRICE_TIERS, qty).price,
    areaUnitPrice: (wIdx, hIdx) => BAG_AREA_TABLE[wIdx][hIdx],
    breaks: { w: [8, 10, 15, 20, 22, 25], h: [8, 10, 15, 20, 22, 25] },
    discount: (qty) => pickTier(SHOPPER_MISO_DISCOUNT_TIERS, qty).mult },
};

// Spritz (tema Italian Lifestyle) — prezzo fisso al pezzo IVA inclusa, nessun minimo.
// Grafica Spritz inclusa; nome/testo personalizzato incluso. Effetto jeans: in arrivo, non ordinabile.
// Allineato a SPRITZ_CAPI in spritz.html.
Object.assign(PRICING, {
  'spritz': { nome: 'Spritz', type: 'spritz', capi: {
    tshirt: { label: 'T-shirt Beagle', price: 19.90, sizes: ['S','M','L','XL','XXL','XXXL'],
      colors: ['01 Bianco','03 Giallo','10 Celeste','58 Grigio','12 Turchese Chiaro','60 Rosso','05 Blue Royal','71 Viola','57 Granata','55 Blue Navy','02 Nero'] },
    felpa: { label: 'Felpa Clasica', price: 29.99, sizes: ['XS','S','M','L','XL','XXL','XXXL'],
      colors: ['132 Bianco Vintage','01 Bianco','264 Verde Menta','48 Rosa Chiaro','03 Giallo','229 Beige','07 Sabbia','177 Grigio Perla','10 Celeste','108 Grigio Chiaro','58 Grigio Vigoré','114 Verde Oasi','12 Turchese','168 Rosa Antico','120 Corallo','08 Cioccolato','263 Azzurro Polvere','172 Ocra','31 Arancione','100 Blu Oceano','20 Verde Prato','170 Blu Petrolio','60 Rosso','78 Rosa Fucsia','711 Lavanda','275 Verde Salvia','152 Verde Militare','121 Prugna','169 Malva','430 Verde Petrolio','231 Antracite','56 Verde Bottiglia','05 Blu Royal','71 Viola','57 Granata','46 Verde Abete','55 Blu Navy','02 Nero'] },
    jeans: { label: 'T-shirt effetto jeans', price: 25, sizes: ['S','M','L','XL','XXL'],
      colors: ['86 Blue Denim','57 Granata','38 Verde Militare','02 Nero'] },
  } },
});

// Polpette al Sugo (tema Italian Lifestyle) — stessi capi e prezzi di Spritz; t-shirt solo nei 4 colori fotografati.
// Allineato a POLPETTE_CAPI in polpette-al-sugo.html.
Object.assign(PRICING, {
  'polpette-al-sugo': { ...PRICING['spritz'], nome: 'Polpette al Sugo', capi: {
    ...PRICING['spritz'].capi,
    tshirt: { ...PRICING['spritz'].capi.tshirt, colors: ['01 Bianco','03 Giallo','10 Celeste','58 Grigio'] },
  } },
});

// Collezione Roma Sacra — stesso listino del capo base, nessun minimo (anche 1 pz).
Object.assign(PRICING, {
  'maglietta-roma-sacra': { ...PRICING['tshirt'], nome: 'Maglietta Roma Sacra' },
  'felpa-roma-sacra': { ...PRICING['felpa-urban'], nome: 'Felpa Roma Sacra' },
  'polo-roma-sacra': { ...PRICING['star-polo'], nome: 'Polo Roma Sacra' },
  'cappellino-roma-sacra': { ...PRICING['basica-cap'], nome: 'Cappellino Roma Sacra' },
  'shopper-roma-sacra': { ...PRICING['shopper-hill'], nome: 'Shopper Roma Sacra' },
});

// Prodotti che fanno quantità insieme (prezzo e ordine minimo): uomo, donna e bambino dello stesso modello.
const QTY_GROUPS = {
  'felpa-urban': 'felpa-urban', 'felpa-urban-kids': 'felpa-urban',
  'felpa-badet': 'felpa-badet', 'felpa-badet-kids': 'felpa-badet',
  'bahrain': 'bahrain', 'bahrain-kids': 'bahrain', 'bahrain-donna': 'bahrain',
  'nebraska': 'nebraska', 'nebraska-kids': 'nebraska', 'nebraska-donna': 'nebraska',
  'felpa-ulan': 'felpa-ulan', 'felpa-ulan-kids': 'felpa-ulan',
  'felpa-clasica': 'felpa-clasica', 'felpa-clasica-kids': 'felpa-clasica',
  'felpa-himalaya': 'felpa-himalaya', 'felpa-himalaya-kids': 'felpa-himalaya',
  'pile-new-artic': 'pile-new-artic', 'pile-new-artic-kids': 'pile-new-artic',
  'felpa-montblanc': 'felpa-montblanc', 'felpa-montblanc-kids': 'felpa-montblanc',
  'extreme': 'extreme', 'extreme-kids': 'extreme', 'extreme-donna': 'extreme',
  'carpe-polo': 'carpe-polo', 'carpe-polo-kids': 'carpe-polo',
  'estrella-polo': 'estrella-polo', 'estrella-polo-kids': 'estrella-polo', 'estrella-donna': 'estrella-polo',
  'pegaso-polo': 'pegaso-polo', 'pegaso-polo-kids': 'pegaso-polo', 'pegaso-donna': 'pegaso-polo',
  'prince-polo': 'prince-polo', 'prince-donna': 'prince-polo',
  'moscu': 'moscu', 'moscu-donna': 'moscu',
  'vaccine': 'vaccine', 'vaccine-donna': 'vaccine',
  'slam': 'slam', 'slam-donna': 'slam',
  'maglietta-effetto-jeans': 'maglietta-effetto-jeans', 'maglietta-effetto-jeans-donna': 'maglietta-effetto-jeans',
};
function qtyGroup(productId) { return QTY_GROUPS[productId] || productId; }

module.exports = { PRICING, ANGOLI_ARROTONDATI_TIERS, angoliArrotondatiPrice, QTY_GROUPS, qtyGroup, dtfMinPrice, TSHIRT_BREAKS };
