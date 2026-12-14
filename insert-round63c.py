# Round 63c: usage-doubts-24 sendos
import io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
lesson = ''',{ id: 'usage-doubts-24', title: '«Sendos»: one each, not two or very big', body: '«Sendos» means "one for each" or "respective": «Los niños recibieron sendos regalos» (each child got a gift). It is not a synonym for "two" and it does not mean "huge" or "very large". The RAE and FundéuRAE have reminded us of this: do not write «sendos problemas» when you simply mean "two problems", and do not use it for size. A quick test: if you can replace it with "one each" or "respective", it is correct; if you are counting or describing size, choose another word.', examples: [
    { es: 'Los dos equipos recibieron sendos trofeos.', en: 'The two teams each received a trophy.' },
    { es: 'Compraron sendas entradas para el concierto.', en: 'They each bought a ticket for the concert.' },
    { es: 'Los ministros firmaron sendos acuerdos.', en: 'The ministers each signed an agreement.' }
  ], quiz: [
    { q: '«Los alumnos llevaron ___ cuadernos.» (one each)', options: ['sendos', 'dos', 'grandes', 'sendas'], a: 0, why: 'Sendos means one for each.' },
    { q: 'Which is NOT a meaning of «sendos»?', options: ['very large', 'one each', 'respective', 'one apiece'], a: 0, why: 'It does not mean very large or huge.' },
    { q: '«Recibieron sendos premios» means…', options: ['each received a prize', 'they received two prizes', 'they received huge prizes', 'they received no prizes'], a: 0, why: 'One prize for each person.' }
  ] }'''
def lesson_ins(s):
    i = s.rindex('\n];')
    return s[:i] + lesson + s[i:]
rw('app/data/grammar-lessons-3.js', lesson_ins)
print("Inserted usage-doubts-24")
