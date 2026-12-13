# Round 56b: dictation set park.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
sents = [
 ("all","¿Quieres dar un paseo por el parque esta tarde?","Do you want to go for a walk in the park this afternoon?"),
 ("es","Hay un banco libre bajo aquel árbol grande.","There is a free bench under that big tree."),
 ("la","El pasto está mojado, mejor nos sentamos en el banco.","The grass is wet, better we sit on the bench."),
 ("all","Los niños están jugando en los columpios.","The children are playing on the swings."),
 ("es","¿Me prestas la manta para sentarnos un rato?","Can you lend me the blanket so we can sit for a while?"),
 ("la","El perro tiene que ir con correa dentro del parque.","The dog has to be on a leash inside the park."),
 ("all","Hay un puesto de helados al lado de la fuente.","There is an ice-cream stall next to the fountain."),
 ("all","El sol está muy fuerte, vamos a la sombra.","The sun is very strong, let's go into the shade."),
 ("es","Nos sentamos y vemos pasar a la gente.","We sit and watch people go by."),
 ("la","Después de la plaza de juegos vamos a tomar un helado.","After the playground we are going to have an ice cream."),
 ("all","Hasta luego, nos vemos otro día aquí.","See you later, we'll meet another day here."),
 ("all","El parque cierra al anochecer.","The park closes at nightfall."),
]
dset = {"id": "park-walk", "title": "A walk in the park", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
print("Park dictation inserted")
