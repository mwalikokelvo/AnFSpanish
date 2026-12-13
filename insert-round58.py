# Round 58: festive-season street pack, weekend-plans dictation, usage-doubts-19.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "festive-season",
 "title": "Christmas and New Year — Spain, Mexico, Argentina",
 "intro": "The same dates, three different tables. Spain eats late on Nochebuena and counts grapes at midnight on New Year's Eve; Mexico has the posadas before Christmas; Argentina toasts at midnight in summer heat. The greetings are shared.",
 "items": [
  it("¡Feliz Navidad y próspero año nuevo!", "Merry Christmas and a happy new year!", "The standard greeting in all three countries; «felices fiestas» is the all-purpose version."),
  it("Esta noche es Nochebuena: cenamos en casa de mis abuelos.", "Tonight is Christmas Eve: we're having dinner at my grandparents'.", "Christmas Eve is the main family meal in all three; in Spain and Argentina it often runs past midnight."),
  it("En Nochevieja nos tomamos las doce uvas con las campanadas.", "On New Year's Eve we eat the twelve grapes with the chimes.", "A Spanish custom, one grape per chime at midnight; known in Mexico and Argentina but not universal."),
  it("Este año nos toca hacer la posada en mi casa.", "This year it's our turn to host the posada at my house.", "Posadas are Mexican gatherings in the nine days before Christmas, with songs, ponche and a piñata."),
  it("¿Quién rompe la piñata? Tápenle los ojos.", "Who's breaking the piñata? Cover their eyes.", "The piñata is typical of Mexican posadas and birthdays; «tápenle» is the ustedes command."),
  it("A las doce brindamos con sidra y pan dulce.", "At twelve we toast with cider and pan dulce.", "Typical in Argentina; the weather is hot, so many people eat outdoors and set off fireworks."),
  it("¿Qué vas a cocinar para la cena? — Pavo y ensalada.", "What are you cooking for dinner? — Turkey and salad.", "The menu changes by place: in Spain seafood and roast lamb are common, in Mexico tamales or bacalao, in Argentina vitel toné or asado."),
  it("Los Reyes Magos llegan el seis de enero.", "The Three Kings arrive on the sixth of January.", "In Spain the Reyes are the main gift day, with the roscón de Reyes; Mexico and Argentina also celebrate it, often as a smaller tradition."),
  it("Les mando un abrazo grande a todos, nos vemos pronto.", "Sending everyone a big hug, see you soon.", "«Les mando» (ustedes) works in Mexico and Argentina; in Spain people often say «os mando» to a group of friends."),
  it("Que el año que viene sea mejor que este.", "May next year be better than this one.", "«Que sea» is the subjunctive of wishes, common at every New Year's toast.")
 ],
 "quiz": [
  qz("In Mexico, the party in the days before Christmas is called a…", ["posada", "pasada", "poesía", "plaza"], "Posadas are the pre-Christmas gatherings."),
  qz("Which custom belongs to a Spanish New Year's Eve?", ["twelve grapes at midnight", "breaking a piñata", "a cold sidewalk party", "a mate round"], "The twelve grapes follow the midnight chimes."),
  qz("«Nochebuena» is…", ["Christmas Eve", "New Year's Day", "Three Kings Day", "Easter night"], "Nochebuena is 24 December."),
  qz("The ustedes command «Tápenle los ojos» means…", ["Cover their eyes", "Open the door", "Light the candles", "Wash the plates"], "Tapar means to cover."),
  qz("Which greeting fits all three countries?", ["Felices fiestas", "Buenas noches y ya", "Hasta la Navidad", "Año de viejo"], "«Felices fiestas» is the safe all-purpose greeting.")
 ]
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","¿Qué planes tienes para el fin de semana?","What plans do you have for the weekend?"),
 ("es","Hemos quedado con unos amigos para comer el sábado.","We've arranged to have lunch with some friends on Saturday."),
 ("la","Quedamos con unos amigos para el domingo, vamos a hacer un asado.","We're meeting some friends on Sunday, we're going to have a barbecue."),
 ("all","Si hace buen tiempo, iremos a la playa.","If the weather is good, we'll go to the beach."),
 ("all","Me gustaría ver una película, pero estoy muy cansado.","I'd like to watch a film, but I'm very tired."),
 ("es","¿Te apetece que vayamos a tomar algo esta tarde?","Do you fancy going for a drink this afternoon?"),
 ("la","¿Te copa ir a tomar un café más tarde?","Do you feel like going for a coffee later?"),
 ("all","No sé si podré ir, tengo que trabajar mañana.","I don't know if I'll be able to go, I have to work tomorrow."),
 ("all","Nos vemos a las ocho en la puerta del cine.","See you at eight at the cinema door."),
 ("es","Vale, te aviso si se me complica algo.","Okay, I'll let you know if something comes up."),
 ("la","Dale, te escribo si cambia algo.","Okay, I'll message you if anything changes."),
 ("all","Que tengas un buen fin de semana, ¡descansa!","Have a good weekend, get some rest!")
]
dset = {"id": "weekend-plans", "title": "Weekend plans", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
rw('app/index.html', lambda s: s.replace('value="introductions"> Meeting new people</label>\n', 'value="introductions"> Meeting new people</label>\n        <label class="check"><input type="radio" name="listen-set" value="weekend-plans"> Weekend plans</label>\n', 1))

lesson = """,{ id: 'usage-doubts-19', title: '«Sobre todo» or «sobretodo»? «A veces» or «aveces»?', body: '«Sobre todo» means "especially" and is written as two words: «Me gusta el invierno, sobre todo en la montaña». «Sobretodo» as one word is a noun for an overcoat, so «Se puso el sobretodo» is correct but «Me gusta sobre todo el mar» must stay in two. In the same way «a veces» ("sometimes") is always two words: «A veces voy en bus». «Aveces» does not exist. A quick test: if you can swap it for «especialmente» or «en ocasiones», keep the words apart.', examples: [
    { es: 'Me encanta el campo, sobre todo en primavera.', en: 'I love the countryside, especially in spring.' },
    { es: 'Hacía frío y se puso el sobretodo.', en: 'It was cold and he put on his overcoat.' },
    { es: 'A veces cenamos tarde los fines de semana.', en: 'Sometimes we eat late at weekends.' }
  ], quiz: [
    { q: '«Me gusta cantar, ___ en la ducha.» Which?', options: ['sobre todo', 'sobretodo', 'sobre-todo', 'sobrtodo'], a: 0, why: 'Especially: two words.' },
    { q: '«___ llego tarde al trabajo.» Which?', options: ['A veces', 'Aveces', 'Haveces', 'Abeces'], a: 0, why: '"Sometimes" is always a veces, two words.' },
    { q: 'What does «sobretodo» (one word) name?', options: ['an overcoat', 'an adverb of degree', 'a meal', 'a holiday'], a: 0, why: 'A sobretodo is a long coat worn over other clothes.' }
  ] }
"""
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/grammar-lessons-3.js', les_ins)
rw('app/sw.js', lambda s: s.replace("anf-spanish-v70", "anf-spanish-v71", 1))
print("ok")
