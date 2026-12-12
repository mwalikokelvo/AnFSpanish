# Round 45: street pack 29 (gym), dictation set supermarket, usage-doubts lesson 14 (a bordo / abordo).
import json, re, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)

def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "gym",
 "title": "At the gym — Spain, Mexico, Argentina",
 "intro": "Joining a gym means asking about fees, classes and the changing room. The basics are shared, but the sign-up fee, the monthly payment and the locker each have a different everyday word depending on the country.",
 "items": [
  it("¿Cuánto cuesta apuntarse al gimnasio? / ¿Cuánto cuesta inscribirse?", "How much does it cost to join the gym?", "Spain: «apuntarse». Mexico: «inscribirse». In Argentina you will hear «anotarse» and «inscribirse»."),
  it("¿Cuánto es la cuota mensual? / ¿Cuánto es la mensualidad?", "How much is the monthly fee?", "«Cuota» is the usual word in Spain and Argentina; in Mexico people more often say «la mensualidad»."),
  it("¿Hay que pagar matrícula?", "Is there a sign-up fee?", "In Spain «la matrícula» is a one-off payment when you join. In Mexico the same idea is often «la inscripción»."),
  it("¿Puedo hacer una clase de prueba?", "Can I try a class?", "A trial class, often free, is a good way to see the place. Understood in all three countries."),
  it("¿A qué hora abren por la mañana?", "What time do you open in the morning?", "Opening times change a lot, so ask before you plan your week."),
  it("¿Dónde están los vestuarios? / ¿Dónde están los vestidores?", "Where are the changing rooms?", "Spain and Argentina: «los vestuarios». Mexico: «los vestidores»."),
  it("¿Hay taquillas? / ¿Hay casilleros?", "Are there lockers?", "Spain: «la taquilla». Mexico and Argentina: «el casillero»; in Mexico «el locker» is also common."),
  it("¿Tengo que traer candado?", "Do I have to bring a padlock?", "Many gyms expect you to bring your own «candado». The question is natural everywhere."),
  it("¿Qué clases hay por la tarde?", "What classes do you have in the afternoon?", "Typical answers: «spinning», «pilates», «yoga». Those names are the same in all three countries."),
  it("¿Puedo darme de baja cuando quiera? / ¿Puedo cancelar cuando quiera?", "Can I cancel whenever I want?", "«Darse de baja» is to cancel a membership in Spain and Argentina. In Mexico «cancelar la membresía» is the everyday phrase."),
 ],
 "quiz": [
  qz("In Mexico, the changing rooms at a gym are often called…", ["los vestidores", "las taquillas", "los candados", "las cuotas"], "Mexico says vestidores; Spain and Argentina say vestuarios."),
  qz("In Spain, a gym locker is usually…", ["una taquilla", "un candado", "una matrícula", "un vestidor"], "Taquilla in Spain; casillero in Mexico and Argentina."),
  qz("In Mexico, the monthly payment at a gym is often called…", ["la mensualidad", "la taquilla", "el casillero", "la baja"], "Spain and Argentina say la cuota; Mexico often says la mensualidad."),
  qz("«¿Puedo hacer una clase de prueba?» asks about…", ["trying a class first", "buying a locker", "a medical test", "closing time"], "A clase de prueba is a trial class."),
  qz("«¿Puedo darme de baja cuando quiera?» means…", ["Can I cancel whenever I want?", "Can I come whenever I want?", "Can I pay later?", "Can I bring a friend?"], "Darse de baja is to cancel a membership."),
 ],
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n  ]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","¿Dónde están los yogures?","Where are the yoghurts?"),
 ("all","Necesito una docena de huevos y un litro de leche.","I need a dozen eggs and a litre of milk."),
 ("all","¿Esta oferta es solo para hoy?","Is this offer only for today?"),
 ("es","Cojo un carro y empiezo por la fruta.","I take a trolley and start with the fruit."),
 ("la","Agarro las bolsas y empiezo por la verdura.","I grab the bags and start with the vegetables."),
 ("all","Estos tomates no están muy maduros.","These tomatoes are not very ripe."),
 ("all","¿Hay mucha cola en las cajas?","Is there a long queue at the checkouts?"),
 ("all","¿Puedo pagar con tarjeta?","Can I pay by card?"),
 ("all","Me quedo con el recibo, gracias.","I will keep the receipt, thanks."),
 ("all","¿Tiene cambio de cincuenta?","Do you have change for fifty?"),
 ("es","Me he dejado la lista de la compra en casa.","I've left the shopping list at home."),
 ("la","Se me olvidó la lista del súper en la casa.","I forgot the supermarket list at home."),
]
dset = {"id": "supermarket", "title": "At the supermarket", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)

