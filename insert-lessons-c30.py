#!/usr/bin/env python3
"""Cycle 30 (content round 11): append one lesson to each of the 8
next-thinnest grammar topics (4 lessons each -> 5), preserving each
file's existing formatting. Topics are the next 8 in GRAMMAR array
order after the round-10 picks: conditional-perfect, pres-perf-subj,
past-perf-subj, imp-progressive, pret-progressive, fut-progressive,
cond-progressive, mexican.
Usage: python3 insert-lessons-c30.py   (run from the repo root)
"""
import json

LESSONS = {
    'Conditional Perfect': ("app/data/grammar-lessons-3.js", {
        "id": "conditional-perfect-5", "title": "Irregular participles: habría hecho, dicho, puesto",
        "body": "The conditional perfect uses the same irregular participles as every other perfect tense: habría hecho (I would have done), habría dicho (I would have said), habría puesto (I would have put), habría visto (I would have seen), habría escrito (I would have written). The participle never changes with the person — habría, habrías, habría, habríamos, habrían all take the same one. The trap is inventing a regular participle: hacido, decido and ponido are all wrong.",
        "examples": [
            {"es": "Habría hecho la tarea si hubiera tenido tiempo.", "en": "I would have done the homework if I had had time."},
            {"es": "Habría dicho la verdad.", "en": "I would have told the truth."},
            {"es": "Habría puesto la mesa.", "en": "I would have set the table."},
            {"es": "Habría visto la película.", "en": "I would have seen the film."},
        ],
        "quiz": [
            {"q": "What is the conditional perfect of “hacer” for yo? (I would have done it.)", "options": ["Habría hecho", "Habría hacido", "Habría hacer", "Había hecho"], "a": 0, "why": "Hacer has the irregular participle hecho: habría hecho."},
            {"q": "Fill in: “Habría ___ la verdad.” (I would have told the truth.)", "options": ["decido", "dicho", "decir", "dijiste"], "a": 1, "why": "Decir has the irregular participle dicho: habría dicho."},
            {"q": "Which sentence means “I would have set the table”?", "options": ["Habría puesto la mesa.", "Había puesto la mesa.", "Habré puesto la mesa.", "He puesto la mesa."], "a": 0, "why": "Only habría puesto is “would have set”; the others are had / will have / have set."},
        ],
    }),
    'Present Perfect Subjunctive': ("app/data/grammar-lessons-3.js", {
        "id": "pres-perf-subj-5", "title": "He venido vs. haya venido: known or doubted",
        "body": "The present perfect splits the same way as the present: a known fact takes the indicative, a doubted or wished-for one takes the subjunctive. Sé que has venido (I know you have come) states a fact. Dudo que hayas venido (I doubt you have come) doubts it. Creo que ha terminado takes the indicative; no creo que haya terminado takes the subjunctive. Same participle, different mood — the mood shows whether you are sure.",
        "examples": [
            {"es": "Sé que has venido.", "en": "I know you have come."},
            {"es": "Dudo que hayas venido.", "en": "I doubt you have come."},
            {"es": "Creo que ha terminado.", "en": "I think he has finished."},
            {"es": "No creo que haya terminado.", "en": "I do not think he has finished."},
        ],
        "quiz": [
            {"q": "“Sé que has venido” uses the indicative because…", "options": ["the coming is a known fact", "the coming is doubted", "it is a wish", "it is in the future"], "a": 0, "why": "Sé que states a fact, so the perfect stays indicative: has venido."},
            {"q": "How do you say “I doubt he has finished”?", "options": ["Dudo que ha terminado.", "Dudo que haya terminado.", "Dudo que terminará.", "Dudo que termina."], "a": 1, "why": "Doubt + finished action takes haya + participle."},
            {"q": "Which sentence is correct? (She has arrived — I know it.)", "options": ["Sé que ha llegado.", "Sé que haya llegado.", "Dudo que ha llegado.", "Creo que haya llegado."], "a": 0, "why": "A known fact takes the indicative: sé que ha llegado. Sé que and creo que never take haya; dudo que never takes ha."},
        ],
    }),
    'Past Perfect Subjunctive': ("app/data/grammar-lessons-3.js", {
        "id": "past-perf-subj-5", "title": "Past triggers: quería que hubieras venido",
        "body": "The subjunctive moves back in time with its trigger. A present trigger takes the present perfect subjunctive: quiero que hayas venido (I want you to have come). A past trigger takes the past perfect subjunctive: quería que hubieras venido (I wanted you to have come). The rule is the same as for the simple subjunctive — quería que vinieras, not quería que vengas — only the action is finished, so hubiera replaces haya.",
        "examples": [
            {"es": "Quiero que hayas venido.", "en": "I want you to have come."},
            {"es": "Quería que hubieras venido.", "en": "I wanted you to have come."},
            {"es": "Es raro que haya llovido.", "en": "It is strange that it has rained."},
            {"es": "Era raro que hubiera llovido.", "en": "It was strange that it had rained."},
        ],
        "quiz": [
            {"q": "“Quería que hubieras venido” — the main verb is past, so the subjunctive is…", "options": ["present subjunctive", "past perfect subjunctive", "present perfect", "conditional"], "a": 1, "why": "A past trigger moves the perfect subjunctive back: hubiera + participle."},
            {"q": "Fill in: “Quiero que ___ venido.” (I want you to have come.)", "options": ["hayas", "hubieras", "has", "habrías"], "a": 0, "why": "Quiero is a present trigger, so the present perfect subjunctive fits: hayas venido."},
            {"q": "Which pair matches? (past trigger goes with past perfect subjunctive)", "options": ["Quería que hayas venido.", "Quería que hubieras venido.", "Quiero que hubieras venido.", "Quería que has venido."], "a": 1, "why": "Quería (past) needs hubieras; quiero (present) needs hayas; has venido is indicative, never after querer."},
        ],
    }),
    'Imperfect Progressive': ("app/data/grammar-lessons-3.js", {
        "id": "imp-progressive-5", "title": "Irregular gerunds in the progressive: leyendo, durmiendo, pidiendo",
        "body": "The gerund keeps its own irregularities inside the progressive. Leer becomes leyendo (I was reading), dormir becomes durmiendo (I was sleeping), pedir becomes pidiendo (I was asking), decir becomes diciendo (I was saying), venir becomes viniendo, seguir becomes siguiendo. The auxiliary stays regular — estaba, estabas, estaba — and the gerund never changes with the person.",
        "examples": [
            {"es": "Estaba leyendo cuando llamaron a la puerta.", "en": "I was reading when they knocked on the door."},
            {"es": "Estaba durmiendo en casa.", "en": "I was sleeping at home."},
            {"es": "Estaba pidiendo la cuenta.", "en": "I was asking for the bill."},
            {"es": "Estaba diciendo la verdad.", "en": "I was telling the truth."},
        ],
        "quiz": [
            {"q": "What is the gerund of “leer”?", "options": ["leyendo", "leendo", "leído", "leyó"], "a": 0, "why": "Leer has the irregular gerund leyendo (leído is the participle, leyó the preterite)."},
            {"q": "Fill in: “Estaba ___ en casa.” (I was sleeping at home.)", "options": ["durmiendo", "dormiendo", "dormido", "duermo"], "a": 0, "why": "Dormir has the irregular gerund durmiendo."},
            {"q": "Which sentence is correct?", "options": ["Estaba pidiendo la cuenta.", "Estaba pediendo la cuenta.", "Estaba pedido la cuenta.", "Estaba pedir la cuenta."], "a": 0, "why": "Pedir has the irregular gerund pidiendo."},
        ],
    }),
    'Preterite Progressive': ("app/data/grammar-lessons-3.js", {
        "id": "pret-progressive-5", "title": "In a story: estuvo + gerund sets up the next event",
        "body": "In a story, estuvo + gerund sets up the next event: the characters are in the middle of something, and then something happens. Estuvimos esperando en la puerta cuando llegó el taxi (we were waiting at the door when the taxi arrived). Estuvo mirando el mapa y no vio el semáforo (he was looking at the map and did not see the traffic light). The progressive holds the scene; the preterite moves it on.",
        "examples": [
            {"es": "Estuvimos esperando en la puerta cuando llegó el taxi.", "en": "We were waiting at the door when the taxi arrived."},
            {"es": "Estuvo mirando el mapa y no vio el semáforo.", "en": "He was looking at the map and did not see the traffic light."},
            {"es": "Estuvieron hablando hasta las tres.", "en": "They were talking until three."},
            {"es": "Estuve buscando las llaves cuando sonó el teléfono.", "en": "I was looking for the keys when the phone rang."},
        ],
        "quiz": [
            {"q": "“Estuvimos esperando en la puerta cuando llegó el taxi” — the waiting…", "options": ["was the background, then the taxi arrived", "happens every day", "will happen tomorrow", "never happened"], "a": 0, "why": "Estuvimos esperando holds the scene; llegó el taxi moves it on."},
            {"q": "Which sentence sets up the next event with estuvo + gerund?", "options": ["Estuvo mirando el mapa y no vio el semáforo.", "Mira el mapa todos los días.", "Está mirando el mapa ahora.", "Mirará el mapa mañana."], "a": 0, "why": "Only the first has estuvo + gerund followed by the next event (no vio el semáforo)."},
            {"q": "What is the preterite progressive for “they were talking” (a finished stretch)?", "options": ["Estaban hablando", "Estuvieron hablando", "Están hablando", "Estarán hablando"], "a": 1, "why": "A finished stretch takes the preterite: estuvieron hablando."},
        ],
    }),
    'Future Progressive': ("app/data/grammar-lessons-3.js", {
        "id": "fut-progressive-5", "title": "On the timetable: a las ocho estaré saliendo",
        "body": "The future progressive is the tense of the timetable: what will be under way at a set time. Mañana a las ocho estaré saliendo de casa (tomorrow at eight I will be leaving home). A las diez estaré trabajando en la oficina. The simple future states the fact — saldré a las ocho (I will leave at eight) — while the progressive puts you inside the moment, already on your way.",
        "examples": [
            {"es": "Mañana a las ocho estaré saliendo de casa.", "en": "Tomorrow at eight I will be leaving home."},
            {"es": "A las diez estaré trabajando en la oficina.", "en": "At ten I will be working in the office."},
            {"es": "El tren estará llegando a las tres.", "en": "The train will be arriving at three."},
            {"es": "¿Estarás estudiando esta noche?", "en": "Will you be studying tonight?"},
        ],
        "quiz": [
            {"q": "“Mañana a las ocho estaré saliendo de casa” means…", "options": ["at eight tomorrow I will be leaving home", "I leave home at eight every day", "I left home at eight", "I am leaving home now"], "a": 0, "why": "Estaré saliendo is the future progressive at a set time."},
            {"q": "Fill in: “A las diez ___ trabajando en la oficina.” (I will be working.)", "options": ["estaré", "estaba", "estuve", "estoy"], "a": 0, "why": "The future moment needs estaré + gerund."},
            {"q": "Which sentence uses the future progressive at a fixed time?", "options": ["Trabajo mañana.", "A las diez estaré trabajando.", "Trabajaba a las diez.", "Trabajé a las diez."], "a": 1, "why": "Only “a las diez estaré trabajando” is the future progressive at a fixed time."},
        ],
    }),
    'Conditional Progressive': ("app/data/grammar-lessons-3.js", {
        "id": "cond-progressive-5", "title": "Reported plans: dijo que estaría trabajando",
        "body": "In reported speech, a future plan moves back a step: “estaré trabajando” becomes estaría trabajando. Me dijo que estaría estudiando toda la tarde (he told me he would be studying all afternoon). Dijo que estaría en casa a las seis. The reporting verb is in the past (dijo, me dijo), so the future progressive backshifts to the conditional progressive — the same shift as “trabajaré” becoming “trabajaría”.",
        "examples": [
            {"es": "Me dijo que estaría estudiando toda la tarde.", "en": "He told me he would be studying all afternoon."},
            {"es": "Dijo que estaría en casa a las seis.", "en": "He said he would be at home at six."},
            {"es": "Me dijo que estaría viajando en julio.", "en": "He told me he would be travelling in July."},
            {"es": "Dijeron que estarían esperando en la estación.", "en": "They said they would be waiting at the station."},
        ],
        "quiz": [
            {"q": "“Me dijo que estaría estudiando toda la tarde” means…", "options": ["he told me he would be studying all afternoon", "he told me he is studying now", "he told me he studied yesterday", "he tells me to study"], "a": 0, "why": "Dijo (past) backshifts the future progressive to estaría estudiando."},
            {"q": "“Estaré trabajando” in reported speech (he said…) becomes…", "options": ["estaría trabajando", "estaba trabajando", "estoy trabajando", "estaré trabajando"], "a": 0, "why": "The future progressive backshifts to the conditional progressive after a past reporting verb."},
            {"q": "Which sentence reports a future plan from the past?", "options": ["Me dijo que estaría viajando en julio.", "Me dice que estará viajando en julio.", "Me dijo que está viajando en julio.", "Me dice que estaba viajando en julio."], "a": 0, "why": "Only “me dijo que estaría viajando” has a past reporting verb with the backshifted conditional progressive."},
        ],
    }),
    'Mexican': ("app/data/grammar-lessons-3.js", {
        "id": "mexican-5", "title": "Food words: tacos, tortas, elotes, quesadillas",
        "body": "Mexican food has its own vocabulary. Un taco is a filled tortilla; tacos al pastor are the classic, with pork, pineapple and onion. Una torta is not a cake in Mexico — it is a sandwich on a crusty roll. El elote is corn on the cob, often with chile and lime. Una quesadilla is a folded tortilla with melted cheese. Order them by name and you will be understood everywhere in Mexico.",
        "examples": [
            {"es": "Quiero unos tacos al pastor, por favor.", "en": "I would like some tacos al pastor, please."},
            {"es": "Una torta de jamón, por favor.", "en": "A ham sandwich, please. (A torta.)"},
            {"es": "El elote con chile está muy rico.", "en": "The corn on the cob with chile is very tasty."},
            {"es": "Una quesadilla de queso, por favor.", "en": "A cheese quesadilla, please."},
        ],
        "quiz": [
            {"q": "What is a “torta” in Mexico?", "options": ["a cake", "a sandwich on a roll", "a soup", "a salad"], "a": 1, "why": "In Mexico a torta is a sandwich; in Spain torta means cake."},
            {"q": "Fill in: “Quiero unos tacos ___ pastor.”", "options": ["al", "de la", "con la", "en el"], "a": 0, "why": "The dish is tacos al pastor — a fixed phrase."},
            {"q": "Which is a Mexican food word?", "options": ["quesadilla", "ordenador", "zumo", "piso"], "a": 0, "why": "Quesadilla is Mexican food; ordenador, zumo and piso are Spain words (see the Spain topic)."},
        ],
    }),
}


