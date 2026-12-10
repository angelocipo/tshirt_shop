/* Grafiche del cliente nel preventivo PDF.
   Quando il cliente carica un file in una pagina prodotto, qui se ne tiene una copia
   ridotta (solo immagini) nel browser, sotto il riferimento DES del caricamento.
   preventivo.html la legge e la stampa nel PDF. I file non immagine (PDF, AI, EPS,
   PSD, TIFF, ZIP) compaiono solo con il nome.

   Pagine prodotto:  window.tsQuoteFiles.add(ref, id, file)
                     window.tsQuoteFiles.remove(ref, id)
   Preventivo:       localStorage 'ts_qf_<ref>' = { t, files: [{ id, name, data|null }] } */
(function () {
  if (window.tsQuoteFiles) return;
  var PREFIX = 'ts_qf_';
  var MAX_AGE = 7 * 24 * 3600 * 1000;
  var IMG = /\.(jpe?g|png|gif|webp|svg)$/i;

  function read(ref) {
    try { return JSON.parse(localStorage.getItem(PREFIX + ref) || 'null') || { t: Date.now(), files: [] }; }
    catch (e) { return { t: Date.now(), files: [] }; }
  }
  function cleanup(keep) {
    try {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (!k || k.indexOf(PREFIX) !== 0 || k === PREFIX + keep) continue;
        var v = null; try { v = JSON.parse(localStorage.getItem(k)); } catch (e) {}
        if (!v || !v.t || Date.now() - v.t > MAX_AGE) localStorage.removeItem(k);
      }
    } catch (e) {}
  }
  function dropOthers(keep) {
    try {
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (k && k.indexOf(PREFIX) === 0 && k !== PREFIX + keep) localStorage.removeItem(k);
      }
    } catch (e) {}
  }
  function write(ref, rec) {
    rec.t = Date.now();
    try { localStorage.setItem(PREFIX + ref, JSON.stringify(rec)); return true; }
    catch (e) {
      // Spazio pieno: si tengono solo le grafiche del caricamento in corso.
      dropOthers(ref);
      try { localStorage.setItem(PREFIX + ref, JSON.stringify(rec)); return true; } catch (e2) { return false; }
    }
  }
  function upsert(ref, entry, onlyIfPresent) {
    var rec = read(ref);
    var i = rec.files.findIndex(function (f) { return f.id === entry.id; });
    if (i >= 0) rec.files[i] = entry;
    else if (onlyIfPresent) return true; // file già tolto dal cliente
    else rec.files.push(entry);
    return write(ref, rec);
  }
  // Immagine ridotta (lato lungo max `max` px) come data URL. PNG se il file può avere
  // trasparenza, altrimenti JPEG.
  function shrink(file, max) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        var w = img.naturalWidth || 1200, h = img.naturalHeight || 1200;
        var s = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(h * s));
        var ctx = c.getContext('2d');
        var alpha = !/\.jpe?g$/i.test(file.name);
        if (!alpha) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height); }
        ctx.drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        try { resolve(alpha ? c.toDataURL('image/png') : c.toDataURL('image/jpeg', 0.85)); } catch (e) { reject(e); }
      };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('img')); };
      img.src = url;
    });
  }

  window.tsQuoteFiles = {
    add: function (ref, id, file) {
      if (!ref || !id || !file) return;
      cleanup(ref);
      var base = { id: id, name: file.name, data: null };
      upsert(ref, base);
      if (!IMG.test(file.name)) return;
      shrink(file, 1400)
        .then(function (d) {
          if (!upsert(ref, { id: id, name: file.name, data: d }, true)) {
            return shrink(file, 700).then(function (d2) { upsert(ref, { id: id, name: file.name, data: d2 }, true); });
          }
        })
        .catch(function () {});
    },
    remove: function (ref, id) {
      if (!ref) return;
      var rec = read(ref);
      rec.files = rec.files.filter(function (f) { return f.id !== id; });
      write(ref, rec);
    },
  };
})();
