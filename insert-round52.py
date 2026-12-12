# Round 52: street pack dentist, dictation set bakery, usage-doubts lesson conque.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "dentist-visit",
 "title": "At the dentist — Spain, Mexico, Argentina",
 "intro": "A dental visit mixes booking, describing pain and following instructions. Most words are shared; what changes is how you book, how you ask about cost and what a filling or a check-up is called.",
 "items": [
  it("Quería pedir cita para una revisión. / Quisiera agendar una cita para una revisión.", "I'd like to book an appointment for a check-up.", "«Pedir cita» is the usual phrase in Spain and Argentina («sacar turno» in Argentina). Mexico prefers «agendar una cita» or «hacer una cita»."),
  it("Me duele una muela desde hace dos días.", "I've had a toothache for two days.", "«Muela» is a molar and is the everyday word for a sore tooth; «diente» is a front tooth. The same in all three countries."),
  it("Creo que se me ha caído un empaste. / Creo que se me cayó una resina.", "I think a filling has come out.", "Spain: «empaste». Mexico: «resina» or «amalgama»; Argentina: «arreglo» or «empaste»."),
  it("¿Me va a tener que poner anestesia?", "Will you have to give me an anaesthetic?", "«Anestesia» is the standard word everywhere; «la inyección» is also understood."),
  it("¿Cuánto me va a costar el tratamiento? / ¿Cuánto sale el tratamiento?", "How much will the treatment cost?", "«Costar» is neutral. «Salir» for price is very common in Argentina and also heard in Spain."),
  it("¿Trabajan con mi seguro? / ¿Trabajan con mi obra social?", "Do you work with my insurance?", "Argentina: «la obra social» or «la prepaga». Spain: «el seguro» or «la mutua». Mexico: «el seguro»."),
  it("Abra bien la boca y no cierre hasta que le diga.", "Open wide and don't close until I tell you.", "The dentist uses «usted». «Abrir bien la boca» is a standard instruction in all three countries."),
  it("Tengo la encía inflamada y me sangra al cepillarme.", "My gum is swollen and bleeds when I brush.", "«Encía» is gum. «Cepillarse los dientes» (all) and «lavarse los dientes» (very common in Mexico and Argentina)."),
  it("Le recomiendo usar hilo dental todos los días.", "I recommend you use dental floss every day.", "«Hilo dental» is the standard term; «seda dental» is also heard in Mexico."),
  it("No coma nada durante dos horas, hasta que pase la anestesia.", "Don't eat anything for two hours, until the anaesthetic wears off.", "«Pasar el efecto» or «pasar la anestesia» is the natural way to say it wears off."),
 ],
 "quiz": [
  qz("A filling is «un empaste» in…", ["Spain", "Mexico only", "nowhere", "only Peru"], "Spain: empaste. Mexico often says resina."),
  qz("«Sacar turno» is how you book in…", ["Argentina", "Spain only", "never", "only on the phone"], "Argentina: sacar turno. Spain: pedir cita."),
  qz("Which word is the gum?", ["la encía", "la muela", "el hilo", "el empaste"], "Encía = gum."),
  qz("«Hilo dental» is…", ["dental floss", "a toothbrush", "toothpaste", "a filling"], "Hilo dental = dental floss."),
  qz("In Argentina, health cover through an employer is often…", ["la obra social", "la comunidad", "la expensa", "la bodega"], "Obra social (or prepaga) is the Argentine term."),
 ],
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n  ]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","Buenos días, ¿me pone una barra de pan, por favor?","Good morning, could I have a loaf of bread, please?"),
 ("es","¿Tiene pan integral recién hecho?","Do you have freshly baked wholemeal bread?"),
 ("la","¿Tenés pan integral recién horneado?","Do you have freshly baked wholemeal bread?"),
 ("all","Quiero medio kilo de pan y algo dulce para el desayuno.","I want half a kilo of bread and something sweet for breakfast."),
 ("es","Póngame tres napolitanas y un cruasán.","Give me three chocolate pastries and a croissant."),
 ("la","Dame media docena de medialunas, por favor.","Give me half a dozen croissants, please."),
 ("all","¿Queda alguna tarta para ocho personas?","Is there any cake left for eight people?"),
 ("la","Quiero encargar un pastel para el sábado.","I want to order a cake for Saturday."),
 ("all","¿Lleva frutos secos? Mi hija es alérgica.","Does it contain nuts? My daughter is allergic."),
 ("all","¿A qué hora sacan el pan por la tarde?","What time do you bring out the bread in the afternoon?"),
 ("la","¿Me lo puede cortar en rebanadas finas?","Can you slice it thinly for me?"),
 ("all","Me lo llevo todo; ¿puedo pagar con tarjeta?","I'll take it all; can I pay by card?"),
]
dset = {"id": "bakery", "title": "At the bakery", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
rw('app/index.html', lambda s: s.replace('value="vet-visit"> At the vet</label>\n', 'value="vet-visit"> At the vet</label>\n        <label class="check"><input type="radio" name="listen-set" value="bakery"> At the bakery</label>\n', 1))

lesson = '''  ,{
    id: 'conque',
    title: "«Conque», «con que» or «con qué»?",
    body: "Three spellings, three jobs. «Conque» (one word) is a conjunction meaning so, then: «¿Conque te vas ya?» (So you're leaving already?). «Con que» (two words, no accent) joins a condition or a relative: «Basta con que me llames» (it is enough that you call me) or «El bolígrafo con que escribo» (the pen I write with). «Con qué» (two words, accent) is the question or exclamation «with what?»: «¿Con qué lo cortas?», «No sé con qué lo hizo». A quick test: if you can answer or ask «with what?», it carries the accent; if «así que» fits, it is conque. The same holds in Spain, Mexico and Argentina; in speech «conque» is a little formal or literary.",
    examples: [
      { es: "¿Con qué ingredientes has hecho esta salsa?", en: "What ingredients did you make this sauce with?" },
      { es: "Basta con que llegues antes de las nueve.", en: "It is enough that you arrive before nine." },
      { es: "Conque estabas aquí escondido, ¿eh?", en: "So you were hiding here, were you?" },
      { es: "Esta es la llave con que abro el garaje.", en: "This is the key I open the garage with." }
    ],
    quiz: [
      { q: "«¿___ lo has pintado?» (with what). Which?", o: ["Con qué", "Con que", "Conque", "Conqué"], a: 0, w: "A question: two words with the accent on qué." },
      { q: "«Basta ___ me avises.» Which?", o: ["con que", "con qué", "conque", "con ke"], a: 0, w: "Two words, no accent: it is enough that." },
      { q: "«___ no vienes, ¿eh?» (so you aren't coming). Which?", o: ["Conque", "Con qué", "Con que", "Con quen"], a: 0, w: "One word: conque means so, then." }
    ]
  }
'''
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/usage-doubts.js', les_ins)
rw('app/sw.js', lambda s: s.replace('anf-spanish-v58', 'anf-spanish-v59'))
