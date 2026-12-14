# Round 63b: dictation set Making a phone call
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
sents = [
 ("all", "Hola, ¿puedo hablar con María, por favor?", "Hello, may I speak to María, please?"),
 ("es", "¿De parte de quién?", "Who is calling?"),
 ("la", "Soy de la oficina, ¿está disponible?", "I'm from the office, is she available?"),
 ("all", "Un momento, por favor, ya se pone.", "One moment please, she'll be right with you."),
 ("all", "Lo siento, está en una reunión.", "I'm sorry, she's in a meeting."),
 ("es", "¿Le puedo dejar un recado?", "May I leave a message?"),
 ("all", "Sí, dígale que llamé a las tres.", "Yes, tell her I called at three."),
 ("la", "¿Me puede repetir el número, por favor?", "Can you repeat the number, please?"),
 ("all", "Gracias, lo anoto.", "Thanks, I'll note it down."),
 ("es", "¿A qué hora puedo volver a llamar?", "What time can I call back?"),
 ("all", "Después de las cinco está libre.", "She's free after five."),
 ("la", "Perfecto, muchas gracias. Hasta luego.", "Perfect, thank you very much. See you later.")
]
def set_ins(s):
    # Find the end of the array
    i = s.rindex('\n];')
    entry = ',\n  {\n    "id": "leaving-message",\n    "title": "Making a phone call",\n    "sentences": [\n'
    for r, es, en in sents:
        entry += f'      {{"r": "{r}", "es": "{es}", "en": "{en}"}},\n'
    entry = entry.rstrip(',\n') + '\n    ]\n  }'
    return s[:i] + entry + s[i:]
rw('app/data/dictation-sets.js', set_ins)
print("Inserted phone-call dictation")