rw('app/index.html', lambda s: s.replace('value="library"> At the library</label>\n', 'value="library"> At the library</label>\n        <label class="check"><input type="radio" name="listen-set" value="supermarket"> At the supermarket</label>\n', 1))

lesson = {"id": "usage-doubts-14", "title": "«A bordo» or «abordo»? Two words or one",
 "body": "On a ship, a plane or a train, you are «a bordo»: two words, a preposition and a noun. «Bienvenidos a bordo» is what the crew says, and «Los pasajeros ya están a bordo» tells you everyone has got on. «Abordo» written as one word is something else: it is the yo form of the verb abordar, which means to board a vehicle, to approach someone, or to tackle a subject. «Abordo el tren en Atocha» means I get on the train at Atocha, and «Hoy abordo el tema del presupuesto» means today I deal with the budget. The easy test is to try replacing the word with another noun phrase: if «en el barco» or «dentro del avión» fits, write «a bordo»; if you can swap in another verb form such as «abordamos» or «aborda», write «abordo». The two-word form often continues with «de»: «a bordo de un autobús», «a bordo del avión». The same advice holds in Spain, Mexico and Argentina. This lesson follows the recommendation published by FundéuRAE on 4 December 2026, explained in our own words.",
 "examples": [
  {"es": "Ya estamos a bordo y el avión sale en diez minutos.", "en": "We are on board now and the plane leaves in ten minutes."},
  {"es": "Cada mañana abordo el metro en la última parada.", "en": "Every morning I get on the metro at the last stop."},
  {"es": "El capitán da la bienvenida a los pasajeros a bordo.", "en": "The captain welcomes the passengers on board."},
  {"es": "Mañana abordo el problema con mi jefa.", "en": "Tomorrow I tackle the problem with my boss."}],
 "quiz": [
  {"q": "Which sentence is correct?", "options": ["Los turistas ya están a bordo del barco.", "Los turistas ya están abordo del barco.", "Los turistas ya están a bordos del barco.", "Los turistas ya están en abordo del barco."], "a": 0, "why": "On board is written as two words: a bordo."},
  {"q": "«Abordo» in one word is…", "options": ["the yo form of abordar", "a noun meaning ship", "the plural of bordo", "a Latin American spelling of a bordo"], "a": 0, "why": "Abordo comes from the verb abordar, as in yo abordo."},
  {"q": "Which sentence is correct?", "options": ["Abordo el autobús en la plaza.", "A bordo el autobús en la plaza.", "Aborde el autobús en la plaza todos los días.", "Abordo de el autobús en la plaza."], "a": 0, "why": "Here you need a verb (I get on the bus), so abordo is right."},
  {"q": "«Bienvenidos ___ del tren» — what completes it?", "options": ["a bordo", "abordo", "a bordos", "en bordo"], "a": 0, "why": "The preposition phrase a bordo de goes before the vehicle."},
  {"q": "«Hoy abordo un tema difícil» means…", "options": ["Today I tackle a difficult subject", "Today I am on board a difficult subject", "Today a difficult subject is on board", "It is not correct Spanish"], "a": 0, "why": "Abordar also means to deal with a subject."}]}
def les_ins(s):
    j = json.dumps(lesson, ensure_ascii=False)
    i = s.rindex('\n];')
    return s[:i] + '\n  ,' + j + s[i:]
rw('app/data/grammar-lessons-3.js', les_ins)

rw('app/app.js', lambda s: s.replace("Usage Doubts', lessons: 13,", "Usage Doubts', lessons: 14,", 1))
rw('app/sw.js', lambda s: s.replace('anf-spanish-v49', 'anf-spanish-v50'))
