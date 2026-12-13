# Round 55: street pack football, dictation set cinema, usage-doubts lesson adonde.
import json, io
def rw(path, fn):
    s = io.open(path, encoding='utf-8').read()
    s = fn(s)
    io.open(path, 'w', encoding='utf-8', newline='').write(s)
def it(es, en, note): return {"es": es, "en": en, "note": note}
def qz(q, o, w): return {"q": q, "o": o, "a": 0, "w": w}
pack = {
 "id": "football",
 "title": "Football talk — Spain, Mexico, Argentina",
 "intro": "Football is small talk in all three countries. The core words are shared; what changes is the pitch slang, the nicknames for clubs and the way people complain about the referee.",
 "items": [
  it("¿Viste el partido de anoche? / ¿Viste el partido anoche?", "Did you watch last night's match?", "«Partido» is universal. In Spain «ver el partido» is often «echar un vistazo» only for a quick look; Argentina uses «el partido» and «el clásico» for the big derby."),
  it("¿De qué equipo eres? / ¿De qué equipo sos? / ¿A qué equipo le vas?", "Which team do you support?", "Spain: «ser de» a team. Argentina: «ser de» with «sos». Mexico: «irle a» a team («¿A qué equipo le vas?»)."),
  it("Fue un partidazo, acabó empatado a dos.", "It was a great match, it ended two-all.", "«Partidazo» (great game) and «empatar» are shared. «Acabó» is Spain and Argentina; Mexico often says «quedó»."),
  it("El árbitro no pitó el penalti. / El árbitro no cobró el penal.", "The referee didn't give the penalty.", "Spain says «pitar» and «el penalti»; Mexico and Argentina say «cobrar» and «el penal»."),
  it("Metió un golazo desde fuera del área.", "He scored a great goal from outside the box.", "«Meter un gol» and «golazo» are used in all three; «el área» is feminine but takes «el»."),
  it("El portero / El arquero / El portero paró un penal.", "The goalkeeper saved a penalty.", "«Portero» in Spain and Mexico; «arquero» is the Argentine word and is also heard in Mexico."),
  it("Estuvo en fuera de juego. / Estaba en offside.", "He was offside.", "Spain: «fuera de juego». Mexico and Argentina often use «offside» in speech."),
  it("Vamos a ver el partido en casa de unos amigos. / Vamos a ver el partido a lo de unos amigos.", "We're going to watch the match at some friends' place.", "«A lo de» + person is typical of Argentina; Spain and Mexico say «en casa de»."),
  it("Hoy juega mi equipo; no me hables hasta que termine.", "My team plays today; don't talk to me until it's over.", "A joke every fan shares; the tone is the same in the three countries."),
  it("Se ha lesionado el delantero y se pierde el resto de la temporada.", "The striker is injured and misses the rest of the season.", "«Delantero» is the shared word for striker; Argentina often says «el nueve» for the centre-forward."),
 ],
 "quiz": [
  qz("In Mexico, «irle a un equipo» means…", ["to support a team", "to leave a team", "to play for a team", "to referee"], "Irle a = to support. Mexican usage."),
  qz("The goalkeeper is «el arquero» especially in…", ["Argentina", "Spain only", "nowhere", "only on the radio"], "Arquero is the Argentine word."),
  qz("«Pitar el penalti» is the Spain phrase; Mexico and Argentina say…", ["cobrar el penal", "romper el penal", "pasar el penal", "dejar el penal"], "Cobrar el penal."),
  qz("«Partidazo» means…", ["a great match", "a bad match", "a cancelled match", "a friendly"], "The -azo ending is augmentative: a great match."),
  qz("«A lo de unos amigos» sounds most Argentine because of…", ["a lo de", "unos", "amigos", "ver"], "«A lo de» + person means at someone's place in Argentine speech."),
 ],
}
def pack_ins(s):
    j = json.dumps(pack, ensure_ascii=False, indent=2)
    j = '\n'.join('    ' + l for l in j.split('\n'))
    i = s.rindex('\n  ]\n};')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/v6-content.js', pack_ins)

