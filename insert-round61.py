# Round 61: optician street pack, laundry dictation, usage-doubts-22.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "optician",
 "title": "At the optician — Spain, Mexico, Argentina",
 "intro": "Whether you need new glasses or a quick repair, the shop is «la óptica» in all three countries. The frames and lenses have different everyday names: «gafas» in Spain, «lentes» in Mexico, «anteojos» in Argentina.",
 "items": [
  it("Buenas, quería revisarme la vista.", "Hello, I'd like to get my eyes tested.", "«Revisar la vista» is understood everywhere; «examen de la vista» is also common in Mexico and Argentina."),
  it("Se me han roto las gafas; ¿pueden arreglarlas?", "My glasses have broken; can you fix them?", "Spain says «gafas»; Mexico «lentes» (se me rompieron los lentes); Argentina «anteojos» (se me rompieron los anteojos)."),
  it("Veo borroso de lejos, sobre todo por la noche.", "Things look blurry far away, especially at night.", "«De lejos» and «de cerca» are the same everywhere."),
  it("¿Cuánto cuestan estos marcos?", "How much are these frames?", "«Montura» is the usual word in Spain; «armazón» in Mexico; «marco» or «armazón» in Argentina."),
  it("Quiero cristales con filtro para la pantalla.", "I want lenses with a screen filter.", "Spain says «cristales» (or «lentes»); Mexico «micas» or «cristales»; Argentina «cristales»."),
  it("¿Tienen lentillas desechables?", "Do you have disposable contact lenses?", "Spain «lentillas»; Mexico «lentes de contacto»; Argentina «lentes de contacto»."),
  it("¿Cuánto tardan en tenerlas listas?", "How long until they're ready?", "A natural question everywhere; answers are usually in days."),
  it("Necesito una graduación nueva; la de antes ya no me sirve.", "I need a new prescription; the old one no longer works for me.", "«Graduación» is common in Spain and Mexico; in Argentina «la receta» or «la graduación»."),
  it("¿Puedo pagar con tarjeta o en efectivo?", "Can I pay by card or in cash?", "«Efectivo» is the normal word for cash in all three countries."),
  it("Perfecto, vengo a recogerlas el jueves.", "Perfect, I'll come and pick them up on Thursday.", "«Recoger» is fine in Spain; in Mexico some people prefer «pasar por ellas», a gentler everyday phrase.")
 ],
 "quiz": [
  qz("In Argentina, glasses are often called…", ["anteojos", "gafas de sol only", "lentillas", "cristales de sol"], "Anteojos is the everyday Argentine word."),
  qz("«Las lentillas» in Spain are…", ["contact lenses", "frames", "sunglasses", "eye drops"], "Lentillas are contact lenses; Latin America says lentes de contacto."),
  qz("«Veo borroso» means…", ["I see blurry", "I see red", "I see double glass", "I see far away well"], "Borroso means blurry."),
  qz("The glasses frame in Mexico is often…", ["el armazón", "la receta", "la lentilla", "el cristal"], "Armazón is the common Mexican word for frame."),
  qz("«Graduación» refers to…", ["the lens prescription", "the price", "the colour", "the shop hours"], "It is the strength of your lenses.")
 ]
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","¿Dónde pongo la ropa sucia?","Where do I put the dirty clothes?"),
 ("all","Primero hay que separar lo blanco de lo de color.","First we have to separate the whites from the coloured things."),
 ("es","Echa el detergente en la lavadora, por favor.","Put the detergent in the washing machine, please."),
 ("la","Poné el jabón en el lavarropas, por favor.","Put the soap in the washing machine, please."),
 ("all","Este jersey se lava a mano con agua fría.","This sweater is hand-washed in cold water."),
 ("all","¿Cuánto dura el programa de lavado?","How long does the wash cycle last?"),
 ("es","Voy a tender la ropa en la terraza.","I'm going to hang the clothes out on the terrace."),
 ("la","Voy a colgar la ropa en el patio.","I'm going to hang the clothes out in the yard."),
 ("all","Con este sol se seca en una hora.","In this sun it dries in an hour."),
 ("all","Hay que planchar las camisas antes del lunes.","The shirts need ironing before Monday."),
 ("all","Me falta una media; se habrá perdido en la lavadora.","I'm missing a sock; it must have got lost in the machine."),
 ("all","Guarda la ropa limpia en el armario.","Put the clean clothes away in the wardrobe.")
]
dset = {"id": "laundry", "title": "Doing the laundry", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
def radio(s):
    a = 'value="cooking-home"> Cooking dinner at home</label>\n'
    assert a in s
    return s.replace(a, a + '        <label class="check"><input type="radio" name="listen-set" value="laundry"> Doing the laundry</label>\n', 1)
rw('app/index.html', radio)

lesson = """,{ id: 'usage-doubts-22', title: '«Asimismo», «así mismo» or «a sí mismo»?', body: '«Asimismo» in one word works like "also" or "likewise": «Compró pan y, asimismo, leche». The RAE treats «así mismo» (two words) as an accepted variant with the same meaning, but the one-word form is the one to prefer. «A sí mismo» is something else entirely: «a» plus the reflexive «sí mismo», meaning "to oneself": «Se habla a sí mismo cuando está nervioso». A quick test: if you can swap it for «también», write «asimismo»; if it points back at the subject ("himself, herself"), write «a sí mismo» in three words.', examples: [
    { es: 'Revisaron el motor y, asimismo, los frenos.', en: 'They checked the engine and, likewise, the brakes.' },
    { es: 'Es importante ser amable, y asimismo ser puntual.', en: 'It is important to be kind, and also to be on time.' },
    { es: 'Mi abuelo se hablaba a sí mismo mientras cocinaba.', en: 'My grandfather talked to himself while cooking.' }
  ], quiz: [
    { q: '«Trajo fruta y, ___, pan.» (also) Which is preferred?', options: ['asimismo', 'a si mismo', 'asi mismo', 'asímismo'], a: 0, why: 'Asimismo (one word) is the preferred form for "also".' },
    { q: '«Se miró ___ en el espejo.» (at himself) Which?', options: ['a sí mismo', 'asimismo', 'así mismo', 'a si mismo'], a: 0, why: 'A sí mismo is preposition plus reflexive, with the accent on «sí».' },
    { q: 'Which can you replace with «también»?', options: ['asimismo', 'a sí mismo', 'sí mismo', 'a mismo'], a: 0, why: 'Asimismo means also; a sí mismo does not.' }
  ] }
"""
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/grammar-lessons-3.js', les_ins)
rw('app/sw.js', lambda s: s.replace("anf-spanish-v73", "anf-spanish-v74", 1))
print("ok")
