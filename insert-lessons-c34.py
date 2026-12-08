#!/usr/bin/env python3
"""Cycle 34 (content round 13): append one lesson to each of the 8
next-thinnest grammar topics, preserving each file's existing
formatting. The 44 remaining 5-lesson topics; next 8 in GRAMMAR array
order are Present Progressive, Direct Object Pronouns, Indirect Object
Pronouns, Asking Questions, Conjunctions and Contractions, Negation,
Infinitives, Cardinal Numbers. Declared counts in app.js GRAMMAR are
bumped by hand after running this (5 -> 6 for all eight).
Usage: python3 insert-lessons-c34.py   (run from the repo root)
"""
import json

LESSONS = {
    'Present Progressive': ("app/data/grammar-lessons-1.js", {
        "id": "present-progressive-6", "title": "Asking what someone is doing: ¿Qué estás haciendo?",
        "body": "Questions about right now use the progressive: ¿Qué estás haciendo? means What are you doing? The answer stays in the progressive: Estoy cocinando means I am cooking. The word order is the same as a statement — only the question marks and the voice change: ¿Estás trabajando ahora? Estar + gerund also pairs with time words that pin the moment: ahora mismo, en este momento — Estoy estudiando ahora mismo. Use the progressive in the question when you want to know what is happening at this exact moment, not what someone usually does.",
        "examples": [
            {"es": "¿Qué estás haciendo ahora?", "en": "What are you doing now?"},
            {"es": "Estoy cocinando la cena.", "en": "I am cooking dinner."},
            {"es": "¿Estás trabajando en este momento?", "en": "Are you working right now?"},
            {"es": "Estamos estudiando ahora mismo.", "en": "We are studying right now."},
        ],
        "quiz": [
            {"q": "“¿Qué estás haciendo?” means…", "options": ["What do you usually do?", "What are you doing?", "What did you do?", "What will you do?"], "a": 1, "why": "Estás haciendo is the present progressive — what you are doing right now, not usually or in the past."},
            {"q": "Fill in: “Estoy ___ la cena.” (I am cooking dinner.)", "options": ["cocino", "cocinar", "cocinando", "cociné"], "a": 2, "why": "After estar, the verb takes the gerund: cocinando."},
            {"q": "Which question asks what is happening right now?", "options": ["¿Qué haces todos los días?", "¿Qué hiciste ayer?", "¿Qué estás haciendo ahora?", "¿Qué vas a hacer mañana?"], "a": 2, "why": "Only “estás haciendo ahora” is the present progressive with ahora — happening right now."},
        ],
    }),
    'Direct Object Pronouns': ("app/data/grammar-lessons-1.js", {
        "id": "direct-object-6", "title": "Lo and la with people: lo conozco, la veo",
        "body": "Lo and la also stand for people, not just things. Lo veo means I see him; la veo means I see her. Lo conozco means I know him; la conozco means I know her. The pronoun goes before the verb, as always: lo llamo todos los días means I call him every day. In Spain you will also hear le for a man — le veo — but lo is the standard form, and la is always used for a woman.",
        "examples": [
            {"es": "Lo conozco muy bien.", "en": "I know him very well."},
            {"es": "La veo todos los días.", "en": "I see her every day."},
            {"es": "Lo llamo por teléfono.", "en": "I call him on the phone."},
            {"es": "La ayudo con la tarea.", "en": "I help her with the homework."},
        ],
        "quiz": [
            {"q": "“Lo conozco muy bien” — lo is a man — means…", "options": ["I know it very well.", "I know him very well.", "I know her very well.", "I know them very well."], "a": 1, "why": "Lo is the masculine direct object pronoun: lo conozco — I know him. La would be her, los would be them."},
            {"q": "Fill in: “___ veo todos los días.” (I see her every day.)", "options": ["Lo", "Le", "La", "Los"], "a": 2, "why": "La stands for a feminine person: la veo — I see her. Lo would be him."},
            {"q": "Which sentence means “I help her with the homework”?", "options": ["La ayudo con la tarea.", "Lo ayudo con la tarea.", "Las ayudo con la tarea.", "Los ayudo con la tarea."], "a": 0, "why": "La ayudo is the direct object for her; lo would be him, las and los would be them."},
        ],
    }),
    'Indirect Object Pronouns': ("app/data/grammar-lessons-1.js", {
        "id": "indirect-object-6", "title": "Me, te, le with gustar-type verbs: me gusta, me duele",
        "body": "With verbs like gustar, the person is the indirect object, not the subject. Me gusta el libro means the book pleases me — el libro is the subject, and me is the indirect object. So the pronoun changes with the person, not the thing: me gusta, te gusta, le gusta, nos gusta, les gusta. The same pattern works for doler (me duele la cabeza — my head hurts), encantar (me encanta la música) and interesar (me interesa el arte). The verb agrees with the thing, singular or plural: me gusta el libro, me gustan los libros.",
        "examples": [
            {"es": "Me gusta el café.", "en": "I like coffee."},
            {"es": "Me gustan los libros.", "en": "I like books."},
            {"es": "Te duele la cabeza.", "en": "Your head hurts."},
            {"es": "Nos encanta la música.", "en": "We love the music."},
        ],
        "quiz": [
            {"q": "In “Me gusta el libro”, who is the subject?", "options": ["yo (me)", "el libro", "gusta", "nadie"], "a": 1, "why": "El libro is the subject — the book pleases me. Me is the indirect object, not the subject."},
            {"q": "Fill in: “Me ___ los libros.” (I like books.)", "options": ["gusta", "gustan", "gusto", "gustas"], "a": 1, "why": "The verb agrees with the thing: los libros is plural, so gustan. Gusta would go with a singular thing."},
            {"q": "Which sentence uses an indirect object pronoun with doler?", "options": ["Me duele la cabeza.", "Yo duelo la cabeza.", "La cabeza duele a mí.", "Duele mi cabeza."], "a": 0, "why": "Me duele la cabeza is the pattern: the indirect object me plus duele. Doler never takes a subject yo."},
        ],
    }),
    'Asking Questions': ("app/data/grammar-lessons-1.js", {
        "id": "asking-questions-6", "title": "Questions with prepositions: ¿Con quién? ¿De dónde?",
        "body": "In Spanish, the preposition comes before the question word — never at the end. ¿Con quién vas? means who are you going with; ¿De dónde eres? means where are you from; ¿Para qué es esto? means what is this for. The preposition and the question word travel together: a dónde (to where), en qué (in what / on which), por qué (why). English puts the preposition at the end — who are you going with — but Spanish keeps it in front: ¿Con quién vas?",
        "examples": [
            {"es": "¿Con quién vas al cine?", "en": "Who are you going to the cinema with?"},
            {"es": "¿De dónde eres?", "en": "Where are you from?"},
            {"es": "¿Para qué es esto?", "en": "What is this for?"},
            {"es": "¿En qué mes es tu cumpleaños?", "en": "In which month is your birthday?"},
        ],
        "quiz": [
            {"q": "“¿Con quién vas al cine?” means…", "options": ["Who goes to the cinema?", "Who are you going to the cinema with?", "When do you go to the cinema?", "Where is the cinema?"], "a": 1, "why": "Con quién means with whom: who are you going with. Quién alone would be who."},
            {"q": "Fill in: “¿___ dónde eres?” (Where are you from?)", "options": ["Con", "A", "De", "En"], "a": 2, "why": "De dónde means from where: where are you from. Con would be with, a would be to, en would be in."},
            {"q": "Which question is correct in Spanish?", "options": ["¿Quién vas con?", "¿Con quién vas?", "¿Quién con vas?", "¿Con vas quién?"], "a": 1, "why": "The preposition comes before the question word: con quién. The other orders are wrong."},
        ],
    }),
    'Conjunctions and Contractions': ("app/data/grammar-lessons-2.js", {
        "id": "conjunctions-6", "title": "Que as a conjunction: creo que, dice que",
        "body": "Que is the most common conjunction in Spanish: it joins a main clause to what follows. Creo que es verdad means I think that it is true; dice que viene mañana means he says that he is coming tomorrow. English often drops that — I think it is true — but Spanish keeps que. Que also follows verbs of wanting and hoping: quiero que vengas (I want you to come), espero que llueva (I hope it rains). After quiero and espero, the second verb goes in the subjunctive — that is a later topic, but the que is already doing its job here.",
        "examples": [
            {"es": "Creo que es verdad.", "en": "I think that it is true."},
            {"es": "Dice que viene mañana.", "en": "He says that he is coming tomorrow."},
            {"es": "Quiero que vengas a la fiesta.", "en": "I want you to come to the party."},
            {"es": "Espero que llueva.", "en": "I hope it rains."},
        ],
        "quiz": [
            {"q": "“Creo que es verdad” means…", "options": ["I think it is true.", "I think it is false.", "I know it is true.", "I say it is true."], "a": 0, "why": "Creo que means I think that; es verdad means it is true. False would be falso, know would be sé, say would be digo."},
            {"q": "Fill in: “Dice ___ viene mañana.” (He says that he is coming tomorrow.)", "options": ["y", "que", "o", "pero"], "a": 1, "why": "Que joins the two clauses: dice que viene — he says that he is coming."},
            {"q": "Which sentence uses que as a conjunction?", "options": ["¿Qué es esto?", "Creo que es verdad.", "Qué bonito.", "¿Qué hora es?"], "a": 1, "why": "Only “creo que es verdad” uses que to join two clauses; the others use qué to ask or exclaim."},
        ],
    }),
    'Negation': ("app/data/grammar-lessons-2.js", {
        "id": "negation-6", "title": "Before or after the verb: nadie viene, no viene nadie",
        "body": "A negative word before the verb makes the sentence negative on its own: Nadie viene means nobody is coming; Nada es fácil means nothing is easy; Nunca llueve aquí means it never rains here. But a negative word after the verb needs no in front as well: No viene nadie, No es nada fácil, No llueve nunca aquí. The rule is simple: one negative word before the verb is enough; after the verb, add no. Both versions mean the same thing — Nadie viene and No viene nadie are the same sentence, in two shapes.",
        "examples": [
            {"es": "Nadie viene a la fiesta.", "en": "Nobody is coming to the party."},
            {"es": "No viene nadie a la fiesta.", "en": "Nobody is coming to the party."},
            {"es": "Nada es fácil.", "en": "Nothing is easy."},
            {"es": "Nunca llueve aquí.", "en": "It never rains here."},
        ],
        "quiz": [
            {"q": "Which sentence is correct on its own?", "options": ["Viene nadie.", "Nadie viene.", "Viene no nadie.", "No nadie viene."], "a": 1, "why": "Nadie before the verb makes the sentence negative on its own. After the verb it needs no: no viene nadie."},
            {"q": "Fill in: “No es ___ fácil.” (It is not easy at all.)", "options": ["todo", "nada", "alguien", "algo"], "a": 1, "why": "Nada after the verb pairs with no: no es nada fácil — it is not easy at all. Todo would mean everything, alguien someone, algo something."},
            {"q": "“Nunca llueve aquí” means…", "options": ["It always rains here.", "It sometimes rains here.", "It never rains here.", "It rains here today."], "a": 2, "why": "Nunca means never: it never rains here. Always would be siempre, sometimes a veces."},
        ],
    }),
    'Infinitives': ("app/data/grammar-lessons-2.js", {
        "id": "infinitives-6", "title": "The infinitive after gustar: me gusta leer",
        "body": "After me gusta, the second verb stays in the infinitive: Me gusta leer means I like reading — leer never changes, whatever the person: te gusta leer, le gusta leer, nos gusta leer. The same holds for encantar and interesar: Me encanta nadar, Me interesa aprender. English uses -ing here (I like reading), but Spanish uses the infinitive. The infinitive is also the form after other verbs of feeling: odio esperar (I hate waiting), prefiero estar en casa (I prefer being at home).",
        "examples": [
            {"es": "Me gusta leer.", "en": "I like reading."},
            {"es": "Me encanta nadar en el mar.", "en": "I love swimming in the sea."},
            {"es": "Me interesa aprender español.", "en": "I am interested in learning Spanish."},
            {"es": "Prefiero estar en casa.", "en": "I prefer being at home."},
        ],
        "quiz": [
            {"q": "“Me gusta leer” means…", "options": ["I like to read.", "I like to sing.", "I like to write.", "I read a lot."], "a": 0, "why": "Me gusta leer means I like to read: leer is the infinitive after gusta. Cantar would be sing, escribir would be write."},
            {"q": "Fill in: “Me encanta ___ en el mar.” (I love swimming in the sea.)", "options": ["nado", "nadar", "nadando", "nadé"], "a": 1, "why": "After encanta, the verb stays in the infinitive: nadar. Nado is the present, nadando is the gerund, nadé is the preterite."},
            {"q": "Which sentence is correct?", "options": ["Me gusta leo.", "Me gusta leer.", "Me gusta leyendo.", "Me gusta leído."], "a": 1, "why": "After gusta the verb stays in the infinitive: leer. Leo is the present, leyendo is the gerund, leído is the participle."},
        ],
    }),
    'Cardinal Numbers': ("app/data/grammar-lessons-2.js", {
        "id": "numbers-6", "title": "Millions and more: un millón, dos millones",
        "body": "After a thousand comes a million: un millón. Unlike mil, millón is a noun, so it agrees in number and needs de before another noun: un millón de personas, dos millones de libros. One million is un millón, two million is dos millones — the -es plural, like other nouns. A thousand million is mil millones, which English calls a billion. And a billion in Spanish — un billón — is a million million, so be careful with the false friend.",
        "examples": [
            {"es": "Hay un millón de personas en la ciudad.", "en": "There are a million people in the city."},
            {"es": "La empresa vale dos millones de euros.", "en": "The company is worth two million euros."},
            {"es": "Viven dos millones de personas aquí.", "en": "Two million people live here."},
            {"es": "Mil millones es un número muy grande.", "en": "A thousand million is a very big number."},
        ],
        "quiz": [
            {"q": "“Un millón de personas” means…", "options": ["a thousand people", "a million people", "a hundred people", "ten people"], "a": 1, "why": "Un millón is a million; mil would be a thousand, cien a hundred, diez ten."},
            {"q": "Fill in: “Hay dos ___ de personas en la ciudad.” (There are two million people in the city.)", "options": ["millón", "millones", "miles", "mil"], "a": 1, "why": "Two million is dos millones — millón takes the plural -es. Millón is singular, miles and mil are thousands."},
            {"q": "Which sentence is correct?", "options": ["Hay un millón personas.", "Hay un millón de personas.", "Hay un millones de personas.", "Hay una millón de personas."], "a": 1, "why": "Millón is a noun, so it needs de before another noun: un millón de personas. Un millones mixes singular and plural, una is the wrong gender."},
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
