# Round 57: hairdresser street pack, renting-flat dictation, usage-doubts-18 tampoco/también.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "market-stalls",
 "title": "At the street market — Spain, Mexico, Argentina",
 "intro": "Street markets are loud, quick and friendly. The core phrases for asking prices and amounts are shared; the name of the market itself and of the 'bag' or 'a bit extra' changes by place.",
 "items": [
  it("¿A cuánto está el kilo de tomates?", "How much is a kilo of tomatoes?", "«¿A cuánto está…?» is the standard price question at stalls in all three countries."),
  it("Póngame medio kilo de manzanas, por favor.", "Give me half a kilo of apples, please.", "«Póngame» is the classic stall request in Spain; also understood in Mexico and Argentina."),
  it("Deme un kilo de naranjas.", "Give me a kilo of oranges.", "«Deme» is the polite imperative in all three; in Argentina among friends «dame» is common."),
  it("¿Me hace un precio si llevo más?", "Will you give me a price if I take more?", "Asking for a discount is normal in Mexican tianguis and Argentine ferias; less so in a Spanish mercado municipal."),
  it("¿Están maduros los aguacates / las paltas?", "Are the avocados ripe?", "«Aguacate» in Spain and Mexico; «palta» in Argentina."),
  it("¿Tiene bolsa o tengo que traer la mía?", "Do you have a bag or do I need to bring mine?", "«Bolsa» is the shared word; many Spanish and Mexican stalls expect you to bring your own."),
  it("¿Me lo puede pesar otra vez, por favor?", "Can you weigh it again, please?", "A polite, neutral request."),
  it("Está carísimo, déjemelo en cinco.", "It's very expensive, let me have it for five.", "Haggling is common in Mexican markets; the phrase «déjemelo en» is understood elsewhere."),
  it("¿Qué más le pongo? — Nada más, gracias.", "Anything else? — Nothing else, thanks.", "A standard exchange across the three countries."),
  it("¿Aceptan tarjeta o solo efectivo?", "Do you take cards or only cash?", "Many stalls are cash-only; the question works everywhere.")
 ],
 "quiz": [
  qz("In Argentina the avocado is usually called…", ["palta", "pera", "papa", "pelta"], "Argentina says palta."),
  qz("«¿A cuánto está el kilo?» asks…", ["the price per kilo", "the weight", "the time", "the origin"], "It is the price question."),
  qz("Which form is the polite 'give me' at a stall?", ["Deme", "Daba", "Dando", "Dé mí"], "Deme is the polite imperative with 'me'."),
  qz("A shop that takes only cash is…", ["solo efectivo", "solo tarjeta", "solo bolsa", "solo kilo"], "Efectivo = cash."),
  qz("«Póngame» is typically used when you…", ["order at a stall", "say goodbye", "ask the time", "give directions"], "It is the classic order verb.")
 ]
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","Hola, mucho gusto, me llamo Ana.","Hello, nice to meet you, my name is Ana."),
 ("es","Encantado de conocerte, yo soy Pablo.","Pleased to meet you, I'm Pablo."),
 ("la","¿De dónde sos? — Soy de Rosario.","Where are you from? — I'm from Rosario."),
 ("all","¿De dónde eres? — Soy de Guadalajara.","Where are you from? — I'm from Guadalajara."),
 ("all","¿A qué te dedicas? — Soy profesora.","What do you do? — I'm a teacher."),
 ("es","¿Y tú qué haces? Yo trabajo en una oficina.","And what do you do? I work in an office."),
 ("all","¿Hace mucho que vives aquí?","Have you lived here long?"),
 ("la","Hace dos años que vivo en Buenos Aires.","I've lived in Buenos Aires for two years."),
 ("all","Esta es mi amiga Laura, y este es su hermano.","This is my friend Laura, and this is her brother."),
 ("es","Perdona, no he oído tu nombre.","Sorry, I didn't catch your name."),
 ("la","Encantada, nos vemos pronto.","Pleased to meet you, see you soon."),
 ("all","Fue un placer conocerte, hasta pronto.","It was a pleasure to meet you, see you soon."),
]
dset = {"id": "introductions", "title": "Meeting new people", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
rw('app/index.html', lambda s: s.replace('value="park-walk"> A walk in the park</label>\n', 'value="park-walk"> A walk in the park</label>\n        <label class="check"><input type="radio" name="listen-set" value="introductions"> Meeting new people</label>\n', 1))

lesson = """,{ id: 'usage-doubts-18', title: '«Tampoco» or «tan poco»? «También» or «tan bien»?', body: '«Tampoco» and «también» are single adverbs: «también» means "also" and «tampoco» means "neither, not either": «Yo también voy», «Yo tampoco voy». Written as two words, «tan poco» and «tan bien» are just «tan» (so) plus an adverb: «Duerme tan poco que está agotado», «Canta tan bien que todos aplauden». A quick test: if you can replace it with «muy» or «tan» plus an adjective-like word, write two words; if it means "also" or "neither", write one. The same rules hold in Spain, Mexico and Argentina.', examples: [
    { es: 'Yo tampoco he visto la película.', en: 'I have not seen the film either.' },
    { es: 'Ella también habla italiano.', en: 'She also speaks Italian.' },
    { es: 'Cocina tan bien que abrió un restaurante.', en: 'She cooks so well that she opened a restaurant.' }
  ], quiz: [
    { q: '«No me gusta el café y a ti ___.» Which?', options: ['tampoco', 'tan poco', 'también', 'tan bien'], a: 0, why: 'Neither, not either: one word, tampoco.' },
    { q: '«Corre ___ rápido que nadie lo alcanza.» Which?', options: ['tan', 'tampoco', 'también', 'tan bien'], a: 0, why: 'Tan before an adjective or adverb, in two words when it is "so".' },
    { q: '«Ella canta ___ que parece una profesional.» Which?', options: ['tan bien', 'también', 'tampoco', 'tan poco'], a: 0, why: '"So well": tan bien in two words.' }
  ] }
"""
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/grammar-lessons-3.js', les_ins)
rw('app/sw.js', lambda s: s.replace("anf-spanish-v69", "anf-spanish-v70", 1))
print("ok")
