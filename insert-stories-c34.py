#!/usr/bin/env python3
"""Cycle 34 (content round 13): append stories 129-136 (university,
observatory, vineyard, lighthouse, stadium, port, clinic, courthouse)
to app/data/v3-content.js. Same shape as insert-stories-c32.py
(round 12). Usage: python3 insert-stories-c34.py (run from repo root)
"""
import json

STORIES = [
    {
        "id": "university", "title": "En la universidad", "level": "Beginner", "place": "University",
        "es": "El lunes por la mañana, Sara empieza su primer día en la universidad. Llega al campus con una mochila nueva y un mapa en la mano. «Buenos días, ¿dónde está la Facultad de Letras?», pregunta Sara a un estudiante. «Sigue recto y gira a la izquierda», responde el estudiante. Sara entra en un edificio grande y busca su aula. La profesora escribe su nombre en la pizarra y saluda a la clase. «Hoy vamos a hablar de la historia de España», dice la profesora. Sara toma notas en su cuaderno y escucha con atención. A la hora del almuerzo, Sara come con dos compañeras en la cafetería. «¿De dónde eres?», pregunta una compañera. «Soy de México y estudio literatura», responde Sara. Por la tarde, Sara visita la biblioteca y pide un libro prestado. Vuelve a casa cansada pero muy contenta con su primer día.",
        "en": "On Monday morning, Sara starts her first day at university. She arrives on campus with a new backpack and a map in her hand. “Good morning, where is the Faculty of Arts?” Sara asks a student. “Go straight ahead and turn left,” the student answers. Sara enters a big building and looks for her classroom. The teacher writes her name on the board and greets the class. “Today we are going to talk about the history of Spain,” says the teacher. Sara takes notes in her notebook and listens carefully. At lunchtime, Sara eats with two classmates in the cafeteria. “Where are you from?” asks a classmate. “I am from Mexico and I study literature,” Sara answers. In the afternoon, Sara visits the library and borrows a book. She goes home tired but very happy with her first day.",
        "sentences": [
            {"es": "El lunes por la mañana, Sara empieza su primer día en la universidad.", "en": "On Monday morning, Sara starts her first day at university."},
            {"es": "Sara entra en un edificio grande y busca su aula.", "en": "Sara enters a big building and looks for her classroom."},
            {"es": "Sara toma notas en su cuaderno y escucha con atención.", "en": "Sara takes notes in her notebook and listens carefully."},
            {"es": "Por la tarde, Sara visita la biblioteca y pide un libro prestado.", "en": "In the afternoon, Sara visits the library and borrows a book."},
        ],
        "cloze": [
            {"s": "Sara ___ su primer día en la universidad.", "a": "empieza", "note": "Empezar is stem-changing: e changes to ie (empieza).", "tense": "present"},
            {"s": "Sara ___ al campus con una mochila nueva y un mapa en la mano.", "a": "llega", "note": "Llegar is regular: llega is the ella form.", "tense": "present"},
            {"s": "La profesora ___ su nombre en la pizarra.", "a": "escribe", "note": "Escribir is regular: escribe is the ella form.", "tense": "present"},
            {"s": "Sara ___ notas en su cuaderno y escucha con atención.", "a": "toma", "note": "Tomar is regular: toma is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "empieza": {"inf": "empezar", "tense": "present", "person": "ella", "note": "Empezar is stem-changing: e changes to ie (empieza)."},
            "llega": {"inf": "llegar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llega is the ella form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "sigue": {"inf": "seguir", "tense": "imperative", "person": "tú", "note": "The tú command of seguir is sigue."},
            "gira": {"inf": "girar", "tense": "imperative", "person": "tú", "note": "The tú command of girar is gira."},
            "responde": {"inf": "responder", "tense": "present", "person": "él", "note": "Regular -er verb: responde is the él form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "ella", "note": "Regular -ar verb: entra is the ella form."},
            "busca": {"inf": "buscar", "tense": "present", "person": "ella", "note": "Regular -ar verb: busca is the ella form."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "ella", "note": "Regular -ir verb: escribe is the ella form."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "ella", "note": "Regular -ar verb: saluda is the ella form."},
            "vamos": {"inf": "ir", "tense": "present", "person": "nosotros", "note": "Ir is totally irregular: vamos is the nosotros form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "escucha": {"inf": "escuchar", "tense": "present", "person": "ella", "note": "Regular -ar verb: escucha is the ella form."},
            "come": {"inf": "comer", "tense": "present", "person": "ella", "note": "Regular -er verb: come is the ella form."},
            "estudio": {"inf": "estudiar", "tense": "present", "person": "yo", "note": "Regular -ar verb: estudio is the yo form."},
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "pide": {"inf": "pedir", "tense": "present", "person": "ella", "note": "Pedir is stem-changing: e changes to i (pide)."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "observatory", "title": "En el observatorio", "level": "Beginner", "place": "Observatory",
        "es": "El viernes por la noche, Diego visita un observatorio en la montaña con su tío. El astrónomo abre la puerta y enciende las luces suaves del pasillo. «Bienvenidos al observatorio», dice el astrónomo. «Esta noche vamos a mirar las estrellas y los planetas». Diego mira por el telescopio grande y ve la Luna muy cerca. «La Luna tiene cráteres y montañas», dice Diego. «Sí, y Júpiter tiene cuatro lunas grandes», responde el astrónomo. El astrónomo enseña a Diego un mapa del cielo y señala la Osa Mayor. «Esa estrella brillante es Venus», dice su tío. Diego toma una foto del cielo con su teléfono. A medianoche, Diego vuelve a casa y sueña con las estrellas.",
        "en": "On Friday night, Diego visits an observatory in the mountains with his uncle. The astronomer opens the door and switches on the soft lights in the corridor. “Welcome to the observatory,” says the astronomer. “Tonight we are going to look at the stars and the planets.” Diego looks through the big telescope and sees the Moon very close. “The Moon has craters and mountains,” says Diego. “Yes, and Jupiter has four big moons,” the astronomer answers. The astronomer shows Diego a map of the sky and points out the Great Bear. “That bright star is Venus,” says his uncle. Diego takes a photo of the sky with his phone. At midnight, Diego goes home and dreams about the stars.",
        "sentences": [
            {"es": "El viernes por la noche, Diego visita un observatorio en la montaña con su tío.", "en": "On Friday night, Diego visits an observatory in the mountains with his uncle."},
            {"es": "Diego mira por el telescopio grande y ve la Luna muy cerca.", "en": "Diego looks through the big telescope and sees the Moon very close."},
            {"es": "El astrónomo enseña a Diego un mapa del cielo y señala la Osa Mayor.", "en": "The astronomer shows Diego a map of the sky and points out the Great Bear."},
            {"es": "A medianoche, Diego vuelve a casa y sueña con las estrellas.", "en": "At midnight, Diego goes home and dreams about the stars."},
        ],
        "cloze": [
            {"s": "Diego ___ un observatorio en la montaña con su tío.", "a": "visita", "note": "Visitar is regular: visita is the él form.", "tense": "present"},
            {"s": "Diego ___ por el telescopio grande y ve la Luna muy cerca.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "El astrónomo ___ a Diego un mapa del cielo.", "a": "enseña", "note": "Enseñar is regular: enseña is the él form.", "tense": "present"},
            {"s": "Diego ___ a casa y sueña con las estrellas.", "a": "vuelve", "note": "Volver is stem-changing: o changes to ue (vuelve).", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "él", "note": "Regular -ar verb: visita is the él form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "enciende": {"inf": "encender", "tense": "present", "person": "él", "note": "Encender is stem-changing: e changes to ie (enciende)."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "vamos": {"inf": "ir", "tense": "present", "person": "nosotros", "note": "Ir is totally irregular: vamos is the nosotros form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "ve": {"inf": "ver", "tense": "present", "person": "él", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "tiene": {"inf": "tener", "tense": "present", "person": "ella", "note": "Tener is irregular: tengo, tienes, tiene."},
            "responde": {"inf": "responder", "tense": "present", "person": "él", "note": "Regular -er verb: responde is the él form."},
            "enseña": {"inf": "enseñar", "tense": "present", "person": "él", "note": "Regular -ar verb: enseña is the él form."},
            "señala": {"inf": "señalar", "tense": "present", "person": "él", "note": "Regular -ar verb: señala is the él form."},
            "es": {"inf": "ser", "tense": "present", "person": "ella", "note": "Ser is totally irregular: es is the ella form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "él", "note": "Regular -ar verb: toma is the él form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "él", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
            "sueña": {"inf": "soñar", "tense": "present", "person": "él", "note": "Soñar is stem-changing: o changes to ue (sueña)."},
        },
    },
    {
        "id": "vineyard", "title": "En el viñedo", "level": "Beginner", "place": "Vineyard",
        "es": "El domingo, Marta y su familia visitan un viñedo en el campo. El dueño del viñedo recibe a los visitantes con una sonrisa. «Bienvenidos a nuestro viñedo», dice el dueño. «Aquí cultivamos uvas para hacer vino tinto». Marta camina entre las filas de vides y huele las uvas maduras. «Estas uvas son dulces y jugosas», dice Marta. El dueño corta un racimo de uvas y lo ofrece a los niños. «Prueben las uvas, son de esta mañana», dice el dueño. Los niños prueban las uvas y ríen de alegría. Después, la familia visita la bodega y ve las barricas de madera. «El vino descansa aquí durante dos años», explica el guía. Marta compra una botella de vino para su abuela. Al final del día, la familia vuelve a casa con una cesta de uvas.",
        "en": "On Sunday, Marta and her family visit a vineyard in the country. The owner of the vineyard welcomes the visitors with a smile. “Welcome to our vineyard,” says the owner. “Here we grow grapes to make red wine.” Marta walks between the rows of vines and smells the ripe grapes. “These grapes are sweet and juicy,” says Marta. The owner cuts a bunch of grapes and offers it to the children. “Try the grapes, they are from this morning,” says the owner. The children try the grapes and laugh with joy. After that, the family visits the cellar and sees the wooden barrels. “The wine rests here for two years,” the guide explains. Marta buys a bottle of wine for her grandmother. At the end of the day, the family goes home with a basket of grapes.",
        "sentences": [
            {"es": "El domingo, Marta y su familia visitan un viñedo en el campo.", "en": "On Sunday, Marta and her family visit a vineyard in the country."},
            {"es": "Marta camina entre las filas de vides y huele las uvas maduras.", "en": "Marta walks between the rows of vines and smells the ripe grapes."},
            {"es": "Después, la familia visita la bodega y ve las barricas de madera.", "en": "After that, the family visits the cellar and sees the wooden barrels."},
            {"es": "Al final del día, la familia vuelve a casa con una cesta de uvas.", "en": "At the end of the day, the family goes home with a basket of grapes."},
        ],
        "cloze": [
            {"s": "Marta y su familia ___ un viñedo en el campo.", "a": "visitan", "note": "Visitar is regular: visitan is the ellos form.", "tense": "present"},
            {"s": "Marta ___ entre las filas de vides.", "a": "camina", "note": "Caminar is regular: camina is the ella form.", "tense": "present"},
            {"s": "Los niños ___ las uvas y ríen de alegría.", "a": "prueban", "note": "Probar is stem-changing: o changes to ue (prueban).", "tense": "present"},
            {"s": "Marta ___ una botella de vino para su abuela.", "a": "compra", "note": "Comprar is regular: compra is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "visitan": {"inf": "visitar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: visitan is the ellos form."},
            "recibe": {"inf": "recibir", "tense": "present", "person": "él", "note": "Regular -ir verb: recibe is the él form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "cultivamos": {"inf": "cultivar", "tense": "present", "person": "nosotros", "note": "Regular -ar verb: cultivamos is the nosotros form."},
            "camina": {"inf": "caminar", "tense": "present", "person": "ella", "note": "Regular -ar verb: camina is the ella form."},
            "huele": {"inf": "oler", "tense": "present", "person": "ella", "note": "Oler is irregular: huelo, hueles, huele."},
            "son": {"inf": "ser", "tense": "present", "person": "ellas", "note": "Ser is totally irregular: son is the ellas form."},
            "corta": {"inf": "cortar", "tense": "present", "person": "él", "note": "Regular -ar verb: corta is the él form."},
            "ofrece": {"inf": "ofrecer", "tense": "present", "person": "él", "note": "Ofrecer is a -cer verb: the yo form is ofrezco (ofrece is regular)."},
            "prueban": {"inf": "probar", "tense": "present", "person": "ellos", "note": "Probar is stem-changing: o changes to ue (prueban)."},
            "rien": {"inf": "reír", "tense": "present", "person": "ellos", "note": "Reír is stem-changing: e changes to i (ríen)."},
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "ve": {"inf": "ver", "tense": "present", "person": "ella", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "descansa": {"inf": "descansar", "tense": "present", "person": "él", "note": "Regular -ar verb: descansa is the él form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "lighthouse", "title": "En el faro", "level": "Beginner", "place": "Lighthouse",
        "es": "El sábado, Lucas sube al faro con su abuelo. El farero abre la puerta de hierro y saluda a Lucas. «Bienvenido al faro», dice el farero. «Desde aquí se ve todo el mar». Lucas sube las escaleras de piedra una a una. «Hay más de cien escalones», dice el abuelo. Arriba, Lucas mira el mar azul y las barcas de los pescadores. «El faro guía a los barcos en la noche», explica el farero. El farero enciende la luz grande y gira el espejo. «La luz avisa a los barcos de las rocas», dice el farero. Lucas toma una foto del mar y del puerto. «Gracias por la visita», dice el abuelo. Lucas baja las escaleras y vuelve a casa con su abuelo.",
        "en": "On Saturday, Lucas climbs the lighthouse with his grandfather. The lighthouse keeper opens the iron door and greets Lucas. “Welcome to the lighthouse,” says the keeper. “From here you can see the whole sea.” Lucas climbs the stone stairs one by one. “There are more than one hundred steps,” says his grandfather. Up at the top, Lucas looks at the blue sea and the boats of the fishermen. “The lighthouse guides the ships at night,” the keeper explains. The keeper switches on the big light and turns the mirror. “The light warns the ships about the rocks,” says the keeper. Lucas takes a photo of the sea and the harbour. “Thank you for the visit,” says his grandfather. Lucas goes down the stairs and goes home with his grandfather.",
        "sentences": [
            {"es": "El sábado, Lucas sube al faro con su abuelo.", "en": "On Saturday, Lucas climbs the lighthouse with his grandfather."},
            {"es": "Arriba, Lucas mira el mar azul y las barcas de los pescadores.", "en": "Up at the top, Lucas looks at the blue sea and the boats of the fishermen."},
            {"es": "El farero enciende la luz grande y gira el espejo.", "en": "The keeper switches on the big light and turns the mirror."},
            {"es": "Lucas baja las escaleras y vuelve a casa con su abuelo.", "en": "Lucas goes down the stairs and goes home with his grandfather."},
        ],
        "cloze": [
            {"s": "Lucas ___ al faro con su abuelo.", "a": "sube", "note": "Subir is regular: sube is the él form.", "tense": "present"},
            {"s": "Lucas ___ el mar azul y las barcas de los pescadores.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "El farero ___ la luz grande y gira el espejo.", "a": "enciende", "note": "Encender is stem-changing: e changes to ie (enciende).", "tense": "present"},
            {"s": "Lucas ___ las escaleras y vuelve a casa con su abuelo.", "a": "baja", "note": "Bajar is regular: baja is the él form.", "tense": "present"},
        ],
        "verbs": {
            "sube": {"inf": "subir", "tense": "present", "person": "él", "note": "Regular -ar verb: sube is the él form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "él", "note": "Regular -ar verb: saluda is the él form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "ve": {"inf": "ver", "tense": "present", "person": "impersonal", "note": "Ver is irregular only in the yo form: veo, ves, ve. Here se ve means you can see."},
            "hay": {"inf": "haber", "tense": "present", "person": "impersonal", "note": "Hay means “there is / there are” — it never changes for number."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "guia": {"inf": "guiar", "tense": "present", "person": "él", "note": "Regular -ar verb: guía is the él form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "enciende": {"inf": "encender", "tense": "present", "person": "él", "note": "Encender is stem-changing: e changes to ie (enciende)."},
            "gira": {"inf": "girar", "tense": "present", "person": "él", "note": "Regular -ar verb: gira is the él form."},
            "avisa": {"inf": "avisar", "tense": "present", "person": "ella", "note": "Regular -ar verb: avisa is the ella form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "él", "note": "Regular -ar verb: toma is the él form."},
            "baja": {"inf": "bajar", "tense": "present", "person": "él", "note": "Regular -ar verb: baja is the él form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "él", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "stadium", "title": "En el estadio", "level": "Beginner", "place": "Stadium",
        "es": "El domingo por la tarde, Carlos va al estadio con su padre. El estadio está lleno de aficionados con camisetas rojas. «Hoy juega nuestro equipo», dice el padre de Carlos. Carlos compra un programa y una botella de agua. «Mira, ahí está nuestro jugador favorito», dice Carlos. El árbitro pita y el partido empieza. Los jugadores corren por el campo y pasan el balón. «¡Gol!», grita la afición. Carlos salta de alegría y abraza a su padre. En el descanso, Carlos come un bocadillo y bebe un refresco. En la segunda parte, el equipo marca otro gol. «¡Qué partido tan emocionante!», dice el padre. Al final, el equipo gana tres a uno y Carlos vuelve a casa muy feliz.",
        "en": "On Sunday afternoon, Carlos goes to the stadium with his father. The stadium is full of fans in red shirts. “Today our team plays,” says the father of Carlos. Carlos buys a programme and a bottle of water. “Look, there is our favourite player,” says Carlos. The referee blows the whistle and the match begins. The players run across the field and pass the ball. “Goal!” shouts the crowd. Carlos jumps with joy and hugs his father. At half-time, Carlos eats a sandwich and drinks a soft drink. In the second half, the team scores another goal. “What an exciting match!” says his father. In the end, the team wins three to one and Carlos goes home very happy.",
        "sentences": [
            {"es": "El domingo por la tarde, Carlos va al estadio con su padre.", "en": "On Sunday afternoon, Carlos goes to the stadium with his father."},
            {"es": "El árbitro pita y el partido empieza.", "en": "The referee blows the whistle and the match begins."},
            {"es": "Los jugadores corren por el campo y pasan el balón.", "en": "The players run across the field and pass the ball."},
            {"es": "Al final, el equipo gana tres a uno y Carlos vuelve a casa muy feliz.", "en": "In the end, the team wins three to one and Carlos goes home very happy."},
        ],
        "cloze": [
            {"s": "Carlos ___ al estadio con su padre.", "a": "va", "note": "Ir is totally irregular: va is the él form.", "tense": "present"},
            {"s": "Los jugadores ___ por el campo y pasan el balón.", "a": "corren", "note": "Correr is regular: corren is the ellos form.", "tense": "present"},
            {"s": "Carlos ___ de alegría y abraza a su padre.", "a": "salta", "note": "Saltar is regular: salta is the él form.", "tense": "present"},
            {"s": "En la segunda parte, el equipo ___ otro gol.", "a": "marca", "note": "Marcar is regular: marca is the él form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is totally irregular: va is the él form."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is irregular: estoy, estás, está."},
            "juega": {"inf": "jugar", "tense": "present", "person": "él", "note": "Jugar is stem-changing: u changes to ue (juega)."},
            "compra": {"inf": "comprar", "tense": "present", "person": "él", "note": "Regular -ar verb: compra is the él form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "pita": {"inf": "pitar", "tense": "present", "person": "él", "note": "Regular -ar verb: pita is the él form."},
            "empieza": {"inf": "empezar", "tense": "present", "person": "él", "note": "Empezar is stem-changing: e changes to ie (empieza)."},
            "corren": {"inf": "correr", "tense": "present", "person": "ellos", "note": "Regular -er verb: corren is the ellos form."},
            "pasan": {"inf": "pasar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: pasan is the ellos form."},
            "grita": {"inf": "gritar", "tense": "present", "person": "ella", "note": "Regular -ar verb: grita is the ella form."},
            "salta": {"inf": "saltar", "tense": "present", "person": "él", "note": "Regular -ar verb: salta is the él form."},
            "abraza": {"inf": "abrazar", "tense": "present", "person": "él", "note": "Regular -ar verb: abraza is the él form."},
            "come": {"inf": "comer", "tense": "present", "person": "él", "note": "Regular -er verb: come is the él form."},
            "bebe": {"inf": "beber", "tense": "present", "person": "él", "note": "Regular -er verb: bebe is the él form."},
            "marca": {"inf": "marcar", "tense": "present", "person": "él", "note": "Regular -ar verb: marca is the él form."},
            "gana": {"inf": "ganar", "tense": "present", "person": "él", "note": "Regular -ar verb: gana is the él form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "él", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "port", "title": "En el puerto", "level": "Beginner", "place": "Port",
        "es": "El lunes por la mañana, Ana visita el puerto con su clase. Los barcos grandes cargan cajas en el muelle. «Este barco viene de Italia», dice la profesora. «Trae aceite de oliva y queso». Ana mira las grúas altas y los contenedores de colores. «Las grúas levantan las cajas del barco», explica un marinero. Un pescador vende pescado fresco en el mercado del puerto. «El pescado es de esta mañana», dice el pescador. Ana compra una bolsa de gambas para su madre. Los niños suben a un barco pequeño y saludan al capitán. «Bienvenidos a bordo», dice el capitán. El barco sale del puerto y navega por la bahía. Ana toma fotos del faro y de las gaviotas. Al final de la visita, Ana vuelve a casa con su clase.",
        "en": "On Monday morning, Ana visits the harbour with her class. The big ships load boxes on the quay. “This ship comes from Italy,” says the teacher. “It brings olive oil and cheese.” Ana looks at the tall cranes and the colourful containers. “The cranes lift the boxes off the ship,” a sailor explains. A fisherman sells fresh fish in the harbour market. “The fish is from this morning,” says the fisherman. Ana buys a bag of prawns for her mother. The children climb onto a small boat and greet the captain. “Welcome aboard,” says the captain. The boat leaves the harbour and sails around the bay. Ana takes photos of the lighthouse and the seagulls. At the end of the visit, Ana goes home with her class.",
        "sentences": [
            {"es": "El lunes por la mañana, Ana visita el puerto con su clase.", "en": "On Monday morning, Ana visits the harbour with her class."},
            {"es": "Ana mira las grúas altas y los contenedores de colores.", "en": "Ana looks at the tall cranes and the colourful containers."},
            {"es": "Un pescador vende pescado fresco en el mercado del puerto.", "en": "A fisherman sells fresh fish in the harbour market."},
            {"es": "El barco sale del puerto y navega por la bahía.", "en": "The boat leaves the harbour and sails around the bay."},
        ],
        "cloze": [
            {"s": "Los barcos grandes ___ cajas en el muelle.", "a": "cargan", "note": "Cargar is regular: cargan is the ellos form.", "tense": "present"},
            {"s": "Ana ___ las grúas altas y los contenedores de colores.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Un pescador ___ pescado fresco en el mercado del puerto.", "a": "vende", "note": "Vender is regular: vende is the él form.", "tense": "present"},
            {"s": "El barco ___ del puerto y navega por la bahía.", "a": "sale", "note": "Salir is irregular: salgo, sales, sale.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "cargan": {"inf": "cargar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: cargan is the ellos form."},
            "viene": {"inf": "venir", "tense": "present", "person": "él", "note": "Venir is irregular: vengo, vienes, viene."},
            "trae": {"inf": "traer", "tense": "present", "person": "él", "note": "Traer is irregular: traigo, traes, trae."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "levantan": {"inf": "levantar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: levantan is the ellas form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "vende": {"inf": "vender", "tense": "present", "person": "él", "note": "Regular -er verb: vende is the él form."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is totally irregular: es is the él form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "suben": {"inf": "subir", "tense": "present", "person": "ellos", "note": "Regular -ar verb: suben is the ellos form."},
            "saludan": {"inf": "saludar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: saludan is the ellos form."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
            "navega": {"inf": "navegar", "tense": "present", "person": "él", "note": "Regular -ar verb: navega is the él form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "clinic", "title": "En la clínica", "level": "Beginner", "place": "Clinic",
        "es": "El martes, Pedro va a la clínica porque le duele la garganta. La recepcionista saluda a Pedro y pide su tarjeta. «Siéntese en la sala de espera», dice la recepcionista. Pedro se sienta y lee una revista. La doctora llama a Pedro y abre la puerta de la consulta. «Buenos días, Pedro, ¿qué le duele?», pregunta la doctora. «Me duele la garganta y tengo fiebre», responde Pedro. La doctora mira la garganta de Pedro con una luz pequeña. «Tiene una infección leve», dice la doctora. «Tome este jarabe tres veces al día». Pedro toma nota de las instrucciones y sonríe. «Gracias, doctora», dice Pedro. Pedro sale de la clínica y compra el jarabe en la farmacia.",
        "en": "On Tuesday, Pedro goes to the clinic because his throat hurts. The receptionist greets Pedro and asks for his card. “Please sit in the waiting room,” says the receptionist. Pedro sits down and reads a magazine. The doctor calls Pedro and opens the door of the consulting room. “Good morning, Pedro, what hurts?” asks the doctor. “My throat hurts and I have a fever,” Pedro answers. The doctor looks at the throat of Pedro with a small light. “You have a mild infection,” says the doctor. “Take this syrup three times a day.” Pedro notes the instructions and smiles. “Thank you, doctor,” says Pedro. Pedro leaves the clinic and buys the syrup at the pharmacy.",
        "sentences": [
            {"es": "El martes, Pedro va a la clínica porque le duele la garganta.", "en": "On Tuesday, Pedro goes to the clinic because his throat hurts."},
            {"es": "Pedro se sienta y lee una revista.", "en": "Pedro sits down and reads a magazine."},
            {"es": "La doctora mira la garganta de Pedro con una luz pequeña.", "en": "The doctor looks at the throat of Pedro with a small light."},
            {"es": "Pedro sale de la clínica y compra el jarabe en la farmacia.", "en": "Pedro leaves the clinic and buys the syrup at the pharmacy."},
        ],
        "cloze": [
            {"s": "Pedro ___ a la clínica porque le duele la garganta.", "a": "va", "note": "Ir is totally irregular: va is the él form.", "tense": "present"},
            {"s": "Pedro se ___ y lee una revista.", "a": "sienta", "note": "Sentarse is stem-changing: e changes to ie (sienta).", "tense": "present"},
            {"s": "La doctora ___ la garganta de Pedro con una luz pequeña.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Pedro ___ de la clínica y compra el jarabe en la farmacia.", "a": "sale", "note": "Salir is irregular: salgo, sales, sale.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is totally irregular: va is the él form."},
            "duele": {"inf": "doler", "tense": "present", "person": "él", "note": "Doler works like gustar: le duele la garganta — his throat hurts."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "ella", "note": "Regular -ar verb: saluda is the ella form."},
            "pide": {"inf": "pedir", "tense": "present", "person": "ella", "note": "Pedir is stem-changing: e changes to i (pide)."},
            "sientese": {"inf": "sentarse", "tense": "imperative", "person": "Ud.", "note": "The Ud. command of sentarse is siéntese."},
            "sienta": {"inf": "sentarse", "tense": "present", "person": "él", "note": "Sentarse is reflexive and stem-changing: e changes to ie (se sienta)."},
            "lee": {"inf": "leer", "tense": "present", "person": "él", "note": "Regular -er verb: lee is the él form."},
            "llama": {"inf": "llamar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llama is the ella form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "responde": {"inf": "responder", "tense": "present", "person": "él", "note": "Regular -er verb: responde is the él form."},
            "tengo": {"inf": "tener", "tense": "present", "person": "yo", "note": "Tener is irregular: tengo, tienes, tiene."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "tiene": {"inf": "tener", "tense": "present", "person": "ella", "note": "Tener is irregular: tengo, tienes, tiene."},
            "tome": {"inf": "tomar", "tense": "imperative", "person": "Ud.", "note": "The Ud. command of tomar is tome."},
            "toma": {"inf": "tomar", "tense": "present", "person": "él", "note": "Regular -ar verb: toma is the él form."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "él", "note": "Sonreír is stem-changing: e changes to i (sonríe)."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
            "compra": {"inf": "comprar", "tense": "present", "person": "él", "note": "Regular -ar verb: compra is the él form."},
        },
    },
    {
        "id": "courthouse", "title": "En el juzgado", "level": "Beginner", "place": "Courthouse",
        "es": "El miércoles, Elena visita el juzgado con su tío abogado. El guardia abre la puerta grande y pide los documentos. «Buenos días, pasen por el control de seguridad», dice el guardia. Elena pasa por el control y deja su bolso en la bandeja. La jueza entra en la sala y todos se ponen de pie. «Se abre la sesión», dice la jueza. El abogado de la defensa habla primero y explica el caso. «Mi cliente dice la verdad», dice el abogado. La testigo responde a las preguntas con voz tranquila. Elena escucha con atención y toma notas en su cuaderno. «El juicio termina a las dos», dice su tío. Elena sale del juzgado y camina a casa con su tío.",
        "en": "On Wednesday, Elena visits the courthouse with her lawyer uncle. The guard opens the big door and asks for the documents. “Good morning, please go through the security check,” says the guard. Elena goes through the check and puts her bag on the tray. The judge enters the room and everyone stands up. “The session is now open,” says the judge. The defence lawyer speaks first and explains the case. “My client tells the truth,” says the lawyer. The witness answers the questions in a calm voice. Elena listens carefully and takes notes in her notebook. “The trial ends at two,” says her uncle. Elena leaves the courthouse and walks home with her uncle.",
        "sentences": [
            {"es": "El miércoles, Elena visita el juzgado con su tío abogado.", "en": "On Wednesday, Elena visits the courthouse with her lawyer uncle."},
            {"es": "La jueza entra en la sala y todos se ponen de pie.", "en": "The judge enters the room and everyone stands up."},
            {"es": "El abogado de la defensa habla primero y explica el caso.", "en": "The defence lawyer speaks first and explains the case."},
            {"es": "Elena sale del juzgado y camina a casa con su tío.", "en": "Elena leaves the courthouse and walks home with her uncle."},
        ],
        "cloze": [
            {"s": "Elena ___ el juzgado con su tío abogado.", "a": "visita", "note": "Visitar is regular: visita is the ella form.", "tense": "present"},
            {"s": "La jueza ___ en la sala y todos se ponen de pie.", "a": "entra", "note": "Entrar is regular: entra is the ella form.", "tense": "present"},
            {"s": "El abogado de la defensa ___ primero y explica el caso.", "a": "habla", "note": "Hablar is regular: habla is the él form.", "tense": "present"},
            {"s": "Elena ___ del juzgado y camina a casa con su tío.", "a": "sale", "note": "Salir is irregular: salgo, sales, sale.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "pide": {"inf": "pedir", "tense": "present", "person": "él", "note": "Pedir is stem-changing: e changes to i (pide)."},
            "pasen": {"inf": "pasar", "tense": "imperative", "person": "Uds.", "note": "The Uds. command of pasar is pasen."},
            "pasa": {"inf": "pasar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pasa is the ella form."},
            "deja": {"inf": "dejar", "tense": "present", "person": "ella", "note": "Regular -ar verb: deja is the ella form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "ella", "note": "Regular -ar verb: entra is the ella form."},
            "ponen": {"inf": "poner", "tense": "present", "person": "ellos", "note": "Poner is irregular: pongo, pones, pone."},
            "habla": {"inf": "hablar", "tense": "present", "person": "él", "note": "Regular -ar verb: habla is the él form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "responde": {"inf": "responder", "tense": "present", "person": "ella", "note": "Regular -er verb: responde is the ella form."},
            "escucha": {"inf": "escuchar", "tense": "present", "person": "ella", "note": "Regular -ar verb: escucha is the ella form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "termina": {"inf": "terminar", "tense": "present", "person": "él", "note": "Regular -ar verb: termina is the él form."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
            "camina": {"inf": "caminar", "tense": "present", "person": "ella", "note": "Regular -ar verb: camina is the ella form."},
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
        for s in st["sentences"]:
            assert "'" not in s["es"] and "'" not in s["en"], "apostrophe in sentence " + st["id"]
        for c in st["cloze"]:
            assert "'" not in c["s"] and "'" not in c["note"], "apostrophe in cloze " + st["id"]
        for v in st["verbs"].values():
            assert "'" not in v["note"], "apostrophe in verb note " + st["id"]
    marker = "    }\n  ],\n\n  SELF_TALK_PROMPTS:"
    assert marker in text, "insert marker not found"
    block = ",\n".join(fmt(st) for st in STORIES)
    text = text.replace(marker, "    },\n" + block + "\n  ],\n\n  SELF_TALK_PROMPTS:", 1)
    open(path, "w", encoding="utf-8").write(text)
    print("inserted", len(STORIES), "stories")


if __name__ == "__main__":
    main()
