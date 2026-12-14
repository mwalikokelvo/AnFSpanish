# Round 62: airport street pack, parcel dictation, usage-doubts-23.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "airport",
 "title": "At the airport — Spain, Mexico, Argentina",
 "intro": "Airport Spanish is much the same in all three countries, but a few words differ: the suitcase is «la maleta» in Spain and Argentina, «la maleta» or «la valija» in Argentina too, and «la maleta» in Mexico, while the flight card and the gate have their own vocabulary.",
 "items": [
  it("Buenos días, vengo a facturar una maleta.", "Good morning, I've come to check in a suitcase.", "«Facturar» is the standard verb for checking in luggage in all three countries."),
  it("¿Me da el pase de abordar, por favor? / ¿Me da la tarjeta de embarque, por favor?", "Could I have the boarding pass, please?", "Spain: «tarjeta de embarque». Mexico: «pase de abordar». Argentina: «tarjeta de embarque» or «pase de abordar»."),
  it("¿Por qué puerta sale el vuelo a Madrid?", "Which gate does the flight to Madrid leave from?", "«Puerta» is the gate everywhere; Argentina and Mexico also say «puerta de embarque»."),
  it("Perdone, mi maleta no ha llegado a la cinta.", "Excuse me, my suitcase hasn't arrived on the belt.", "Spain says «cinta»; Mexico «banda»; Argentina «cinta». Argentina also says «valija» for a suitcase."),
  it("El vuelo viene retrasado una hora.", "The flight is running an hour late.", "«Retrasado» is common in Spain; in Mexico and Argentina «demorado» is just as usual."),
  it("¿Tengo que pasar el portátil por el control?", "Do I have to put my laptop through the check?", "Spain: «portátil»; Mexico: «laptop» or «computadora portátil»; Argentina: «notebook» or «laptop»."),
  it("Solo llevo equipaje de mano.", "I'm only carrying hand luggage.", "«Equipaje de mano» is understood in all three; Argentina also says «bolso de mano»."),
  it("¿A qué hora empieza el embarque?", "What time does boarding start?", "«Embarque» is general; in Mexico «abordaje» is also heard for boarding."),
  it("Necesito cambiar mi asiento a uno de pasillo.", "I need to change my seat to an aisle one.", "«Asiento» is universal; «de pasillo» and «de ventana» work in all three."),
  it("Gracias, que tenga un buen viaje.", "Thank you, have a good trip.", "A polite everyday farewell with «usted»; «buen viaje» is the same in Spain, Mexico and Argentina.")
 ],
 "quiz": [
  qz("In Mexico, the boarding pass is often…", ["el pase de abordar", "la valija", "la cinta", "el pasillo"], "Pase de abordar is the common Mexican phrase."),
  qz("«Facturar una maleta» means…", ["to check in a suitcase", "to pay a bill", "to lose luggage", "to unpack"], "Facturar is the check-in verb for luggage."),
  qz("In Argentina a suitcase is also called…", ["una valija", "una cinta", "un pasillo", "una puerta"], "Valija is the Argentine word."),
  qz("«El vuelo viene retrasado» means…", ["the flight is late", "the flight is cancelled", "the flight is full", "the flight is early"], "Retrasado means delayed."),
  qz("«Equipaje de mano» is…", ["hand luggage", "a lost bag", "a suitcase handle", "a boarding pass"], "It is carry-on luggage.")
 ]
}
pack["intro"] = "Airport Spanish is much the same in all three countries, but some words change: «tarjeta de embarque» in Spain and «pase de abordar» in Mexico for the boarding pass, and «valija» as a common Argentine word for a suitcase (Spain and Mexico say «maleta»)."
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","Quisiera mandar este paquete a Barcelona.","I'd like to send this parcel to Barcelona."),
 ("all","¿Cuánto pesa? Tengo que ponerlo en la balanza.","How much does it weigh? I have to put it on the scale."),
 ("es","¿Lo quiere certificado o por correo ordinario?","Do you want it registered or by ordinary post?"),
 ("la","¿Lo querés certificado o por correo común?","Do you want it registered or by regular post?"),
 ("all","Rellene este formulario con la dirección completa.","Fill in this form with the full address."),
 ("all","¿Cuántos días tarda en llegar?","How many days does it take to arrive?"),
 ("es","Necesito un sello para esta carta.","I need a stamp for this letter."),
 ("la","Necesito una estampilla para esta carta.","I need a stamp for this letter."),
 ("all","¿Me puede dar un número de seguimiento?","Can you give me a tracking number?"),
 ("all","El paquete llegó roto y falta una caja.","The parcel arrived damaged and a box is missing."),
 ("all","Vengo a recoger una carta que no pude recibir.","I've come to collect a letter I couldn't receive."),
 ("all","Gracias, aquí tiene el recibo.","Thank you, here is the receipt.")
]
dset = {"id": "parcel", "title": "Sending a parcel", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
def radio(s):
    a = 'value="laundry"> Doing the laundry</label>\n'
    assert a in s
    return s.replace(a, a + '        <label class="check"><input type="radio" name="listen-set" value="parcel"> Sending a parcel</label>\n', 1)
rw('app/index.html', radio)

lesson = """,{ id: 'usage-doubts-23', title: '«Sin embargo», «sinfín» and «sin fin»', body: '«Sin embargo» ("however") is always written as two words: «Llovía; sin embargo, salimos». «Sinembargo» is a mistake. «Sinfín» in one word is a noun meaning "a great number": «un sinfín de problemas». When «sin fin» means "endless" and describes a thing, it stays in two words: «una cinta sin fin». A quick test: after «un», «un sinfín de» means "a huge number of"; after a noun, «sin fin» means "without end".', examples: [
    { es: 'Quería ir; sin embargo, no tenía tiempo.', en: 'I wanted to go; however, I had no time.' },
    { es: 'Me han contado un sinfín de historias.', en: 'They have told me an endless number of stories.' },
    { es: 'Es una cinta sin fin que da vueltas.', en: 'It is an endless belt that goes round.' }
  ], quiz: [
    { q: 'Which is correct for "however"?', options: ['sin embargo', 'sinembargo', 'sin en bargo', 'sinembago'], a: 0, why: 'Sin embargo is always two words.' },
    { q: '«Tengo un ___ de cosas que hacer.» (a huge number)', options: ['sinfín', 'sin fin de', 'sin-fin', 'sinfin de'], a: 0, why: 'Sinfín as a noun is one word, with the accent.' },
    { q: '«Una conversación ___» (endless, describing a noun)', options: ['sin fin', 'sinfín', 'sin-fín', 'singfin'], a: 0, why: 'As a description after a noun, sin fin is two words.' }
  ] }
"""
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/grammar-lessons-3.js', les_ins)
rw('app/sw.js', lambda s: s.replace("anf-spanish-v74", "anf-spanish-v75", 1))
rw('CHANGELOG.md', lambda s: s.replace("## Unreleased\n", """## Unreleased
- Usage-doubts lesson «Sin embargo», «sinfín» and «sin fin» (id usage-doubts-23, 3-question quiz). Original content in our own words from RAE DPD.
- Dictation set "Sending a parcel" (id parcel, 12 sentences, all/es/la tags, Listen radio added). Original content.
- Street pack "At the airport — Spain, Mexico, Argentina" (id airport, 10 items + 5-question quiz). Original content with regional notes (tarjeta de embarque / pase de abordar, valija).
""", 1))
print("ok")
