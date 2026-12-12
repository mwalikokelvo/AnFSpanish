# Round 47: street pack car-rental, dictation set petrol-station, usage-doubts lesson asimismo.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "car-rental",
 "title": "Renting a car — Spain, Mexico, Argentina",
 "intro": "Renting a car means a few fixed questions: which car, for how long, with what insurance and with how much fuel. The car itself, the driving licence and the toll booth change name from one country to the next.",
 "items": [
  it("Quiero alquilar un coche para tres días. / Quiero rentar un auto para tres días.", "I want to rent a car for three days.", "Spain: «alquilar un coche». Mexico: «rentar» is the everyday verb, and «carro» or «auto» both work. Argentina: «alquilar un auto»."),
  it("¿Tienen algo automático? / ¿Tienen uno automático?", "Do you have an automatic?", "Manual cars are the norm in Spain and Argentina, so asking for «un automático» matters. In Mexico automatics are easier to find."),
  it("¿Me pide el carnet de conducir? / ¿Me pide la licencia de manejar?", "Do you need my driving licence?", "Spain: «el carné (carnet) de conducir». Mexico: «la licencia de manejar». Argentina: «el carnet» or «la licencia de conducir»."),
  it("¿El seguro cubre todo? / ¿Es seguro de cobertura amplia?", "Does the insurance cover everything?", "Spain and Argentina: «seguro a todo riesgo». Mexico: «cobertura amplia» is the phrase you will see on a rental contract."),
  it("¿El kilometraje es ilimitado?", "Is the mileage unlimited?", "Understood everywhere. Spanish rental offices count in kilómetros, not miles."),
  it("¿Cuánto es la fianza? / ¿Cuánto es el depósito en garantía?", "How much is the deposit?", "Spain: «la fianza». Mexico: «el depósito en garantía». In Argentina «el depósito» or «la garantía»."),
  it("¿Tengo que devolverlo con el depósito lleno? / ¿Lo devuelvo con el tanque lleno?", "Do I have to return it with a full tank?", "Spain: «el depósito» of fuel. Mexico and Argentina: «el tanque». A full tank on return is a common rule."),
  it("¿Hay que pagar peaje en esta autopista? / ¿Hay caseta en esta carretera?", "Is there a toll on this motorway?", "Spain and Argentina: «el peaje». Mexico: «la caseta», and the toll roads are «autopistas de cuota»."),
  it("El coche ya tiene un golpe en la puerta. / El carro ya tiene un golpe en la puerta.", "The car already has a dent in the door.", "Point out any damage before you leave and ask them to note it down. «Un golpe» or «un rayón» (scratch) are understood in all three countries."),
  it("¿Dónde tengo que dejar las llaves? / ¿Dónde dejo las llaves?", "Where do I leave the keys?", "Useful for an early return when the office is closed."),
 ],
 "quiz": [
  qz("In Mexico, a driving licence is usually called…", ["la licencia de manejar", "la fianza", "el peaje", "el depósito"], "Spain says carnet de conducir; Mexico says licencia de manejar."),
  qz("The toll booth on a Mexican toll road is called…", ["la caseta", "la taquilla", "el carnet", "el tanque"], "Mexico: caseta. Spain and Argentina: peaje."),
  qz("In Spain, the deposit you pay when renting a car is often…", ["la fianza", "la caseta", "la licencia", "el golpe"], "Fianza in Spain; depósito en garantía in Mexico."),
  qz("«¿Lo devuelvo con el tanque lleno?» asks about…", ["returning it with full fuel", "paying a toll", "insurance cover", "the driving licence"], "El tanque lleno is a full tank."),
  qz("A car with no manual gearbox is…", ["un automático", "un golpe", "una fianza", "un peaje"], "Un automático is an automatic car."),
 ],
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n  ]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","Buenas tardes, quisiera llenar el depósito.","Good afternoon, I would like to fill the tank."),
 ("es","¿Me pone treinta euros de gasolina sin plomo?","Can you put in thirty euros of unleaded petrol?"),
 ("la","Cargame quinientos pesos de nafta, por favor.","Put in five hundred pesos of petrol, please."),
 ("la","Lléneme el tanque con magna, por favor.","Fill the tank with regular, please."),
 ("all","¿Puede revisar la presión de las llantas?","Can you check the tyre pressure?"),
 ("es","¿Me mira el aceite y el agua, por favor?","Can you check the oil and the water, please?"),
 ("all","El coche gasta mucho en carretera.","The car uses a lot of fuel on the motorway."),
 ("all","¿Tiene un baño que pueda usar?","Do you have a toilet I can use?"),
 ("la","¿Puedo pagar con tarjeta o solo en efectivo?","Can I pay by card or only in cash?"),
 ("es","¿Dónde está el surtidor de diésel?","Where is the diesel pump?"),
 ("all","Necesito un recibo, por favor.","I need a receipt, please."),
 ("all","Gracias, ya puedo seguir el viaje.","Thanks, I can carry on with my trip now."),
]
dset = {"id": "petrol-station", "title": "At the petrol station", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
rw('app/index.html', lambda s: s.replace('value="library"> At the library</label>\n', 'value="library"> At the library</label>\n        <label class="check"><input type="radio" name="listen-set" value="petrol-station"> At the petrol station</label>\n', 1))

lesson = '''  ,{
    id: 'asimismo',
    title: "«Asimismo», «así mismo» and «a sí mismo»",
    body: "Three spellings sound almost the same, but they do different jobs. «Asimismo» in one word is an adverb meaning also or likewise: «Se subió el precio del billete; asimismo, cambiaron los horarios». The Diccionario panhispánico de dudas also accepts «así mismo» in two words with that meaning, although the one-word form is preferred. «Así mismo» in two words can also mean in this very way, with «mismo» stressing «así»: «Hazlo así mismo, como te enseñé». «A sí mismo» (three words) is the reflexive: to oneself, with «a» and «sí» marking the same person as the subject: «Se habla a sí mismo en el coche». A quick test: if you can replace it with «también», write «asimismo»; if you can replace it with «a él mismo» or «a ella misma», write «a sí mismo». The same advice holds in Spain, Mexico and Argentina. This lesson is explained in our own words from the dictionary's guidance.",
    examples: [
      { es: "El museo abre los lunes; asimismo, ofrece visitas guiadas.", en: "The museum opens on Mondays; it also offers guided tours." },
      { es: "Hazlo así mismo, tal como te lo mostré.", en: "Do it just like this, the way I showed you." },
      { es: "Mi abuela se cuida a sí misma desde hace años.", en: "My grandmother has looked after herself for years." },
      { es: "Compró pan y asimismo un poco de queso.", en: "He bought bread and also a little cheese." }
    ],
    quiz: [
      { q: "Which word means «also» and is preferred in one word?", o: ["asimismo", "a sí mismo", "así mismo siempre", "a simismo"], a: 0, w: "Asimismo is the preferred one-word adverb for also." },
      { q: "«Se habla ___ en el espejo.» Which fits?", o: ["a sí mismo", "asimismo", "a simismo", "así mismos"], a: 0, w: "A sí mismo is reflexive: the same person speaks and is spoken to." },
      { q: "«Hazlo ___ y saldrá bien», meaning in this very way.", o: ["así mismo", "a sí mismo", "asimismos", "a si mismo"], a: 0, w: "Así mismo (two words) can stress «así» in the sense in this very way." }
    ]
  }
'''
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/usage-doubts.js', les_ins)
