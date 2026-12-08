#!/usr/bin/env python3
"""Cycle 37 (content round 14): append one lesson to each of the 8
next-thinnest grammar topics, preserving each file's existing
formatting. The 44 remaining 5-lesson topics; next 8 in GRAMMAR array
order are Telling Time, Adverbs, False Cognates, Verbal Periphrasis,
Gender: Nouns and Pronouns, Gender: Adjectives, Simple and Informal
Future, Conditional. Declared counts in app.js GRAMMAR are
bumped by hand after running this (5 -> 6 for all eight).
Usage: python3 insert-lessons-c37.py   (run from the repo root)
"""
import json

LESSONS = {
    'Telling Time': ("app/data/grammar-lessons-2.js", {
        "id": "time-6", "title": "The 24-hour clock: las quince son las tres",
        "body": "In Spain, timetables, train stations and TV guides use the 24-hour clock: the hours run from 0 to 23, so 3 in the afternoon is las quince, and 8 in the evening is las veinte. You still say the time with ser: Son las quince means it is 3 p.m. To change a 24-hour time into a 12-hour one, take away 12 from any hour past 12: 15 minus 12 is 3, so las quince is las tres de la tarde. Morning hours stay the same: las nueve is 9 a.m. Midnight is las doce de la noche; written in 24-hour time it is 00:00. When you see 20:30 on a ticket, read it as las veinte y media — half past eight in the evening.",
        "examples": [
            {"es": "El tren sale a las quince y media.", "en": "The train leaves at 3:30 p.m."},
            {"es": "Son las veinte y es la hora de cenar.", "en": "It is 8 p.m. and it is time for dinner."},
            {"es": "La película empieza a las veintidós.", "en": "The film starts at 10 p.m."},
            {"es": "El avión llega a las nueve de la mañana.", "en": "The plane arrives at 9 a.m."},
        ],
        "quiz": [
            {"q": "“Son las quince” means…", "options": ["It is 3 a.m.", "It is 3 p.m.", "It is 5 p.m.", "It is 1 p.m."], "a": 1, "why": "In the 24-hour clock, 15 is 3 in the afternoon: 15 minus 12 is 3, so las quince is las tres de la tarde."},
            {"q": "Fill in: “El tren sale a las ___.” (The train leaves at 8 p.m.)", "options": ["ocho", "dieciocho", "veinte", "ocho de la mañana"], "a": 2, "why": "8 p.m. is 20 in the 24-hour clock: las veinte. Dieciocho is 6 p.m., and ocho on its own does not say morning or evening."},
            {"q": "Which time is 22:00?", "options": ["las diez de la noche", "las diez de la mañana", "las doce de la noche", "las dos de la tarde"], "a": 0, "why": "22 minus 12 is 10, so 22:00 is las diez de la noche. Las diez de la mañana would be 10:00."},
        ],
    }),
    'Adverbs': ("app/data/grammar-lessons-2.js", {
        "id": "adverbs-6", "title": "How much: mucho, poco, demasiado, bastante",
        "body": "Mucho, poco, demasiado and bastante say how much — but watch what they sit next to. After a verb they are adverbs and never change: trabajo mucho (I work a lot), duermo poco (I sleep little), hablas demasiado (you talk too much), estudio bastante (I study quite a lot). Before a noun they are adjectives and agree in gender and number: tengo mucho trabajo, tengo muchos libros, tengo poca paciencia, tengo bastantes amigos. The test is simple: if the word after it is a noun, it must agree; if it follows a verb, it stays as it is. Note the meaning shift: demasiado means too much (more than wanted), while bastante means quite a lot — or enough, depending on the sentence: tengo bastante dinero can mean I have quite a lot of money, or I have enough money.",
        "examples": [
            {"es": "Trabajo mucho todos los días.", "en": "I work a lot every day."},
            {"es": "Tengo muchos libros en casa.", "en": "I have a lot of books at home."},
            {"es": "Duermo poco y estoy cansado.", "en": "I sleep little and I am tired."},
            {"es": "Hablas demasiado rápido.", "en": "You talk too fast."},
        ],
        "quiz": [
            {"q": "“Trabajo mucho” — mucho is…", "options": ["an adjective, so it agrees with trabajo", "an adverb, so it never changes", "a verb", "a pronoun"], "a": 1, "why": "After the verb trabajo, mucho is an adverb: it says how much you work, and adverbs never change for gender or number."},
            {"q": "Fill in: “Tengo ___ libros en casa.” (I have a lot of books at home.)", "options": ["mucho", "muchos", "mucha", "muchas"], "a": 1, "why": "Libros is masculine plural, so the adjective before it is muchos. Mucho is singular, mucha and muchas are feminine."},
            {"q": "Which sentence means “You talk too fast”?", "options": ["Hablas bastante rápido.", "Hablas demasiado rápido.", "Hablas poco rápido.", "Hablas mucho rápido."], "a": 1, "why": "Demasiado means too much — more than wanted. Bastante is quite a lot, poco is little, and mucho on its own means a lot, not too much."},
        ],
    }),
    'False Cognates': ("app/data/grammar-lessons-2.js", {
        "id": "false-cognates-6", "title": "Ropa, sopa, fábrica: four more traps",
        "body": "Four more everyday words that look like English but mean something else. Ropa looks like rope, but it means clothes: la ropa is what you wear, and rope is la cuerda. Sopa looks like soap, but it means soup: tomo una sopa means I have a soup, and soap is el jabón. Fábrica looks like fabric, but it means factory: una fábrica de chocolate makes chocolate, and fabric is la tela. And arena looks like a sports arena, but it usually means sand: la arena de la playa is the sand on the beach, and a sports arena is el estadio. The trick is the same as always: when a word looks too easy, check it before you trust it.",
        "examples": [
            {"es": "La ropa está en el armario.", "en": "The clothes are in the wardrobe."},
            {"es": "Tomo una sopa de verduras.", "en": "I have a vegetable soup."},
            {"es": "Mi padre trabaja en una fábrica.", "en": "My father works in a factory."},
            {"es": "La arena de la playa es blanca.", "en": "The sand on the beach is white."},
        ],
        "quiz": [
            {"q": "“La ropa” means…", "options": ["the rope", "the clothes", "the roof", "the road"], "a": 1, "why": "Ropa means clothes. Rope is la cuerda, roof is el techo, road is la carretera."},
            {"q": "Fill in: “Tomo una ___ de verduras.” (I have a vegetable soup.)", "options": ["sopa", "jabón", "ropa", "fábrica"], "a": 0, "why": "Sopa is soup. Jabón is soap, ropa is clothes, fábrica is a factory."},
            {"q": "Which sentence means “The sand on the beach is white”?", "options": ["La arena de la playa es blanca.", "La fábrica de la playa es blanca.", "La ropa de la playa es blanca.", "La sopa de la playa es blanca."], "a": 0, "why": "Arena means sand. Fábrica is a factory, ropa is clothes, sopa is soup — none of them is sand."},
        ],
    }),
    'Verbal Periphrasis': ("app/data/grammar-lessons-2.js", {
        "id": "periphrasis-6", "title": "Llevar + gerund: how long you have been doing it",
        "body": "Llevar + gerund says how long you have been doing something: Llevo dos años estudiando español means I have been studying Spanish for two years. The time goes between llevar and the gerund: llevo una hora esperando (I have been waiting for an hour), llevamos tres meses viviendo aquí (we have been living here for three months). Llevar changes with the person — llevo, llevas, lleva, llevamos — but the gerund never changes. To ask the question, use cuánto tiempo: ¿Cuánto tiempo llevas estudiando? (How long have you been studying?). It is the natural answer to “how long” when the action is still going on.",
        "examples": [
            {"es": "Llevo dos años estudiando español.", "en": "I have been studying Spanish for two years."},
            {"es": "Llevo una hora esperando el tren.", "en": "I have been waiting for the train for an hour."},
            {"es": "¿Cuánto tiempo llevas viviendo aquí?", "en": "How long have you been living here?"},
            {"es": "Llevamos tres meses trabajando juntos.", "en": "We have been working together for three months."},
        ],
        "quiz": [
            {"q": "“Llevo dos años estudiando español” means…", "options": ["I studied Spanish two years ago.", "I have been studying Spanish for two years.", "I will study Spanish for two years.", "I study Spanish twice a year."], "a": 1, "why": "Llevar + time + gerund means you have been doing it for that long — and you are still doing it. Two years ago would be hace dos años, will study would be estudiaré."},
            {"q": "Fill in: “Llevo una hora ___ el tren.” (I have been waiting for the train for an hour.)", "options": ["espero", "esperar", "esperando", "esperado"], "a": 2, "why": "Llevar takes the gerund: esperando. Espero is the present, esperar the infinitive, esperado the participle."},
            {"q": "Which question asks how long someone has been studying?", "options": ["¿Cuándo estudias?", "¿Dónde estudias?", "¿Cuánto tiempo llevas estudiando?", "¿Qué estudias?"], "a": 2, "why": "¿Cuánto tiempo llevas estudiando? asks how long you have been studying. Cuándo asks when, dónde asks where, qué asks what."},
        ],
    }),
    'Gender: Nouns and Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "gender-nouns-6", "title": "El agua is feminine: el before stressed a",
        "body": "Some feminine nouns start with a stressed a or ha, and in the singular they take el instead of la: el agua (the water), el águila (the eagle), el hacha (the axe), el aula (the classroom). The noun is still feminine — the el is only there because la agua would be hard to say: two a sounds running together. You can tell it is feminine from the adjective and the plural: el agua fría (the cold water — fría is feminine), las aguas (the waters — las, not los). So the rule is: el in the singular, las in the plural, and feminine adjectives throughout: el aula grande, el águila blanca.",
        "examples": [
            {"es": "El agua está fría.", "en": "The water is cold."},
            {"es": "Las aguas del río son claras.", "en": "The waters of the river are clear."},
            {"es": "El águila vuela muy alto.", "en": "The eagle flies very high."},
            {"es": "El aula es grande y tiene ventanas.", "en": "The classroom is big and has windows."},
        ],
        "quiz": [
            {"q": "“El agua” is…", "options": ["masculine, because it takes el", "feminine, but it takes el in the singular", "plural", "neuter"], "a": 1, "why": "Agua is feminine — el agua fría, las aguas. It takes el only in the singular because la agua would run two a sounds together."},
            {"q": "Fill in: “Las ___ del río son claras.” (The waters of the river are clear.)", "options": ["agua", "aguas", "águilas", "aulas"], "a": 1, "why": "The plural of el agua is las aguas — the noun is feminine, so the plural article is las. Agua is singular, águilas are eagles, aulas are classrooms."},
            {"q": "Which adjective matches “el agua”?", "options": ["frío", "fría", "fríos", "frías"], "a": 1, "why": "Agua is feminine, so the adjective is fría: el agua fría. Frío is masculine, fríos masculine plural, frías feminine plural."},
        ],
    }),
    'Gender: Adjectives': ("app/data/grammar-lessons-3.js", {
        "id": "gender-adjectives-6", "title": "Trabajador, trabajadora: adjectives that add -a",
        "body": "Some adjectives do not switch -o to -a — they add -a to a consonant ending. Adjectives ending in -or add -a for the feminine: trabajador becomes trabajadora, hablador becomes habladora. The same happens with -ón and -án: holgazán becomes holgazana, charlatán becomes charlatana. And adjectives of nationality ending in a consonant do the same: inglés becomes inglesa, francés becomes francesa, español becomes española. The plural follows the usual rule: trabajadores, trabajadoras, ingleses, inglesas. Adjectives ending in -e or most other consonants do not change for gender at all, so the -a only appears after -or, -ón, -án and nationality endings.",
        "examples": [
            {"es": "Mi padre es muy trabajador.", "en": "My father is very hard-working."},
            {"es": "Mi madre es muy trabajadora.", "en": "My mother is very hard-working."},
            {"es": "Ella es francesa y él es inglés.", "en": "She is French and he is English."},
            {"es": "Los estudiantes españoles son simpáticos.", "en": "The Spanish students are nice."},
        ],
        "quiz": [
            {"q": "The feminine of “trabajador” is…", "options": ["trabajadora", "trabajadore", "trabajador", "trabajadores"], "a": 0, "why": "Adjectives in -or add -a for the feminine: trabajadora. Trabajadore is not a word, trabajador is the masculine, trabajadores is the masculine plural."},
            {"q": "Fill in: “Ella es ___.” (She is French.)", "options": ["francés", "francesa", "franceses", "frances"], "a": 1, "why": "Ella is feminine, so the nationality adjective takes -a: francesa. Francés is masculine, franceses is plural."},
            {"q": "Which pair is correct?", "options": ["un hombre trabajadora / una mujer trabajador", "un hombre trabajador / una mujer trabajadora", "un hombre trabajadora / una mujer trabajadora", "un hombre trabajador / una mujer trabajador"], "a": 1, "why": "Trabajador goes with a masculine noun, trabajadora with a feminine one: un hombre trabajador, una mujer trabajadora."},
        ],
    }),
    'Simple and Informal Future': ("app/data/grammar-lessons-3.js", {
        "id": "future-6", "title": "Cuando vengas, no cuando vendrás",
        "body": "After cuando talking about the future, Spanish does not use the future tense — it uses the present subjunctive. Cuando vengas a Madrid means when you come to Madrid (in the future): vengas is the subjunctive, not vendrás. The same holds after hasta que and en cuanto: Te espero hasta que vuelvas (I will wait until you come back), En cuanto llegues, empezamos (As soon as you arrive, we start). The main clause can stay in the future or the present — te llamaré cuando vengas is also right — but the cuando clause itself never takes the future tense. English uses the present here (when you come), and Spanish uses the subjunctive for the same reason: the event has not happened yet.",
        "examples": [
            {"es": "Te llamo cuando llegue a casa.", "en": "I will call you when I get home."},
            {"es": "Te llamaré cuando vengas a Madrid.", "en": "I will call you when you come to Madrid."},
            {"es": "Te espero hasta que vuelvas.", "en": "I will wait until you come back."},
            {"es": "En cuanto llegues, empezamos.", "en": "As soon as you arrive, we start."},
        ],
        "quiz": [
            {"q": "“Te llamo cuando llegue” — llegue is…", "options": ["the future tense", "the present subjunctive", "the preterite", "the infinitive"], "a": 1, "why": "After cuando for a future event, Spanish uses the present subjunctive: llegue. The future (llegaré) never goes in the cuando clause."},
            {"q": "Fill in: “Te llamaré cuando ___ a Madrid.” (I will call you when you come to Madrid.)", "options": ["vienes", "vendrás", "vengas", "venir"], "a": 2, "why": "The cuando clause takes the present subjunctive: vengas. Vendrás is the future and never goes after cuando; vienes is the present indicative, venir the infinitive."},
            {"q": "Which sentence is correct?", "options": ["Te espero hasta que volverás.", "Te espero hasta que vuelves.", "Te espero hasta que vuelvas.", "Te espero hasta que volver."], "a": 2, "why": "Hasta que for a future event takes the present subjunctive: vuelvas. Volverás is the future, vuelves the present indicative, volver the infinitive."},
        ],
    }),
    'Conditional': ("app/data/grammar-lessons-3.js", {
        "id": "conditional-6", "title": "Deberías: the conditional for advice",
        "body": "The conditional is the natural tense for advice. Debería means I should, deberías means you should: Deberías estudiar más (You should study more), Deberías descansar (You should rest). Tendría que means would have to, a softer obligation: Tendrías que hablar con el profesor (You would have to talk to the teacher). And podría softens a suggestion: Podrías probar otra vez (You could try again). Debería and podría take the infinitive directly; tener que needs que before the infinitive. Advice with debería is direct but polite: it says what would be best, not what you must do.",
        "examples": [
            {"es": "Deberías estudiar más.", "en": "You should study more."},
            {"es": "Deberías descansar un poco.", "en": "You should rest a little."},
            {"es": "Tendrías que hablar con el profesor.", "en": "You would have to talk to the teacher."},
            {"es": "Podrías probar otra vez.", "en": "You could try again."},
        ],
        "quiz": [
            {"q": "“Deberías estudiar más” means…", "options": ["You must study more.", "You should study more.", "You studied more.", "You will study more."], "a": 1, "why": "Deberías is the conditional of deber: you should. Must would be debes, studied would be estudiaste, will study would be estudiarás."},
            {"q": "Fill in: “___ probar otra vez.” (You could try again.)", "options": ["Puedes", "Podrías", "Probaste", "Probarás"], "a": 1, "why": "Podrías is the conditional of poder: you could. Puedes is the present (you can), probaste is the preterite, probarás is the future."},
            {"q": "Which sentence gives advice?", "options": ["Debes estudiar más.", "Estudia más.", "Deberías estudiar más.", "Estudiaste más."], "a": 2, "why": "Deberías estudiar más is advice with the conditional: you should. Debes is an obligation (you must), estudia is a command, estudiaste is the past."},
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
