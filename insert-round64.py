# Round 64: pets street pack, barbecue dictation, usage-doubts-25.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "pets",
 "title": "Pets and the vet — Spain, Mexico, Argentina",
 "intro": "Talking about pets is easy in all three countries, with a few regional touches: «el perro» and «el gato» are universal, «el veterinario» is the usual vet, and Argentina uses «vos» forms such as «tenés». «Paseo» for a walk is the same everywhere.",
 "items": [
  it("Tengo una cita con el veterinario para mi perro.", "I have an appointment with the vet for my dog.", "«Cita» is the word in Spain and Mexico; in Argentina «turno» is more usual: «tengo turno»."),
  it("Mi gato no quiere comer desde ayer.", "My cat hasn't wanted to eat since yesterday.", "Same in all three countries; «desde ayer» fits the present tense for something still going on."),
  it("¿Le ha puesto las vacunas al cachorro?", "Have you given the puppy its vaccinations?", "Spain uses «ha puesto» naturally; Mexico and Argentina often prefer «le puso». «Cachorro» is universal."),
  it("Hay que sacar al perro a pasear dos veces al día.", "You have to take the dog out for a walk twice a day.", "«Sacar a pasear» is common everywhere; Argentina also says «sacar al perro»."),
  it("¿Qué pienso le doy? Es un perro pequeño.", "What food should I give him? He's a small dog.", "«Pienso» is the dry pet food in Spain; Mexico says «croquetas» and Argentina «alimento balanceado»."),
  it("Se me ha escapado el gato por la ventana.", "The cat has escaped through the window.", "The «se me» form says it happened by accident; it works in all three countries."),
  it("Perdone, ¿se pueden llevar mascotas en el autobús?", "Excuse me, are pets allowed on the bus?", "«Mascota» is the general word in all three countries; formal rules may say «animales de compañía»."),
  it("Mi perro ladra mucho cuando se queda solo.", "My dog barks a lot when he's left alone.", "«Ladrar» is the verb for barking everywhere; «quedarse solo» means to be left alone."),
  it("Necesito una correa nueva y un collar.", "I need a new lead and a collar.", "«Correa» is the lead in all three countries, and «collar» is universal."),
  it("Gracias, doctor; ¿cuánto le debo por la consulta?", "Thank you, doctor; how much do I owe you for the visit?", "«Cuánto le debo» is a polite way to pay in all three countries.")
 ],
 "quiz": [
  qz("In Spain, dry food for pets is called…", ["el pienso", "la correa", "el turno", "el collar"], "Pienso is the Spanish word."),
  qz("«Sacar al perro a pasear» means…", ["to take the dog for a walk", "to feed the dog", "to wash the dog", "to buy a dog"], "It is the usual phrase for a walk."),
  qz("In Argentina, an appointment is often called…", ["un turno", "una cita", "una correa", "un pienso"], "Turno is the common Argentine word."),
  qz("«Mi gato no quiere comer» means…", ["my cat won't eat", "my cat is hungry", "my cat is lost", "my cat is sleeping"], "Querer comer is to want to eat."),
  qz("«Cachorro» is a…", ["puppy", "cat", "collar", "vaccine"], "Cachorro is a young dog.")
 ]
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","Este domingo vamos a hacer una barbacoa en casa.","This Sunday we're going to have a barbecue at home."),
 ("es","¿Quién se encarga de comprar la carne y el carbón?","Who's in charge of buying the meat and the charcoal?"),
 ("la","¿Quién se encarga de comprar la carne y el carbón? Yo traigo el chorizo.","Who's in charge of buying the meat and the charcoal? I'll bring the sausage."),
 ("all","Hay que encender el fuego con tiempo.","You have to light the fire early."),
 ("es","Pon la mesa en el jardín, que hace buen día.","Set the table in the garden, it's a nice day."),
 ("la","Poné la mesa en el patio, que hace buen día.","Set the table in the yard, it's a nice day."),
 ("all","Yo me ocupo de la ensalada y del postre.","I'll take care of the salad and the dessert."),
 ("all","¿Quieres la carne muy hecha o jugosa?","Do you want the meat well done or juicy?"),
 ("la","¿La querés bien cocida o jugosa?","Do you want it well done or juicy?"),
 ("all","No te olvides de traer las bebidas frías.","Don't forget to bring the cold drinks."),
 ("all","Los invitados llegarán a eso de las dos.","The guests will arrive around two o'clock."),
 ("all","Después de comer, nos quedamos de sobremesa.","After eating, we stay talking at the table.")
]
dset = {"id": "barbecue", "title": "Planning a barbecue", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
def radio(s):
    a = 'value="parcel"> Sending a parcel</label>\n'
    assert a in s
    return s.replace(a, a + '        <label class="check"><input type="radio" name="listen-set" value="barbecue"> Planning a barbecue</label>\n', 1)
rw('app/index.html', radio)

lesson = """,{ id: 'usage-doubts-25', title: '«Vaya», «valla» and «baya»; «haya», «halla» and «aya»', body: 'These words sound the same in most of Spain, Mexico and Argentina, so check the meaning. «Vaya» comes from «ir»: «Quiero que vayas conmigo» and «¡Vaya sorpresa!». «Valla» is a fence or a hoarding: «una valla publicitaria». «Baya» is a small fruit such as a berry. In the same way, «haya» is from «haber» («espero que haya pan») or a kind of tree; «halla» comes from «hallar» («lo halla fácil», he finds it easy); «aya» is an old word for a child minder. A quick test: if you could swap in «encuentra», it is «halla»; if you could swap in «cerca», it is «valla».', examples: [
    { es: 'Quiero que vayas conmigo al mercado.', en: 'I want you to go with me to the market.' },
    { es: 'Hay una valla alrededor del jardín.', en: 'There is a fence around the garden.' },
    { es: 'Espero que haya sitio para todos.', en: 'I hope there is room for everyone.' },
    { es: 'Ella siempre halla una solución.', en: 'She always finds a solution.' }
  ], quiz: [
    { q: '«Quiero que ___ a la fiesta.» (go)', options: ['vayas', 'vallas', 'bayas', 'baias'], a: 0, why: 'Vayas is the subjunctive of ir.' },
    { q: '«Han puesto una ___ alrededor de la obra.» (fence)', options: ['valla', 'vaya', 'baya', 'balla'], a: 0, why: 'Valla is a fence or barrier.' },
    { q: '«Ojalá ___ suerte.» (hope there is luck)', options: ['haya', 'halla', 'aya', 'haia'], a: 0, why: 'Haya is the subjunctive of haber.' }
  ] }
"""
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/grammar-lessons-3.js', les_ins)
rw('app/sw.js', lambda s: s.replace("anf-spanish-v76", "anf-spanish-v77", 1))
rw('CHANGELOG.md', lambda s: s.replace("## Unreleased\n", """## Unreleased
- Usage-doubts lesson «Vaya», «valla» and «baya»; «haya», «halla» and «aya» (id usage-doubts-25, 3-question quiz). Original content in our own words.
- Dictation set "Planning a barbecue" (id barbecue, 12 sentences, all/es/la tags, Listen radio added). Original content.
- Street pack "Pets and the vet — Spain, Mexico, Argentina" (id pets, 10 items + 5-question quiz). Original content with regional notes (cita / turno, pienso / croquetas / alimento balanceado).
""", 1))
print("ok")
