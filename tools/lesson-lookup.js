// Finds a usage lesson by id in either place it can live (data/usage-doubts.js
// or the "Dudas de Uso" topic in data/grammar-lessons-3.js), following
// ANF_LESSON_ALIASES for lessons that were merged into another one.
// Quiz items come back normalised to { q, o, a, w } whichever file they are in.
// Usage (from a verify script): const { findLesson } = require('./tools/lesson-lookup.js');
//   findLesson(ROOT, 'sino-si-no') -> { id, file, lesson, quiz } or null
const fs = require('fs');
const vm = require('vm');
function load(root) {
  const ctx = { ANF_GRAMMAR_LESSONS: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(root + '/app/data/grammar-lessons-3.js', 'utf8'), ctx);
  vm.runInContext(fs.readFileSync(root + '/app/data/usage-doubts.js', 'utf8')
    + '\nthis.U = ANF_USAGE_DOUBTS; this.A = (typeof ANF_LESSON_ALIASES !== "undefined") ? ANF_LESSON_ALIASES : {};', ctx);
  return { G: ctx.ANF_GRAMMAR_LESSONS['Dudas de Uso: Usage Doubts'] || [], U: ctx.U, A: ctx.A };
}
function resolve(A, id) { let hops = 0; while (A[id] && hops++ < 5) id = A[id]; return id; }
function findLesson(root, id) {
  const { G, U, A } = load(root);
  const real = resolve(A, id);
  const g = G.find(l => l.id === real), u = U.find(l => l.id === real);
  const lesson = g || u;
  if (!lesson) return null;
  const quiz = lesson.quiz.map(q => ({ q: q.q, o: q.o || q.options, a: q.a, w: q.w || q.why }));
  return { id: real, aliased: real !== id, file: g ? 'grammar-lessons-3.js' : 'usage-doubts.js', lesson, quiz };
}
module.exports = { findLesson, load, resolve };
