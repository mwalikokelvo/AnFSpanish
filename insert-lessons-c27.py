#!/usr/bin/env python3
"""Cycle 27 (content round 10): append one lesson to each of the 8
next-thinnest grammar topics (4 lessons each -> 5), preserving each
file's existing formatting. Topics are the next 8 in GRAMMAR array
order after the round-9 picks: saber-conocer, hacer-time,
past-perfect, present-participle, past-participle, future-perfect,
passive, relative.
Usage: python3 insert-lessons-c27.py   (run from the repo root)
"""
import json

LESSONS = {
    'Saber vs. Conocer': ("app/data/grammar-lessons-3.js", {
        "id": "saber-conocer-5", "title": "Saber que vs. conocer a: what follows each verb",
        "body": "Saber and conocer take different things after them. Saber is followed by a fact — a que-clause, a question word, or an infinitive: sé que viene (I know that he is coming), sé dónde está (I know where it is), sé nadar (I know how to swim). Conocer is followed by a noun — a person with the personal a (conozco a María) or a place without it (conozco Madrid) — and never by a que-clause: conozco que viene is wrong. If you can put que after it, you need saber; if you can put a person or a place after it, you need conocer.",
        "examples": [
            {"es": "Sé que María viene mañana.", "en": "I know that María is coming tomorrow."},
            {"es": "¿Sabes dónde está el museo?", "en": "Do you know where the museum is?"},
            {"es": "Conozco a María desde hace dos años.", "en": "I have known María for two years."},
            {"es": "Conozco Madrid muy bien.", "en": "I know Madrid very well."},
        ],
        "quiz": [
            {"q": "Which is correct?", "options": ["Conozco que viene mañana.", "Sé que viene mañana.", "Conozco a que viene.", "Sé a María viene."], "a": 1, "why": "Saber takes a que-clause: sé que viene. Conocer never takes que."},
            {"q": "Fill in: “___ a tu hermano desde hace años.” (I know your brother)", "options": ["Sé", "Conozco", "Sabes", "Conoces a que"], "a": 1, "why": "People take conocer with the personal a: conozco a tu hermano."},
            {"q": "Which sentence uses saber correctly?", "options": ["Sé Madrid muy bien.", "Sé a nadar.", "Sé nadar muy bien.", "Sé que Madrid."], "a": 2, "why": "Saber + infinitive is for skills: sé nadar. Places take conocer: conozco Madrid."},
        ],
    }),
    'Time Expressions with Hacer': ("app/data/grammar-lessons-3.js", {
        "id": "hacer-time-5", "title": "Desde hace: since",
        "body": "Desde hace + a length of time says how long something has been going on, like hace... que: vivo aquí desde hace dos años (I have lived here for two years). The verb after it stays in the present, because the action is still going on. Use desde + a date or a month for a starting point: estudio español desde enero (since January), trabajo aquí desde el año pasado (since last year). Hace... que and desde hace mean the same thing — pick one and keep the verb in the present.",
        "examples": [
            {"es": "Vivo aquí desde hace dos años.", "en": "I have lived here for two years."},
            {"es": "Estudio español desde enero.", "en": "I have studied Spanish since January."},
            {"es": "Trabajo aquí desde el año pasado.", "en": "I have worked here since last year."},
            {"es": "Hace dos años que vivo aquí.", "en": "I have lived here for two years."},
        ],
        "quiz": [
            {"q": "How do you say “I have lived here for two years”?", "options": ["Vivo aquí desde hace dos años.", "Vivo aquí hace dos años.", "Viví aquí desde dos años.", "Vivo aquí para dos años."], "a": 0, "why": "Desde hace + time: vivo aquí desde hace dos años."},
            {"q": "Fill in: “Estudio español ___ enero.” (since January)", "options": ["hace", "desde", "para", "en"], "a": 1, "why": "Desde + a date or month: desde enero."},
            {"q": "Which sentence is correct?", "options": ["Hace dos años que viví aquí.", "Hace dos años que vivo aquí.", "Desde hace dos años que viví aquí.", "Vivo aquí desde hace dos año."], "a": 1, "why": "Hace... que takes the present when the action is still going on: vivo aquí."},
        ],
    }),
    'Past Perfect': ("app/data/grammar-lessons-3.js", {
        "id": "past-perfect-5", "title": "Time words with the past perfect: ya, antes, todavía no, nunca",
        "body": "The past perfect loves time words. Ya (already) says the earlier event was finished: ya había comido cuando llegaste (I had already eaten when you arrived). Todavía no (not yet) says it was not finished: todavía no había llegado (he had not arrived yet). Nunca (never) and antes (before) place it even earlier: nunca había visto el mar (I had never seen the sea), antes de salir, ya había cerrado la puerta (before leaving, I had already closed the door). The time word sits beside había, and the participle never changes.",
        "examples": [
            {"es": "Ya había comido cuando llegaste.", "en": "I had already eaten when you arrived."},
            {"es": "Todavía no había llegado cuando salimos.", "en": "He had not arrived yet when we left."},
            {"es": "Nunca había visto el mar.", "en": "I had never seen the sea."},
            {"es": "Antes de salir, ya había cerrado la puerta.", "en": "Before leaving, I had already closed the door."},
        ],
        "quiz": [
            {"q": "“Ya había comido” means…", "options": ["I have already eaten", "I had already eaten", "I will have eaten", "I am eating now"], "a": 1, "why": "Ya + había + participle is the past perfect: had already eaten."},
            {"q": "Fill in: “Todavía no ___ llegado.” (He had not arrived yet.)", "options": ["había", "he", "habré", "hay"], "a": 0, "why": "Todavía no + había: todavía no había llegado."},
            {"q": "Which sentence is correct?", "options": ["Nunca había visto el mar.", "Nunca he visto el mar había.", "Nunca había ver el mar.", "Nunca había visto el mar fue."], "a": 0, "why": "Nunca + había + participle: nunca había visto el mar."},
        ],
    }),
    'Present Participles': ("app/data/grammar-lessons-3.js", {
        "id": "present-participle-5", "title": "Progressive periphrases: seguir, ir, llevar + gerund",
        "body": "Estar + gerund is not the only progressive. Seguir + gerund means “keep doing”: sigo estudiando (I keep studying). Ir + gerund means “gradually”: voy aprendiendo (I am learning bit by bit). Llevar + time + gerund says how long something has been going on: llevo dos horas esperando (I have been waiting for two hours). Andar + gerund is the casual one: anda buscando trabajo (he is going around looking for work). The gerund never changes; the first verb carries the tense.",
        "examples": [
            {"es": "Sigo estudiando español cada día.", "en": "I keep studying Spanish every day."},
            {"es": "Voy aprendiendo poco a poco.", "en": "I am learning bit by bit."},
            {"es": "Llevo dos horas esperando.", "en": "I have been waiting for two hours."},
            {"es": "Anda buscando trabajo.", "en": "He is going around looking for work."},
        ],
        "quiz": [
            {"q": "“Sigo estudiando” means…", "options": ["I keep studying", "I stopped studying", "I will study", "I studied yesterday"], "a": 0, "why": "Seguir + gerund means keep doing: sigo estudiando."},
            {"q": "Fill in: “___ dos horas esperando.” (I have been waiting for two hours.)", "options": ["Llevo", "Voy", "Sigo", "Ando"], "a": 0, "why": "Llevar + time + gerund: llevo dos horas esperando."},
            {"q": "Which sentence uses ir + gerund correctly?", "options": ["Voy aprendiendo poco a poco.", "Voy aprender poco a poco.", "Voy aprendido poco a poco.", "Voy a aprendiendo poco a poco."], "a": 0, "why": "Ir + gerund: voy aprendiendo — the gerund follows ir directly."},
        ],
    }),
    'Past Participles': ("app/data/grammar-lessons-3.js", {
        "id": "past-participle-5", "title": "Estar + participle: the result",
        "body": "With estar, the participle describes the result of an action — the state something is in now: la puerta está abierta (the door is open — someone opened it), estoy cansado (I am tired), la tienda está cerrada (the shop is closed). The participle agrees with the subject, like an adjective: la puerta está abierta, las tiendas están cerradas. With ser, the same participle makes the passive — the action itself: la puerta fue abierta por María (the door was opened by María). Estar is the result; ser is the action.",
        "examples": [
            {"es": "La puerta está abierta.", "en": "The door is open."},
            {"es": "Estoy cansado después del viaje.", "en": "I am tired after the trip."},
            {"es": "La tienda está cerrada hoy.", "en": "The shop is closed today."},
            {"es": "La puerta fue abierta por María.", "en": "The door was opened by María."},
        ],
        "quiz": [
            {"q": "“La puerta está abierta” describes…", "options": ["the action of opening", "the result: the door is open now", "the future", "a habit"], "a": 1, "why": "Estar + participle is the result: the door is open now."},
            {"q": "Fill in: “Las tiendas ___ cerradas.” (The shops are closed.)", "options": ["está", "están", "es", "son"], "a": 1, "why": "The participle agrees: las tiendas están cerradas."},
            {"q": "Which sentence is the passive (the action)?", "options": ["La puerta está abierta.", "Estoy cansado.", "La puerta fue abierta por María.", "La tienda está cerrada."], "a": 2, "why": "Ser + participle is the passive action: fue abierta por María."},
        ],
    }),
    'Future Perfect': ("app/data/grammar-lessons-3.js", {
        "id": "future-perfect-5", "title": "The forms: habré, habrás, habrá, habremos, habréis, habrán",
        "body": "The future perfect is the future of haber + the past participle: habré, habrás, habrá, habremos, habréis, habrán. The participle never changes: habré terminado (I will have finished), habrás leído (you will have read), habrá visto (he will have seen), habremos llegado (we will have arrived), habrán comido (they will have eaten). The irregular participles work the same way: habré hecho (I will have done), habrá escrito (he will have written), habrán puesto (they will have put). Learn the six forms of haber and the tense is yours.",
        "examples": [
            {"es": "Habré terminado para mañana.", "en": "I will have finished by tomorrow."},
            {"es": "Habrás leído el libro para el viernes.", "en": "You will have read the book by Friday."},
            {"es": "Habrá visto la película.", "en": "He will have seen the film."},
            {"es": "Habremos llegado para diciembre.", "en": "We will have arrived by December."},
        ],
        "quiz": [
            {"q": "“Habré terminado” means…", "options": ["I will have finished", "I have finished", "I had finished", "I will finish"], "a": 0, "why": "Habré + participle is the future perfect: will have finished."},
            {"q": "Fill in: “___ leído el libro para el viernes.” (You will have read)", "options": ["Habré", "Habrás", "Habrá", "Habremos"], "a": 1, "why": "Habrás is the tú form of haber in the future."},
            {"q": "Which is the correct future perfect?", "options": ["Habré hecho la tarea.", "Habré hacer la tarea.", "Habré hacido la tarea.", "He hecho la tarea mañana."], "a": 0, "why": "Habré + the participle hecho (irregular participle of hacer)."},
        ],
    }),
    'Passive Voice': ("app/data/grammar-lessons-3.js", {
        "id": "passive-5", "title": "Por for the agent, de for the material",
        "body": "In the passive, por names the agent — the person who did it: la carta fue escrita por mi abuelo (the letter was written by my grandfather), la casa fue construida por mi abuelo (the house was built by my grandfather). De names the material or the cause — what something is covered or filled with: la mesa estaba cubierta de polvo (the table was covered in dust), la casa fue rodeada de árboles (the house was surrounded by trees), el coche fue cubierto de nieve (the car was covered in snow). Por is who; de is what with.",
        "examples": [
            {"es": "La carta fue escrita por mi abuelo.", "en": "The letter was written by my grandfather."},
            {"es": "La mesa estaba cubierta de polvo.", "en": "The table was covered in dust."},
            {"es": "La casa fue rodeada de árboles.", "en": "The house was surrounded by trees."},
            {"es": "El coche fue cubierto de nieve.", "en": "The car was covered in snow."},
        ],
        "quiz": [
            {"q": "“La carta fue escrita por mi abuelo” — por names…", "options": ["the material", "the agent (who did it)", "the place", "the time"], "a": 1, "why": "Por + agent: written by my grandfather."},
            {"q": "Fill in: “La mesa estaba cubierta ___ polvo.”", "options": ["por", "de", "con", "en"], "a": 1, "why": "De names the material: cubierta de polvo."},
            {"q": "Which sentence uses de correctly?", "options": ["La carta fue escrita de mi abuelo.", "La casa fue rodeada por árboles.", "El coche fue cubierto de nieve.", "La mesa estaba cubierta por polvo."], "a": 2, "why": "Cubierto de nieve: de for the material that covers it."},
        ],
    }),
    'Relative Pronouns': ("app/data/grammar-lessons-3.js", {
        "id": "relative-5", "title": "Donde and cuando: relatives of place and time",
        "body": "Que is not the only relative: donde (where) links a place, and cuando (when) links a time. La casa donde vivo es grande (the house where I live is big), el pueblo donde nací es pequeño (the village where I was born is small). Cuando works after words for time: recuerdo el día cuando llegaste (I remember the day when you arrived), el momento cuando te vi fue especial (the moment when I saw you was special). Donde and cuando never change, and they need no preposition before them.",
        "examples": [
            {"es": "La casa donde vivo es grande.", "en": "The house where I live is big."},
            {"es": "El pueblo donde nací es pequeño.", "en": "The village where I was born is small."},
            {"es": "Recuerdo el día cuando llegaste.", "en": "I remember the day when you arrived."},
            {"es": "El momento cuando te vi fue especial.", "en": "The moment when I saw you was special."},
        ],
        "quiz": [
            {"q": "“La casa donde vivo” — donde means…", "options": ["when", "where", "which", "whose"], "a": 1, "why": "Donde is the relative of place: where."},
            {"q": "Fill in: “Recuerdo el día ___ llegaste.”", "options": ["donde", "cuando", "que lo", "cuyo"], "a": 1, "why": "Cuando is the relative of time: el día cuando llegaste."},
            {"q": "Which sentence uses donde correctly?", "options": ["La casa cuando vivo es grande.", "El pueblo donde nací es pequeño.", "El día donde llegaste fue lunes.", "La casa que donde vivo es grande."], "a": 1, "why": "Donde links a place: el pueblo donde nací."},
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