sents = [
 ("all","¿Vienes a ver el partido el sábado por la tarde?","Are you coming to watch the match on Saturday afternoon?"),
 ("es","¿Quedamos en el bar de siempre para verlo?","Shall we meet at the usual bar to watch it?"),
 ("la","¿Nos juntamos en la casa de Martín para verlo?","Shall we get together at Martín's place to watch it?"),
 ("all","Yo llevo las bebidas y tú traes algo para picar.","I'll bring the drinks and you bring something to nibble on."),
 ("es","Se me ha olvidado la bufanda del equipo.","I've forgotten my team scarf."),
 ("la","Me olvidé la camiseta del equipo en el auto.","I left my team shirt in the car."),
 ("all","Si ganan hoy, pasan a la final.","If they win today, they go through to the final."),
 ("all","El estadio estaba lleno y se escuchaban los cánticos desde la calle.","The stadium was full and you could hear the chants from the street."),
 ("es","El árbitro pitó el final y todos nos abrazamos.","The referee blew the final whistle and we all hugged."),
 ("la","El árbitro cobró un penal en el último minuto.","The referee gave a penalty in the last minute."),
 ("all","Perdimos, pero jugamos mucho mejor que ellos.","We lost, but we played much better than them."),
 ("all","El domingo nos toca el partido de vuelta.","On Sunday we have the return leg."),
]
dset = {"id": "football-weekend", "title": "Football at the weekend", "sentences": [{"r": r, "es": e, "en": n} for r, e, n in sents]}
def dic_ins(s):
    j = json.dumps(dset, ensure_ascii=False, indent=2)
    j = '\n'.join('  ' + l for l in j.split('\n'))
    i = s.rindex('\n];')
    return s[:i] + ',\n' + j + s[i:]
rw('app/data/dictation-sets.js', dic_ins)
rw('app/index.html', lambda s: s.replace('value="bakery"> At the bakery</label>\n', 'value="bakery"> At the bakery</label>\n        <label class="check"><input type="radio" name="listen-set" value="football-weekend"> Football at the weekend</label>\n', 1))

lesson = """,{ id: 'usage-doubts-16', title: '«Adónde», «a dónde» or «adonde»?', body: 'The three spellings are all correct; the difference is the accent and whether you are asking. «Adónde» (accent) is the question or exclamation about direction: «¿Adónde vas?», «No sé adónde fue». «A dónde» in two words is also accepted in questions: «¿A dónde vas?». «Adonde» (no accent) is relative and points back to a place: «La ciudad adonde viajamos es preciosa». Remember that «dónde» alone asks about position (where) and «adónde» about direction (where to). The same rules apply in Spain, Mexico and Argentina, and in speech nobody hears the difference.', examples: [
    { es: '¿Adónde vamos a cenar esta noche?', en: 'Where are we going to have dinner tonight?' },
    { es: 'No sé a dónde quiere llevarnos.', en: 'I do not know where he wants to take us.' },
    { es: 'Esa es la plaza adonde íbamos de niños.', en: 'That is the square we used to go to as children.' }
  ], quiz: [
    { q: '«¿___ vas con tanta prisa?» Which is the classic form?', options: ['Adónde', 'Adonde', 'Adondé', 'Adoñde'], a: 0, why: 'A question about direction takes the accent: adónde.' },
    { q: '«La casa ___ nos mudamos es nueva.» Which?', options: ['adonde', 'adónde', 'adondé', 'a donde que'], a: 0, why: 'A relative, not a question: adonde, no accent.' },
    { q: '«¿Dónde vas?» and «¿Adónde vas?» differ because…', options: ['dónde asks position, adónde direction', 'they are identical', 'one is only Argentine', 'one is only formal'], a: 0, why: 'Dónde = where; adónde = where to.' }
  ] }
"""
def les_ins(s):
    i = s.rindex('\n];')
    return s[:i].rstrip('\n') + '\n' + lesson + s[i:]
rw('app/data/grammar-lessons-3.js', les_ins)
rw('app/sw.js', lambda s: s.replace('anf-spanish-v65', 'anf-spanish-v66'))
