#!/usr/bin/env python3
"""Cycle 40 (content round 15): append one lesson to each of the 8
next-thinnest grammar topics, preserving each file's existing
formatting. The 36 remaining 5-lesson topics; next 8 in GRAMMAR array
order are Comparatives and Superlatives, More Ser vs. Estar,
Possessive Adjectives and Pronouns, Demonstrative Adjectives &
Pronouns, Ordinal Numbers, Prepositional Pronouns, Reflexive Verbs
and Pronouns, Reciprocal Pronouns. Declared counts in app.js GRAMMAR
are bumped by hand after running this (5 -> 6 for all eight).
Usage: python3 insert-lessons-c40.py   (run from the repo root)
"""
import json

LESSONS = {
    'Comparatives and Superlatives': ("app/data/grammar-lessons-3.js", {
        "id": "comparatives-6", "title": "Better and worse as adverbs: canta mejor, habla peor",
        "body": "When you compare how someone does something, the comparative sits after the verb and never changes: habla más rápido (he speaks faster), canta mejor (she sings better), escribe peor (he writes worse). Mejor and peor are the comparative forms of bien and mal: bien becomes mejor, mal becomes peor — and as adverbs they never agree with anything. Más and menos work the same way: corre más rápido, duerme menos. Watch the trap: bueno and malo are adjectives (un buen libro, una mala idea), while bien and mal are adverbs (habla bien, canta mal). So better after a verb is mejor, never más bueno: Ella canta mejor que yo, not más buena.",
        "examples": [
            {"es": "Ella canta mejor que yo.", "en": "She sings better than I do."},
            {"es": "Habla más despacio, por favor.", "en": "Speak more slowly, please."},
            {"es": "Hoy duermo menos que ayer.", "en": "Today I sleep less than yesterday."},
            {"es": "Pedro corre más rápido que Luis.", "en": "Pedro runs faster than Luis."},
        ],
        "quiz": [
            {"q": "“Ella canta mejor que yo” means…", "options": ["She sings better than I do.", "She sings worse than I do.", "She sang better than I did.", "She sings as well as I do."], "a": 0, "why": "Mejor is the comparative of bien: better. Peor would be worse, and tanto como would be as well as."},
            {"q": "Fill in: “Habla ___ despacio, por favor.” (Speak more slowly, please.)", "options": ["más", "mejor", "muy", "menos"], "a": 0, "why": "Más despacio is more slowly. Mejor means better, muy means very, and menos means less — the opposite."},
            {"q": "Which sentence is correct?", "options": ["Ella canta más buena que yo.", "Ella canta mejor que yo.", "Ella canta más bien que yo.", "Ella canta buena que yo."], "a": 1, "why": "After a verb, better is mejor — más buena mixes the adjective bueno with a verb, and más bien is not the comparative of bien."},
        ],
    }),
    'More Ser vs. Estar': ("app/data/grammar-lessons-3.js", {
        "id": "more-ser-estar-6", "title": "Estar de: estoy de vacaciones, está de viaje",
        "body": "Estar de plus a noun says what someone is doing, or how they are, right now and only for a while: estoy de vacaciones (I am on holiday), está de viaje (he is travelling), está de pie (he is standing), estamos de luto (we are in mourning). It is always estar, never ser — because the state is temporary. Ser de plus a noun is different: it says origin or material: soy de Kenia (I am from Kenya), la mesa es de madera (the table is made of wood). The test is simple: if you can add por ahora (for now), it is estar de; if it says where you are from or what something is made of, it is ser de.",
        "examples": [
            {"es": "Estoy de vacaciones en la playa.", "en": "I am on holiday at the beach."},
            {"es": "Mi padre está de viaje esta semana.", "en": "My father is travelling this week."},
            {"es": "La mesa es de madera.", "en": "The table is made of wood."},
            {"es": "Soy de Kenia y vivo en Madrid.", "en": "I am from Kenya and I live in Madrid."},
        ],
        "quiz": [
            {"q": "“Estoy de vacaciones” means…", "options": ["I am from vacation.", "I am on holiday.", "I was on holiday.", "I like holidays."], "a": 1, "why": "Estar de vacaciones is the temporary state of being on holiday. Ser de would say origin, and estaba would be the past."},
            {"q": "Fill in: “La mesa ___ de madera.” (The table is made of wood.)", "options": ["está", "es", "son", "están"], "a": 1, "why": "Material takes ser de: la mesa es de madera. Estar de would say a temporary state, not what the table is made of."},
            {"q": "Which sentence uses estar de correctly?", "options": ["Soy de vacaciones.", "Estoy de vacaciones.", "Estoy de Kenia.", "Soy de viaje."], "a": 1, "why": "Vacaciones is a temporary state, so it takes estar de. Origin (Kenia) takes ser de, and soy de viaje mixes the two."},
        ],
    }),
    'Possessive Adjectives and Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "possessive-6", "title": "Su, su, su: his, her, their or your?",
        "body": "Su is the hardest possessive because it has four meanings: his, her, their, and your (formal, usted). Su casa can mean his house, her house, their house, or your house — only the context tells you which. Spanish pins the meaning down by adding de plus a pronoun: su casa de él (his house), su casa de ella (her house), su casa de ustedes (your house). The short forms work the same way: mi, tu, su, nuestro, vuestro before the noun; the long forms (mío, tuyo, suyo) after it, or standing alone. Note that su never changes for gender, only for number: su libro, sus libros.",
        "examples": [
            {"es": "Su casa de él es grande.", "en": "His house is big."},
            {"es": "Su casa de ella está en Madrid.", "en": "Her house is in Madrid."},
            {"es": "El coche es mío, no tuyo.", "en": "The car is mine, not yours."},
            {"es": "Sus libros están en la mesa.", "en": "Their books are on the table."},
        ],
        "quiz": [
            {"q": "“Su casa” can mean…", "options": ["only his house", "only her house", "his, her, their or your (formal) house", "only their house"], "a": 2, "why": "Su covers his, her, their and formal your — the context (or de él / de ella) says which one."},
            {"q": "Fill in: “Su casa ___ es grande.” (His house is big.)", "options": ["de él", "de ella", "mío", "tuyo"], "a": 0, "why": "De él pins su down to his. De ella would mean her, and mío and tuyo are first and second person, not his."},
            {"q": "Which sentence means “The car is mine, not yours”?", "options": ["El coche es mío, no tuyo.", "El coche es suyo, no mío.", "El coche es tuyo, no mío.", "El coche es mío, no suyo."], "a": 0, "why": "Mío is mine and tuyo is yours. Suyo would mean his, hers or theirs, so the other options name the wrong owner."},
        ],
    }),
    'Demonstrative Adjectives & Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "demonstrative-6", "title": "Este sí, aquel no: choosing between two things",
        "body": "When you choose between two things, Spanish pairs este with aquel: este libro (this one here) against aquel libro (that one over there). Me gusta este, no aquel means I like this one, not that one. The pronouns work alone too: ¿Este o aquel? (This one or that one?). Ese sits in the middle: este, ese, aquel — near me, near you, far from both of us. In a shop you hear: ¿Cuánto cuesta este? (How much is this one?) — and the answer points at the other one: Aquel cuesta diez euros (That one over there costs ten euros).",
        "examples": [
            {"es": "Me gusta este libro, no aquel.", "en": "I like this book, not that one."},
            {"es": "¿Este o aquel?", "en": "This one or that one?"},
            {"es": "Aquel coche es más rápido que este.", "en": "That car over there is faster than this one."},
            {"es": "¿Cuánto cuesta este sombrero?", "en": "How much does this hat cost?"},
        ],
        "quiz": [
            {"q": "“Me gusta este libro, no aquel” means…", "options": ["I like this book, not that one.", "I like that book, not this one.", "I like both books.", "I do not like books."], "a": 0, "why": "Este is this one (near me) and aquel is that one (far away). No aquel rules out that one."},
            {"q": "Fill in: “¿___ o aquel?” (This one or that one?)", "options": ["Este", "Ese", "Esto", "Aquel"], "a": 0, "why": "The pair is este (this one) against aquel (that one over there). Ese is the middle distance, esto is neuter and never pairs with the masculine aquel."},
            {"q": "Which sentence compares the far car with the near one?", "options": ["Este coche es más rápido que aquel.", "Aquel coche es más rápido que este.", "Ese coche es más rápido que ese.", "Este coche es más rápido que este."], "a": 1, "why": "Aquel is the far car and este is the near one: aquel coche es más rápido que este. The other options compare a car with itself or get the direction backwards."},
        ],
    }),
    'Ordinal Numbers': ("app/data/grammar-lessons-3.js", {
        "id": "ordinal-6", "title": "En primer lugar: ordinals for order and first times",
        "body": "Ordinals also work as adverbs of order: en primer lugar (in the first place), en segundo lugar (secondly), por primera vez (for the first time), la primera vez que (the first time that). Primero and tercero drop the -o before a masculine singular noun — el primer día, el tercer libro — but as adverbs they keep their full form: primero, come; segundo, habla. Note the fixed phrase por primera vez: Por primera vez como paella (I am eating paella for the first time) — primera agrees with vez, which is feminine.",
        "examples": [
            {"es": "En primer lugar, quiero dar las gracias.", "en": "First of all, I want to say thank you."},
            {"es": "Por primera vez como paella.", "en": "I am eating paella for the first time."},
            {"es": "El primer día fue difícil.", "en": "The first day was difficult."},
            {"es": "Es la segunda vez que vengo a Madrid.", "en": "It is the second time I have come to Madrid."},
        ],
        "quiz": [
            {"q": "“En primer lugar” means…", "options": ["In the first place.", "In the last place.", "For the first time.", "On the first day."], "a": 0, "why": "En primer lugar introduces the first point: in the first place. For the first time is por primera vez, and on the first day would be el primer día."},
            {"q": "Fill in: “___ vez como paella.” (I am eating paella for the first time.)", "options": ["Por primer", "Por primera", "En primer", "La primer"], "a": 1, "why": "Vez is feminine, so the phrase is por primera vez. Primer is the masculine form and does not agree with vez."},
            {"q": "Which sentence is correct?", "options": ["El primero día fue difícil.", "El primer día fue difícil.", "La primer vez fue difícil.", "El primera día fue difícil."], "a": 1, "why": "Primero drops the -o before a masculine singular noun: el primer día. Primero día keeps the -o, and primera with día mixes the genders."},
        ],
    }),
    'Prepositional Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "prep-pronouns-6", "title": "Para ti o por ti: two little words, two meanings",
        "body": "Para plus a pronoun says who something is for: Este regalo es para ti (This present is for you), Esta carta es para mí (This letter is for me). Por plus a pronoun says on whose behalf, or because of whom: Lo hago por ti (I do it for you, because of you), No te preocupes por mí (Do not worry about me). The pronoun after para and por is the prepositional form: para mí, para ti, para él, para nosotros, para vosotros, para ellos — never para yo or para me. Note the pair: por mí means for my sake, while para mí means for me as the one who receives it.",
        "examples": [
            {"es": "Este regalo es para ti.", "en": "This present is for you."},
            {"es": "Lo hago por ti.", "en": "I do it for you."},
            {"es": "No te preocupes por mí.", "en": "Do not worry about me."},
            {"es": "Esta carta es para mí.", "en": "This letter is for me."},
        ],
        "quiz": [
            {"q": "“Este regalo es para ti” means…", "options": ["This present is for you.", "This present is because of you.", "This present is from you.", "This present is for me."], "a": 0, "why": "Para ti says who the present is for. Por ti would say because of you or on your behalf, and para mí would be for me."},
            {"q": "Fill in: “No te preocupes ___.” (Do not worry about me.)", "options": ["para mí", "por mí", "para yo", "por yo"], "a": 1, "why": "Worry about someone takes por: por mí. Para mí would mean for me as a recipient, and para yo and por yo use the wrong pronoun form."},
            {"q": "Which sentence is correct?", "options": ["Este regalo es para yo.", "Este regalo es para me.", "Este regalo es para ti.", "Este regalo es para te."], "a": 2, "why": "After a preposition the pronoun is ti, not yo, me or te: para ti. Yo, me and te never follow a preposition."},
        ],
    }),
    'Reflexive Verbs and Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "reflexive-6", "title": "Se me cayó: the accidental se",
        "body": "Spanish often drops the blame with se plus an indirect object: Se me cayó el vaso (The glass fell from me — I dropped it, but nobody is blamed), Se me olvidó la llave (I forgot the key), Se me perdió el libro (I lost the book). The pattern is se plus me, te, le, nos, os or les, plus the verb in the third person: the thing is the subject, and the person is the indirect object. Se me cayó uses cayó (third person singular) because el vaso is the subject. For plural things the verb goes plural too: Se me cayeron las llaves (I dropped the keys). It is the same se as the reflexive, but nobody does anything on purpose.",
        "examples": [
            {"es": "Se me cayó el vaso.", "en": "I dropped the glass."},
            {"es": "Se me olvidó la llave.", "en": "I forgot the key."},
            {"es": "Se me cayeron las llaves.", "en": "I dropped the keys."},
            {"es": "Se le perdió el libro.", "en": "He lost the book."},
        ],
        "quiz": [
            {"q": "“Se me cayó el vaso” means…", "options": ["I dropped the glass.", "I threw the glass.", "The glass broke itself.", "I caught the glass."], "a": 0, "why": "The accidental se says the glass fell from me — I dropped it, with no blame. Tiré would be I threw it, and cogí would be I caught it."},
            {"q": "Fill in: “Se me ___ la llave.” (I forgot the key.)", "options": ["olvidó", "olvidé", "olvido", "olvidaste"], "a": 0, "why": "The thing is the subject, so the verb is third person: se me olvidó la llave. Olvidé would be I forgot with yo as the subject, which is not the accidental pattern."},
            {"q": "Which sentence means “I dropped the keys”?", "options": ["Se me cayó las llaves.", "Se me cayeron las llaves.", "Me caí las llaves.", "Se me cayó la llave."], "a": 1, "why": "Las llaves is plural, so the verb is plural too: se me cayeron. Cayó is singular, and me caí means I fell down."},
        ],
    }),
    'Reciprocal Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "reciprocal-6", "title": "Mírense: reciprocals in commands and infinitives",
        "body": "Reciprocal pronouns follow the same placement rules as reflexive ones: before a conjugated verb (se miran, nos queremos) or attached to an infinitive or a gerund (nos abrazamos, están mirándose). With affirmative commands the pronoun attaches to the end: ¡Mírense! (Look at each other!), ¡Abrazaos! (Hug each other! — vosotros). With negative commands it goes before the verb: No se miren (Do not look at each other). The meaning stays reciprocal — two people doing it to each other — wherever the pronoun sits.",
        "examples": [
            {"es": "Nos abrazamos al final.", "en": "We hug each other at the end."},
            {"es": "¡Mírense!", "en": "Look at each other!"},
            {"es": "No se miren así.", "en": "Do not look at each other like that."},
            {"es": "Quieren verse mañana.", "en": "They want to see each other tomorrow."},
        ],
        "quiz": [
            {"q": "“Nos abrazamos al final” means…", "options": ["We hug each other at the end.", "We hug ourselves at the end.", "We hug them at the end.", "We are hugging at the end."], "a": 0, "why": "Nos abrazamos with two people is reciprocal: we hug each other. Hugging them would be los abrazamos, and hugging ourselves alone would need a mirror, not another person."},
            {"q": "Fill in: “¡___!” (Look at each other!)", "options": ["Mírense", "Mírame", "Míralos", "Mírate"], "a": 0, "why": "The reciprocal pronoun se attaches to the command: mírense. Mírame is look at me, mírate is look at yourself, míralos is look at them."},
            {"q": "Which sentence is a negative reciprocal command?", "options": ["No se miren así.", "No me miren así.", "No miren así.", "Mírense así."], "a": 0, "why": "No se miren is the negative command with the reciprocal se before the verb. No me miren is do not look at me, no miren has no pronoun, and mírense así is affirmative."},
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
