# Round 59: birthday street pack, lost-property dictation, usage-doubts-20.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "birthday",
 "title": "Birthday party — Spain, Mexico, Argentina",
 "intro": "Everyone sings, blows out candles and eats cake, but the words change: tarta in Spain, pastel in Mexico, torta in Argentina. The songs differ too, and so does how you address a group of guests.",
 "items": [
  it("¡Feliz cumpleaños! ¿Cuántos cumples hoy?", "Happy birthday! How old are you today?", "«Cumples» here means «turn (years old)»; «cumple» is the everyday short form of «cumpleaños» in all three countries."),
  it("Te hemos comprado un regalito, ábrelo.", "We've bought you a little gift, open it.", "«Ábrelo» is the tú command (Spain, Mexico); Argentine vos uses «abrilo»."),
  it("Apaga las velas y pide un deseo.", "Blow out the candles and make a wish.", "Literally «apagar» is to put out; the wish tradition is shared by the three countries."),
  it("Aquí está la tarta; ¿quién quiere un trozo?", "Here's the cake; who wants a slice?", "Spain says «tarta» and «trozo»; Mexico «pastel» and «rebanada»; Argentina «torta» and «porción»."),
  it("¡Que lo pases muy bien en tu día!", "Have a lovely time on your day!", "A common wish; with ustedes it is «que lo pasen muy bien»."),
  it("Vamos a cantar el cumpleaños feliz antes de cortar la tarta.", "We'll sing happy birthday before cutting the cake.", "In Mexico the song «Las mañanitas» is traditional and often sung first; in Spain «Cumpleaños feliz» is the norm."),
  it("¡Que se muerda, que se muerda!", "Let them bite it!", "A Mexican tradition: the birthday person takes the first bite of the cake, and the guests chant «¡mordida!»; it is not typical of Spain or Argentina."),
  it("¿Vienes a mi fiesta el sábado? Empieza a las seis.", "Are you coming to my party on Saturday? It starts at six.", "In Argentina the vos form is «¿venís?»; the same invitation works everywhere."),
  it("¿Quieres que lleve algo? ¿Bebida, postre?", "Do you want me to bring something? Drinks, dessert?", "In Mexico «botana» (snacks) is also something guests might bring; in Argentina «algo para picar»."),
  it("Muchas gracias por venir, lo he pasado genial.", "Thank you so much for coming, I had a great time.", "«Lo he pasado» is the usual perfect in Spain; in Mexico and Argentina many people say «lo pasé genial».")
 ],
 "quiz": [
  qz("The Argentine word for birthday cake is usually…", ["torta", "pastel", "tarta", "bizcocho de boda"], "Argentina says «torta»; Mexico «pastel»; Spain «tarta»."),
  qz("«Apaga las velas» means…", ["Blow out the candles", "Light the candles", "Buy some candles", "Count the candles"], "Apagar is to put out."),
  qz("Which custom is typical of a Mexican birthday?", ["Biting the cake first", "Twelve grapes", "A mate round", "A cold sidewalk party"], "The first bite, with «¡mordida!»."),
  qz("«El cumple» is…", ["the short form of cumpleaños", "a kind of cake", "a gift", "the guest list"], "Cumple is the colloquial short form."),
  qz("Which sentence is a wish for the birthday person?", ["Que lo pases muy bien.", "Que te apaguen la luz.", "Que se vayan ya.", "Que no llegue tarde."], "«Que lo pases muy bien» is the friendly wish.")
 ]
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","Perdone, he perdido mi mochila. ¿Hay una oficina de objetos perdidos?","Excuse me, I've lost my backpack. Is there a lost property office?"),
 ("all","La dejé en el autobús hace una hora.","I left it on the bus an hour ago."),
 ("es","Es una mochila azul con una cremallera rota.","It's a blue backpack with a broken zip."),
 ("la","Es una mochila azul con el cierre roto.","It's a blue backpack with a broken zipper."),
 ("all","Dentro llevaba mi cartera y las llaves de casa.","Inside I had my wallet and my house keys."),
 ("all","¿Puede darme un número de teléfono para llamar?","Can you give me a phone number to call?"),
 ("es","Rellene este formulario con sus datos, por favor.","Please fill in this form with your details."),
 ("la","Llene este formulario con sus datos, por favor.","Please fill out this form with your details."),
 ("all","Si aparece, le avisaremos esta misma tarde.","If it turns up, we'll let you know this very afternoon."),
 ("es","Mi móvil se me ha caído en el metro.","I've dropped my mobile in the metro."),
 ("la","Se me cayó el celular en el subte.","I dropped my phone on the subway."),
 ("all","Muchas gracias por su ayuda, vendré mañana otra vez.","Thank you very much for your help, I'll come again tomorrow.")
]
dset = {"id": "lost-property", "title": "Lost property", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
rw('app/index.html', lambda s: s.replace('value="weekend-plans"> Weekend plans</label>\n', 'value="weekend-plans"> Weekend plans</label>\n        <label class="check"><input type="radio" name="listen-set" value="lost-property"> Lost property</label>\n', 1))

lesson = """,{ id: 'usage-doubts-20', title: '«Enseguida» or «en seguida»? «Aparte» or «a parte»?', body: '«Enseguida» means "right away": «Voy enseguida». The RAE prefers it as one word, though «en seguida» is also accepted for the same meaning. «Aparte» is one word when it means "aside", "separately" or "besides": «Esto va aparte», «Aparte de eso, todo bien». «A parte» is two words only when «parte» is a real noun after the preposition «a»: «Entregó las llaves a parte de los vecinos» (to some of the neighbours). It is rare, so when in doubt try «aparte» first. A quick test: if you can replace it with «inmediatamente» or «por separado», write one word.', examples: [
    { es: 'Ahora mismo no puedo, pero te llamo enseguida.', en: "I can't right now, but I'll call you right back." },
    { es: 'Ese tema lo tratamos aparte.', en: "We'll deal with that topic separately." },
    { es: 'Aparte de la lluvia, el viaje fue perfecto.', en: 'Apart from the rain, the trip was perfect.' }
  ], quiz: [
    { q: '«Espera un momento, ___ vuelvo.» Which is preferred?', options: ['enseguida', 'ensiguida', 'enceguida', 'enceguidad'], a: 0, why: 'Enseguida (one word) is the preferred spelling for "right away".' },
    { q: '«Esto lo pago ___.» (separately) Which?', options: ['aparte', 'a parte', 'a-parte', 'apparte'], a: 0, why: 'Separately is aparte, one word.' },
    { q: 'Which pair means "besides that"?', options: ['Aparte de eso', 'A parte de eso', 'Apartar de eso', 'Aparto de eso'], a: 0, why: '«Aparte de» is the standard form for "apart from".' }
  ] }
"""
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/grammar-lessons-3.js', les_ins)
rw('app/sw.js', lambda s: s.replace("anf-spanish-v71", "anf-spanish-v72", 1))
print("ok")
