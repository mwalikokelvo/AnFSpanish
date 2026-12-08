#!/usr/bin/env python3
"""Cycle 23: append one lesson to each of the 8 thinnest grammar topics
(4 lessons each -> 5), preserving each file's existing formatting.
Usage: python3 insert-lessons-c23.py   (run from the repo root)
"""
import json

LESSONS = {
    'Subject Pronouns': ("app/data/grammar-lessons-1.js", {
        "id": "subject-pronouns-5", "title": "The pronoun for emphasis and contrast",
        "body": "Spanish drops the subject pronoun most of the time, because the verb ending already says who is acting — hablo means “I speak” on its own. So when the pronoun does appear, it means something: emphasis or contrast. Yo hablo español, pero él habla inglés puts the two speakers side by side. ¿Vienes tú o voy yo? asks which of us. Ella sí viene, yo no draws the line between her and me. Use the pronoun when you compare, correct, or insist — and leave it out the rest of the time.",
        "examples": [
            {"es": "Yo hablo español, pero él habla inglés.", "en": "I speak Spanish, but he speaks English."},
            {"es": "¿Vienes tú o voy yo?", "en": "Are you coming, or am I going?"},
            {"es": "Ella sí viene, yo no.", "en": "She is coming, I am not."},
            {"es": "Nosotros estudiamos, ellos juegan.", "en": "We study, they play."},
        ],
        "quiz": [
            {"q": "What does the pronoun “yo” add in “Yo hablo español, pero él habla inglés”?", "options": ["nothing, it is always needed", "emphasis and contrast with él", "it changes the tense", "it makes it formal"], "a": 1, "why": "The pronoun appears to contrast yo with él."},
            {"q": "Fill in: “¿Vienes ___ o voy yo?” (you, for contrast).", "options": ["tú", "yo", "él", "usted"], "a": 0, "why": "Tú marks the contrast: you or me."},
            {"q": "Which sentence uses the pronoun for emphasis?", "options": ["Hablo español", "Yo hablo español, pero él habla inglés", "Hablas español", "Habla español"], "a": 1, "why": "Yo and él are there to contrast the two speakers."},
        ],
    }),
    'Present Progressive': ("app/data/grammar-lessons-1.js", {
        "id": "present-progressive-5", "title": "Progressive with seguir, llevar, and ir",
        "body": "Estar + gerund is not the only progressive. Seguir + gerund means “keep doing”: sigo estudiando — I keep studying. Llevar + time + gerund means “have been doing for…”: llevo dos horas esperando — I have been waiting for the train for two hours. Ir + gerund means “gradually”: voy aprendiendo poco a poco — I am learning little by little. The gerund stays the same; only the helper verb changes the meaning.",
        "examples": [
            {"es": "Sigo estudiando español cada día.", "en": "I keep studying Spanish every day."},
            {"es": "Llevo dos horas esperando el tren.", "en": "I have been waiting for the train for two hours."},
            {"es": "Voy aprendiendo poco a poco.", "en": "I am learning little by little."},
            {"es": "Siguen trabajando en el jardín.", "en": "They keep working in the garden."},
        ],
        "quiz": [
            {"q": "What does “sigo estudiando” mean?", "options": ["I studied", "I keep studying", "I will study", "I studied yesterday"], "a": 1, "why": "Seguir + gerund means keep doing."},
            {"q": "Fill in: “Llevo dos horas ___ el tren” (waiting).", "options": ["espero", "esperar", "esperando", "esperado"], "a": 2, "why": "Llevar + time takes the gerund: esperando."},
            {"q": "Which helper verb means “gradually” with the gerund?", "options": ["estar", "seguir", "llevar", "ir"], "a": 3, "why": "Ir + gerund is gradual: voy aprendiendo poco a poco."},
        ],
    }),
    'Asking Questions': ("app/data/grammar-lessons-1.js", {
        "id": "asking-questions-5", "title": "Cuál or qué: choosing the right word",
        "body": "Cuál and qué both translate as “what” or “which”, but they do different jobs. Use cuál when you choose from a set: ¿cuál es tu color favorito? — which one is your favourite? Use qué before a noun: ¿qué libro quieres leer? — which book do you want to read? And use qué before ser to ask what something is: ¿qué es una paella? — what is a paella? If you can point at the options, use cuál; if you name the thing, use qué.",
        "examples": [
            {"es": "¿Cuál es tu color favorito?", "en": "What is your favourite colour?"},
            {"es": "¿Qué libro quieres leer?", "en": "Which book do you want to read?"},
            {"es": "¿Qué es una paella?", "en": "What is a paella?"},
            {"es": "¿Cuál de los dos prefieres?", "en": "Which of the two do you prefer?"},
        ],
        "quiz": [
            {"q": "Which asks “What is your favourite colour?”?", "options": ["¿Qué es tu color favorito?", "¿Cuál es tu color favorito?", "¿Cuándo es tu color favorito?", "¿Dónde es tu color favorito?"], "a": 1, "why": "Cuál chooses from a set: cuál es tu color favorito."},
            {"q": "Fill in: “¿___ libro quieres leer?” (which book).", "options": ["Cuál", "Qué", "Quién", "Cuánto"], "a": 1, "why": "Qué goes before the noun: qué libro."},
            {"q": "How do you ask what something is?", "options": ["¿Cuál es una paella?", "¿Qué es una paella?", "¿Quién es una paella?", "¿Cuándo es una paella?"], "a": 1, "why": "Qué before ser asks for a definition: qué es una paella."},
        ],
    }),
    'Conjunctions and Contractions': ("app/data/grammar-lessons-2.js", {
        "id": "conjunctions-5", "title": "Pero, sino, sino que: three ways to say but",
        "body": "Pero is the everyday “but”: es caro, pero es bueno — it is expensive, but it is good. Sino corrects after a negative: no es rojo, sino azul — it is not red, but blue. The first part says what something is not, and sino gives the truth instead. When the correction has its own verb, use sino que: no duermo, sino que trabajo — I am not sleeping, but working. Remember: sino follows a negative; pero does not need one.",
        "examples": [
            {"es": "Es caro, pero es bueno.", "en": "It is expensive, but it is good."},
            {"es": "No es rojo, sino azul.", "en": "It is not red, but blue."},
            {"es": "No hablo inglés, sino español.", "en": "I do not speak English, but Spanish."},
            {"es": "No duermo, sino que trabajo.", "en": "I am not sleeping, but working."},
        ],
        "quiz": [
            {"q": "What does “no es rojo, sino azul” mean?", "options": ["it is red and blue", "it is not red, but blue", "it is red, but not blue", "it is neither red nor blue"], "a": 1, "why": "Sino corrects after a negative: not red, but blue."},
            {"q": "Fill in: “No duermo, ___ trabajo” (but working).", "options": ["pero", "sino", "sino que", "aunque"], "a": 2, "why": "The correction has its own verb, so it takes sino que."},
            {"q": "When do you use “sino”?", "options": ["after any sentence", "after a negative, to correct it", "to start a question", "before a noun only"], "a": 1, "why": "Sino follows a negative and gives the truth instead."},
        ],
    }),
    'Negation': ("app/data/grammar-lessons-2.js", {
        "id": "negation-5", "title": "Ningún or ninguno: the short form before nouns",
        "body": "Ningún and ninguno are the same word in two shapes. Before a masculine singular noun, use the short form ningún: no tengo ningún problema — I have no problem; no hay ningún tren hoy — there is no train today. Standing alone, use the full form ninguno: ¿tienes un libro? No, no tengo ninguno — no, I do not have any. Ningún only ever goes before a noun; anywhere else, it is ninguno.",
        "examples": [
            {"es": "No tengo ningún problema.", "en": "I have no problem."},
            {"es": "No hay ningún tren hoy.", "en": "There is no train today."},
            {"es": "¿Tienes un libro? No, no tengo ninguno.", "en": "Do you have a book? No, I do not have any."},
            {"es": "Ningún amigo vino a la fiesta.", "en": "No friend came to the party."},
        ],
        "quiz": [
            {"q": "Which is correct before “problema”?", "options": ["ninguno problema", "ningún problema", "ninguna problema", "ningunos problema"], "a": 1, "why": "Before a masculine singular noun it is ningún: ningún problema."},
            {"q": "Fill in: “No, no tengo ___” (any, standing alone).", "options": ["ningún", "ninguno", "ninguna", "nada"], "a": 1, "why": "Standing alone it is the full form: ninguno."},
            {"q": "What does “ningún amigo vino” mean?", "options": ["a friend came", "no friend came", "every friend came", "my friend came"], "a": 1, "why": "Ningún amigo vino: no friend came."},
        ],
    }),
    'Telling Time': ("app/data/grammar-lessons-2.js", {
        "id": "time-5", "title": "En punto, y cuarto, y media, menos cuarto",
        "body": "Four set phrases cover the exact times. En punto means on the dot: son las tres en punto — it is three o’clock exactly. Y cuarto is quarter past: es la una y cuarto — it is quarter past one. Y media is half past: son las dos y media — it is half past two. Menos cuarto is quarter to: son las cuatro menos cuarto — it is quarter to four. Note the singular for one o’clock: es la una, but son las dos, son las tres.",
        "examples": [
            {"es": "Son las tres en punto.", "en": "It is three o’clock exactly."},
            {"es": "Es la una y cuarto.", "en": "It is quarter past one."},
            {"es": "Son las dos y media.", "en": "It is half past two."},
            {"es": "Son las cuatro menos cuarto.", "en": "It is quarter to four."},
        ],
        "quiz": [
            {"q": "What does “son las tres en punto” mean?", "options": ["it is about three", "it is three o’clock exactly", "it is three thirty", "it is quarter to three"], "a": 1, "why": "En punto means on the dot: exactly three."},
            {"q": "Fill in: “Son las cuatro ___” (quarter to).", "options": ["y cuarto", "y media", "menos cuarto", "en punto"], "a": 2, "why": "Menos cuarto is quarter to: son las cuatro menos cuarto."},
            {"q": "Which is the singular form?", "options": ["son las dos", "es la una", "son las tres", "son las cuatro"], "a": 1, "why": "One o’clock is singular: es la una."},
        ],
    }),
    'Adverbs': ("app/data/grammar-lessons-2.js", {
        "id": "adverbs-5", "title": "Where the adverb goes",
        "body": "Most adverbs go after the verb: hablo bien, canta muy bien, trabajo mucho. Adverbs of degree like muy go before the adjective or adverb they strengthen: muy grande, muy bien. But time adverbs like nunca and siempre usually go before the verb: nunca voy al cine — I never go to the cinema; siempre estudio por la mañana — I always study in the morning. Put the adverb in its usual place and the sentence sounds natural.",
        "examples": [
            {"es": "Hablo español bien.", "en": "I speak Spanish well."},
            {"es": "Ella canta muy bien.", "en": "She sings very well."},
            {"es": "Nunca voy al cine.", "en": "I never go to the cinema."},
            {"es": "Siempre estudio por la mañana.", "en": "I always study in the morning."},
        ],
        "quiz": [
            {"q": "Where does “bien” go in “hablo español bien”?", "options": ["before the verb", "after the verb", "at the start", "it does not matter"], "a": 1, "why": "Most adverbs go after the verb: hablo bien."},
            {"q": "Fill in: “___ voy al cine” (never).", "options": ["Voy nunca", "Nunca voy", "Nunca no voy", "Voy nunca no"], "a": 1, "why": "Nunca usually goes before the verb: nunca voy."},
            {"q": "Where does “muy” go?", "options": ["after the adjective", "before the adjective it strengthens", "at the end", "before the verb"], "a": 1, "why": "Muy goes before the adjective or adverb: muy grande, muy bien."},
        ],
    }),
    'False Cognates': ("app/data/grammar-lessons-2.js", {
        "id": "false-cognates-5", "title": "Sensible, asistir, contestar, realizar",
        "body": "Four more everyday traps. Sensible means sensitive, not sensible: mi hermana es muy sensible — my sister is very sensitive. If you mean sensible, say sensato. Asistir means to attend, not to assist: asisto a clase cada día — I attend class every day. Contestar means to answer, not to contest: contesta la pregunta — answer the question. Realizar means to carry out or achieve, not to realize: quiero realizar mi sueño — I want to achieve my dream.",
        "examples": [
            {"es": "Mi hermana es muy sensible.", "en": "My sister is very sensitive."},
            {"es": "Asisto a clase cada día.", "en": "I attend class every day."},
            {"es": "Contesta la pregunta, por favor.", "en": "Answer the question, please."},
            {"es": "Quiero realizar mi sueño de viajar.", "en": "I want to achieve my dream of travelling."},
        ],
        "quiz": [
            {"q": "What does “mi hermana es muy sensible” mean?", "options": ["my sister is very sensible", "my sister is very sensitive", "my sister is very sensational", "my sister is very sensible and sensitive"], "a": 1, "why": "Sensible means sensitive, not sensible."},
            {"q": "How do you say “I attend class every day”?", "options": ["Ayudo a clase cada día", "Asisto a clase cada día", "Contesto a clase cada día", "Realizo a clase cada día"], "a": 1, "why": "Asistir means to attend: asisto a clase."},
            {"q": "What does “contesta la pregunta” mean?", "options": ["contest the question", "answer the question", "ask the question", "write the question"], "a": 1, "why": "Contestar means to answer: contesta la pregunta."},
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
