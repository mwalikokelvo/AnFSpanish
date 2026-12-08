#!/usr/bin/env python3
"""Cycle 27 (content round 10): append stories 105-112 (clothing,
drycleaner, petrol, bowling, fairground, townhall, travelagency,
touristoffice) to app/data/v3-content.js.
Usage: python3 insert-stories-c27.py   (run from the repo root)
"""
import json

STORIES = [
    {
        "id": "clothing", "title": "En la tienda de ropa", "level": "Beginner", "place": "Clothing shop",
        "es": "El sábado, Lucía va a la tienda de ropa para comprar un vestido para la boda de su prima. La tienda vende vestidos, camisas, pantalones y chaquetas. «Busco un vestido azul», dice Lucía. «Este vestido es muy bonito», dice la dependienta. Lucía mira los vestidos y elige un vestido azul de algodón. La dependienta ayuda a Lucía y busca la talla correcta. «¿Quieres probarlo?», pregunta la dependienta. «Sí, por favor», dice Lucía. Lucía se prueba el vestido en el probador y se mira en el espejo. «El vestido te queda muy bien», dice la dependienta. Lucía paga en la caja y sale de la tienda contenta. En casa, Lucía guarda el vestido en el armario. «El vestido es perfecto para la boda», dice Lucía.",
        "en": "On Saturday, Lucía goes to the clothes shop to buy a dress for the wedding of her cousin. The shop sells dresses, shirts, trousers and jackets. “I am looking for a blue dress,” says Lucía. “This dress is very pretty,” says the shop assistant. Lucía looks at the dresses and chooses a blue cotton dress. The assistant helps Lucía and looks for the right size. “Do you want to try it on?” asks the assistant. “Yes, please,” says Lucía. Lucía tries on the dress in the fitting room and looks at herself in the mirror. “The dress suits you very well,” says the assistant. Lucía pays at the till and leaves the shop happy. At home, Lucía puts the dress away in the wardrobe. “The dress is perfect for the wedding,” says Lucía.",
        "sentences": [
            {"es": "El sábado, Lucía va a la tienda de ropa para comprar un vestido para la boda de su prima.", "en": "On Saturday, Lucía goes to the clothes shop to buy a dress for the wedding of her cousin."},
            {"es": "Lucía mira los vestidos y elige un vestido azul de algodón.", "en": "Lucía looks at the dresses and chooses a blue cotton dress."},
            {"es": "Lucía se prueba el vestido en el probador y se mira en el espejo.", "en": "Lucía tries on the dress in the fitting room and looks at herself in the mirror."},
            {"es": "«El vestido es perfecto para la boda», dice Lucía.", "en": "“The dress is perfect for the wedding,” says Lucía."},
        ],
        "cloze": [
            {"s": "La tienda ___ vestidos, camisas, pantalones y chaquetas.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "Lucía ___ los vestidos y elige un vestido azul de algodón.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "La dependienta ___ a Lucía y busca la talla correcta.", "a": "ayuda", "note": "Ayudar is regular: ayuda is the ella form.", "tense": "present"},
            {"s": "Lucía ___ en la caja y sale de la tienda contenta.", "a": "paga", "note": "Pagar is regular: paga is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "busco": {"inf": "buscar", "tense": "present", "person": "yo", "note": "Regular -ar verb: busco is the yo form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is for what something is: el vestido es perfecto."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "elige": {"inf": "elegir", "tense": "present", "person": "ella", "note": "Elegir is stem-changing: e changes to i (elige)."},
            "ayuda": {"inf": "ayudar", "tense": "present", "person": "ella", "note": "Regular -ar verb: ayuda is the ella form."},
            "busca": {"inf": "buscar", "tense": "present", "person": "ella", "note": "Regular -ar verb: busca is the ella form."},
            "quieres": {"inf": "querer", "tense": "present", "person": "tú", "note": "Querer is stem-changing: e changes to ie (quieres)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "prueba": {"inf": "probar", "tense": "present", "person": "ella", "note": "Probar is stem-changing: o changes to ue (prueba); se prueba — she tries it on."},
            "queda": {"inf": "quedar", "tense": "present", "person": "él", "note": "Quedar means to fit or to suit: el vestido te queda bien."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "ella", "note": "Regular -ar verb: guarda is the ella form."},
        },
    },
    {
        "id": "drycleaner", "title": "En la tintorería", "level": "Beginner", "place": "Dry cleaner",
        "es": "El lunes, Carlos lleva su traje a la tintorería porque tiene una mancha de café. La tintorería limpia trajes, camisas, vestidos y abrigos. «Buenos días, ¿qué necesita?», dice la empleada. «Mi traje tiene una mancha», dice Carlos. La empleada mira la mancha y escribe una nota. «¿Cuándo puedo recogerlo?», pregunta Carlos. «El jueves, por favor», dice la empleada. Carlos paga y guarda el resguardo en el bolsillo. El jueves, Carlos vuelve a la tintorería. «¿Está listo mi traje?», pregunta Carlos. «Sí, está limpio y planchado», dice la empleada. Carlos se pone el traje y sale contento. «El traje huele muy bien», dice Carlos.",
        "en": "On Monday, Carlos takes his suit to the dry cleaner because it has a coffee stain. The dry cleaner cleans suits, shirts, dresses and coats. “Good morning, what do you need?” says the employee. “My suit has a stain,” says Carlos. The employee looks at the stain and writes a note. “When can I collect it?” asks Carlos. “On Thursday, please,” says the employee. Carlos pays and puts the receipt in his pocket. On Thursday, Carlos goes back to the dry cleaner. “Is my suit ready?” asks Carlos. “Yes, it is clean and ironed,” says the employee. Carlos puts on the suit and leaves happy. “The suit smells very nice,” says Carlos.",
        "sentences": [
            {"es": "El lunes, Carlos lleva su traje a la tintorería porque tiene una mancha de café.", "en": "On Monday, Carlos takes his suit to the dry cleaner because it has a coffee stain."},
            {"es": "La empleada mira la mancha y escribe una nota.", "en": "The employee looks at the stain and writes a note."},
            {"es": "Carlos paga y guarda el resguardo en el bolsillo.", "en": "Carlos pays and puts the receipt in his pocket."},
            {"es": "Carlos se pone el traje y sale contento.", "en": "Carlos puts on the suit and leaves happy."},
        ],
        "cloze": [
            {"s": "La tintorería ___ trajes, camisas, vestidos y abrigos.", "a": "limpia", "note": "Limpiar is regular: limpia is the ella form.", "tense": "present"},
            {"s": "La empleada ___ la mancha y escribe una nota.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Carlos ___ y guarda el resguardo en el bolsillo.", "a": "paga", "note": "Pagar is regular: paga is the él form.", "tense": "present"},
            {"s": "El jueves, Carlos ___ a la tintorería.", "a": "vuelve", "note": "Volver is stem-changing: o changes to ue (vuelve).", "tense": "present"},
        ],
        "verbs": {
            "lleva": {"inf": "llevar", "tense": "present", "person": "él", "note": "Regular -ar verb: lleva is the él form."},
            "tiene": {"inf": "tener", "tense": "present", "person": "él", "note": "Tener is irregular: tengo, tienes, tiene."},
            "limpia": {"inf": "limpiar", "tense": "present", "person": "ella", "note": "Regular -ar verb: limpia is the ella form."},
            "necesita": {"inf": "necesitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: necesita is the ella form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "ella", "note": "Regular -ir verb: escribe is the ella form."},
            "puedo": {"inf": "poder", "tense": "present", "person": "yo", "note": "Poder is stem-changing: o changes to ue (puedo)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "él", "note": "Regular -ar verb: guarda is the él form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "él", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: el traje está listo."},
            "pone": {"inf": "poner", "tense": "present", "person": "él", "note": "Poner is a yo-go -er verb: pongo, pones, pone; se pone — he puts it on."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
            "huele": {"inf": "oler", "tense": "present", "person": "él", "note": "Oler adds an h in the present: huelo, hueles, huele."},
        },
    },
    {
        "id": "petrol", "title": "En la gasolinera", "level": "Beginner", "place": "Petrol station",
        "es": "El viernes, Pedro va a la gasolinera porque su coche tiene poco combustible. La gasolinera vende gasolina, diésel y café. «Lleno, por favor», dice Pedro. El empleado abre el depósito y pone la manguera. Pedro mira el precio y espera. «¿Quiere pagar con tarjeta?», pregunta el empleado. «Sí, con tarjeta, por favor», dice Pedro. Pedro paga en la caja y compra un café. «El café está caliente», dice Pedro. Pedro vuelve al coche y guarda el café en el vaso. «Ahora puedo viajar tranquilo», dice Pedro. El coche arranca y Pedro sale de la gasolinera.",
        "en": "On Friday, Pedro goes to the petrol station because his car has little fuel. The petrol station sells petrol, diesel and coffee. “Fill it up, please,” says Pedro. The attendant opens the tank and puts in the nozzle. Pedro looks at the price and waits. “Do you want to pay by card?” asks the attendant. “Yes, by card, please,” says Pedro. Pedro pays at the till and buys a coffee. “The coffee is hot,” says Pedro. Pedro goes back to the car and puts the coffee in the cup. “Now I can travel calmly,” says Pedro. The car starts and Pedro leaves the petrol station.",
        "sentences": [
            {"es": "El viernes, Pedro va a la gasolinera porque su coche tiene poco combustible.", "en": "On Friday, Pedro goes to the petrol station because his car has little fuel."},
            {"es": "El empleado abre el depósito y pone la manguera.", "en": "The attendant opens the tank and puts in the nozzle."},
            {"es": "Pedro paga en la caja y compra un café.", "en": "Pedro pays at the till and buys a coffee."},
            {"es": "El coche arranca y Pedro sale de la gasolinera.", "en": "The car starts and Pedro leaves the petrol station."},
        ],
        "cloze": [
            {"s": "La gasolinera ___ gasolina, diésel y café.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "El empleado ___ el depósito y pone la manguera.", "a": "abre", "note": "Abrir is regular: abre is the él form.", "tense": "present"},
            {"s": "Pedro ___ el precio y espera.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "Pedro ___ en la caja y compra un café.", "a": "paga", "note": "Pagar is regular: paga is the él form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is irregular: voy, vas, va."},
            "tiene": {"inf": "tener", "tense": "present", "person": "él", "note": "Tener is irregular: tengo, tienes, tiene."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "pone": {"inf": "poner", "tense": "present", "person": "él", "note": "Poner is a yo-go -er verb: pongo, pones, pone."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "espera": {"inf": "esperar", "tense": "present", "person": "él", "note": "Regular -ar verb: espera is the él form."},
            "quiere": {"inf": "querer", "tense": "present", "person": "él", "note": "Querer is stem-changing: e changes to ie (quiere)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "él", "note": "Regular -ar verb: compra is the él form."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: el café está caliente."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "él", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "él", "note": "Regular -ar verb: guarda is the él form."},
            "puedo": {"inf": "poder", "tense": "present", "person": "yo", "note": "Poder is stem-changing: o changes to ue (puedo)."},
            "arranca": {"inf": "arrancar", "tense": "present", "person": "él", "note": "Regular -ar verb: arranca is the él form."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
        },
    },
    {
        "id": "bowling", "title": "En la bolera", "level": "Beginner", "place": "Bowling alley",
        "es": "El sábado por la noche, María y sus amigos van a la bolera. La bolera tiene diez pistas y muchas bolas de colores. «Yo juego primero», dice María. María coge una bola azul y tira con cuidado. La bola rueda por la pista y tira seis bolos. «¡Muy bien!», dice su amigo Carlos. Carlos tira y consigue un pleno. Todos ríen y aplauden. «Ahora te toca a ti», dice María. Lucía tira la bola y tira ocho bolos. Después de la partida, todos comen pizza y beben refrescos. «Me encanta la bolera», dice María. María y sus amigos vuelven a casa contentos.",
        "en": "On Saturday night, María and her friends go to the bowling alley. The bowling alley has ten lanes and many coloured balls. “I play first,” says María. María takes a blue ball and throws it carefully. The ball rolls down the lane and knocks down six pins. “Very good!” says her friend Carlos. Carlos throws and gets a strike. Everyone laughs and applauds. “Now it is your turn,” says María. Lucía throws the ball and knocks down eight pins. After the game, everyone eats pizza and drinks soft drinks. “I love the bowling alley,” says María. María and her friends go home happy.",
        "sentences": [
            {"es": "El sábado por la noche, María y sus amigos van a la bolera.", "en": "On Saturday night, María and her friends go to the bowling alley."},
            {"es": "María coge una bola azul y tira con cuidado.", "en": "María takes a blue ball and throws it carefully."},
            {"es": "Carlos tira y consigue un pleno.", "en": "Carlos throws and gets a strike."},
            {"es": "María y sus amigos vuelven a casa contentos.", "en": "María and her friends go home happy."},
        ],
        "cloze": [
            {"s": "María ___ una bola azul y tira con cuidado.", "a": "coge", "note": "Coger is regular: coge is the ella form.", "tense": "present"},
            {"s": "La bola ___ por la pista y tira seis bolos.", "a": "rueda", "note": "Rodar is stem-changing: o changes to ue (rueda).", "tense": "present"},
            {"s": "Carlos tira y ___ un pleno.", "a": "consigue", "note": "Conseguir is stem-changing: e changes to i (consigue).", "tense": "present"},
            {"s": "Después de la partida, todos ___ pizza y beben refrescos.", "a": "comen", "note": "Comer is regular: comen is the ellos form.", "tense": "present"},
        ],
        "verbs": {
            "van": {"inf": "ir", "tense": "present", "person": "ellos", "note": "Ir is irregular: voy, vas, va, vamos, van."},
            "tiene": {"inf": "tener", "tense": "present", "person": "ella", "note": "Tener is irregular: tengo, tienes, tiene."},
            "juego": {"inf": "jugar", "tense": "present", "person": "yo", "note": "Jugar is stem-changing: u changes to ue (juego)."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "coge": {"inf": "coger", "tense": "present", "person": "ella", "note": "Regular -er verb: coge is the ella form."},
            "tira": {"inf": "tirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: tira is the ella form."},
            "rueda": {"inf": "rodar", "tense": "present", "person": "ella", "note": "Rodar is stem-changing: o changes to ue (rueda)."},
            "consigue": {"inf": "conseguir", "tense": "present", "person": "él", "note": "Conseguir is stem-changing: e changes to i (consigue)."},
            "rien": {"inf": "reír", "tense": "present", "person": "ellos", "note": "Reír is stem-changing: e changes to í (ríen)."},
            "aplauden": {"inf": "aplaudir", "tense": "present", "person": "ellos", "note": "Regular -ir verb: aplauden is the ellos form."},
            "toca": {"inf": "tocar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toca is the ella form; te toca a ti — it is your turn."},
            "comen": {"inf": "comer", "tense": "present", "person": "ellos", "note": "Regular -er verb: comen is the ellos form."},
            "beben": {"inf": "beber", "tense": "present", "person": "ellos", "note": "Regular -er verb: beben is the ellos form."},
            "encanta": {"inf": "encantar", "tense": "present", "person": "ella", "note": "Encantar works like gustar: me encanta — it delights me."},
            "vuelven": {"inf": "volver", "tense": "present", "person": "ellos", "note": "Volver is stem-changing: o changes to ue (vuelven)."},
        },
    },
    {
        "id": "fairground", "title": "En el parque de atracciones", "level": "Beginner", "place": "Fairground",
        "es": "El domingo, la familia García va al parque de atracciones. El parque tiene una noria, una montaña rusa y coches de choque. «Yo quiero montar en la noria», dice Lucía. La familia compra las entradas y entra en el parque. Primero, todos suben a la noria y miran la ciudad desde arriba. «¡Qué vista tan bonita!», dice María. Después, Carlos monta en la montaña rusa y grita de alegría. «¡Otra vez!», dice Carlos. Lucía come un helado de fresa y bebe un zumo. Por la tarde, todos montan en los coches de choque y ríen mucho. «Me gusta mucho el parque», dice Lucía. La familia sale del parque cansada pero contenta.",
        "en": "On Sunday, the García family goes to the fairground. The fairground has a Ferris wheel, a roller coaster and bumper cars. “I want to ride the Ferris wheel,” says Lucía. The family buys the tickets and goes into the fairground. First, everyone rides the Ferris wheel and looks at the city from above. “What a beautiful view!” says María. Then Carlos rides the roller coaster and shouts with joy. “Again!” says Carlos. Lucía eats a strawberry ice cream and drinks a juice. In the afternoon, everyone rides the bumper cars and laughs a lot. “I like the fairground very much,” says Lucía. The family leaves the fairground tired but happy.",
        "sentences": [
            {"es": "El domingo, la familia García va al parque de atracciones.", "en": "On Sunday, the García family goes to the fairground."},
            {"es": "Primero, todos suben a la noria y miran la ciudad desde arriba.", "en": "First, everyone rides the Ferris wheel and looks at the city from above."},
            {"es": "Lucía come un helado de fresa y bebe un zumo.", "en": "Lucía eats a strawberry ice cream and drinks a juice."},
            {"es": "La familia sale del parque cansada pero contenta.", "en": "The family leaves the fairground tired but happy."},
        ],
        "cloze": [
            {"s": "La familia ___ las entradas y entra en el parque.", "a": "compra", "note": "Comprar is regular: compra is the ella form.", "tense": "present"},
            {"s": "Primero, todos ___ a la noria y miran la ciudad desde arriba.", "a": "suben", "note": "Subir is regular: suben is the ellos form.", "tense": "present"},
            {"s": "Lucía ___ un helado de fresa y bebe un zumo.", "a": "come", "note": "Comer is regular: come is the ella form.", "tense": "present"},
            {"s": "La familia ___ del parque cansada pero contenta.", "a": "sale", "note": "Salir is irregular: salgo, sales, sale.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "tiene": {"inf": "tener", "tense": "present", "person": "él", "note": "Tener is irregular: tengo, tienes, tiene."},
            "quiero": {"inf": "querer", "tense": "present", "person": "yo", "note": "Querer is stem-changing: e changes to ie (quiero)."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "ella", "note": "Regular -ar verb: entra is the ella form."},
            "suben": {"inf": "subir", "tense": "present", "person": "ellos", "note": "Regular -ir verb: suben is the ellos form."},
            "miran": {"inf": "mirar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: miran is the ellos form."},
            "monta": {"inf": "montar", "tense": "present", "person": "él", "note": "Regular -ar verb: monta is the él form."},
            "grita": {"inf": "gritar", "tense": "present", "person": "él", "note": "Regular -ar verb: grita is the él form."},
            "come": {"inf": "comer", "tense": "present", "person": "ella", "note": "Regular -er verb: come is the ella form."},
            "bebe": {"inf": "beber", "tense": "present", "person": "ella", "note": "Regular -er verb: bebe is the ella form."},
            "montan": {"inf": "montar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: montan is the ellos form."},
            "rien": {"inf": "reír", "tense": "present", "person": "ellos", "note": "Reír is stem-changing: e changes to í (ríen)."},
            "gusta": {"inf": "gustar", "tense": "present", "person": "ella", "note": "Gustar works backwards: me gusta el parque — the fairground pleases me."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
        },
    },
    {
        "id": "townhall", "title": "En el ayuntamiento", "level": "Beginner", "place": "Town hall",
        "es": "El martes, Pedro va al ayuntamiento para pedir un certificado. El ayuntamiento abre a las nueve de la mañana. «Buenos días, necesito un certificado de residencia», dice Pedro. «Tiene que rellenar este formulario», dice la funcionaria. Pedro escribe su nombre y su dirección en el formulario. La funcionaria mira el formulario y pide el documento de identidad. «Aquí tiene mi documento», dice Pedro. «El certificado está listo en diez minutos», dice la funcionaria. Pedro espera en la sala y lee un folleto. La funcionaria llama a Pedro y le da el certificado. «Muchas gracias», dice Pedro. Pedro sale del ayuntamiento con su certificado.",
        "en": "On Tuesday, Pedro goes to the town hall to ask for a certificate. The town hall opens at nine in the morning. “Good morning, I need a residence certificate,” says Pedro. “You have to fill in this form,” says the official. Pedro writes his name and address on the form. The official looks at the form and asks for the identity document. “Here is my document,” says Pedro. “The certificate will be ready in ten minutes,” says the official. Pedro waits in the room and reads a leaflet. The official calls Pedro and gives him the certificate. “Thank you very much,” says Pedro. Pedro leaves the town hall with his certificate.",
        "sentences": [
            {"es": "El martes, Pedro va al ayuntamiento para pedir un certificado.", "en": "On Tuesday, Pedro goes to the town hall to ask for a certificate."},
            {"es": "Pedro escribe su nombre y su dirección en el formulario.", "en": "Pedro writes his name and address on the form."},
            {"es": "Pedro espera en la sala y lee un folleto.", "en": "Pedro waits in the room and reads a leaflet."},
            {"es": "Pedro sale del ayuntamiento con su certificado.", "en": "Pedro leaves the town hall with his certificate."},
        ],
        "cloze": [
            {"s": "El ayuntamiento ___ a las nueve de la mañana.", "a": "abre", "note": "Abrir is regular: abre is the él form.", "tense": "present"},
            {"s": "Pedro ___ su nombre y su dirección en el formulario.", "a": "escribe", "note": "Escribir is regular: escribe is the él form.", "tense": "present"},
            {"s": "La funcionaria ___ el formulario y pide el documento de identidad.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Pedro ___ en la sala y lee un folleto.", "a": "espera", "note": "Esperar is regular: espera is the él form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is irregular: voy, vas, va."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "necesito": {"inf": "necesitar", "tense": "present", "person": "yo", "note": "Regular -ar verb: necesito is the yo form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "tiene": {"inf": "tener", "tense": "present", "person": "ella", "note": "Tener is irregular: tengo, tienes, tiene."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "él", "note": "Regular -ir verb: escribe is the él form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "pide": {"inf": "pedir", "tense": "present", "person": "ella", "note": "Pedir is stem-changing: e changes to i (pide)."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: el certificado está listo."},
            "espera": {"inf": "esperar", "tense": "present", "person": "él", "note": "Regular -ar verb: espera is the él form."},
            "lee": {"inf": "leer", "tense": "present", "person": "él", "note": "Regular -er verb: lee is the él form."},
            "llama": {"inf": "llamar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llama is the ella form."},
            "da": {"inf": "dar", "tense": "present", "person": "ella", "note": "Dar is irregular: doy, das, da."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
        },
    },
    {
        "id": "travelagency", "title": "En la agencia de viajes", "level": "Beginner", "place": "Travel agency",
        "es": "El miércoles, María va a la agencia de viajes para planear sus vacaciones. La agencia vende vuelos, hoteles y excursiones. «Quiero viajar a México en julio», dice María. «Tenemos una oferta muy buena», dice el agente. María mira las fotos del hotel y pregunta por el precio. «El vuelo sale el lunes por la mañana», dice el agente. «¿Cuánto cuesta todo?», pregunta María. «Mil euros, con hotel y desayuno», dice el agente. María piensa un momento y decide reservar el viaje. María paga una parte y firma el contrato. «El viaje empieza en dos semanas», dice el agente. María sale de la agencia muy contenta. «¡Por fin voy a México!», dice María.",
        "en": "On Wednesday, María goes to the travel agency to plan her holidays. The agency sells flights, hotels and excursions. “I want to travel to Mexico in July,” says María. “We have a very good offer,” says the agent. María looks at the hotel photos and asks about the price. “The flight leaves on Monday morning,” says the agent. “How much does it all cost?” asks María. “A thousand euros, with hotel and breakfast,” says the agent. María thinks for a moment and decides to book the trip. María pays a deposit and signs the contract. “The trip starts in two weeks,” says the agent. María leaves the agency very happy. “At last I am going to Mexico!” says María.",
        "sentences": [
            {"es": "El miércoles, María va a la agencia de viajes para planear sus vacaciones.", "en": "On Wednesday, María goes to the travel agency to plan her holidays."},
            {"es": "María mira las fotos del hotel y pregunta por el precio.", "en": "María looks at the hotel photos and asks about the price."},
            {"es": "María paga una parte y firma el contrato.", "en": "María pays a deposit and signs the contract."},
            {"es": "María sale de la agencia muy contenta.", "en": "María leaves the agency very happy."},
        ],
        "cloze": [
            {"s": "La agencia ___ vuelos, hoteles y excursiones.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "María ___ las fotos del hotel y pregunta por el precio.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "«El vuelo ___ el lunes por la mañana», dice el agente.", "a": "sale", "note": "Salir is irregular: salgo, sales, sale.", "tense": "present"},
            {"s": "María ___ un momento y decide reservar el viaje.", "a": "piensa", "note": "Pensar is stem-changing: e changes to ie (piensa).", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "quiero": {"inf": "querer", "tense": "present", "person": "yo", "note": "Querer is stem-changing: e changes to ie (quiero)."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "tenemos": {"inf": "tener", "tense": "present", "person": "nosotros", "note": "Tener is irregular: tengo, tienes, tiene, tenemos."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
            "cuesta": {"inf": "costar", "tense": "present", "person": "él", "note": "Costar is stem-changing: o changes to ue (cuesta)."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "piensa": {"inf": "pensar", "tense": "present", "person": "ella", "note": "Pensar is stem-changing: e changes to ie (piensa)."},
            "decide": {"inf": "decidir", "tense": "present", "person": "ella", "note": "Regular -ir verb: decide is the ella form."},
            "firma": {"inf": "firmar", "tense": "present", "person": "ella", "note": "Regular -ar verb: firma is the ella form."},
            "empieza": {"inf": "empezar", "tense": "present", "person": "él", "note": "Empezar is stem-changing: e changes to ie (empieza)."},
            "voy": {"inf": "ir", "tense": "present", "person": "yo", "note": "Ir is irregular: voy, vas, va."},
        },
    },
    {
        "id": "touristoffice", "title": "En la oficina de turismo", "level": "Beginner", "place": "Tourist office",
        "es": "El jueves, Carlos y Lucía van a la oficina de turismo en el centro de Madrid. La oficina abre a las diez y cierra a las seis. «Buenos días, ¿qué podemos visitar hoy?», dice Carlos. «Pueden visitar el museo y el parque», dice la empleada. La empleada da a Carlos un mapa de la ciudad. «El museo está cerca de aquí», dice la empleada. Carlos mira el mapa y pregunta por el autobús. «El autobús número cinco para en la plaza», dice la empleada. Lucía compra dos entradas para el museo. «¿Cuánto duran las visitas?», pregunta Lucía. «Dos horas, más o menos», dice la empleada. Carlos y Lucía salen de la oficina con el mapa. «Hoy vamos a ver mucho», dice Carlos.",
        "en": "On Thursday, Carlos and Lucía go to the tourist office in the centre of Madrid. The office opens at ten and closes at six. “Good morning, what can we visit today?” says Carlos. “You can visit the museum and the park,” says the employee. The employee gives Carlos a map of the city. “The museum is near here,” says the employee. Carlos looks at the map and asks about the bus. “Bus number five stops in the square,” says the employee. Lucía buys two tickets for the museum. “How long do the visits last?” asks Lucía. “Two hours, more or less,” says the employee. Carlos and Lucía leave the office with the map. “Today we are going to see a lot,” says Carlos.",
        "sentences": [
            {"es": "El jueves, Carlos y Lucía van a la oficina de turismo en el centro de Madrid.", "en": "On Thursday, Carlos and Lucía go to the tourist office in the centre of Madrid."},
            {"es": "La empleada da a Carlos un mapa de la ciudad.", "en": "The employee gives Carlos a map of the city."},
            {"es": "Carlos mira el mapa y pregunta por el autobús.", "en": "Carlos looks at the map and asks about the bus."},
            {"es": "Carlos y Lucía salen de la oficina con el mapa.", "en": "Carlos and Lucía leave the office with the map."},
        ],
        "cloze": [
            {"s": "La oficina ___ a las diez y cierra a las seis.", "a": "abre", "note": "Abrir is regular: abre is the ella form.", "tense": "present"},
            {"s": "La empleada ___ a Carlos un mapa de la ciudad.", "a": "da", "note": "Dar is irregular: doy, das, da.", "tense": "present"},
            {"s": "Carlos ___ el mapa y pregunta por el autobús.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "Lucía ___ dos entradas para el museo.", "a": "compra", "note": "Comprar is regular: compra is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "van": {"inf": "ir", "tense": "present", "person": "ellos", "note": "Ir is irregular: voy, vas, va, vamos, van."},
            "abre": {"inf": "abrir", "tense": "present", "person": "ella", "note": "Regular -ir verb: abre is the ella form."},
            "cierra": {"inf": "cerrar", "tense": "present", "person": "ella", "note": "Cerrar is stem-changing: e changes to ie (cierra)."},
            "podemos": {"inf": "poder", "tense": "present", "person": "nosotros", "note": "Poder is stem-changing: o changes to ue (puedo); nosotros keeps o (podemos)."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "pueden": {"inf": "poder", "tense": "present", "person": "ellos", "note": "Poder is stem-changing: o changes to ue (pueden)."},
            "da": {"inf": "dar", "tense": "present", "person": "ella", "note": "Dar is irregular: doy, das, da."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for places: el museo está cerca."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "para": {"inf": "parar", "tense": "present", "person": "él", "note": "Regular -ar verb: para is the él form; para en la plaza — it stops in the square."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "duran": {"inf": "durar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: duran is the ellos/ellas form."},
            "salen": {"inf": "salir", "tense": "present", "person": "ellos", "note": "Salir is irregular: salgo, sales, sale, salen."},
            "vamos": {"inf": "ir", "tense": "present", "person": "nosotros", "note": "Ir is irregular: voy, vas, va, vamos."},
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
