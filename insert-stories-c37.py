#!/usr/bin/env python3
"""Cycle 37 (content round 14): append stories 137-144 (planetarium,
station, gallery, castle, icerink, golf, tvstudio, chocolate)
to app/data/v3-content.js. Same shape as insert-stories-c34.py
(round 13). Usage: python3 insert-stories-c37.py (run from repo root)
"""
import json

STORIES = [
    {
        "id": "planetarium", "title": "En el planetario", "level": "Beginner", "place": "Planetarium",
        "es": "El jueves por la tarde, Laura visita un planetario con su clase. La guía recibe al grupo en la puerta y saluda a los estudiantes. «Bienvenidos al planetario», dice la guía. «Hoy vamos a viajar por el sistema solar». Laura entra en una sala oscura y se sienta en una butaca cómoda. La guía apaga las luces y enciende el proyector del techo. «Miren el cielo», dice la guía. «Esa luz brillante es la estrella Polar». Laura mira las estrellas y ve la Vía Láctea. «La Luna gira alrededor de la Tierra», explica la guía. Laura pregunta por Marte y la guía señala el planeta rojo. Al final de la visita, Laura toma una foto del cielo y vuelve a casa muy contenta.",
        "en": "On Thursday afternoon, Laura visits a planetarium with her class. The guide welcomes the group at the door and greets the students. “Welcome to the planetarium,” says the guide. “Today we are going to travel through the solar system.” Laura enters a dark room and sits in a comfortable seat. The guide switches off the lights and switches on the projector on the ceiling. “Look at the sky,” says the guide. “That bright light is the North Star.” Laura looks at the stars and sees the Milky Way. “The Moon goes around the Earth,” the guide explains. Laura asks about Mars and the guide points to the red planet. At the end of the visit, Laura takes a photo of the sky and goes home very happy.",
        "sentences": [
            {"es": "El jueves por la tarde, Laura visita un planetario con su clase.", "en": "On Thursday afternoon, Laura visits a planetarium with her class."},
            {"es": "Laura entra en una sala oscura y se sienta en una butaca cómoda.", "en": "Laura enters a dark room and sits in a comfortable seat."},
            {"es": "Laura mira las estrellas y ve la Vía Láctea.", "en": "Laura looks at the stars and sees the Milky Way."},
            {"es": "Al final de la visita, Laura toma una foto del cielo y vuelve a casa muy contenta.", "en": "At the end of the visit, Laura takes a photo of the sky and goes home very happy."},
        ],
        "cloze": [
            {"s": "Laura ___ un planetario con su clase.", "a": "visita", "note": "Visitar is regular: visita is the ella form.", "tense": "present"},
            {"s": "La guía ___ las luces y enciende el proyector del techo.", "a": "apaga", "note": "Apagar is regular: apaga is the ella form.", "tense": "present"},
            {"s": "Laura ___ las estrellas y ve la Vía Láctea.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Laura ___ por Marte y la guía señala el planeta rojo.", "a": "pregunta", "note": "Preguntar is regular: pregunta is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "recibe": {"inf": "recibir", "tense": "present", "person": "ella", "note": "Regular -ir verb: recibe is the ella form."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "ella", "note": "Regular -ar verb: saluda is the ella form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice."},
            "vamos": {"inf": "ir", "tense": "present", "person": "nosotros", "note": "Ir is totally irregular: vamos is the nosotros form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "ella", "note": "Regular -ar verb: entra is the ella form."},
            "sienta": {"inf": "sentarse", "tense": "present", "person": "ella", "note": "Sentarse is reflexive and stem-changing: e changes to ie (se sienta)."},
            "apaga": {"inf": "apagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: apaga is the ella form."},
            "enciende": {"inf": "encender", "tense": "present", "person": "ella", "note": "Encender is stem-changing: e changes to ie (enciende)."},
            "miren": {"inf": "mirar", "tense": "imperative", "person": "Uds.", "note": "The Uds. command of mirar is miren."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "ve": {"inf": "ver", "tense": "present", "person": "ella", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "gira": {"inf": "girar", "tense": "present", "person": "ella", "note": "Regular -ar verb: gira is the ella form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "ella", "note": "Regular -ar verb: explica is the ella form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "señala": {"inf": "señalar", "tense": "present", "person": "ella", "note": "Regular -ar verb: señala is the ella form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "station", "title": "En la estación", "level": "Beginner", "place": "Train Station",
        "es": "El viernes por la mañana, Marcos va a la estación de tren con su maleta. Marcos compra un billete en la taquilla y pregunta por el andén. «Su tren sale del andén cuatro», dice la empleada. «El tren llega con diez minutos de retraso». Marcos mira el panel de salidas y busca su tren. «El tren de Madrid llega a las diez», dice un viajero. Marcos se sienta en un banco y lee el periódico. Unos minutos después, el tren entra en la estación y abre las puertas. «¡Todos al tren!», grita el revisor. Marcos sube al tren y guarda su maleta en el compartimento. El tren sale de la estación y Marcos mira la ciudad por la ventana. «Buen viaje», dice la empleada desde el andén.",
        "en": "On Friday morning, Marcos goes to the train station with his suitcase. Marcos buys a ticket at the ticket office and asks about the platform. “Your train leaves from platform four,” says the clerk. “The train arrives ten minutes late.” Marcos looks at the departures board and looks for his train. “The train from Madrid arrives at ten,” says a traveller. Marcos sits on a bench and reads the newspaper. A few minutes later, the train enters the station and opens the doors. “All aboard the train!” shouts the inspector. Marcos gets on the train and puts his suitcase in the compartment. The train leaves the station and Marcos looks at the city through the window. “Have a good trip,” says the clerk from the platform.",
        "sentences": [
            {"es": "El viernes por la mañana, Marcos va a la estación de tren con su maleta.", "en": "On Friday morning, Marcos goes to the train station with his suitcase."},
            {"es": "Marcos mira el panel de salidas y busca su tren.", "en": "Marcos looks at the departures board and looks for his train."},
            {"es": "Marcos se sienta en un banco y lee el periódico.", "en": "Marcos sits on a bench and reads the newspaper."},
            {"es": "El tren sale de la estación y Marcos mira la ciudad por la ventana.", "en": "The train leaves the station and Marcos looks at the city through the window."},
        ],
        "cloze": [
            {"s": "Marcos ___ un billete en la taquilla y pregunta por el andén.", "a": "compra", "note": "Comprar is regular: compra is the él form.", "tense": "present"},
            {"s": "Marcos ___ el panel de salidas y busca su tren.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "Marcos se ___ en un banco y lee el periódico.", "a": "sienta", "note": "Sentarse is stem-changing: e changes to ie (sienta).", "tense": "present"},
            {"s": "Marcos ___ al tren y guarda su maleta en el compartimento.", "a": "sube", "note": "Subir is regular: sube is the él form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is totally irregular: va is the él form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "él", "note": "Regular -ar verb: compra is the él form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice."},
            "llega": {"inf": "llegar", "tense": "present", "person": "él", "note": "Regular -ar verb: llega is the él form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "busca": {"inf": "buscar", "tense": "present", "person": "él", "note": "Regular -ar verb: busca is the él form."},
            "sienta": {"inf": "sentarse", "tense": "present", "person": "él", "note": "Sentarse is reflexive and stem-changing: e changes to ie (se sienta)."},
            "lee": {"inf": "leer", "tense": "present", "person": "él", "note": "Regular -er verb: lee is the él form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "él", "note": "Regular -ar verb: entra is the él form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "grita": {"inf": "gritar", "tense": "present", "person": "él", "note": "Regular -ar verb: grita is the él form."},
            "sube": {"inf": "subir", "tense": "present", "person": "él", "note": "Regular -ar verb: sube is the él form."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "él", "note": "Regular -ar verb: guarda is the él form."},
        },
    },
    {
        "id": "gallery", "title": "En la galería de arte", "level": "Beginner", "place": "Art Gallery",
        "es": "El sábado, Carmen visita una galería de arte con su amiga Lucía. El guía recibe a las visitantes en la entrada y explica la historia del museo. «Bienvenidas a la galería», dice el guía. «Hoy vamos a ver cuadros de pintores españoles». Carmen mira un cuadro grande y pregunta por el pintor. «Este cuadro es de Goya», responde el guía. «Goya es el pintor de la familia real». Lucía señala un retrato pequeño y sonríe. «Me gusta este retrato», dice Lucía. «Los colores son suaves y tranquilos». El guía muestra una escultura de mármol en el centro de la sala. «Esta escultura tiene más de doscientos años», dice el guía. Carmen toma una foto de la escultura y compra una postal en la tienda. Al final, Carmen sale de la galería y camina a casa con Lucía.",
        "en": "On Saturday, Carmen visits an art gallery with her friend Lucía. The guide welcomes the visitors at the entrance and explains the history of the museum. “Welcome to the gallery,” says the guide. “Today we are going to see paintings by Spanish painters.” Carmen looks at a big painting and asks about the painter. “This painting is by Goya,” the guide answers. “Goya is the painter of the royal family.” Lucía points to a small portrait and smiles. “I like this portrait,” says Lucía. “The colours are soft and calm.” The guide shows a marble sculpture in the centre of the room. “This sculpture is more than two hundred years old,” says the guide. Carmen takes a photo of the sculpture and buys a postcard in the shop. In the end, Carmen leaves the gallery and walks home with Lucía.",
        "sentences": [
            {"es": "El sábado, Carmen visita una galería de arte con su amiga Lucía.", "en": "On Saturday, Carmen visits an art gallery with her friend Lucía."},
            {"es": "Carmen mira un cuadro grande y pregunta por el pintor.", "en": "Carmen looks at a big painting and asks about the painter."},
            {"es": "El guía muestra una escultura de mármol en el centro de la sala.", "en": "The guide shows a marble sculpture in the centre of the room."},
            {"es": "Al final, Carmen sale de la galería y camina a casa con Lucía.", "en": "In the end, Carmen leaves the gallery and walks home with Lucía."},
        ],
        "cloze": [
            {"s": "Carmen ___ una galería de arte con su amiga Lucía.", "a": "visita", "note": "Visitar is regular: visita is the ella form.", "tense": "present"},
            {"s": "Carmen ___ un cuadro grande y pregunta por el pintor.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Lucía ___ un retrato pequeño y sonríe.", "a": "señala", "note": "Señalar is regular: señala is the ella form.", "tense": "present"},
            {"s": "Carmen ___ una foto de la escultura y compra una postal en la tienda.", "a": "toma", "note": "Tomar is regular: toma is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "recibe": {"inf": "recibir", "tense": "present", "person": "él", "note": "Regular -ir verb: recibe is the él form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "vamos": {"inf": "ir", "tense": "present", "person": "nosotros", "note": "Ir is totally irregular: vamos is the nosotros form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is totally irregular: es is the él form."},
            "responde": {"inf": "responder", "tense": "present", "person": "él", "note": "Regular -er verb: responde is the él form."},
            "señala": {"inf": "señalar", "tense": "present", "person": "ella", "note": "Regular -ar verb: señala is the ella form."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "ella", "note": "Sonreír is stem-changing: e changes to i (sonríe)."},
            "gusta": {"inf": "gustar", "tense": "present", "person": "él", "note": "Gustar works backwards: me gusta — I like it."},
            "muestra": {"inf": "mostrar", "tense": "present", "person": "él", "note": "Mostrar is stem-changing: o changes to ue (muestra)."},
            "tiene": {"inf": "tener", "tense": "present", "person": "ella", "note": "Tener is irregular: tengo, tienes, tiene."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "camina": {"inf": "caminar", "tense": "present", "person": "ella", "note": "Regular -ar verb: camina is the ella form."},
        },
    },
    {
        "id": "castle", "title": "En el castillo", "level": "Beginner", "place": "Castle",
        "es": "El domingo, Diego visita un castillo antiguo con su abuelo. El guía abre la puerta grande de madera y saluda a los visitantes. «Bienvenidos al castillo», dice el guía. «Este castillo tiene más de quinientos años». Diego sube las escaleras de piedra y mira las torres altas. «Desde aquí se ve todo el valle», dice el abuelo. «El castillo protege el pueblo de los enemigos». Diego entra en una sala grande con armaduras y espadas. «Los caballeros comen en esta sala», explica el guía. Diego toca una espada vieja y pregunta por el rey. «El rey vive en la torre más alta», responde el guía. Al final de la visita, Diego baja las escaleras y sale del castillo con su abuelo.",
        "en": "On Sunday, Diego visits an old castle with his grandfather. The guide opens the big wooden door and greets the visitors. “Welcome to the castle,” says the guide. “This castle is more than five hundred years old.” Diego climbs the stone stairs and looks at the tall towers. “From here you can see the whole valley,” says his grandfather. “The castle protects the village from its enemies.” Diego enters a big room with armour and swords. “The knights eat in this room,” the guide explains. Diego touches an old sword and asks about the king. “The king lives in the tallest tower,” the guide answers. At the end of the visit, Diego goes down the stairs and leaves the castle with his grandfather.",
        "sentences": [
            {"es": "El domingo, Diego visita un castillo antiguo con su abuelo.", "en": "On Sunday, Diego visits an old castle with his grandfather."},
            {"es": "Diego sube las escaleras de piedra y mira las torres altas.", "en": "Diego climbs the stone stairs and looks at the tall towers."},
            {"es": "Diego entra en una sala grande con armaduras y espadas.", "en": "Diego enters a big room with armour and swords."},
            {"es": "Al final de la visita, Diego baja las escaleras y sale del castillo con su abuelo.", "en": "At the end of the visit, Diego goes down the stairs and leaves the castle with his grandfather."},
        ],
        "cloze": [
            {"s": "Diego ___ un castillo antiguo con su abuelo.", "a": "visita", "note": "Visitar is regular: visita is the él form.", "tense": "present"},
            {"s": "Diego ___ las escaleras de piedra y mira las torres altas.", "a": "sube", "note": "Subir is regular: sube is the él form.", "tense": "present"},
            {"s": "Diego ___ una espada vieja y pregunta por el rey.", "a": "toca", "note": "Tocar is regular: toca is the él form.", "tense": "present"},
            {"s": "Diego ___ las escaleras y sale del castillo con su abuelo.", "a": "baja", "note": "Bajar is regular: baja is the él form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "él", "note": "Regular -ar verb: visita is the él form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "él", "note": "Regular -ar verb: saluda is the él form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "tiene": {"inf": "tener", "tense": "present", "person": "él", "note": "Tener is irregular: tengo, tienes, tiene."},
            "sube": {"inf": "subir", "tense": "present", "person": "él", "note": "Regular -ar verb: sube is the él form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "ve": {"inf": "ver", "tense": "present", "person": "impersonal", "note": "Ver is irregular only in the yo form: veo, ves, ve. Here se ve means you can see."},
            "protege": {"inf": "proteger", "tense": "present", "person": "él", "note": "Proteger is a -ger verb: the yo form is protejo (protege is regular)."},
            "entra": {"inf": "entrar", "tense": "present", "person": "él", "note": "Regular -ar verb: entra is the él form."},
            "comen": {"inf": "comer", "tense": "present", "person": "ellos", "note": "Regular -er verb: comen is the ellos form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "toca": {"inf": "tocar", "tense": "present", "person": "él", "note": "Regular -ar verb: toca is the él form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "vive": {"inf": "vivir", "tense": "present", "person": "él", "note": "Regular -ir verb: vive is the él form."},
            "responde": {"inf": "responder", "tense": "present", "person": "él", "note": "Regular -er verb: responde is the él form."},
            "baja": {"inf": "bajar", "tense": "present", "person": "él", "note": "Regular -ar verb: baja is the él form."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
        },
    },
    {
        "id": "icerink", "title": "En la pista de hielo", "level": "Beginner", "place": "Ice Rink",
        "es": "El sábado por la mañana, Ana va a la pista de hielo con su amiga Elena. Ana alquila unos patines y se pone el casco. «¿Sabes patinar?», pregunta Elena. «No, es mi primera vez», responde Ana. Ana entra en la pista despacio y se agarra a la barandilla. «No tengas miedo», dice Elena. «Yo te ayudo». Elena toma la mano de Ana y patina despacio a su lado. Ana se cae dos veces pero se levanta y sigue. «¡Muy bien!», dice Elena. «Ya patinas sola». Ana patina por la pista y sonríe de alegría. «Me encanta patinar», dice Ana. Al final, Ana sale de la pista y devuelve los patines.",
        "en": "On Saturday morning, Ana goes to the ice rink with her friend Elena. Ana rents some skates and puts on her helmet. “Can you skate?” asks Elena. “No, it is my first time,” Ana answers. Ana goes onto the ice slowly and holds on to the rail. “Do not be afraid,” says Elena. “I will help you.” Elena takes the hand of Ana and skates slowly beside her. Ana falls twice but gets up and carries on. “Very good!” says Elena. “Now you skate on your own.” Ana skates around the rink and smiles with joy. “I love skating,” says Ana. In the end, Ana leaves the rink and returns the skates.",
        "sentences": [
            {"es": "El sábado por la mañana, Ana va a la pista de hielo con su amiga Elena.", "en": "On Saturday morning, Ana goes to the ice rink with her friend Elena."},
            {"es": "Ana entra en la pista despacio y se agarra a la barandilla.", "en": "Ana goes onto the ice slowly and holds on to the rail."},
            {"es": "Elena toma la mano de Ana y patina despacio a su lado.", "en": "Elena takes the hand of Ana and skates slowly beside her."},
            {"es": "Al final, Ana sale de la pista y devuelve los patines.", "en": "In the end, Ana leaves the rink and returns the skates."},
        ],
        "cloze": [
            {"s": "Ana ___ a la pista de hielo con su amiga Elena.", "a": "va", "note": "Ir is totally irregular: va is the ella form.", "tense": "present"},
            {"s": "Ana ___ en la pista despacio y se agarra a la barandilla.", "a": "entra", "note": "Entrar is regular: entra is the ella form.", "tense": "present"},
            {"s": "Ana se ___ dos veces pero se levanta y sigue.", "a": "cae", "note": "Caer is regular: cae is the ella form.", "tense": "present"},
            {"s": "Ana ___ por la pista y sonríe de alegría.", "a": "patina", "note": "Patinar is regular: patina is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is totally irregular: va is the ella form."},
            "alquila": {"inf": "alquilar", "tense": "present", "person": "ella", "note": "Regular -ar verb: alquila is the ella form."},
            "pone": {"inf": "poner", "tense": "present", "person": "ella", "note": "Poner is irregular: pongo, pones, pone."},
            "sabes": {"inf": "saber", "tense": "present", "person": "tú", "note": "Saber is irregular: sé, sabes, sabe."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "responde": {"inf": "responder", "tense": "present", "person": "ella", "note": "Regular -er verb: responde is the ella form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "ella", "note": "Regular -ar verb: entra is the ella form."},
            "agarra": {"inf": "agarrarse", "tense": "present", "person": "ella", "note": "Agarrarse is reflexive: se agarra — she holds on."},
            "tengas": {"inf": "tener", "tense": "imperative", "person": "tú", "note": "The negative tú command of tener is no tengas."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "patina": {"inf": "patinar", "tense": "present", "person": "ella", "note": "Regular -ar verb: patina is the ella form."},
            "cae": {"inf": "caer", "tense": "present", "person": "ella", "note": "Regular -er verb: cae is the ella form."},
            "sigue": {"inf": "seguir", "tense": "present", "person": "ella", "note": "Seguir is stem-changing: e changes to i (sigue)."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "ella", "note": "Sonreír is stem-changing: e changes to i (sonríe)."},
            "encanta": {"inf": "encantar", "tense": "present", "person": "ella", "note": "Encantar works like gustar: me encanta — I love it."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "devuelve": {"inf": "devolver", "tense": "present", "person": "ella", "note": "Devolver is stem-changing: o changes to ue (devuelve)."},
        },
    },
    {
        "id": "golf", "title": "En el campo de golf", "level": "Beginner", "place": "Golf Course",
        "es": "El domingo por la mañana, Pedro juega al golf con su padre. Pedro lleva una bolsa con palos y pelotas. «Hoy hace buen tiempo para jugar», dice su padre. «El campo es grande y tranquilo». Pedro pone la pelota en el suelo y mira el hoyo. «Apunta bien y golpea suave», dice su padre. Pedro golpea la pelota y la pelota vuela por el aire. «¡Buen golpe!», dice su padre. «La pelota va directa al hoyo». Pedro camina por el campo y busca su pelota entre los árboles. «Aquí está», dice Pedro. «Está detrás de este árbol». Pedro golpea otra vez y la pelota entra en el hoyo. «¡Lo conseguí!», dice Pedro. Al final del partido, Pedro vuelve a casa muy contento con su padre.",
        "en": "On Sunday morning, Pedro plays golf with his father. Pedro carries a bag with clubs and balls. “Today the weather is good for playing,” says his father. “The course is big and quiet.” Pedro puts the ball on the ground and looks at the hole. “Aim well and hit it gently,” says his father. Pedro hits the ball and the ball flies through the air. “Good shot!” says his father. “The ball goes straight to the hole.” Pedro walks around the course and looks for his ball among the trees. “Here it is,” says Pedro. “It is behind this tree.” Pedro hits again and the ball goes into the hole. “I did it!” says Pedro. At the end of the game, Pedro goes home very happy with his father.",
        "sentences": [
            {"es": "El domingo por la mañana, Pedro juega al golf con su padre.", "en": "On Sunday morning, Pedro plays golf with his father."},
            {"es": "Pedro pone la pelota en el suelo y mira el hoyo.", "en": "Pedro puts the ball on the ground and looks at the hole."},
            {"es": "Pedro golpea la pelota y la pelota vuela por el aire.", "en": "Pedro hits the ball and the ball flies through the air."},
            {"es": "Al final del partido, Pedro vuelve a casa muy contento con su padre.", "en": "At the end of the game, Pedro goes home very happy with his father."},
        ],
        "cloze": [
            {"s": "Pedro ___ al golf con su padre.", "a": "juega", "note": "Jugar is stem-changing: u changes to ue (juega).", "tense": "present"},
            {"s": "Pedro ___ la pelota en el suelo y mira el hoyo.", "a": "pone", "note": "Poner is irregular: pongo, pones, pone.", "tense": "present"},
            {"s": "Pedro ___ la pelota y la pelota vuela por el aire.", "a": "golpea", "note": "Golpear is regular: golpea is the él form.", "tense": "present"},
            {"s": "Pedro ___ por el campo y busca su pelota entre los árboles.", "a": "camina", "note": "Caminar is regular: camina is the él form.", "tense": "present"},
        ],
        "verbs": {
            "juega": {"inf": "jugar", "tense": "present", "person": "él", "note": "Jugar is stem-changing: u changes to ue (juega)."},
            "lleva": {"inf": "llevar", "tense": "present", "person": "él", "note": "Regular -ar verb: lleva is the él form."},
            "hace": {"inf": "hacer", "tense": "present", "person": "él", "note": "Hacer is irregular: hago, haces, hace."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is totally irregular: es is the él form."},
            "pone": {"inf": "poner", "tense": "present", "person": "él", "note": "Poner is irregular: pongo, pones, pone."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "apunta": {"inf": "apuntar", "tense": "imperative", "person": "tú", "note": "The tú command of apuntar is apunta."},
            "golpea": {"inf": "golpear", "tense": "present", "person": "él", "note": "Regular -ar verb: golpea is the él form."},
            "vuela": {"inf": "volar", "tense": "present", "person": "ella", "note": "Volar is stem-changing: o changes to ue (vuela)."},
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is totally irregular: va is the ella form."},
            "camina": {"inf": "caminar", "tense": "present", "person": "él", "note": "Regular -ar verb: camina is the él form."},
            "busca": {"inf": "buscar", "tense": "present", "person": "él", "note": "Regular -ar verb: busca is the él form."},
            "esta": {"inf": "estar", "tense": "present", "person": "ella", "note": "Estar is irregular: estoy, estás, está."},
            "entra": {"inf": "entrar", "tense": "present", "person": "ella", "note": "Regular -ar verb: entra is the ella form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "él", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "tvstudio", "title": "En el estudio de televisión", "level": "Beginner", "place": "TV Studio",
        "es": "El lunes, Sara visita un estudio de televisión con su clase. El presentador recibe al grupo y explica cómo se hace un programa. «Bienvenidos al estudio», dice el presentador. «Hoy vamos a grabar un programa de cocina». Sara mira las cámaras grandes y las luces del techo. «Las cámaras graban todo», dice el presentador. «No miren directamente a la cámara». Sara se sienta en el público y escucha al director. «Silencio, por favor», dice el director. «Empezamos en tres, dos, uno». El cocinero prepara una tortilla y habla a la cámara. «Primero corto las patatas», dice el cocinero. Sara aplaude al final y toma una foto del estudio. Al final de la visita, Sara sale del estudio y vuelve a casa con su clase.",
        "en": "On Monday, Sara visits a television studio with her class. The presenter welcomes the group and explains how a programme is made. “Welcome to the studio,” says the presenter. “Today we are going to record a cookery programme.” Sara looks at the big cameras and the lights on the ceiling. “The cameras record everything,” says the presenter. “Do not look straight at the camera.” Sara sits in the audience and listens to the director. “Quiet, please,” says the director. “We start in three, two, one.” The cook prepares an omelette and talks to the camera. “First I cut the potatoes,” says the cook. Sara applauds at the end and takes a photo of the studio. At the end of the visit, Sara leaves the studio and goes home with her class.",
        "sentences": [
            {"es": "El lunes, Sara visita un estudio de televisión con su clase.", "en": "On Monday, Sara visits a television studio with her class."},
            {"es": "Sara mira las cámaras grandes y las luces del techo.", "en": "Sara looks at the big cameras and the lights on the ceiling."},
            {"es": "El cocinero prepara una tortilla y habla a la cámara.", "en": "The cook prepares an omelette and talks to the camera."},
            {"es": "Al final de la visita, Sara sale del estudio y vuelve a casa con su clase.", "en": "At the end of the visit, Sara leaves the studio and goes home with her class."},
        ],
        "cloze": [
            {"s": "Sara ___ un estudio de televisión con su clase.", "a": "visita", "note": "Visitar is regular: visita is the ella form.", "tense": "present"},
            {"s": "Sara ___ las cámaras grandes y las luces del techo.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "El cocinero ___ una tortilla y habla a la cámara.", "a": "prepara", "note": "Preparar is regular: prepara is the él form.", "tense": "present"},
            {"s": "Sara ___ al final y toma una foto del estudio.", "a": "aplaude", "note": "Aplaudir is regular: aplaude is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "recibe": {"inf": "recibir", "tense": "present", "person": "él", "note": "Regular -ir verb: recibe is the él form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "hace": {"inf": "hacer", "tense": "present", "person": "impersonal", "note": "Hacer is irregular: hago, haces, hace. Here se hace means it is made."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "vamos": {"inf": "ir", "tense": "present", "person": "nosotros", "note": "Ir is totally irregular: vamos is the nosotros form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "graban": {"inf": "grabar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: graban is the ellas form."},
            "miren": {"inf": "mirar", "tense": "imperative", "person": "Uds.", "note": "The Uds. command of mirar is miren."},
            "sienta": {"inf": "sentarse", "tense": "present", "person": "ella", "note": "Sentarse is reflexive and stem-changing: e changes to ie (se sienta)."},
            "escucha": {"inf": "escuchar", "tense": "present", "person": "ella", "note": "Regular -ar verb: escucha is the ella form."},
            "empezamos": {"inf": "empezar", "tense": "present", "person": "nosotros", "note": "Empezar is stem-changing: e changes to ie, but nosotros keeps the normal stem (empezamos)."},
            "prepara": {"inf": "preparar", "tense": "present", "person": "él", "note": "Regular -ar verb: prepara is the él form."},
            "habla": {"inf": "hablar", "tense": "present", "person": "él", "note": "Regular -ar verb: habla is the él form."},
            "aplaude": {"inf": "aplaudir", "tense": "present", "person": "ella", "note": "Regular -ir verb: aplaude is the ella form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "chocolate", "title": "En la fábrica de chocolate", "level": "Beginner", "place": "Chocolate Factory",
        "es": "El martes, Marta visita una fábrica de chocolate con su familia. El trabajador recibe a la familia y explica cómo se hace el chocolate. «Bienvenidos a la fábrica», dice el trabajador. «Aquí el chocolate huele muy bien». Marta mira las máquinas grandes y los moldes de chocolate. «Las máquinas mezclan el cacao con el azúcar», explica el trabajador. Marta prueba un trozo de chocolate caliente y sonríe. «Está delicioso», dice Marta. «Me gusta mucho». El trabajador muestra los bombones y ofrece una caja a la familia. «Estos bombones son de avellana», dice el trabajador. Marta compra una caja de bombones para su abuela. Al final de la visita, Marta sale de la fábrica y vuelve a casa con su familia.",
        "en": "On Tuesday, Marta visits a chocolate factory with her family. The worker welcomes the family and explains how chocolate is made. “Welcome to the factory,” says the worker. “Here the chocolate smells very good.” Marta looks at the big machines and the chocolate moulds. “The machines mix the cocoa with the sugar,” the worker explains. Marta tastes a piece of hot chocolate and smiles. “It is delicious,” says Marta. “I like it a lot.” The worker shows the chocolates and offers a box to the family. “These chocolates are hazelnut,” says the worker. Marta buys a box of chocolates for her grandmother. At the end of the visit, Marta leaves the factory and goes home with her family.",
        "sentences": [
            {"es": "El martes, Marta visita una fábrica de chocolate con su familia.", "en": "On Tuesday, Marta visits a chocolate factory with her family."},
            {"es": "Marta mira las máquinas grandes y los moldes de chocolate.", "en": "Marta looks at the big machines and the chocolate moulds."},
            {"es": "Marta prueba un trozo de chocolate caliente y sonríe.", "en": "Marta tastes a piece of hot chocolate and smiles."},
            {"es": "Al final de la visita, Marta sale de la fábrica y vuelve a casa con su familia.", "en": "At the end of the visit, Marta leaves the factory and goes home with her family."},
        ],
        "cloze": [
            {"s": "Marta ___ una fábrica de chocolate con su familia.", "a": "visita", "note": "Visitar is regular: visita is the ella form.", "tense": "present"},
            {"s": "Marta ___ las máquinas grandes y los moldes de chocolate.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Marta ___ un trozo de chocolate caliente y sonríe.", "a": "prueba", "note": "Probar is stem-changing: o changes to ue (prueba).", "tense": "present"},
            {"s": "Marta ___ una caja de bombones para su abuela.", "a": "compra", "note": "Comprar is regular: compra is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "recibe": {"inf": "recibir", "tense": "present", "person": "él", "note": "Regular -ir verb: recibe is the él form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "hace": {"inf": "hacer", "tense": "present", "person": "impersonal", "note": "Hacer is irregular: hago, haces, hace. Here se hace means it is made."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "huele": {"inf": "oler", "tense": "present", "person": "él", "note": "Oler is irregular: huelo, hueles, huele."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "mezclan": {"inf": "mezclar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: mezclan is the ellas form."},
            "prueba": {"inf": "probar", "tense": "present", "person": "ella", "note": "Probar is stem-changing: o changes to ue (prueba)."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "ella", "note": "Sonreír is stem-changing: e changes to i (sonríe)."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is irregular: estoy, estás, está."},
            "gusta": {"inf": "gustar", "tense": "present", "person": "él", "note": "Gustar works backwards: me gusta — I like it."},
            "muestra": {"inf": "mostrar", "tense": "present", "person": "él", "note": "Mostrar is stem-changing: o changes to ue (muestra)."},
            "ofrece": {"inf": "ofrecer", "tense": "present", "person": "él", "note": "Ofrecer is a -cer verb: the yo form is ofrezco (ofrece is regular)."},
            "son": {"inf": "ser", "tense": "present", "person": "ellos", "note": "Ser is totally irregular: son is the ellos form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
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
