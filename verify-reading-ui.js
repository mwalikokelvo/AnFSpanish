/* Regression checks for Dec 12 reading/UI round. Static, no DOM. */
const fs = require('fs');
const html = fs.readFileSync('app/index.html', 'utf8');
const js = fs.readFileSync('app/app.js', 'utf8');
const css = fs.readFileSync('app/style.css', 'utf8');
let fails = 0;
function check(name, ok) { console.log((ok ? 'PASS' : 'FAIL') + ' ' + name); if (!ok) fails++; }
check('single word-of-day on home (no duplicate card)', !html.includes('daily-word-card') && html.includes('r2-hero'));
check('viewport-fit + safe-area header', html.includes('viewport-fit=cover') && css.includes('env(safe-area-inset-top)'));
check('calm word states, no red dotted story words', css.includes('.story-word.unknown') && css.includes('.story-word.learning') && !/\.story-word \{[^}]*dotted/.test(css));
check('reader font/theme/bookmark/progress controls', ['reader-font-up','reader-theme','story-bookmark','story-progress-fill'].every(id => html.includes(id)));
check('sentence follow-along highlight', js.includes("wrap.classList.add('playing')") && css.includes('.sentence-block.playing'));
check('related words lemma-family guard', js.includes('Lemma family only') && js.includes('/^[A-ZÁÉÍÓÚÜÑ]/'));
check('random word beginner pool', js.includes('Useful words only'));
check('listen playing state', js.includes("btn.textContent = 'Playing…'") && js.includes('aria-pressed'));
check('daily-word renderer null-guarded', js.includes('if (!body || !DAILY.length) return;'));
check('install/update honesty', html.includes('Install &amp; updates, honestly'));
check('hidden always wins over component display rules (series English stays hidden until EN)', /^\[hidden\] \{ display: none !important; \}$/m.test(css) && /series-para-en[^\n]*\n\s*en\.hidden = true;/.test(js));
process.exit(fails ? 1 : 0);
