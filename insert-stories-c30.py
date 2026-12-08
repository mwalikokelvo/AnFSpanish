#!/usr/bin/env python3
"""Cycle 30 (content round 11): append stories 113-120 (locksmith,
estateagency, police, nursery, church, electrician, courier, parking)
to app/data/v3-content.js.
Usage: python3 insert-stories-c30.py   (run from the repo root)
"""
import json

STORIES = [
    {
        "id": "locksmith", "title": "En la cerrajería", "level": "Beginner", "place": "Locksmith",
        "es": "El lunes por la mañana, Ana sale de casa y cierra la puerta. Ana busca las llaves en el bolso, pero no están. «He perdido las llaves», dice Ana. Ana llama a la cerrajería del barrio. «Buenos días, necesito un cerrajero», dice Ana. El cerrajero llega en veinte minutos con sus herramientas. «No se preocupe, abro la puerta en un momento», dice el cerrajero. El cerrajero mira la cerradura y usa una llave especial. La puerta se abre y Ana entra en casa contenta. «¿Cuánto cuesta?», pregunta Ana. «Cuarenta euros, por favor», dice el cerrajero. Ana paga con tarjeta y guarda el recibo. «Ahora hago una copia de la llave», dice Ana.",
        "en": "On Monday morning, Ana leaves home and closes the door. Ana looks for the keys in her bag, but they are not there. “I have lost the keys,” says Ana. Ana calls the locksmith in the neighbourhood. “Good morning, I need a locksmith,” says Ana. The locksmith arrives in twenty minutes with his tools. “Do not worry, I open the door in a moment,” says the locksmith. The locksmith looks at the lock and uses a special key. The door opens and Ana goes into the house happy. “How much is it?” asks Ana. “Forty euros, please,” says the locksmith. Ana pays by card and keeps the receipt. “Now I am making a copy of the key,” says Ana.",
        "sentences": [
            {"es": "El lunes por la mañana, Ana sale de casa y cierra la puerta.", "en": "On Monday morning, Ana leaves home and closes the door."},
            {"es": "Ana llama a la cerrajería del barrio.", "en": "Ana calls the locksmith in the neighbourhood."},
            {"es": "El cerrajero mira la cerradura y usa una llave especial.", "en": "The locksmith looks at the lock and uses a special key."},
            {"es": "Ana paga con tarjeta y guarda el recibo.", "en": "Ana pays by card and keeps the receipt."},
        ],
        "cloze": [
            {"s": "Ana ___ las llaves en el bolso, pero no están.", "a": "busca", "note": "Buscar is regular: busca is the ella form.", "tense": "present"},
            {"s": "El cerrajero ___ en veinte minutos con sus herramientas.", "a": "llega", "note": "Llegar is regular: llega is the él form.", "tense": "present"},
            {"s": "La puerta se ___ y Ana entra en casa contenta.", "a": "abre", "note": "Abrir is regular: abre is the ella form.", "tense": "present"},
            {"s": "Ana ___ con tarjeta y guarda el recibo.", "a": "paga", "note": "Pagar is regular: paga is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "cierra": {"inf": "cerrar", "tense": "present", "person": "ella", "note": "Cerrar is stem-changing: e changes to ie (cierra)."},
            "busca": {"inf": "buscar", "tense": "present", "person": "ella", "note": "Regular -ar verb: busca is the ella form."},
            "estan": {"inf": "estar", "tense": "present", "person": "ellas", "note": "Estar is for states: las llaves no están en el bolso."},
            "perdido": {"inf": "perder", "tense": "present perfect", "person": "yo", "note": "Perder is stem-changing: he perdido — I have lost."},
            "llama": {"inf": "llamar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llama is the ella form."},
            "necesito": {"inf": "necesitar", "tense": "present", "person": "yo", "note": "Regular -ar verb: necesito is the yo form."},
            "llega": {"inf": "llegar", "tense": "present", "person": "él", "note": "Regular -ar verb: llega is the él form."},
            "preocupe": {"inf": "preocupar", "tense": "subjunctive", "person": "usted", "note": "No se preocupe is the formal command: do not worry."},
            "abro": {"inf": "abrir", "tense": "present", "person": "yo", "note": "Regular -ir verb: abro is the yo form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "usa": {"inf": "usar", "tense": "present", "person": "él", "note": "Regular -ar verb: usa is the él form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "ella", "note": "Regular -ir verb: abre is the ella form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "ella", "note": "Regular -ar verb: entra is the ella form."},
            "cuesta": {"inf": "costar", "tense": "present", "person": "él", "note": "Costar is stem-changing: o changes to ue (cuesta)."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "ella", "note": "Regular -ar verb: guarda is the ella form."},
            "hago": {"inf": "hacer", "tense": "present", "person": "yo", "note": "Hacer is a yo-go verb: hago."},
        },
    },
    {
        "id": "estateagency", "title": "En la inmobiliaria", "level": "Beginner", "place": "Estate agency",
        "es": "El martes, Carlos busca un piso nuevo en la ciudad. Carlos entra en la inmobiliaria y habla con la agente. «Busco un piso de dos habitaciones», dice Carlos. «Tenemos un piso muy luminoso cerca del parque», dice la agente. La agente enseña a Carlos las fotos del piso. «El piso tiene cocina, salón y dos habitaciones», dice la agente. «¿Cuánto cuesta el alquiler?», pregunta Carlos. «Seiscientos euros al mes», dice la agente. Carlos visita el piso el miércoles por la tarde. El piso es grande y tiene mucha luz. «Me gusta mucho este piso», dice Carlos. Carlos firma el contrato y paga la fianza. «El piso es tuyo desde el lunes», dice la agente.",
        "en": "On Tuesday, Carlos looks for a new flat in the city. Carlos goes into the estate agency and talks to the agent. “I am looking for a two-bedroom flat,” says Carlos. “We have a very bright flat near the park,” says the agent. The agent shows Carlos the photos of the flat. “The flat has a kitchen, a living room and two bedrooms,” says the agent. “How much is the rent?” asks Carlos. “Six hundred euros a month,” says the agent. Carlos visits the flat on Wednesday afternoon. The flat is big and has a lot of light. “I like this flat very much,” says Carlos. Carlos signs the contract and pays the deposit. “The flat is yours from Monday,” says the agent.",
        "sentences": [
            {"es": "El martes, Carlos busca un piso nuevo en la ciudad.", "en": "On Tuesday, Carlos looks for a new flat in the city."},
            {"es": "La agente enseña a Carlos las fotos del piso.", "en": "The agent shows Carlos the photos of the flat."},
            {"es": "Carlos visita el piso el miércoles por la tarde.", "en": "Carlos visits the flat on Wednesday afternoon."},
            {"es": "Carlos firma el contrato y paga la fianza.", "en": "Carlos signs the contract and pays the deposit."},
        ],
        "cloze": [
            {"s": "Carlos ___ en la inmobiliaria y habla con la agente.", "a": "entra", "note": "Entrar is regular: entra is the él form.", "tense": "present"},
            {"s": "La agente ___ a Carlos las fotos del piso.", "a": "enseña", "note": "Enseñar is regular: enseña is the ella form.", "tense": "present"},
            {"s": "El piso ___ cocina, salón y dos habitaciones.", "a": "tiene", "note": "Tener is irregular: tengo, tienes, tiene.", "tense": "present"},
            {"s": "Carlos ___ el contrato y paga la fianza.", "a": "firma", "note": "Firmar is regular: firma is the él form.", "tense": "present"},
        ],
        "verbs": {
            "busca": {"inf": "buscar", "tense": "present", "person": "él", "note": "Regular -ar verb: busca is the él form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "él", "note": "Regular -ar verb: entra is the él form."},
            "habla": {"inf": "hablar", "tense": "present", "person": "él", "note": "Regular -ar verb: habla is the él form."},
            "busco": {"inf": "buscar", "tense": "present", "person": "yo", "note": "Regular -ar verb: busco is the yo form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "tenemos": {"inf": "tener", "tense": "present", "person": "nosotros", "note": "Tener is irregular: tengo, tienes, tiene, tenemos."},
            "enseña": {"inf": "enseñar", "tense": "present", "person": "ella", "note": "Regular -ar verb: enseña is the ella form."},
            "tiene": {"inf": "tener", "tense": "present", "person": "él", "note": "Tener is irregular: tengo, tienes, tiene."},
            "cuesta": {"inf": "costar", "tense": "present", "person": "él", "note": "Costar is stem-changing: o changes to ue (cuesta)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "visita": {"inf": "visitar", "tense": "present", "person": "él", "note": "Regular -ar verb: visita is the él form."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is for what something is: el piso es grande."},
            "gusta": {"inf": "gustar", "tense": "present", "person": "ella", "note": "Gustar works backwards: me gusta este piso — this flat pleases me."},
            "firma": {"inf": "firmar", "tense": "present", "person": "él", "note": "Regular -ar verb: firma is the él form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
        },
    },
    {
        "id": "police", "title": "En la comisaría", "level": "Beginner", "place": "Police station",
        "es": "El miércoles, María pierde su cartera en el autobús. María va a la comisaría para denunciar la pérdida. «Buenas tardes, he perdido mi cartera», dice María. «¿Dónde la perdió?», pregunta el policía. «En el autobús número doce», dice María. El policía escribe los datos en un formulario. «¿Qué había en la cartera?», pregunta el policía. «Dinero, el documento de identidad y unas fotos», dice María. El policía da a María una copia de la denuncia. «Si aparece su cartera, la llamamos», dice el policía. María da las gracias y sale de la comisaría. «Espero encontrar mi cartera», dice María.",
        "en": "On Wednesday, María loses her wallet on the bus. María goes to the police station to report the loss. “Good afternoon, I have lost my wallet,” says María. “Where did you lose it?” asks the policeman. “On bus number twelve,” says María. The policeman writes the details on a form. “What was in the wallet?” asks the policeman. “Money, the identity card and some photos,” says María. The policeman gives María a copy of the report. “If your wallet turns up, we will call you,” says the policeman. María says thank you and leaves the police station. “I hope to find my wallet,” says María.",
        "sentences": [
            {"es": "El miércoles, María pierde su cartera en el autobús.", "en": "On Wednesday, María loses her wallet on the bus."},
            {"es": "María va a la comisaría para denunciar la pérdida.", "en": "María goes to the police station to report the loss."},
            {"es": "El policía escribe los datos en un formulario.", "en": "The policeman writes the details on a form."},
            {"es": "María da las gracias y sale de la comisaría.", "en": "María says thank you and leaves the police station."},
        ],
        "cloze": [
            {"s": "María ___ su cartera en el autobús.", "a": "pierde", "note": "Perder is stem-changing: e changes to ie (pierde).", "tense": "present"},
            {"s": "El policía ___ los datos en un formulario.", "a": "escribe", "note": "Escribir is regular: escribe is the él form.", "tense": "present"},
            {"s": "El policía ___ a María una copia de la denuncia.", "a": "da", "note": "Dar is irregular: doy, das, da.", "tense": "present"},
            {"s": "María da las gracias y ___ de la comisaría.", "a": "sale", "note": "Salir is irregular: salgo, sales, sale.", "tense": "present"},
        ],
        "verbs": {
            "pierde": {"inf": "perder", "tense": "present", "person": "ella", "note": "Perder is stem-changing: e changes to ie (pierde)."},
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "perdido": {"inf": "perder", "tense": "present perfect", "person": "yo", "note": "Perder is stem-changing: he perdido — I have lost."},
            "perdio": {"inf": "perder", "tense": "preterite", "person": "usted", "note": "Perder is stem-changing: perdió is the preterite — where did you lose it."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "él", "note": "Regular -ir verb: escribe is the él form."},
            "habia": {"inf": "haber", "tense": "imperfect", "person": "ella", "note": "Había is the imperfect of haber: what was in the wallet."},
            "da": {"inf": "dar", "tense": "present", "person": "él", "note": "Dar is irregular: doy, das, da."},
            "aparece": {"inf": "aparecer", "tense": "present", "person": "ella", "note": "Aparecer is regular: aparece is the ella form; si aparece — if it turns up."},
            "llamamos": {"inf": "llamar", "tense": "present", "person": "nosotros", "note": "Regular -ar verb: llamamos is the nosotros form."},
            "espero": {"inf": "esperar", "tense": "present", "person": "yo", "note": "Regular -ar verb: espero is the yo form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
        },
    },
    {
        "id": "nursery", "title": "En la guardería", "level": "Beginner", "place": "Nursery school",
        "es": "El jueves, Lucía lleva a su hijo Mateo a la guardería. La guardería abre a las ocho de la mañana. «Buenos días, Mateo», dice la maestra. Mateo juega con los bloques y canta una canción. Los niños pintan con los dedos y ríen mucho. «Mateo, es hora de comer», dice la maestra. Los niños comen fruta y beben agua. Después de comer, los niños duermen la siesta. Lucía vuelve a las cinco para recoger a Mateo. «¿Qué tal el día, Mateo?», pregunta Lucía. «Bien, mamá, jugué mucho», dice Mateo. Lucía da las gracias a la maestra y sale con Mateo. «Mañana volvemos a la guardería», dice Lucía.",
        "en": "On Thursday, Lucía takes her son Mateo to the nursery school. The nursery school opens at eight in the morning. “Good morning, Mateo,” says the teacher. Mateo plays with the blocks and sings a song. The children paint with their fingers and laugh a lot. “Mateo, it is time to eat,” says the teacher. The children eat fruit and drink water. After eating, the children have a nap. Lucía comes back at five to collect Mateo. “How was the day, Mateo?” asks Lucía. “Good, mum, I played a lot,” says Mateo. Lucía thanks the teacher and leaves with Mateo. “Tomorrow we are coming back to the nursery school,” says Lucía.",
        "sentences": [
            {"es": "El jueves, Lucía lleva a su hijo Mateo a la guardería.", "en": "On Thursday, Lucía takes her son Mateo to the nursery school."},
            {"es": "Mateo juega con los bloques y canta una canción.", "en": "Mateo plays with the blocks and sings a song."},
            {"es": "Los niños pintan con los dedos y ríen mucho.", "en": "The children paint with their fingers and laugh a lot."},
            {"es": "Lucía vuelve a las cinco para recoger a Mateo.", "en": "Lucía comes back at five to collect Mateo."},
        ],
        "cloze": [
            {"s": "La guardería ___ a las ocho de la mañana.", "a": "abre", "note": "Abrir is regular: abre is the ella form.", "tense": "present"},
            {"s": "Los niños ___ fruta y beben agua.", "a": "comen", "note": "Comer is regular: comen is the ellos form.", "tense": "present"},
            {"s": "Después de comer, los niños ___ la siesta.", "a": "duermen", "note": "Dormir is stem-changing: o changes to ue (duermen).", "tense": "present"},
            {"s": "Lucía ___ a las cinco para recoger a Mateo.", "a": "vuelve", "note": "Volver is stem-changing: o changes to ue (vuelve).", "tense": "present"},
        ],
        "verbs": {
            "lleva": {"inf": "llevar", "tense": "present", "person": "ella", "note": "Regular -ar verb: lleva is the ella form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "ella", "note": "Regular -ir verb: abre is the ella form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "juega": {"inf": "jugar", "tense": "present", "person": "él", "note": "Jugar is stem-changing: u changes to ue (juega)."},
            "canta": {"inf": "cantar", "tense": "present", "person": "él", "note": "Regular -ar verb: canta is the él form."},
            "pintan": {"inf": "pintar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: pintan is the ellos form."},
            "rien": {"inf": "reír", "tense": "present", "person": "ellos", "note": "Reír is stem-changing: e changes to í (ríen)."},
            "comen": {"inf": "comer", "tense": "present", "person": "ellos", "note": "Regular -er verb: comen is the ellos form."},
            "beben": {"inf": "beber", "tense": "present", "person": "ellos", "note": "Regular -er verb: beben is the ellos form."},
            "duermen": {"inf": "dormir", "tense": "present", "person": "ellos", "note": "Dormir is stem-changing: o changes to ue (duermen)."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "jugue": {"inf": "jugar", "tense": "preterite", "person": "yo", "note": "Jugar is stem-changing: jugué is the preterite — I played a lot."},
            "da": {"inf": "dar", "tense": "present", "person": "ella", "note": "Dar is irregular: doy, das, da."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "volvemos": {"inf": "volver", "tense": "present", "person": "nosotros", "note": "Volver is stem-changing: o changes to ue (vuelvo); nosotros keeps o (volvemos)."},
        },
    },
    {
        "id": "church", "title": "En la iglesia", "level": "Beginner", "place": "Church",
        "es": "El domingo, la familia va a la iglesia del pueblo. La misa empieza a las once de la mañana. El sacerdote saluda a todos y enciende las velas. Los fieles cantan un himno y rezan en silencio. «El Señor esté con vosotros», dice el sacerdote. «Y con tu espíritu», responde la gente. El sacerdote lee el Evangelio y habla del perdón. Después, la gente da la paz a sus vecinos. Lucía recibe la comunión y vuelve a su banco. Al final, el sacerdote bendice a todos. La familia sale de la iglesia y saluda a sus amigos. «Qué bonita es la misa del domingo», dice la abuela.",
        "en": "On Sunday, the family goes to the village church. The Mass starts at eleven in the morning. The priest greets everyone and lights the candles. The people sing a hymn and pray in silence. “The Lord be with you,” says the priest. “And with your spirit,” the people answer. The priest reads the Gospel and talks about forgiveness. Then the people give the peace to their neighbours. Lucía receives Communion and goes back to her pew. At the end, the priest blesses everyone. The family leaves the church and greets their friends. “How beautiful Sunday Mass is,” says the grandmother.",
        "sentences": [
            {"es": "El domingo, la familia va a la iglesia del pueblo.", "en": "On Sunday, the family goes to the village church."},
            {"es": "Los fieles cantan un himno y rezan en silencio.", "en": "The people sing a hymn and pray in silence."},
            {"es": "El sacerdote lee el Evangelio y habla del perdón.", "en": "The priest reads the Gospel and talks about forgiveness."},
            {"es": "La familia sale de la iglesia y saluda a sus amigos.", "en": "The family leaves the church and greets their friends."},
        ],
        "cloze": [
            {"s": "La misa ___ a las once de la mañana.", "a": "empieza", "note": "Empezar is stem-changing: e changes to ie (empieza).", "tense": "present"},
            {"s": "El sacerdote saluda a todos y ___ las velas.", "a": "enciende", "note": "Encender is stem-changing: e changes to ie (enciende).", "tense": "present"},
            {"s": "Los fieles cantan un himno y ___ en silencio.", "a": "rezan", "note": "Rezar is regular: rezan is the ellos form.", "tense": "present"},
            {"s": "Al final, el sacerdote ___ a todos.", "a": "bendice", "note": "Bendecir is stem-changing: e changes to i (bendice).", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "empieza": {"inf": "empezar", "tense": "present", "person": "ella", "note": "Empezar is stem-changing: e changes to ie (empieza)."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "él", "note": "Regular -ar verb: saluda is the él form."},
            "enciende": {"inf": "encender", "tense": "present", "person": "él", "note": "Encender is stem-changing: e changes to ie (enciende)."},
            "cantan": {"inf": "cantar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: cantan is the ellos form."},
            "rezan": {"inf": "rezar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: rezan is the ellos form."},
            "este": {"inf": "estar", "tense": "subjunctive", "person": "él", "note": "Estar is irregular: esté is the subjunctive — the Lord be with you."},
            "responde": {"inf": "responder", "tense": "present", "person": "ella", "note": "Regular -er verb: responde is the ella form."},
            "lee": {"inf": "leer", "tense": "present", "person": "él", "note": "Regular -er verb: lee is the él form."},
            "habla": {"inf": "hablar", "tense": "present", "person": "él", "note": "Regular -ar verb: habla is the él form."},
            "da": {"inf": "dar", "tense": "present", "person": "ella", "note": "Dar is irregular: doy, das, da."},
            "recibe": {"inf": "recibir", "tense": "present", "person": "ella", "note": "Regular -ir verb: recibe is the ella form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
            "bendice": {"inf": "bendecir", "tense": "present", "person": "él", "note": "Bendecir is stem-changing: e changes to i (bendice)."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
        },
    },
    {
        "id": "electrician", "title": "El electricista en casa", "level": "Beginner", "place": "Electrician visit",
        "es": "El viernes, Pedro llama al electricista porque no hay luz en la cocina. El electricista llega a las diez con su caja de herramientas. «Buenos días, ¿qué pasa?», dice el electricista. «La luz de la cocina no funciona», dice Pedro. El electricista mira el cuadro eléctrico y cambia un fusible. «El problema está en este cable», dice el electricista. El electricista conecta el cable nuevo y prueba el interruptor. La luz se enciende y Pedro sonríe. «Ahora todo funciona», dice el electricista. Pedro paga al electricista y guarda la factura. «Si hay otro problema, llámeme», dice el electricista. «Muchas gracias», dice Pedro.",
        "en": "On Friday, Pedro calls the electrician because there is no light in the kitchen. The electrician arrives at ten with his toolbox. “Good morning, what is wrong?” says the electrician. “The kitchen light does not work,” says Pedro. The electrician looks at the fuse box and changes a fuse. “The problem is in this cable,” says the electrician. The electrician connects the new cable and tries the switch. The light comes on and Pedro smiles. “Now everything works,” says the electrician. Pedro pays the electrician and keeps the invoice. “If there is another problem, call me,” says the electrician. “Thank you very much,” says Pedro.",
        "sentences": [
            {"es": "El viernes, Pedro llama al electricista porque no hay luz en la cocina.", "en": "On Friday, Pedro calls the electrician because there is no light in the kitchen."},
            {"es": "El electricista mira el cuadro eléctrico y cambia un fusible.", "en": "The electrician looks at the fuse box and changes a fuse."},
            {"es": "El electricista conecta el cable nuevo y prueba el interruptor.", "en": "The electrician connects the new cable and tries the switch."},
            {"es": "Pedro paga al electricista y guarda la factura.", "en": "Pedro pays the electrician and keeps the invoice."},
        ],
        "cloze": [
            {"s": "El electricista ___ a las diez con su caja de herramientas.", "a": "llega", "note": "Llegar is regular: llega is the él form.", "tense": "present"},
            {"s": "La luz de la cocina no ___.", "a": "funciona", "note": "Funcionar is regular: funciona is the ella form.", "tense": "present"},
            {"s": "La luz se ___ y Pedro sonríe.", "a": "enciende", "note": "Encender is stem-changing: e changes to ie (enciende).", "tense": "present"},
            {"s": "Pedro ___ al electricista y guarda la factura.", "a": "paga", "note": "Pagar is regular: paga is the él form.", "tense": "present"},
        ],
        "verbs": {
            "llama": {"inf": "llamar", "tense": "present", "person": "él", "note": "Regular -ar verb: llama is the él form."},
            "hay": {"inf": "haber", "tense": "present", "person": "él", "note": "Hay means there is: no hay luz — there is no light."},
            "llega": {"inf": "llegar", "tense": "present", "person": "él", "note": "Regular -ar verb: llega is the él form."},
            "pasa": {"inf": "pasar", "tense": "present", "person": "él", "note": "Regular -ar verb: pasa is the él form; ¿qué pasa? — what is wrong."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "funciona": {"inf": "funcionar", "tense": "present", "person": "ella", "note": "Regular -ar verb: funciona is the ella form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "cambia": {"inf": "cambiar", "tense": "present", "person": "él", "note": "Regular -ar verb: cambia is the él form."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: el problema está en este cable."},
            "conecta": {"inf": "conectar", "tense": "present", "person": "él", "note": "Regular -ar verb: conecta is the él form."},
            "prueba": {"inf": "probar", "tense": "present", "person": "él", "note": "Probar is stem-changing: o changes to ue (prueba)."},
            "enciende": {"inf": "encender", "tense": "present", "person": "ella", "note": "Encender is stem-changing: e changes to ie (enciende)."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "él", "note": "Sonreír is stem-changing: e changes to í (sonríe)."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "él", "note": "Regular -ar verb: guarda is the él form."},
            "llameme": {"inf": "llamar", "tense": "imperative", "person": "usted", "note": "Llámeme is the formal command of llamar: call me."},
        },
    },
    {
        "id": "courier", "title": "El repartidor trae un paquete", "level": "Beginner", "place": "Parcel delivery",
        "es": "El sábado, Carlos espera un paquete con un libro nuevo. El repartidor llama a la puerta a las doce. «Buenos días, traigo un paquete para usted», dice el repartidor. Carlos abre la puerta y firma el recibo. «¿Necesita mi documento?», pregunta Carlos. «No, solo su firma», dice el repartidor. Carlos coge el paquete y lo abre con cuidado. Dentro hay un libro y una carta de su amigo. «Qué sorpresa tan bonita», dice Carlos. Carlos lee la carta y sonríe. «Gracias por el libro», escribe Carlos a su amigo. El repartidor sigue su ruta y visita otra casa. «Hoy tengo muchos paquetes», dice el repartidor.",
        "en": "On Saturday, Carlos waits for a parcel with a new book. The delivery man knocks on the door at twelve. “Good morning, I bring a parcel for you,” says the delivery man. Carlos opens the door and signs the receipt. “Do you need my identity card?” asks Carlos. “No, just your signature,” says the delivery man. Carlos takes the parcel and opens it carefully. Inside there is a book and a letter from his friend. “What a lovely surprise,” says Carlos. Carlos reads the letter and smiles. “Thank you for the book,” Carlos writes to his friend. The delivery man continues his route and visits another house. “Today I have many parcels,” says the delivery man.",
        "sentences": [
            {"es": "El sábado, Carlos espera un paquete con un libro nuevo.", "en": "On Saturday, Carlos waits for a parcel with a new book."},
            {"es": "El repartidor llama a la puerta a las doce.", "en": "The delivery man knocks on the door at twelve."},
            {"es": "Carlos abre la puerta y firma el recibo.", "en": "Carlos opens the door and signs the receipt."},
            {"es": "Carlos coge el paquete y lo abre con cuidado.", "en": "Carlos takes the parcel and opens it carefully."},
        ],
        "cloze": [
            {"s": "El repartidor ___ a la puerta a las doce.", "a": "llama", "note": "Llamar is regular: llama is the él form.", "tense": "present"},
            {"s": "Carlos ___ la puerta y firma el recibo.", "a": "abre", "note": "Abrir is regular: abre is the él form.", "tense": "present"},
            {"s": "Dentro ___ un libro y una carta de su amigo.", "a": "hay", "note": "Hay means there is: dentro hay un libro.", "tense": "present"},
            {"s": "El repartidor ___ su ruta y visita otra casa.", "a": "sigue", "note": "Seguir is stem-changing: e changes to i (sigue).", "tense": "present"},
        ],
        "verbs": {
            "espera": {"inf": "esperar", "tense": "present", "person": "él", "note": "Regular -ar verb: espera is the él form."},
            "llama": {"inf": "llamar", "tense": "present", "person": "él", "note": "Regular -ar verb: llama is the él form."},
            "traigo": {"inf": "traer", "tense": "present", "person": "yo", "note": "Traer is irregular: traigo, traes, trae."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "firma": {"inf": "firmar", "tense": "present", "person": "él", "note": "Regular -ar verb: firma is the él form."},
            "necesita": {"inf": "necesitar", "tense": "present", "person": "él", "note": "Regular -ar verb: necesita is the él form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "coge": {"inf": "coger", "tense": "present", "person": "él", "note": "Regular -er verb: coge is the él form."},
            "hay": {"inf": "haber", "tense": "present", "person": "él", "note": "Hay means there is: dentro hay un libro."},
            "lee": {"inf": "leer", "tense": "present", "person": "él", "note": "Regular -er verb: lee is the él form."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "él", "note": "Sonreír is stem-changing: e changes to í (sonríe)."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "él", "note": "Regular -ir verb: escribe is the él form."},
            "sigue": {"inf": "seguir", "tense": "present", "person": "él", "note": "Seguir is stem-changing: e changes to i (sigue)."},
            "visita": {"inf": "visitar", "tense": "present", "person": "él", "note": "Regular -ar verb: visita is the él form."},
            "tengo": {"inf": "tener", "tense": "present", "person": "yo", "note": "Tener is irregular: tengo, tienes, tiene."},
        },
    },
    {
        "id": "parking", "title": "En el aparcamiento", "level": "Beginner", "place": "Car park",
        "es": "El domingo, María va al centro en coche con su madre. María busca un sitio libre en el aparcamiento. «Aquí hay un sitio», dice su madre. María aparca el coche entre dos coches. «No olvides las llaves», dice su madre. María cierra el coche y guarda las llaves en el bolso. Las dos caminan hacia la plaza y miran los escaparates. «Me gusta esta tienda», dice María. María compra un regalo para su prima. Después, María y su madre vuelven al aparcamiento. «¿Dónde está el coche?», pregunta María. «Allí, junto a la salida», dice su madre. María paga en el parquímetro y salen del aparcamiento.",
        "en": "On Sunday, María goes to the centre by car with her mother. María looks for a free space in the car park. “Here is a space,” says her mother. María parks the car between two cars. “Do not forget the keys,” says her mother. María locks the car and puts the keys in her bag. The two of them walk towards the square and look at the shop windows. “I like this shop,” says María. María buys a present for her cousin. Then María and her mother go back to the car park. “Where is the car?” asks María. “Over there, next to the exit,” says her mother. María pays at the parking meter and they leave the car park.",
        "sentences": [
            {"es": "El domingo, María va al centro en coche con su madre.", "en": "On Sunday, María goes to the centre by car with her mother."},
            {"es": "María busca un sitio libre en el aparcamiento.", "en": "María looks for a free space in the car park."},
            {"es": "María aparca el coche entre dos coches.", "en": "María parks the car between two cars."},
            {"es": "María paga en el parquímetro y salen del aparcamiento.", "en": "María pays at the parking meter and they leave the car park."},
        ],
        "cloze": [
            {"s": "María ___ un sitio libre en el aparcamiento.", "a": "busca", "note": "Buscar is regular: busca is the ella form.", "tense": "present"},
            {"s": "María ___ el coche entre dos coches.", "a": "aparca", "note": "Aparcar is regular: aparca is the ella form.", "tense": "present"},
            {"s": "Las dos ___ hacia la plaza y miran los escaparates.", "a": "caminan", "note": "Caminar is regular: caminan is the ellas form.", "tense": "present"},
            {"s": "María ___ en el parquímetro y salen del aparcamiento.", "a": "paga", "note": "Pagar is regular: paga is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "busca": {"inf": "buscar", "tense": "present", "person": "ella", "note": "Regular -ar verb: busca is the ella form."},
            "hay": {"inf": "haber", "tense": "present", "person": "él", "note": "Hay means there is: aquí hay un sitio."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "aparca": {"inf": "aparcar", "tense": "present", "person": "ella", "note": "Regular -ar verb: aparca is the ella form."},
            "olvides": {"inf": "olvidar", "tense": "subjunctive", "person": "tú", "note": "No olvides is the negative command: do not forget."},
            "cierra": {"inf": "cerrar", "tense": "present", "person": "ella", "note": "Cerrar is stem-changing: e changes to ie (cierra)."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "ella", "note": "Regular -ar verb: guarda is the ella form."},
            "caminan": {"inf": "caminar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: caminan is the ellas form."},
            "miran": {"inf": "mirar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: miran is the ellos/ellas form."},
            "gusta": {"inf": "gustar", "tense": "present", "person": "ella", "note": "Gustar works backwards: me gusta esta tienda — this shop pleases me."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "vuelven": {"inf": "volver", "tense": "present", "person": "ellas", "note": "Volver is stem-changing: o changes to ue (vuelven)."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for places: el coche está junto a la salida."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "salen": {"inf": "salir", "tense": "present", "person": "ellas", "note": "Salir is irregular: salgo, sales, sale, salen."},
        },
    },
]


def fmt(st):
    out = []
    out.append("    {")
    out.append("      id: '%s', title: '%s', level: '%s', place: '%s'," % (st["id"], st["title"], st["level"], st["place"]))
    out.append("      es: '%s'," % st["es"])
    out.append("      en: '%s'," % st["en"])
    out.append("      sentences: [")
    for s in st["sentences"]:
        out.append("        { es: '%s', en: '%s' }," % (s["es"], s["en"]))
    out[-1] = out[-1][:-1]
    out.append("      ],")
    out.append("      cloze: [")
    for c in st["cloze"]:
        out.append("        { s: '%s', a: '%s', note: '%s', tense: '%s' }," % (c["s"], c["a"], c["note"], c["tense"]))
    out[-1] = out[-1][:-1]
    out.append("      ],")
    out.append("      verbs: {")
    for k, v in st["verbs"].items():
        out.append("        %s: { inf: '%s', tense: '%s', person: '%s', note: '%s' }," % (k, v["inf"], v["tense"], v["person"], v["note"]))
    out[-1] = out[-1][:-1]
    out.append("      }")
    out.append("    }")
    return "\n".join(out)


def main():
    path = "app/data/v3-content.js"
    text = open(path, encoding="utf-8").read()
    for st in STORIES:
        assert "id: '%s'" % st["id"] not in text, st["id"] + " already present"
        assert "'" not in st["es"] and "'" not in st["en"], "apostrophe in " + st["id"]
    marker = "    }\n  ],\n\n  SELF_TALK_PROMPTS:"
    assert marker in text, "insert marker not found"
    block = ",\n".join(fmt(st) for st in STORIES)
    text = text.replace(marker, "    },\n" + block + "\n  ],\n\n  SELF_TALK_PROMPTS:", 1)
    open(path, "w", encoding="utf-8").write(text)
    print("inserted", len(STORIES), "stories")


if __name__ == "__main__":
    main()
