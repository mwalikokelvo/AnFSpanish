#!/usr/bin/env python3
"""Cycle 25: append one lesson to each of the 8 next-thinnest grammar topics
(4 lessons each -> 5), preserving each file's existing formatting.
Usage: python3 insert-lessons-c25.py   (run from the repo root)
"""
import json

LESSONS = {
    'Infinitives': ("app/data/grammar-lessons-2.js", {
        "id": "infinitives-5", "title": "Al + infinitive: on doing something",
        "body": "Al + infinitive means “on doing” or “when doing”: al salir de casa, me llamó mi madre — on leaving the house, my mother called me. Al llegar a Madrid, comimos en un restaurante — when we arrived in Madrid, we ate in a restaurant. The infinitive has no subject of its own — it shares the subject of the main verb: al entrar en la tienda, vi a María (when I went into the shop, I saw María). Use it when one action happens at the same time as another.",
        "examples": [
            {"es": "Al salir de casa, me llamó mi madre.", "en": "On leaving the house, my mother called me."},
            {"es": "Al llegar a Madrid, comimos en un restaurante.", "en": "When we arrived in Madrid, we ate in a restaurant."},
            {"es": "Al entrar en la tienda, vi a María.", "en": "On entering the shop, I saw María."},
            {"es": "Al estudiar español, aprendes mucho.", "en": "When you study Spanish, you learn a lot."},
        ],
        "quiz": [
            {"q": "What does “al salir de casa” mean?", "options": ["before leaving the house", "on leaving the house", "after leaving the house", "without leaving the house"], "a": 1, "why": "Al + infinitive means on doing: al salir — on leaving."},
            {"q": "Fill in: “___ llegar a Madrid, comimos” (when arriving).", "options": ["Al", "Antes de", "Después de", "Sin"], "a": 0, "why": "Al + infinitive is “when arriving”."},
            {"q": "Which sentence uses al + infinitive correctly?", "options": ["Al salir, me llamó", "Al saliendo, me llamó", "Al salido, me llamó", "Al salgo, me llamó"], "a": 0, "why": "Al takes the infinitive: al salir."},
        ],
    }),
    'Verbal Periphrasis': ("app/data/grammar-lessons-2.js", {
        "id": "periphrasis-5", "title": "Volver a + infinitive: to do again",
        "body": "Volver a + infinitive means “to do something again”: vuelvo a estudiar — I study again; volví a ver la película — I watched the film again. It works in any tense: voy a volver a llamar mañana — I am going to call again tomorrow; vuelve a llamar, por favor — call again, please. The volver carries the tense; the second verb stays in the infinitive.",
        "examples": [
            {"es": "Vuelvo a estudiar español cada día.", "en": "I study Spanish again every day."},
            {"es": "Volví a ver la película ayer.", "en": "I watched the film again yesterday."},
            {"es": "Vuelve a llamar, por favor.", "en": "Call again, please."},
            {"es": "Voy a volver a llamar mañana.", "en": "I am going to call again tomorrow."},
        ],
        "quiz": [
            {"q": "What does “vuelvo a estudiar” mean?", "options": ["I study again", "I stop studying", "I start studying", "I just studied"], "a": 0, "why": "Volver a + infinitive means to do again."},
            {"q": "Fill in: “Volví ___ ver la película” (to watch again).", "options": ["a", "de", "en", "con"], "a": 0, "why": "Volver a + infinitive: volví a ver."},
            {"q": "How do you say “call again, please”?", "options": ["Llama otra vez, por favor", "Vuelve a llamar, por favor", "Deja de llamar, por favor", "Acaba de llamar, por favor"], "a": 1, "why": "Volver a + infinitive means to do again: vuelve a llamar."},
        ],
    }),
    'Gender: Adjectives': ("app/data/grammar-lessons-3.js", {
        "id": "gender-adjectives-5", "title": "Adjectives that change meaning with position",
        "body": "Most adjectives go after the noun, but a few change meaning when they go before it. Un hombre grande is a big man; un gran hombre is a great man. Un pobre hombre is a poor, unfortunate man; un hombre pobre is a man without money. Un viejo amigo is an old friend (a long-time friend); un amigo viejo is an old (aged) friend. Before the noun, the adjective is about quality or feeling; after it, about fact.",
        "examples": [
            {"es": "Es un gran hombre.", "en": "He is a great man."},
            {"es": "Es un hombre grande.", "en": "He is a big man."},
            {"es": "Mi viejo amigo vive en Madrid.", "en": "My old friend lives in Madrid."},
            {"es": "Es un hombre pobre.", "en": "He is a poor man."},
        ],
        "quiz": [
            {"q": "What does “un gran hombre” mean?", "options": ["a big man", "a great man", "a tall man", "a rich man"], "a": 1, "why": "Before the noun, gran means great, not big."},
            {"q": "Fill in: “Es un hombre ___” (big, a fact).", "options": ["gran", "grande", "viejo", "pobre"], "a": 1, "why": "After the noun, grande is a fact: big."},
            {"q": "What does “mi viejo amigo” mean?", "options": ["my aged friend", "my long-time friend", "my poor friend", "my big friend"], "a": 1, "why": "Before the noun, viejo means long-time, not aged."},
        ],
    }),
    'Demonstrative Adjectives & Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "demonstrative-5", "title": "Éste or este? The accent that disappeared",
        "body": "You may still see éste, ése and aquél with an accent in older books. Until 2010 the RAE wrote the demonstrative pronouns with an accent to tell them from the adjectives: éste es mío (this one is mine) versus este libro (this book). In 2010 the RAE dropped the accent: today it is este es mío, written the same as the adjective. The meaning is the same — only the spelling changed. If you see the accent, the book is old; if you write without it, you are correct.",
        "examples": [
            {"es": "Este es mío.", "en": "This one is mine."},
            {"es": "Ese es tu libro.", "en": "That one is your book."},
            {"es": "Aquel es el coche de Pedro.", "en": "That one over there is Pedro’s car."},
            {"es": "Esta es mi casa.", "en": "This one is my house."},
        ],
        "quiz": [
            {"q": "What does “este es mío” mean?", "options": ["this book is mine", "this one is mine", "my book is this", "this is my book"], "a": 1, "why": "Este stands alone as a pronoun: this one is mine."},
            {"q": "Why do some old books write “éste” with an accent?", "options": ["to mark the pronoun", "to mark the plural", "to mark the feminine", "it is a different word"], "a": 0, "why": "The old accent marked the pronoun against the adjective este."},
            {"q": "How do you write it today?", "options": ["éste", "este", "ésto", "estee"], "a": 1, "why": "The RAE dropped the accent in 2010: este."},
        ],
    }),
    'Ordinal Numbers': ("app/data/grammar-lessons-3.js", {
        "id": "ordinal-5", "title": "Ordinals as nouns: el primero, la segunda",
        "body": "Ordinals can stand alone as nouns, with the article: el primero means the first one, la segunda means the second one. El primero en llegar gana — the first to arrive wins. La segunda es María — the second one is María. They still agree in gender and number: los primeros, las segundas. Use them when the noun is already understood and you only need the order.",
        "examples": [
            {"es": "El primero en llegar gana.", "en": "The first to arrive wins."},
            {"es": "La segunda es María.", "en": "The second one is María."},
            {"es": "Los primeros salen a las ocho.", "en": "The first ones leave at eight."},
            {"es": "Soy el tercero de la lista.", "en": "I am the third on the list."},
        ],
        "quiz": [
            {"q": "What does “el primero” mean here?", "options": ["the first one", "the first day", "the first book", "the first time"], "a": 0, "why": "El primero stands alone: the first one."},
            {"q": "Fill in: “___ segunda es María” (the second one).", "options": ["El", "La", "Los", "Un"], "a": 1, "why": "Segunda is feminine: la segunda."},
            {"q": "How do you say “the first ones leave at eight”?", "options": ["Los primeros salen a las ocho", "El primero sale a las ocho", "La primera sale a las ocho", "Los primer salen a las ocho"], "a": 0, "why": "Los primeros agrees in number: the first ones."},
        ],
    }),
    'Prepositional Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "prep-pronouns-5", "title": "De mí, en mí, a mí: pronouns after de, en and a",
        "body": "After de, en and a, the pronouns are mí, ti, él, ella, nosotros: habla de mí — he talks about me; piensa en mí — she thinks of me; viene a mí — he comes to me. The same forms work after para, por, sin and con (except conmigo and contigo): un regalo para ti — a present for you; sin ti no puedo vivir — without you I cannot live. Never use yo or tú after a preposition: it is para mí, not para yo.",
        "examples": [
            {"es": "Habla de mí, por favor.", "en": "Talk about me, please."},
            {"es": "Piensa en mí.", "en": "Think of me."},
            {"es": "Un regalo para ti.", "en": "A present for you."},
            {"es": "Sin ti no puedo vivir.", "en": "Without you I cannot live."},
        ],
        "quiz": [
            {"q": "What is wrong with “para yo”?", "options": ["nothing", "it must be “para mí”", "it must be “para me”", "it must be “para mío”"], "a": 1, "why": "After a preposition it is mí, never yo: para mí."},
            {"q": "Fill in: “Habla ___ mí” (about me).", "options": ["de", "a", "en", "para"], "a": 0, "why": "Hablar de mí: to talk about me."},
            {"q": "How do you say “without you I cannot live”?", "options": ["Sin tú no puedo vivir", "Sin ti no puedo vivir", "Sin yo no puedo vivir", "Sin te no puedo vivir"], "a": 1, "why": "After sin it is ti: sin ti no puedo vivir."},
        ],
    }),
    'Reciprocal Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "reciprocal-5", "title": "El uno al otro: making the reciprocal unmistakable",
        "body": "When you want to make the reciprocal meaning unmistakable, add el uno al otro (each other): se quieren el uno al otro — they love each other. With plural subjects it agrees: nos ayudamos los unos a los otros — we help each other. Use it when nos lavamos could mean either “we wash ourselves” or “we wash each other” — el uno al otro leaves no doubt.",
        "examples": [
            {"es": "Se quieren el uno al otro.", "en": "They love each other."},
            {"es": "Nos ayudamos los unos a los otros.", "en": "We help each other."},
            {"es": "Se miran el uno al otro.", "en": "They look at each other."},
            {"es": "Se escriben el uno al otro cada día.", "en": "They write to each other every day."},
        ],
        "quiz": [
            {"q": "What does “se quieren el uno al otro” mean?", "options": ["they love themselves", "they love each other", "they love him", "they love us"], "a": 1, "why": "El uno al otro makes it reciprocal: each other."},
            {"q": "Fill in: “Nos ayudamos los unos ___ los otros” (to each other).", "options": ["a", "de", "en", "con"], "a": 0, "why": "Los unos a los otros: each other."},
            {"q": "When do you add “el uno al otro”?", "options": ["to make the reciprocal meaning clear", "to make it reflexive", "to make it plural", "to make it past"], "a": 0, "why": "It removes the doubt between reflexive and reciprocal."},
        ],
    }),
    'Tener Expressions': ("app/data/grammar-lessons-3.js", {
        "id": "tener-expressions-5", "title": "Tener sueño, tener ganas de, tener suerte",
        "body": "Three more tener expressions for everyday feelings. Tener sueño means to be sleepy: tengo sueño — I am sleepy. Tener ganas de + infinitive means to feel like doing something: tengo ganas de salir — I feel like going out. Tener suerte means to be lucky: tienes suerte — you are lucky. Like the others, they use tener where English uses “to be” or “to feel”.",
        "examples": [
            {"es": "Tengo sueño.", "en": "I am sleepy."},
            {"es": "Tengo ganas de salir.", "en": "I feel like going out."},
            {"es": "Tienes suerte.", "en": "You are lucky."},
            {"es": "No tengo ganas de estudiar hoy.", "en": "I do not feel like studying today."},
        ],
        "quiz": [
            {"q": "What does “tengo sueño” mean?", "options": ["I have a dream", "I am sleepy", "I am dreaming", "I have sleep"], "a": 1, "why": "Tener sueño is to be sleepy."},
            {"q": "Fill in: “Tengo ganas ___ salir” (of going out).", "options": ["de", "a", "en", "con"], "a": 0, "why": "Tener ganas de + infinitive: ganas de salir."},
            {"q": "What does “tienes suerte” mean?", "options": ["you have luck", "you are lucky", "you are happy", "you are rich"], "a": 1, "why": "Tener suerte is to be lucky."},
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
