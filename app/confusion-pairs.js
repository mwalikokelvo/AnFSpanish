'use strict';
/* Confusion-pair drills: por/para, ser/estar, preterite/imperfect.
 * Own sentences, recall before reveal: the answer and explanation stay
 * hidden until an attempt is made. No coverage claim; ears/device
 * UNVERIFIED until run in the app on a real device. */
const ITEMS = [
  // por / para
  { id: 'pp1', pair: 'por/para', prompt: 'Gracias ___ tu ayuda.', answer: 'por', why: 'por for gratitude/exchange' },
  { id: 'pp2', pair: 'por/para', prompt: 'Este regalo es ___ ti.', answer: 'para', why: 'para for recipient' },
  { id: 'pp3', pair: 'por/para', prompt: 'Caminamos ___ el parque.', answer: 'por', why: 'por for movement through a place' },
  { id: 'pp4', pair: 'por/para', prompt: 'Salimos ___ la playa mañana.', answer: 'para', why: 'para for destination' },
  { id: 'pp5', pair: 'por/para', prompt: 'Lo hice ___ amor.', answer: 'por', why: 'por for motive/cause' },
  { id: 'pp6', pair: 'por/para', prompt: 'Estudio ___ aprender.', answer: 'para', why: 'para for purpose' },
  { id: 'pp7', pair: 'por/para', prompt: 'La tarea es ___ el lunes.', answer: 'para', why: 'para for deadline' },
  { id: 'pp8', pair: 'por/para', prompt: 'Pagué diez dólares ___ el libro.', answer: 'por', why: 'por for price/exchange' },
  // ser / estar
  { id: 'se1', pair: 'ser/estar', prompt: 'Ella ___ médica.', answer: 'es', why: 'ser for profession' },
  { id: 'se2', pair: 'ser/estar', prompt: 'El café ___ caliente.', answer: 'está', why: 'estar for current condition' },
  { id: 'se3', pair: 'ser/estar', prompt: 'Nosotros ___ de México.', answer: 'somos', why: 'ser for origin' },
  { id: 'se4', pair: 'ser/estar', prompt: 'La puerta ___ abierta.', answer: 'está', why: 'estar for resulting state' },
  { id: 'se5', pair: 'ser/estar', prompt: 'Hoy ___ lunes.', answer: 'es', why: 'ser for day/date' },
  { id: 'se6', pair: 'ser/estar', prompt: 'Yo ___ cansado.', answer: 'estoy', why: 'estar for feeling' },
  { id: 'se7', pair: 'ser/estar', prompt: 'El libro ___ interesante.', answer: 'es', why: 'ser for inherent quality' },
  { id: 'se8', pair: 'ser/estar', prompt: 'Ellos ___ en casa.', answer: 'están', why: 'estar for location' },
  // preterite / imperfect
  { id: 'pi1', pair: 'preterite/imperfect', prompt: 'Ayer yo ___ al mercado. (ir)', answer: 'fui', why: 'preterite for a completed trip' },
  { id: 'pi2', pair: 'preterite/imperfect', prompt: 'De niño, yo ___ al mercado cada sábado. (ir)', answer: 'iba', why: 'imperfect for habit' },
  { id: 'pi3', pair: 'preterite/imperfect', prompt: 'Anoche ella ___ la puerta. (cerrar)', answer: 'cerró', why: 'preterite for one completed action' },
  { id: 'pi4', pair: 'preterite/imperfect', prompt: 'Mientras yo leía, él ___. (dormir)', answer: 'dormía', why: 'imperfect for background action' },
  { id: 'pi5', pair: 'preterite/imperfect', prompt: 'El año pasado nosotros ___ a España. (viajar)', answer: 'viajamos', why: 'preterite for a finished period' },
  { id: 'pi6', pair: 'preterite/imperfect', prompt: 'Cuando era joven, ___ mucho. (leer)', answer: 'leía', why: 'imperfect for repeated past' },
  { id: 'pi7', pair: 'preterite/imperfect', prompt: 'De repente, el teléfono ___. (sonar)', answer: 'sonó', why: 'preterite for sudden event' },
  { id: 'pi8', pair: 'preterite/imperfect', prompt: 'Hacía sol y los pájaros ___. (cantar)', answer: 'cantaban', why: 'imperfect for scene description' },
];

function createSession(items) {
  const queue = (items || ITEMS).slice();
  let index = 0;
  let attempted = false;
  return {
    current() {
      const item = queue[index];
      if (!item) return null;
      // Recall before reveal: answer/why are not exposed here.
      return { id: item.id, pair: item.pair, prompt: item.prompt, position: index + 1, total: queue.length };
    },
    attempt(given) {
      const item = queue[index];
      if (!item) return null;
      if (!String(given || '').trim()) return null; // empty attempt reveals nothing
      attempted = true;
      const correct = String(given || '').trim().toLowerCase() === item.answer.toLowerCase();
      return { correct, answer: item.answer, why: item.why };
    },
    reveal() {
      const item = queue[index];
      if (!item || !attempted) return null; // no reveal before an attempt
      return { answer: item.answer, why: item.why };
    },
    next() {
      index += 1;
      attempted = false;
      return this.current();
    },
  };
}

if (typeof module !== 'undefined') module.exports = { ITEMS, createSession };
