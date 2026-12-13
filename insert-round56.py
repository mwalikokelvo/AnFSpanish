# Round 56: street pack park.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "park",
 "title": "At the park — Spain, Mexico, Argentina",
 "intro": "Parks are for walking, sitting and small talk. The words for bench, grass and children are shared; what changes is the name for the playground and how people invite a friend to sit.",
 "items": [
  it("¿Vamos a dar un paseo por el parque?", "Shall we go for a walk in the park?", "«Dar un paseo» is shared. In Mexico people also say «dar una vuelta»."),
  it("Hay un banco libre bajo el árbol.", "There is a free bench under the tree.", "«Banco» for bench is the same in the three countries."),
  it("Los niños están en el columpio / en los juegos / en la plaza de juegos.", "The children are on the swing / in the playground.", "Spain: «los juegos» or «el parque infantil». Mexico: «los juegos». Argentina: «la plaza de juegos» or «el playón»."),
  it("El césped está mojado, mejor no nos sentemos.", "The grass is wet, better not sit down.", "«Césped» is shared; Argentina sometimes says «el pasto»."),
  it("¿Me prestas la manta para sentarnos?", "Can you lend me the blanket so we can sit?", "A common request; «manta» is the same word."),
  it("El perro tiene que ir con correa.", "The dog has to be on a leash.", "«Correa» is shared. In Spain you also hear «correa» or «cinta»."),
  it("Hay un puesto de helados al lado de la fuente.", "There is an ice-cream stall next to the fountain.", "«Fuente» for fountain is universal. Ice-cream: «helado» everywhere."),
  it("Nos sentamos un rato y vemos pasar a la gente.", "We sit for a while and watch people go by.", "A relaxed park phrase used in all three places."),
  it("El sol está fuerte, vamos a la sombra.", "The sun is strong, let's go into the shade.", "«Sombra» is the shared word for shade."),
  it("Hasta luego, nos vemos otro día en el parque.", "See you later, we'll meet another day in the park.", "A natural goodbye after a park visit.")
 ],
 "quiz": [
  qz("In Argentina the playground is often called…", ["la plaza de juegos", "el banco", "la fuente", "el césped"], "Plaza de juegos is the Argentine term."),
  qz("«Dar un paseo» means…", ["to go for a walk", "to sit down", "to buy ice cream", "to walk the dog"], "Dar un paseo = to go for a walk."),
  qz("The word for bench is…", ["banco", "columpio", "pasto", "manta"], "Banco is the bench."),
  qz("«El pasto» is heard especially in…", ["Argentina", "Spain only", "Mexico only", "nowhere"], "Pasto is the Argentine word for grass."),
  qz("A fountain in the park is «la…»", ["fuente", "sombra", "correa", "helado"], "Fuente = fountain.")
 ]
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n  ]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)
print("Park pack inserted")
