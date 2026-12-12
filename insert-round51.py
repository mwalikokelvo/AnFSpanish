# Round 51: street pack neighbours, dictation set at the vet, usage-doubts lesson demas / de mas.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "neighbours",
 "title": "Neighbours and the building — Spain, Mexico, Argentina",
 "intro": "Living in a block of flats means short, polite exchanges on the stairs and in the lift: greetings, noise, parcels and the shared bills. The words for the residents' meeting and the building fee change from country to country.",
 "items": [
  it("Buenas tardes, soy el nuevo vecino del tercero.", "Good afternoon, I'm the new neighbour on the third floor.", "«Vecino» is the neighbour in all three countries. In Spain «del tercero» (third floor up) is very common; in Mexico and Argentina you also hear «del tercer piso»."),
  it("Perdone, ¿podría bajar un poco la música? Mañana madrugo.", "Excuse me, could you turn the music down a little? I get up early tomorrow.", "A polite request with the conditional «podría». «Madrugar» is to get up early, used everywhere."),
  it("¿Sabe si hay reunión de vecinos este mes?", "Do you know whether there is a residents' meeting this month?", "Spain: «la junta de vecinos» or «la comunidad». Mexico: «la junta de condóminos» or «de vecinos». Argentina: «la reunión de consorcio»."),
  it("¿Cuánto es la cuota de la comunidad? / ¿Cuánto son las expensas?", "How much is the building fee?", "Spain: «la comunidad» or «la cuota de comunidad». Mexico: «la cuota de mantenimiento». Argentina: «las expensas» (monthly)."),
  it("Se ha estropeado el ascensor otra vez.", "The lift has broken down again.", "«El ascensor» is the lift in Spain and Argentina and is understood in Mexico, where «el elevador» is also common."),
  it("¿Puede abrirme el portal? Se me han olvidado las llaves. / ¿Me abre la puerta? Se me olvidaron las llaves.", "Can you open the street door for me? I've forgotten my keys.", "Spain: «el portal». Mexico: «el portón» or «la entrada». Argentina: «la puerta de calle»; the intercom is «el portero eléctrico»."),
  it("Le han dejado un paquete a usted en portería.", "A parcel has been left for you at the front desk.", "A concierge desk is «la portería» in Spain and Argentina (where the doorman is «el encargado»); in Mexico «la caseta» or «la recepción»."),
  it("Se oye mucho ruido del piso de arriba por las noches.", "There is a lot of noise from the flat upstairs at night.", "«El piso» is a flat in Spain; Mexico and Argentina say «el departamento». «De arriba» (upstairs) is the same everywhere."),
  it("¿Le importa si dejo la bici en el trastero? / ¿Le molesta si dejo la bici en la bodega?", "Do you mind if I leave my bike in the storeroom?", "Spain: «el trastero». Mexico and Argentina: «la bodega» (Argentina also «la baulera»)."),
  it("Que tengan un buen fin de semana, hasta luego.", "Have a good weekend, see you later.", "A friendly sign-off on the stairs. Everywhere it is common to greet neighbours, even people you do not know well."),
 ],
 "quiz": [
  qz("In Argentina, the monthly building fee is usually called…", ["las expensas", "la comunidad", "el portal", "la bodega"], "Argentina: expensas. Spain: la comunidad. Mexico: cuota de mantenimiento."),
  qz("The street door of a block in Spain is…", ["el portal", "el trastero", "la reunión", "el vecino"], "In Spain el portal is the building's main entrance."),
  qz("A storeroom for bikes in Mexico is typically…", ["la bodega", "el portal", "la expensa", "el madrugón"], "Mexico and Argentina: bodega. Spain: trastero."),
  qz("«¿Podría bajar un poco la música?» is…", ["a polite request", "an order", "a thank you", "a greeting"], "The conditional podría makes it polite."),
  qz("«Madrugar» means…", ["to get up early", "to make noise", "to knock", "to move house"], "Madrugar = to get up early."),
 ],
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n  ]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","Buenos días, tengo cita para mi perro a las cinco.","Good morning, I have an appointment for my dog at five."),
 ("all","Mi gato no quiere comer desde ayer.","My cat has not wanted to eat since yesterday."),
 ("es","¿Tiene que ponerle alguna vacuna este año?","Does he need any vaccine this year?"),
 ("la","¿Le toca la vacuna contra la rabia este año?","Is he due for the rabies vaccine this year?"),
 ("all","Se ha hecho daño en la pata esta mañana.","He hurt his paw this morning."),
 ("es","¿Le tengo que dar las pastillas con la comida?","Do I have to give him the tablets with his food?"),
 ("la","¿Se las doy con la comida o con el estómago vacío?","Do I give them to him with food or on an empty stomach?"),
 ("all","¿Cuántas veces al día debo darle la medicina?","How many times a day should I give him the medicine?"),
 ("all","Tiene el pelo muy seco y se rasca mucho.","His coat is very dry and he scratches a lot."),
 ("la","Quiero esterilizarla; ¿cuánto sale la operación?","I want to have her spayed; how much is the operation?"),
 ("es","¿Le puede poner el microchip hoy mismo?","Can you put the microchip in today?"),
 ("all","Muchas gracias, doctor, volveré en una semana.","Thank you very much, doctor, I'll come back in a week."),
]
dset = {"id": "vet-visit", "title": "At the vet", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
rw('app/index.html', lambda s: s.replace('value="home-repairs"> Home repairs: plumber and electrician</label>\n', 'value="home-repairs"> Home repairs: plumber and electrician</label>\n        <label class="check"><input type="radio" name="listen-set" value="vet-visit"> At the vet</label>\n', 1))

lesson = '''  ,{
    id: 'demas',
    title: "«Demás» or «de más»?",
    body: "Written as one word, «demás» means the rest, the others: «Los demás llegarán luego», «y demás cosas» and «lo demás». It is almost always found with an article («los demás», «las demás», «lo demás») or in the phrases «por lo demás» (apart from that) and «y demás» (and so on). Written as two words, «de más» means in excess, too much or extra: «Me han cobrado de más», «Hay comida de más», «No he dicho nada de más». A quick test: if you can swap it for «el resto», write demás; if you can swap it for «en exceso» or «de sobra», write de más. The same holds in Spain, Mexico and Argentina.",
    examples: [
      { es: "Los demás ya se han ido a casa.", en: "The others have already gone home." },
      { es: "Por lo demás, el viaje fue muy tranquilo.", en: "Apart from that, the trip was very quiet." },
      { es: "En la tienda me cobraron cinco euros de más.", en: "At the shop they charged me five euros too much." },
      { es: "Creo que he comprado pan de más.", en: "I think I have bought too much bread." }
    ],
    quiz: [
      { q: "«Me han cobrado ___» (too much). Which?", o: ["de más", "demás", "de mas", "démas"], a: 0, w: "Two words: de más means in excess." },
      { q: "«Los ___ ya se han ido» (the others). Which?", o: ["demás", "de más", "de mas", "dé más"], a: 0, w: "One word: los demás means the others." },
      { q: "Quick test: can you swap it for «el resto»?", o: ["Then write demás", "Then write de más", "Then write de mas", "Then add an accent to de"], a: 0, w: "If el resto fits, it is the one-word demás." }
    ]
  }
'''
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/usage-doubts.js', les_ins)
rw('app/sw.js', lambda s: s.replace('anf-spanish-v57', 'anf-spanish-v58'))
