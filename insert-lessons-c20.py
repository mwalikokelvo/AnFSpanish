#!/usr/bin/env python3
"""Cycle 20: append one lesson to each of the 8 thinnest grammar topics
(3 lessons each -> 4), preserving each file's existing formatting.
Usage: python3 insert-lessons-c20.py   (run from the repo root)
"""
import json

LESSONS = {
    'Infinitives': ("app/data/grammar-lessons-2.js", {
        "id": "infinitives-4", "title": "The infinitive as a noun",
        "body": "The infinitive can work as a noun — usually with el in front of it. El leer es un placer means “reading is a pleasure”, with leer as the subject of the sentence. The infinitive stays in its -ar / -er / -ir form and never takes a plural: el comer bien, el viajar en tren.",
        "examples": [
            {"es": "El leer es un placer.", "en": "Reading is a pleasure."},
            {"es": "El comer bien es importante.", "en": "Eating well is important."},
            {"es": "El estudiar cada día ayuda mucho.", "en": "Studying every day helps a lot."},
            {"es": "El viajar en tren es cómodo.", "en": "Travelling by train is comfortable."},
        ],
        "quiz": [
            {"q": "Which means “Reading is a pleasure”?", "options": ["Leer es un placer", "Leo es un placer", "Leyendo es un placer", "Lee es un placer"], "a": 0, "why": "The infinitive leer works as the subject, like a noun."},
            {"q": "Fill in: “___ bien es importante” (eating well).", "options": ["Comer", "Como", "Comiendo", "Comes"], "a": 0, "why": "El comer is the infinitive used as a noun."},
            {"q": "Which sentence uses the infinitive as a noun?", "options": ["Quiero comer", "El viajar en tren es cómodo", "Voy a viajar", "Viajo en tren"], "a": 1, "why": "El viajar is the infinitive with el, acting as the subject."},
        ],
    }),
    'Reciprocal Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "reciprocal-4", "title": "Reciprocals in the past",
        "body": "Reciprocal pronouns work in any tense — the pronoun stays the same and the verb changes. In the preterite: nos conocimos (we met), se abrazaron (they hugged each other), nos escribimos (we wrote to each other). The meaning is still mutual: two people doing the same thing to each other.",
        "examples": [
            {"es": "Nos conocimos en la escuela.", "en": "We met at school."},
            {"es": "Se abrazaron en el aeropuerto.", "en": "They hugged each other at the airport."},
            {"es": "Nos escribimos muchas cartas.", "en": "We wrote each other many letters."},
            {"es": "Se pelearon y después se perdonaron.", "en": "They fought and afterwards they forgave each other."},
        ],
        "quiz": [
            {"q": "What does “nos conocimos en la escuela” mean?", "options": ["we knew the school", "we met at school", "we know each other now", "we will meet at school"], "a": 1, "why": "Nos conocimos is the preterite of conocerse: we met."},
            {"q": "How do you say “They hugged each other at the airport”?", "options": ["Se abrazaron en el aeropuerto", "Nos abrazamos en el aeropuerto", "Se abrazan en el aeropuerto", "Me abracé en el aeropuerto"], "a": 0, "why": "Se abrazaron is the preterite reciprocal: they hugged each other."},
            {"q": "Which verb means “to forgive each other”?", "options": ["pelearse", "conocerse", "perdonarse", "abrazarse"], "a": 2, "why": "Perdonarse is to forgive each other."},
        ],
    }),
    'Present Participles': ("app/data/grammar-lessons-3.js", {
        "id": "present-participle-4", "title": "Spelling-change gerunds: -yendo",
        "body": "Verbs whose stem ends in a vowel do not write -iendo — they write -yendo: leer becomes leyendo, creer becomes creyendo, construir becomes construyendo, oír becomes oyendo. The y keeps the two vowel sounds apart. Llover does the same: lloviendo.",
        "examples": [
            {"es": "Estoy leyendo un libro interesante.", "en": "I am reading an interesting book."},
            {"es": "Ana está construyendo una casa.", "en": "Ana is building a house."},
            {"es": "Estamos oyendo música.", "en": "We are listening to music."},
            {"es": "Está lloviendo mucho hoy.", "en": "It is raining a lot today."},
        ],
        "quiz": [
            {"q": "What is the gerund of “leer”?", "options": ["leiendo", "leyendo", "leando", "leído"], "a": 1, "why": "Leer writes its gerund with y: leyendo."},
            {"q": "Fill in: “Estoy ___ un libro” (reading).", "options": ["leyendo", "leiendo", "leo", "leer"], "a": 0, "why": "The gerund of leer is leyendo."},
            {"q": "Which gerund is spelled with y?", "options": ["hablando", "comiendo", "construyendo", "viviendo"], "a": 2, "why": "Construir ends in a vowel stem, so its gerund is construyendo."},
        ],
    }),
    'Past Participles': ("app/data/grammar-lessons-3.js", {
        "id": "past-participle-4", "title": "With haber, the participle never changes",
        "body": "After haber, the past participle never agrees — it stays in its -o form whatever the subject: he comido, hemos comido, han vivido. Never write *hemos comidos or *han vividas. Agreement only happens when the participle works as an adjective (las cartas escritas) or with ser in the passive (la carta fue escrita).",
        "examples": [
            {"es": "He comido mucho.", "en": "I have eaten a lot."},
            {"es": "Hemos visto la película.", "en": "We have seen the film."},
            {"es": "¿Has leído el libro?", "en": "Have you read the book?"},
            {"es": "Han abierto la tienda.", "en": "They have opened the shop."},
        ],
        "quiz": [
            {"q": "Which is correct?", "options": ["Hemos comidos mucho", "Hemos comido mucho", "Hemos comidas mucho", "Hemos comidas muchas"], "a": 1, "why": "After haber the participle never changes: hemos comido."},
            {"q": "Fill in: “¿Has ___ el libro?” (read).", "options": ["leído", "leída", "leídos", "leyendo"], "a": 0, "why": "Has + leído: the participle stays in the -o form."},
            {"q": "When does the participle agree in gender and number?", "options": ["after haber", "when it works as an adjective", "in the present tense", "never"], "a": 1, "why": "As an adjective it agrees: las cartas escritas. After haber it never does."},
        ],
    }),
    'Imperfect Progressive': ("app/data/grammar-lessons-3.js", {
        "id": "imp-progressive-4", "title": "Mientras + imperfect progressive: two things at once",
        "body": "Mientras (while) plus the imperfect progressive sets one action going while another one happens: mientras estaba cocinando, sonó el teléfono. The progressive is the background action; the interrupting action is usually in the preterite.",
        "examples": [
            {"es": "Mientras estaba estudiando, llegó mi amigo.", "en": "While I was studying, my friend arrived."},
            {"es": "Mientras estábamos cenando, llamó Ana.", "en": "While we were having dinner, Ana called."},
            {"es": "Mientras estaba durmiendo, sonó el teléfono.", "en": "While I was sleeping, the telephone rang."},
            {"es": "Mientras estábamos caminando, empezó a llover.", "en": "While we were walking, it started to rain."},
        ],
        "quiz": [
            {"q": "Which sentence sets a background action with mientras?", "options": ["Mientras estaba estudiando, llegó mi amigo", "Estudié y llegó mi amigo", "Estudio mientras llega mi amigo", "Mientras estudio, llegó mi amigo"], "a": 0, "why": "Mientras + estaba estudiando is the background action in progress."},
            {"q": "Fill in: “Mientras ___ cenando, llamó Ana” (we were having dinner).", "options": ["estábamos", "estuvimos", "estamos", "estaremos"], "a": 0, "why": "The background action takes the imperfect: estábamos cenando."},
            {"q": "In “mientras estaba durmiendo, sonó el teléfono”, which action interrupts?", "options": ["estaba durmiendo", "sonó el teléfono", "mientras", "durmiendo"], "a": 1, "why": "Sonó el teléfono is the preterite event that interrupts the background action."},
        ],
    }),
    'Preterite Progressive': ("app/data/grammar-lessons-3.js", {
        "id": "pret-progressive-4", "title": "The auxiliary: estuve, estuviste, estuvo",
        "body": "The preterite progressive uses the preterite of estar as its auxiliary: estuve hablando, estuviste esperando, estuvo leyendo, estuvimos trabajando, estuvieron durmiendo. Learn the forms of estar in the preterite and the pattern falls into place: auxiliary + gerund, just like the other progressives.",
        "examples": [
            {"es": "Estuve esperando una hora.", "en": "I was waiting for an hour."},
            {"es": "Estuvo leyendo todo el día.", "en": "He was reading all day."},
            {"es": "Estuvimos trabajando en el jardín.", "en": "We were working in the garden."},
            {"es": "Estuvieron hablando por teléfono.", "en": "They were talking on the phone."},
        ],
        "quiz": [
            {"q": "What is the preterite progressive for “I was waiting”?", "options": ["Estaba esperando", "Estuve esperando", "Estoy esperando", "Estaré esperando"], "a": 1, "why": "Estuve is the preterite of estar: estuve esperando."},
            {"q": "Fill in: “___ leyendo todo el día” (he was reading).", "options": ["Estuvo", "Estaba", "Está", "Estará"], "a": 0, "why": "Estuvo leyendo is the finished stretch in the past."},
            {"q": "Which is the nosotros form?", "options": ["estuvimos trabajando", "estábamos trabajando", "estamos trabajando", "estaremos trabajando"], "a": 0, "why": "Estuvimos is the preterite nosotros of estar."},
        ],
    }),
    'Future Progressive': ("app/data/grammar-lessons-3.js", {
        "id": "fut-progressive-4", "title": "Asking about plans: ¿estarás trabajando?",
        "body": "The future progressive asks about their plans gently, without pressure: ¿estarás en casa mañana? ¿estarás trabajando a las diez? It sounds softer than the simple future (¿trabajarás mañana?), because it asks what will be under way rather than demanding a yes or no about a fact.",
        "examples": [
            {"es": "¿Estarás en casa mañana?", "en": "Will you be at home tomorrow?"},
            {"es": "¿Estarás trabajando a las diez?", "en": "Will you be working at ten?"},
            {"es": "¿Estarás estudiando esta noche?", "en": "Will you be studying tonight?"},
            {"es": "¿Estarán viajando en julio?", "en": "Will they be travelling in July?"},
        ],
        "quiz": [
            {"q": "What does “¿estarás trabajando a las diez?” ask?", "options": ["did you work at ten?", "will you be working at ten?", "do you work at ten?", "would you work at ten?"], "a": 1, "why": "Estarás trabajando is the future progressive: will you be working."},
            {"q": "Which sounds softer when asking about plans?", "options": ["¿Trabajarás mañana?", "¿Estarás trabajando mañana?", "¿Trabajaste mañana?", "¿Trabajas mañana?"], "a": 1, "why": "The future progressive asks what will be under way, so it sounds gentler."},
            {"q": "Fill in: “¿___ en casa mañana?” (will you be at home).", "options": ["Estarás", "Estás", "Estabas", "Estuviste"], "a": 0, "why": "Estarás en casa is the future progressive."},
        ],
    }),
    'Conditional Progressive': ("app/data/grammar-lessons-3.js", {
        "id": "cond-progressive-4", "title": "Si clauses: estaría + gerund for daydreams",
        "body": "With si + the imperfect subjunctive, the conditional progressive paints a daydream — what would be happening if things were different: si tuviera dinero, estaría viajando por España. Si viviera en Madrid, estaría hablando español cada día. The si clause sets the imaginary condition; estaría + gerund shows the imaginary life.",
        "examples": [
            {"es": "Si tuviera dinero, estaría viajando por España.", "en": "If I had money, I would be travelling around Spain."},
            {"es": "Si viviera en Madrid, estaría hablando español cada día.", "en": "If I lived in Madrid, I would be speaking Spanish every day."},
            {"es": "Si no trabajara, estaría durmiendo ahora.", "en": "If I did not work, I would be sleeping now."},
            {"es": "Si tuviera tiempo, estaría leyendo más libros.", "en": "If I had time, I would be reading more books."},
        ],
        "quiz": [
            {"q": "What does “si tuviera dinero, estaría viajando” mean?", "options": ["if I have money, I travel", "if I had money, I would be travelling", "if I had money, I travelled", "if I have money, I will travel"], "a": 1, "why": "Si + imperfect subjunctive takes the conditional progressive for the daydream."},
            {"q": "Fill in: “Si viviera en Madrid, ___ hablando español cada día”.", "options": ["estaría", "estaba", "estoy", "estuve"], "a": 0, "why": "Estaría hablando is the conditional progressive in the daydream."},
            {"q": "Which pair goes together in a daydream sentence?", "options": ["si tengo + estaré", "si tuviera + estaría", "si tuve + estaba", "si tendré + estaría"], "a": 1, "why": "Si + imperfect subjunctive (tuviera) pairs with the conditional (estaría)."},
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
