# Round 63a: bakery street pack
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "dry-cleaner",
 "title": "At the dry cleaner — Spain, Mexico, Argentina",
 "intro": "Bakeries are everyday stops. The words for bread and the way you order change a little by country, but the core requests are the same.",
 "items": [
  it("Buenos días, vengo a recoger la ropa.", "Good morning, I've come to pick up the clothes.", "«Recoger» is universal for collecting cleaned items."),
  it("¿Está lista mi chaqueta?", "Is my jacket ready?", "The question works in all three."),
  it("¿Me puede planchar esta camisa?", "Can you iron this shirt?", "«Planchar» is shared; Spain also says «plancha»."),
  it("¿Cuánto tarda el lavado en seco?", "How long does the dry cleaning take?", "«Lavado en seco» is the standard term."),
  it("¿Tiene alguna mancha que no salga?", "Is there a stain that won't come out?", "A common concern."),
  it("¿Me la puede dejar para el viernes?", "Can you have it ready by Friday?", "Polite request for a date."),
  it("¿Aceptan tarjeta o solo efectivo?", "Do you take cards or only cash?", "Same everywhere."),
  it("¿Me pone el ticket, por favor?", "Could I have the ticket, please?", "«Ticket» or «boleta» in some places."),
  it("Gracias, hasta luego.", "Thanks, see you later.", "Normal goodbye."),
  it("¿Me puede quitar esta mancha de café?", "Can you remove this coffee stain?", "Specific request.")
 ],
 "quiz": [
  qz("«Recoger la ropa» means…", ["pick up the clothes", "wash the clothes", "buy clothes", "iron clothes"], "It is collecting the finished items."),
  qz("Dry cleaning is called…", ["lavado en seco", "lavado húmedo", "plancha", "mancha"], "Lavado en seco is the term."),
  qz("Which verb is used for ironing?", ["planchar", "lavar", "secar", "recoger"], "Planchar is to iron."),
  qz("A stain is…", ["una mancha", "un ticket", "una chaqueta", "un viernes"], "Mancha is a stain."),
  qz("«¿Está lista?» asks if…", ["it is ready", "it is expensive", "it is new", "it is broken"], "It checks readiness.")
 ]
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)
print("Inserted bakery pack")
