// Cycle 25: dump conjugate() + drillForm() tables for a verb list, so the
// before/after diff proves the imperfect subjunctive is the ONLY change.
// Usage: node conj-dump.js <repo-root> <out-json>
const fs = require('fs');
const ROOT = process.argv[2];
const OUT = process.argv[3];
const norm = s => (s || '').toLowerCase()
  .replace(/ñ/g, '\uE000').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/\uE000/g, 'ñ').replace(/\s+/g, ' ').trim();
eval(fs.readFileSync(ROOT + '/app/data/v3-content.js', 'utf8'));
eval(fs.readFileSync(ROOT + '/app/data/irregular-tenses.js', 'utf8'));
const app = fs.readFileSync(ROOT + '/app/app.js', 'utf8');
const start = app.indexOf('  var PRONOUNS = [');
const end = app.indexOf('  var drillState = null;');
if (start < 0 || end < 0 || end <= start) throw new Error('extraction markers not found');
eval(app.slice(start, end));
const VERBS = [
  'ser', 'estar', 'ir', 'haber', 'tener', 'saber', 'poder', 'querer',
  'hacer', 'decir', 'venir', 'poner', 'salir', 'dar', 'ver', 'conocer',
  'hablar', 'trabajar', 'estudiar', 'mirar', 'escuchar', 'comprar',
  'cocinar', 'bailar', 'cantar', 'caminar', 'comer', 'beber', 'leer',
  'aprender', 'vender', 'vivir', 'escribir', 'abrir', 'pensar',
  'preferir', 'cerrar', 'empezar', 'entender', 'dormir', 'pedir',
  'jugar', 'vencer', 'nacer', 'parecer', 'ejercer', 'coger', 'proteger',
  'conducir', 'traducir', 'producir', 'torcer', 'cocer', 'pagar',
  'tocar', 'buscar', 'almorzar', 'corregir', 'seguir', 'creer',
  'construir', 'servir', 'asentir', 'despedir', 'elegir', 'regir',
  'colegir', 'colgar', 'regar', 'oír', 'reír', 'freír', 'andar',
  'traer', 'salir', 'caer', 'oír', 'huir'
];
const TENSES = ['present', 'preterite', 'imperfect', 'future', 'conditional', 'perfect', 'subjunctive', 'impSubjunctive'];
const out = {};
for (const v of VERBS) {
  const c = conjugate(v);
  out[v] = { conjugate: c, drill: {} };
  for (const t of TENSES) {
    out[v].drill[t] = [0, 1, 2, 3, 4].map(pi => {
      try { return drillForm(v, pi, t); } catch (e) { return 'ERROR:' + e.message; }
    });
  }
}
fs.writeFileSync(OUT, JSON.stringify(out, null, 2));
console.log('dumped', Object.keys(out).length, 'verbs ->', OUT);
