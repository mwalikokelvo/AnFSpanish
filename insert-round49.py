# Round 49: street pack laundry, dictation set hairdresser, usage-doubts lesson sobre todo.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "laundry",
 "title": "At the laundry and dry cleaner — Spain, Mexico, Argentina",
 "intro": "Dropping off clothes is a short, polite exchange: what it is, what is wrong with it and when it will be ready. The word for the shop, the washing machine and the zip changes a little from country to country.",
 "items": [
  it("Quería dejar esta chaqueta en la tintorería. / Quiero dejar este saco en la tintorería.", "I'd like to leave this jacket at the dry cleaner's.", "«La tintorería» is the dry cleaner in all three countries. For a jacket: «chaqueta» in Spain, «saco» in Mexico, «saco» or «campera» (casual) in Argentina."),
  it("¿Para cuándo estaría lista?", "When would it be ready?", "Polite and used everywhere. You can also say «¿cuándo puedo pasar a recogerla?»."),
  it("Tiene una mancha de vino aquí.", "It has a wine stain here.", "Show the stain and say what caused it; the staff will tell you whether it will come out. «Mancha» is the same everywhere."),
  it("¿Me puede quitar esta mancha o ya no sale?", "Can you get this stain out, or will it not come out?", "«Salir» is the usual verb for a stain coming out. «Quitar una mancha» is understood in all three countries."),
  it("Solo necesito que me la planchen. / Nada más que me la planchen.", "I only need it ironed.", "Spain: «solo» or «nada más». Mexico: «nada más» is very common. «Planchar» is the same in all three."),
  it("Se me rompió el cierre. / Se me rompió la cremallera.", "My zip has broken.", "Spain: «la cremallera». Mexico and Argentina: «el cierre» is the everyday word."),
  it("¿Pueden arreglarme el dobladillo de estos pantalones?", "Can you fix the hem of these trousers?", "«El dobladillo» is the hem. In Spain you can also hear «el bajo»; trousers are «pantalones» everywhere."),
  it("¿Tienen lavandería de autoservicio por aquí?", "Is there a self-service laundrette round here?", "In all three countries «lavandería» is the laundrette. Asking for «autoservicio» makes clear you want to wash it yourself."),
  it("¿Cuánto cuesta lavar y secar una carga?", "How much is it to wash and dry one load?", "«Una carga» (a load) is the usual unit in a laundrette. In Argentina «lavarropas» is the washing machine; in Spain and Mexico it is «lavadora»."),
  it("¿Me da un comprobante? / ¿Me da un ticket?", "Can I have a ticket for it?", "Spain: «un resguardo» or «un tique». Mexico: «un comprobante» or «una nota». Argentina: «un comprobante» or «un ticket»."),
 ],
 "quiz": [
  qz("In Mexico and Argentina, the everyday word for a clothes zip is…", ["el cierre", "la mancha", "el dobladillo", "la carga"], "Spain says cremallera; Mexico and Argentina say cierre."),
  qz("The washing machine in Argentina is usually called…", ["el lavarropas", "la tintorería", "el comprobante", "el bajo"], "Argentina: lavarropas. Spain and Mexico: lavadora."),
  qz("«¿Para cuándo estaría lista?» asks…", ["when it will be ready", "how much it costs", "what the stain is", "where the zip is"], "Para cuándo = by when."),
  qz("The hem of trousers is…", ["el dobladillo", "la carga", "el cierre", "la planchada"], "El dobladillo is the hem."),
  qz("Which shop cleans a suit without washing it at home?", ["la tintorería", "la lavandería de autoservicio", "la panadería", "el lavarropas"], "La tintorería is the dry cleaner."),
 ],
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n  ]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)


sents = [
 ("all","Buenos días, tengo cita a las diez.","Good morning, I have an appointment at ten."),
 ("es","¿Me puede cortar el flequillo y igualar las puntas?","Can you cut my fringe and even up the ends?"),
 ("la","Quiero un corte, pero sin cortar mucho el largo.","I want a haircut, but without taking much off the length."),
 ("la","¿Me puede emparejar el fleco, por favor?","Can you trim my fringe evenly, please?"),
 ("all","Prefiero que me lo corte con tijera.","I prefer that you cut it with scissors."),
 ("es","¿Me hace un degradado por los lados?","Can you fade it on the sides?"),
 ("all","Me lavo el pelo yo en casa, no hace falta champú.","I wash my hair at home, so there is no need for shampoo."),
 ("la","¿Me hace unos reflejos claros?","Can you give me some light highlights?"),
 ("all","¿Me puede secar el pelo con secador?","Can you blow-dry my hair?"),
 ("es","¿Cuánto cuesta cortar y peinar?","How much is a cut and blow-dry?"),
 ("all","Me gusta mucho cómo ha quedado.","I really like how it turned out."),
 ("la","Muchas gracias, el próximo mes vuelvo.","Thank you very much, I'll be back next month."),
]
dset = {"id": "hairdresser-visit", "title": "At the hairdresser", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
rw('app/index.html', lambda s: s.replace('value="petrol-station"> At the petrol station</label>\n', 'value="petrol-station"> At the petrol station</label>\n        <label class="check"><input type="radio" name="listen-set" value="hairdresser-visit"> At the hairdresser</label>\n', 1))


lesson = '''  ,{
    id: 'sobre-todo',
    title: "«Sobre todo» or «sobretodo»?",
    body: "Written as two words, «sobre todo» means above all or especially: «Me gusta el campo, sobre todo en otoño». It is a fixed phrase and it is what you want almost every time. Written as one word, «sobretodo» is a noun for a loose coat worn over other clothes, a sort of overcoat: «Se puso el sobretodo y salió». It is a rare word today, so a one-word «sobretodo» in the sense of especially is a spelling mistake. A quick test: if you can swap it for «especialmente» or «principalmente», write two words; if you mean a coat, one word. The same holds in Spain, Mexico and Argentina. The related «sobre todo, no te olvides» (above all, do not forget) also stays in two words.",
    examples: [
      { es: "Me encanta viajar, sobre todo en tren.", en: "I love travelling, especially by train." },
      { es: "Estudia mucho, sobre todo antes de los exámenes.", en: "She studies a lot, above all before exams." },
      { es: "Hacía frío y mi abuelo sacó el viejo sobretodo.", en: "It was cold and my grandfather took out his old overcoat." },
      { es: "Sobre todo, lleguen a tiempo.", en: "Above all, arrive on time." }
    ],
    quiz: [
      { q: "Which spelling means «especially»?", o: ["sobre todo", "sobretodo", "sobre-todo", "sobretodos"], a: 0, w: "Two words: sobre todo means above all or especially." },
      { q: "«Se puso el ___ porque llovía.» Meaning a coat:", o: ["sobretodo", "sobre todo", "sobre-tó", "sobretodo,"], a: 0, w: "One word, sobretodo, is an overcoat." },
      { q: "Quick test: can you swap it for «especialmente»?", o: ["Then write sobre todo", "Then write sobretodo", "Then write sobre-todo", "Then it has no accent"], a: 0, w: "If especialmente fits, it is the two-word phrase." }
    ]
  }
'''
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/usage-doubts.js', les_ins)
