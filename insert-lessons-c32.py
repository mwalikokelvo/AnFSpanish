#!/usr/bin/env python3
"""Cycle 32 (content round 12): append one lesson to each of the 8
next-thinnest grammar topics, preserving each file's existing
formatting. The 5 remaining 4-lesson topics, all Regional (Spain,
Argentine, Caribbean, Colombian, Panamanian), then the 3 next-thinnest
by count: the 5-lesson topics first in GRAMMAR array order (Articles,
Subject Pronouns, Alphabet and Syllables — 50 topics sit at 5, these
three are earliest in the array, the tiebreak rounds 10-11 used).
Declared counts in app.js GRAMMAR are bumped by hand after running
this (4 -> 5 for the Regional five, 5 -> 6 for the Beginner three).
Usage: python3 insert-lessons-c32.py   (run from the repo root)
"""
import json

LESSONS = {
    'Spain': ("app/data/grammar-lessons-3.js", {
        "id": "spain-5", "title": "Coger in Spain: to take, to catch, to grab",
        "body": "In Spain, coger is an everyday verb: to take, to catch, to grab. Cojo el autobús means I catch the bus; coge la llave means take the key. The forms are regular: cojo, coges, coge, cogemos, cogéis, cogen. One warning: in much of Latin America coger is a rude word, so use agarrar or tomar there instead. In Spain, nobody blinks — it is the normal word for catching a bus or taking a pen.",
        "examples": [
            {"es": "Cojo el autobús a las ocho.", "en": "I catch the bus at eight."},
            {"es": "¿Coges el tren o el autobús?", "en": "Do you take the train or the bus?"},
            {"es": "Coge la llave de la mesa.", "en": "Take the key from the table."},
            {"es": "Cogemos el metro en Sol.", "en": "We take the metro at Sol."},
        ],
        "quiz": [
            {"q": "In Spain, “Cojo el autobús” means…", "options": ["I buy the bus", "I catch the bus", "I drive the bus", "I miss the bus"], "a": 1, "why": "Coger means to catch or take in Spain: cojo el autobús — I catch the bus."},
            {"q": "Fill in: “¿___ el tren o el autobús?” (Do you take the train or the bus?)", "options": ["Coger", "Cogido", "Coges", "Cogiendo"], "a": 2, "why": "Coger is regular: coges is the tú form."},
            {"q": "Which sentence uses coger with the metro?", "options": ["Tomamos el metro en Sol.", "Cogemos el metro en Sol.", "Miramos el metro en Sol.", "Compramos el metro en Sol."], "a": 1, "why": "Only “cogemos el metro” uses coger; tomar, mirar and comprar are different verbs."},
        ],
    }),
    'Argentine': ("app/data/grammar-lessons-3.js", {
        "id": "argentine-5", "title": "El voseo in the present: vos tenés, vos podés",
        "body": "In Argentina, vos replaces tú, and the present tense changes with it: the stress moves to the end. Vos tenés (you have), vos podés (you can), vos querés (you want), vos decís (you say). The pattern is the infinitive stem + -és for -er/-ir verbs and -ás for -ar verbs: vos hablás, vos comés, vos vivís. Use vos with the same verbs as tú — only the ending changes.",
        "examples": [
            {"es": "Vos tenés razón.", "en": "You are right."},
            {"es": "Vos podés venir mañana.", "en": "You can come tomorrow."},
            {"es": "Vos querés un café?", "en": "Do you want a coffee?"},
            {"es": "Vos decís la verdad.", "en": "You are telling the truth."},
        ],
        "quiz": [
            {"q": "“Vos tenés razón” means…", "options": ["You are wrong.", "You have a reason to leave.", "You are right.", "You have no reason."], "a": 2, "why": "Tener razón is the fixed phrase for being right, and vos tenés is its voseo form."},
            {"q": "Fill in: “Vos ___ venir mañana.” (You can come tomorrow.)", "options": ["puedes", "podés", "puedo", "podemos"], "a": 1, "why": "With vos, poder becomes podés; puedes is the tú form."},
            {"q": "Which sentence uses the voseo present?", "options": ["Tú dices la verdad.", "Usted dice la verdad.", "Vosotros decís la verdad.", "Vos decís la verdad."], "a": 3, "why": "Only “vos decís” is voseo; dices is tú, dice is usted, decís is vosotros."},
        ],
    }),
    'Caribbean': ("app/data/grammar-lessons-3.js", {
        "id": "caribbean-5", "title": "Caribbean music: salsa, merengue, bachata",
        "body": "Caribbean music travels the world: la salsa from Cuba, el merengue from the Dominican Republic, la bachata too. The words are the same everywhere, and so are the verbs: bailar salsa, escuchar merengue, cantar bachata. In the Caribbean the final -s often drops in speech — bailamo for bailamos — but the written words keep it.",
        "examples": [
            {"es": "Bailamos salsa en la fiesta.", "en": "We dance salsa at the party."},
            {"es": "Me gusta el merengue.", "en": "I like merengue."},
            {"es": "Escuchamos bachata en la playa.", "en": "We listen to bachata at the beach."},
            {"es": "La salsa es música para bailar.", "en": "Salsa is music for dancing."},
        ],
        "quiz": [
            {"q": "Which of these is Caribbean music?", "options": ["la ópera", "la salsa", "el flamenco", "el tango"], "a": 1, "why": "Salsa is Caribbean; opera is Italian, flamenco is from Spain, tango is from Argentina."},
            {"q": "Fill in: “Bailamos ___ en la fiesta.” (We dance salsa at the party.)", "options": ["tango", "flamenco", "salsa", "ópera"], "a": 2, "why": "The sentence says we dance salsa at the party."},
            {"q": "“Me gusta el merengue” means…", "options": ["I dance merengue.", "I like merengue.", "I sing merengue.", "I play merengue."], "a": 1, "why": "Me gusta means I like; bailar, cantar and tocar would be dance, sing and play."},
        ],
    }),
    'Colombian': ("app/data/grammar-lessons-3.js", {
        "id": "colombian-5", "title": "Colombian coffee: tinto, perico",
        "body": "In Colombia, coffee has its own words. Un tinto is a small black coffee, no milk, often very sweet. Un perico is coffee with milk — the same word also means a parrot, so context does the work. Order un tinto en la mañana and you sound like a local. Colombians drink tinto all day, from tiny cups, standing at the corner shop.",
        "examples": [
            {"es": "Quiero un tinto, por favor.", "en": "I want a black coffee, please."},
            {"es": "Un perico es café con leche.", "en": "A perico is coffee with milk."},
            {"es": "Tomamos tinto en la mañana.", "en": "We drink black coffee in the morning."},
            {"es": "El tinto es barato y muy rico.", "en": "Black coffee is cheap and very tasty."},
        ],
        "quiz": [
            {"q": "What is a “tinto” in Colombia?", "options": ["a coffee with milk", "a tea", "a small black coffee", "a juice"], "a": 2, "why": "Un tinto is a small black coffee; coffee with milk is un perico."},
            {"q": "Fill in: “Un perico es café ___ leche.”", "options": ["sin", "con", "de", "en"], "a": 1, "why": "Un perico is coffee with milk: café con leche."},
            {"q": "Which sentence orders a black coffee?", "options": ["Quiero un perico, por favor.", "Quiero un té, por favor.", "Quiero un zumo, por favor.", "Quiero un tinto, por favor."], "a": 3, "why": "Only un tinto is a black coffee; perico has milk, té is tea, zumo is juice."},
        ],
    }),
    'Panamanian': ("app/data/grammar-lessons-3.js", {
        "id": "panamanian-5", "title": "The Panama Canal: el Canal, las esclusas, los barcos",
        "body": "The Panama Canal joins two oceans: the Atlantic and the Pacific. Big ships cross it through locks — las esclusas — that lift the ships up and down between the seas. The Canal opened in 1914 and still carries ships from the whole world. In Panama, el Canal is not just a place: it is part of the country.",
        "examples": [
            {"es": "El Canal une dos océanos.", "en": "The Canal joins two oceans."},
            {"es": "Los barcos pasan por las esclusas.", "en": "The ships pass through the locks."},
            {"es": "Muchos barcos cruzan el Canal.", "en": "Many ships cross the Canal."},
            {"es": "El Canal es muy famoso.", "en": "The Canal is very famous."},
        ],
        "quiz": [
            {"q": "What does the Panama Canal join?", "options": ["two rivers", "two oceans", "two seas and one lake", "two countries"], "a": 1, "why": "The Canal joins the Atlantic and the Pacific oceans."},
            {"q": "Fill in: “Los barcos pasan por las ___.” (The ships pass through the locks.)", "options": ["puertas", "ventanas", "esclusas", "playas"], "a": 2, "why": "Las esclusas are the locks that lift the ships."},
            {"q": "Which sentence is about the Canal?", "options": ["Muchos barcos cruzan el mar.", "Muchos barcos cruzan el Canal.", "Muchos coches cruzan el Canal.", "Muchos barcos cruzan el río."], "a": 1, "why": "Only the first has both barcos and el Canal; the others change the vehicle or the place."},
        ],
    }),
    'Articles': ("app/data/grammar-lessons-1.js", {
        "id": "articles-6", "title": "Articles with days, languages and infinitives",
        "body": "Some words almost always take the article. Days of the week take el: el lunes, el martes — Voy el lunes means I am going on Monday. Languages take el too: el español, el inglés — El español es bonito. And an infinitive used as a noun takes el: el fumar es malo, el saber es bueno. The article is part of the job of the word: it turns a day, a language or an action into a thing you can talk about.",
        "examples": [
            {"es": "El lunes voy al mercado.", "en": "On Monday I go to the market."},
            {"es": "El español es muy bonito.", "en": "Spanish is very beautiful."},
            {"es": "El fumar es malo para la salud.", "en": "Smoking is bad for your health."},
            {"es": "Los martes estudio español.", "en": "On Tuesdays I study Spanish."},
        ],
        "quiz": [
            {"q": "Fill in: “___ lunes voy al mercado.” (On Monday I go to the market.)", "options": ["Un", "La", "El", "Los"], "a": 2, "why": "Days of the week take el: el lunes."},
            {"q": "Which sentence is correct? (Spanish is very beautiful.)", "options": ["Español es muy bonito.", "Un español es muy bonito.", "El español es muy bonito.", "La español es muy bonito."], "a": 2, "why": "Languages take el: el español. Un would mean “a Spanish person”, la is the wrong gender."},
            {"q": "“El fumar es malo” uses el because…", "options": ["fumar is a day of the week", "the infinitive is used as a noun", "fumar is a language", "fumar is a place"], "a": 1, "why": "An infinitive used as a noun takes el: el fumar — smoking."},
        ],
    }),
    'Subject Pronouns': ("app/data/grammar-lessons-1.js", {
        "id": "subject-pronouns-6", "title": "When to drop the pronoun: hablo, not yo hablo",
        "body": "Spanish drops the subject pronoun most of the time, because the verb ending already says who is acting. Hablo español is enough — the -o says yo. Comemos en casa is enough — the -emos says nosotros. Keep the pronoun only for emphasis or contrast: yo hablo español, pero ella habla inglés. Or to clear up él/ella/usted, which share the same verb forms.",
        "examples": [
            {"es": "Hablo español todos los días.", "en": "I speak Spanish every day."},
            {"es": "Comemos en casa.", "en": "We eat at home."},
            {"es": "¿Tú vienes mañana?", "en": "Are you coming tomorrow?"},
            {"es": "Ellos viven en Madrid.", "en": "They live in Madrid."},
        ],
        "quiz": [
            {"q": "Why can “Hablo español” drop the yo?", "options": ["hablo is an infinitive", "the -o ending already says yo", "español is the subject", "yo is never used"], "a": 1, "why": "The -o ending marks the first person, so yo adds nothing."},
            {"q": "Which sentence has NO subject pronoun?", "options": ["Yo hablo español todos los días.", "Hablo español todos los días.", "Hablo yo español todos los días.", "Yo hablo español todos los días yo."], "a": 1, "why": "Only the first has no pronoun; the others say yo."},
            {"q": "Which one-word verb means “we eat”?", "options": ["Como", "Comen", "Comemos", "Coméis"], "a": 2, "why": "Comemos is the nosotros form; como is yo, comen is ellos, coméis is vosotros."},
        ],
    }),
    'Alphabet and Syllables': ("app/data/grammar-lessons-1.js", {
        "id": "alphabet-6", "title": "Silent letters: the h never sounds",
        "body": "Spanish spelling is almost exactly what you hear — with one big exception: the letter h never sounds. Hola sounds like ola, hacer like acer, hablar like ablar. The h is silent at the start of a word, and it is silent inside too: hoy, hermano, hotel. Learn to write it even though you never hear it — hola with an h, hora with an h, hacer with an h.",
        "examples": [
            {"es": "La hache no se pronuncia.", "en": "The letter h is not pronounced."},
            {"es": "Hablo con mi hermano.", "en": "I talk with my brother."},
            {"es": "Hago la tarea en casa.", "en": "I do the homework at home."},
            {"es": "Hoy es un día bonito.", "en": "Today is a beautiful day."},
        ],
        "quiz": [
            {"q": "Which word has a silent h?", "options": ["casa", "hola", "mesa", "libro"], "a": 1, "why": "Hola starts with a silent h; casa, mesa and libro have no h."},
            {"q": "Fill in: “___ablo con mi hermano.” (I talk with my brother.)", "options": ["Ch", "J", "H", "G"], "a": 2, "why": "Hablo starts with a silent h."},
            {"q": "“La h no se pronuncia” means…", "options": ["The h is very loud.", "The h is new.", "The h is not pronounced.", "The h is long."], "a": 2, "why": "Pronunciar means to pronounce; no se pronuncia means it is not pronounced."},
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
