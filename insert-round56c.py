# Round 56c: usage-doubts lesson sino / si no.
import io
lesson = """,{ id: 'usage-doubts-17', title: '«Sino» or «si no»?', body: '«Sino» is one word and means "but" after a negative: «No quiero café, sino té». It contrasts two options. «Si no» is two words and means "if not": «Si no vienes, te llamo». The accent is not the difference; the space is. Both forms are the same in Spain, Mexico and Argentina. A quick test: if you can replace it with "but rather", use sino; if you can replace it with "if you do not", use si no.', examples: [
    { es: 'No es un parque, sino una plaza.', en: 'It is not a park, but a square.' },
    { es: 'Si no llueve, vamos al parque.', en: 'If it does not rain, we go to the park.' },
    { es: 'No me gusta el banco, sino la hierba.', en: 'I do not like the bench, but the grass.' }
  ], quiz: [
    { q: '«No quiero sentarme, ___ caminar.» Which?', options: ['sino', 'si no', 'sino que', 'si no que'], a: 0, why: 'After a negative, contrasting options: sino.' },
    { q: '«___ vienes, me voy solo.» Which?', options: ['Si no', 'Sino', 'Si nó', 'Sinó'], a: 0, why: 'If not: two words, si no.' },
    { q: 'The difference between sino and si no is…', options: ['one word versus two', 'an accent', 'Spain versus Argentina', 'formal versus informal'], a: 0, why: 'Sino is one word; si no is two words.' }
  ] }
"""
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
s = io.open('app/data/grammar-lessons-3.js', encoding='utf-8').read()
s = les_ins(s)
io.open('app/data/grammar-lessons-3.js', 'w', encoding='utf-8', newline='').write(s)
print("Sino lesson inserted")