def fmt(lesson):
    out = ["  { id: '%s', title: '%s', body: '%s', examples: [" % (
        lesson["id"], lesson["title"], lesson["body"])]
    for ex in lesson["examples"]:
        out.append("    { es: '%s', en: '%s' }," % (ex["es"], ex["en"]))
    out[-1] = out[-1][:-1]  # drop trailing comma on last example
    out.append("  ], quiz: [")
    for q in lesson["quiz"]:
        opts = ", ".join("'%s'" % o for o in q["options"])
        out.append("    { q: '%s', options: [%s], a: %d, why: '%s' }," % (
            q["q"], opts, q["a"], q["why"]))
    out[-1] = out[-1][:-1]
    out.append("  ] }")
    return "\n".join(out)


def main():
    by_file = {}
    for topic, (path, lesson) in LESSONS.items():
        by_file.setdefault(path, []).append((topic, lesson))
    for path, items in by_file.items():
        text = open(path, encoding="utf-8").read()
        for topic, lesson in items:
            marker = "ANF_GRAMMAR_LESSONS['%s'] = [" % topic
            i = text.find(marker)
            assert i >= 0, topic
            j = text.find("\n];", i)
            assert j >= 0, topic
            assert lesson["id"] not in text, lesson["id"] + " already present"
            # previous lesson ends "  ] }" right before "\n];" -> add comma
            assert text[j - 5:j] == "  ] }", repr(text[j - 10:j])
            text = text[:j - 5] + "  ] }," + "\n" + fmt(lesson) + text[j:]
        open(path, "w", encoding="utf-8").write(text)
        print("updated", path, [t for t, _ in items])


if __name__ == "__main__":
    main()
