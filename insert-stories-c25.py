#!/usr/bin/env python3
"""Cycle 25: append stories 97-104 (fishmarket, deli, hardware, watchshop,
perfumery, furniture, giftshop, wineshop) to app/data/v3-content.js.
Usage: python3 insert-stories-c25.py   (run from the repo root)
"""
import json

STORIES = [
    {
        "id": "fishmarket", "title": "En la pescadería", "level": "Beginner", "place": "Fish shop",
        "es": "El sábado, Ana va a la pescadería con su padre para comprar pescado fresco. La pescadería huele a mar y tiene hielo en los mostradores. «¿Qué pescado tienes hoy?», pregunta Ana. «Hoy tengo merluza, sardinas y gambas», dice el pescadero. Ana mira las sardinas y el pescadero pone el pescado en una bandeja. «Las sardinas son frescas», dice el pescadero. Ana compra un kilo de merluza y medio kilo de gambas. «¿Quieres que te limpie el pescado?», pregunta el pescadero. «Sí, por favor», dice Ana. El pescadero limpia la merluza y la pone en una bolsa. Ana paga diez euros en la caja. «Gracias y hasta mañana», dice el pescadero. En casa, Ana cocina el pescado con limón y patatas.",
        "en": "On Saturday, Ana goes to the fish shop with her father to buy fresh fish. The fish shop smells of the sea and has ice on the counters. “What fish do you have today?” asks Ana. “Today I have hake, sardines and prawns,” says the fishmonger. Ana looks at the sardines and the fishmonger puts the fish on a tray. “The sardines are fresh,” says the fishmonger. Ana buys a kilo of hake and half a kilo of prawns. “Do you want me to clean the fish for you?” asks the fishmonger. “Yes, please,” says Ana. The fishmonger cleans the hake and puts it in a bag. Ana pays ten euros at the till. “Thank you, see you tomorrow,” says the fishmonger. At home, Ana cooks the fish with lemon and potatoes.",
        "sentences": [
            {"es": "El sábado, Ana va a la pescadería con su padre para comprar pescado fresco.", "en": "On Saturday, Ana goes to the fish shop with her father to buy fresh fish."},
            {"es": "«Hoy tengo merluza, sardinas y gambas», dice el pescadero.", "en": "“Today I have hake, sardines and prawns,” says the fishmonger."},
            {"es": "Ana compra un kilo de merluza y medio kilo de gambas.", "en": "Ana buys a kilo of hake and half a kilo of prawns."},
            {"es": "En casa, Ana cocina el pescado con limón y patatas.", "en": "At home, Ana cooks the fish with lemon and potatoes."},
        ],
        "cloze": [
            {"s": "La pescadería ___ a mar y tiene hielo en los mostradores.", "a": "huele", "note": "Oler is stem-changing: o changes to ue (huele).", "tense": "present"},
            {"s": "El pescadero ___ el pescado en una bandeja.", "a": "pone", "note": "Poner is a yo-go -er verb: pongo, pones, pone.", "tense": "present"},
            {"s": "Ana ___ un kilo de merluza y medio kilo de gambas.", "a": "compra", "note": "Comprar is regular: compra is the ella form.", "tense": "present"},
            {"s": "El pescadero ___ la merluza y la pone en una bolsa.", "a": "limpia", "note": "Limpiar is regular: limpia is the él form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "huele": {"inf": "oler", "tense": "present", "person": "ella", "note": "Oler is stem-changing: o changes to ue (huele)."},
            "tienes": {"inf": "tener", "tense": "present", "person": "tú", "note": "Tener is irregular: tengo, tienes, tiene."},
            "tengo": {"inf": "tener", "tense": "present", "person": "yo", "note": "Tener is irregular: tengo, tienes, tiene."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "pone": {"inf": "poner", "tense": "present", "person": "él", "note": "Poner is a yo-go -er verb: pongo, pones, pone."},
            "son": {"inf": "ser", "tense": "present", "person": "ellas", "note": "Ser: son is the ellos/ellas form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "quieres": {"inf": "querer", "tense": "present", "person": "tú", "note": "Querer is stem-changing: e changes to ie (quieres)."},
            "limpia": {"inf": "limpiar", "tense": "present", "person": "él", "note": "Regular -ar verb: limpia is the él form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "cocina": {"inf": "cocinar", "tense": "present", "person": "ella", "note": "Regular -ar verb: cocina is the ella form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
        },
    },
    {
        "id": "deli", "title": "En la charcutería", "level": "Beginner", "place": "Deli",
        "es": "El lunes, Carlos va a la charcutería para comprar jamón y queso. La charcutería vende embutidos, jamón, queso y aceitunas. «¿Qué jamón me recomiendas?», pregunta Carlos. «El jamón serrano es muy bueno», dice la dependienta. Carlos pide doscientos gramos de jamón serrano. La dependienta corta el jamón y lo pone en un paquete. «¿Quieres algo más?», pregunta la dependienta. «Sí, un poco de queso manchego», dice Carlos. La dependienta pesa el queso y lo corta en lonchas. Carlos paga en la caja y guarda todo en su bolsa. «El jamón está riquísimo», dice Carlos en casa.",
        "en": "On Monday, Carlos goes to the deli to buy ham and cheese. The deli sells cured meats, ham, cheese and olives. “Which ham do you recommend?” asks Carlos. “The serrano ham is very good,” says the shop assistant. Carlos asks for two hundred grams of serrano ham. The assistant cuts the ham and puts it in a packet. “Do you want anything else?” asks the assistant. “Yes, a little Manchego cheese,” says Carlos. The assistant weighs the cheese and cuts it into slices. Carlos pays at the till and puts everything in his bag. “The ham is delicious,” says Carlos at home.",
        "sentences": [
            {"es": "El lunes, Carlos va a la charcutería para comprar jamón y queso.", "en": "On Monday, Carlos goes to the deli to buy ham and cheese."},
            {"es": "«El jamón serrano es muy bueno», dice la dependienta.", "en": "“The serrano ham is very good,” says the shop assistant."},
            {"es": "La dependienta corta el jamón y lo pone en un paquete.", "en": "The assistant cuts the ham and puts it in a packet."},
            {"es": "Carlos paga en la caja y guarda todo en su bolsa.", "en": "Carlos pays at the till and puts everything in his bag."},
        ],
        "cloze": [
            {"s": "La charcutería ___ embutidos, jamón, queso y aceitunas.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "Carlos ___ doscientos gramos de jamón serrano.", "a": "pide", "note": "Pedir is stem-changing: e changes to i (pide).", "tense": "present"},
            {"s": "La dependienta ___ el queso y lo corta en lonchas.", "a": "pesa", "note": "Pesar is regular: pesa is the ella form.", "tense": "present"},
            {"s": "«El jamón ___ riquísimo», dice Carlos en casa.", "a": "esta", "note": "Estar is for states: el jamón está riquísimo.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is irregular: voy, vas, va."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "recomiendas": {"inf": "recomendar", "tense": "present", "person": "tú", "note": "Recomendar is stem-changing: e changes to ie (recomiendas)."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is for what something is: el jamón es muy bueno."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "pide": {"inf": "pedir", "tense": "present", "person": "él", "note": "Pedir is stem-changing: e changes to i (pide)."},
            "corta": {"inf": "cortar", "tense": "present", "person": "ella", "note": "Regular -ar verb: corta is the ella form."},
            "pone": {"inf": "poner", "tense": "present", "person": "ella", "note": "Poner is a yo-go -er verb: pongo, pones, pone."},
            "quieres": {"inf": "querer", "tense": "present", "person": "tú", "note": "Querer is stem-changing: e changes to ie (quieres)."},
            "pesa": {"inf": "pesar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pesa is the ella form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "él", "note": "Regular -ar verb: guarda is the él form."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: el jamón está riquísimo."},
        },
    },
    {
        "id": "hardware", "title": "En la ferretería", "level": "Beginner", "place": "Hardware store",
        "es": "El martes, Luis va a la ferretería porque la puerta de su casa no cierra bien. La ferretería vende tornillos, clavos, herramientas y pintura. «Necesito un destornillador y una cerradura nueva», dice Luis. «Aquí tienes un destornillador muy bueno», dice el ferretero. Luis mira las cerraduras y elige una cerradura de metal. El ferretero abre la caja y pone la cerradura en una bolsa. «¿Necesitas tornillos también?», pregunta el ferretero. «Sí, una caja de tornillos pequeños», dice Luis. Luis paga en la caja y vuelve a casa con sus compras. En casa, Luis arregla la puerta con el destornillador nuevo. «Ahora la puerta cierra muy bien», dice Luis.",
        "en": "On Tuesday, Luis goes to the hardware store because the door of his house does not close properly. The hardware store sells screws, nails, tools and paint. “I need a screwdriver and a new lock,” says Luis. “Here is a very good screwdriver,” says the shopkeeper. Luis looks at the locks and chooses a metal lock. The shopkeeper opens the box and puts the lock in a bag. “Do you need screws too?” asks the shopkeeper. “Yes, a box of small screws,” says Luis. Luis pays at the till and returns home with his shopping. At home, Luis fixes the door with the new screwdriver. “Now the door closes very well,” says Luis.",
        "sentences": [
            {"es": "El martes, Luis va a la ferretería porque la puerta de su casa no cierra bien.", "en": "On Tuesday, Luis goes to the hardware store because the door of his house does not close properly."},
            {"es": "«Necesito un destornillador y una cerradura nueva», dice Luis.", "en": "“I need a screwdriver and a new lock,” says Luis."},
            {"es": "El ferretero abre la caja y pone la cerradura en una bolsa.", "en": "The shopkeeper opens the box and puts the lock in a bag."},
            {"es": "En casa, Luis arregla la puerta con el destornillador nuevo.", "en": "At home, Luis fixes the door with the new screwdriver."},
        ],
        "cloze": [
            {"s": "La ferretería ___ tornillos, clavos, herramientas y pintura.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "Luis ___ las cerraduras y elige una cerradura de metal.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "El ferretero ___ la caja y pone la cerradura en una bolsa.", "a": "abre", "note": "Abrir is regular: abre is the él form.", "tense": "present"},
            {"s": "En casa, Luis ___ la puerta con el destornillador nuevo.", "a": "arregla", "note": "Arreglar is regular: arregla is the él form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is irregular: voy, vas, va."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "cierra": {"inf": "cerrar", "tense": "present", "person": "ella", "note": "Cerrar is stem-changing: e changes to ie (cierra)."},
            "necesito": {"inf": "necesitar", "tense": "present", "person": "yo", "note": "Regular -ar verb: necesito is the yo form."},
            "tienes": {"inf": "tener", "tense": "present", "person": "tú", "note": "Tener is irregular: tengo, tienes, tiene."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "elige": {"inf": "elegir", "tense": "present", "person": "él", "note": "Elegir is stem-changing: e changes to i (elige)."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "pone": {"inf": "poner", "tense": "present", "person": "él", "note": "Poner is a yo-go -er verb: pongo, pones, pone."},
            "necesitas": {"inf": "necesitar", "tense": "present", "person": "tú", "note": "Regular -ar verb: necesitas is the tú form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "él", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
            "arregla": {"inf": "arreglar", "tense": "present", "person": "él", "note": "Regular -ar verb: arregla is the él form."},
        },
    },
    {
        "id": "watchshop", "title": "En la relojería", "level": "Beginner", "place": "Watch shop",
        "es": "El miércoles, María va a la relojería porque su reloj no funciona. La relojería vende relojes de pulsera, relojes de pared y pilas. «Mi reloj se para cada día», dice María. «El problema es la pila», dice el relojero. El relojero abre el reloj y cambia la pila. «Ahora tu reloj funciona muy bien», dice el relojero. María mira un reloj de pared bonito. «¿Cuánto cuesta este reloj?», pregunta María. «Cincuenta euros», dice el relojero. María paga cincuenta euros y sale de la tienda contenta. En casa, María cuelga el reloj en la pared del salón. «El reloj es muy bonito», dice María.",
        "en": "On Wednesday, María goes to the watch shop because her watch does not work. The watch shop sells wristwatches, wall clocks and batteries. “My watch stops every day,” says María. “The problem is the battery,” says the watchmaker. The watchmaker opens the watch and changes the battery. “Now your watch works very well,” says the watchmaker. María looks at a pretty wall clock. “How much is this clock?” asks María. “Fifty euros,” says the watchmaker. María pays fifty euros and leaves the shop happy. At home, María hangs the clock on the living-room wall. “The clock is very pretty,” says María.",
        "sentences": [
            {"es": "El miércoles, María va a la relojería porque su reloj no funciona.", "en": "On Wednesday, María goes to the watch shop because her watch does not work."},
            {"es": "«El problema es la pila», dice el relojero.", "en": "“The problem is the battery,” says the watchmaker."},
            {"es": "El relojero abre el reloj y cambia la pila.", "en": "The watchmaker opens the watch and changes the battery."},
            {"es": "En casa, María cuelga el reloj en la pared del salón.", "en": "At home, María hangs the clock on the living-room wall."},
        ],
        "cloze": [
            {"s": "La relojería ___ relojes de pulsera, relojes de pared y pilas.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "El relojero ___ el reloj y cambia la pila.", "a": "abre", "note": "Abrir is regular: abre is the él form.", "tense": "present"},
            {"s": "«Ahora tu reloj ___ muy bien», dice el relojero.", "a": "funciona", "note": "Funcionar is regular: funciona is the él form.", "tense": "present"},
            {"s": "María ___ el reloj en la pared del salón.", "a": "cuelga", "note": "Colgar is stem-changing: o changes to ue (cuelga).", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "funciona": {"inf": "funcionar", "tense": "present", "person": "él", "note": "Regular -ar verb: funciona is the él form."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is for what something is: el problema es la pila."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "cambia": {"inf": "cambiar", "tense": "present", "person": "él", "note": "Regular -ar verb: cambia is the él form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "cuesta": {"inf": "costar", "tense": "present", "person": "él", "note": "Costar is stem-changing: o changes to ue (cuesta)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "cuelga": {"inf": "colgar", "tense": "present", "person": "ella", "note": "Colgar is stem-changing: o changes to ue (cuelga)."},
        },
    },
    {
        "id": "perfumery", "title": "En la perfumería", "level": "Beginner", "place": "Perfume shop",
        "es": "El jueves, Ana va a la perfumería para comprar un regalo para su madre. La perfumería huele a flores y vende perfumes, cremas y jabones. «Busco un perfume suave», dice Ana. «Este perfume huele a rosas», dice la dependienta. Ana huele el perfume y sonríe. «Me gusta mucho», dice Ana. La dependienta pone el perfume en una caja bonita. «¿Quieres una tarjeta?», pregunta la dependienta. «Sí, una tarjeta de cumpleaños», dice Ana. Ana paga en la caja y sale de la tienda con su regalo. En casa, Ana envuelve el regalo con papel de colores. «A mi madre le gusta este perfume», dice Ana.",
        "en": "On Thursday, Ana goes to the perfume shop to buy a present for her mother. The perfume shop smells of flowers and sells perfumes, creams and soaps. “I am looking for a gentle perfume,” says Ana. “This perfume smells of roses,” says the shop assistant. Ana smells the perfume and smiles. “I like it a lot,” says Ana. The assistant puts the perfume in a pretty box. “Do you want a card?” asks the assistant. “Yes, a birthday card,” says Ana. Ana pays at the till and leaves the shop with her present. At home, Ana wraps the present in coloured paper. “My mother likes this perfume,” says Ana.",
        "sentences": [
            {"es": "El jueves, Ana va a la perfumería para comprar un regalo para su madre.", "en": "On Thursday, Ana goes to the perfume shop to buy a present for her mother."},
            {"es": "«Este perfume huele a rosas», dice la dependienta.", "en": "“This perfume smells of roses,” says the shop assistant."},
            {"es": "La dependienta pone el perfume en una caja bonita.", "en": "The assistant puts the perfume in a pretty box."},
            {"es": "En casa, Ana envuelve el regalo con papel de colores.", "en": "At home, Ana wraps the present in coloured paper."},
        ],
        "cloze": [
            {"s": "La perfumería ___ a flores y vende perfumes, cremas y jabones.", "a": "huele", "note": "Oler is stem-changing: o changes to ue (huele).", "tense": "present"},
            {"s": "«___ un perfume suave», dice Ana.", "a": "busco", "note": "Buscar is regular: busco is the yo form.", "tense": "present"},
            {"s": "La dependienta ___ el perfume en una caja bonita.", "a": "pone", "note": "Poner is a yo-go -er verb: pongo, pones, pone.", "tense": "present"},
            {"s": "Ana ___ el regalo con papel de colores.", "a": "envuelve", "note": "Envolver is stem-changing: o changes to ue (envuelve).", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "huele": {"inf": "oler", "tense": "present", "person": "ella", "note": "Oler is stem-changing: o changes to ue (huele)."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "busco": {"inf": "buscar", "tense": "present", "person": "yo", "note": "Regular -ar verb: busco is the yo form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "ella", "note": "Sonreír is stem-changing: e changes to í (sonríe)."},
            "gusta": {"inf": "gustar", "tense": "present", "person": "él", "note": "Gustar works with the thing as the subject: me gusta — I like it."},
            "pone": {"inf": "poner", "tense": "present", "person": "ella", "note": "Poner is a yo-go -er verb: pongo, pones, pone."},
            "quieres": {"inf": "querer", "tense": "present", "person": "tú", "note": "Querer is stem-changing: e changes to ie (quieres)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "envuelve": {"inf": "envolver", "tense": "present", "person": "ella", "note": "Envolver is stem-changing: o changes to ue (envuelve)."},
        },
    },
    {
        "id": "furniture", "title": "En la tienda de muebles", "level": "Beginner", "place": "Furniture shop",
        "es": "El viernes, Carlos y su esposa van a la tienda de muebles para comprar una mesa nueva. La tienda vende mesas, sillas, camas y armarios de madera. «Buscamos una mesa grande para el comedor», dice Carlos. «Esta mesa es de roble y cuesta trescientos euros», dice el vendedor. Carlos mira la mesa y se sienta en una silla. «La silla es muy cómoda», dice su esposa. El vendedor pone un mantel sobre la mesa. «¿Quieren una entrega a domicilio?», pregunta el vendedor. «Sí, el sábado por la mañana», dice Carlos. Carlos paga la mitad en la tienda y el resto en casa. El sábado, la mesa llega a casa y Carlos la pone en el comedor. «La mesa es perfecta», dice su esposa.",
        "en": "On Friday, Carlos and his wife go to the furniture shop to buy a new table. The shop sells tables, chairs, beds and wooden wardrobes. “We are looking for a big table for the dining room,” says Carlos. “This table is oak and costs three hundred euros,” says the salesman. Carlos looks at the table and sits down on a chair. “The chair is very comfortable,” says his wife. The salesman puts a tablecloth on the table. “Would you like home delivery?” asks the salesman. “Yes, on Saturday morning,” says Carlos. Carlos pays half in the shop and the rest at home. On Saturday, the table arrives at home and Carlos puts it in the dining room. “The table is perfect,” says his wife.",
        "sentences": [
            {"es": "El viernes, Carlos y su esposa van a la tienda de muebles para comprar una mesa nueva.", "en": "On Friday, Carlos and his wife go to the furniture shop to buy a new table."},
            {"es": "«Esta mesa es de roble y cuesta trescientos euros», dice el vendedor.", "en": "“This table is oak and costs three hundred euros,” says the salesman."},
            {"es": "Carlos mira la mesa y se sienta en una silla.", "en": "Carlos looks at the table and sits down on a chair."},
            {"es": "El sábado, la mesa llega a casa y Carlos la pone en el comedor.", "en": "On Saturday, the table arrives at home and Carlos puts it in the dining room."},
        ],
        "cloze": [
            {"s": "La tienda ___ mesas, sillas, camas y armarios de madera.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "Carlos ___ la mesa y se sienta en una silla.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "El vendedor ___ un mantel sobre la mesa.", "a": "pone", "note": "Poner is a yo-go -er verb: pongo, pones, pone.", "tense": "present"},
            {"s": "El sábado, la mesa ___ a casa y Carlos la pone en el comedor.", "a": "llega", "note": "Llegar is regular: llega is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "van": {"inf": "ir", "tense": "present", "person": "ellos", "note": "Ir is irregular: voy, vas, va, vamos, van."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "buscamos": {"inf": "buscar", "tense": "present", "person": "nosotros", "note": "Regular -ar verb: buscamos is the nosotros form."},
            "es": {"inf": "ser", "tense": "present", "person": "ella", "note": "Ser is for what something is: la mesa es de roble."},
            "cuesta": {"inf": "costar", "tense": "present", "person": "ella", "note": "Costar is stem-changing: o changes to ue (cuesta)."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "sienta": {"inf": "sentarse", "tense": "present", "person": "él", "note": "Sentarse is reflexive: se sienta — he sits down."},
            "pone": {"inf": "poner", "tense": "present", "person": "él", "note": "Poner is a yo-go -er verb: pongo, pones, pone."},
            "quieren": {"inf": "querer", "tense": "present", "person": "ustedes", "note": "Querer is stem-changing: e changes to ie (quieren)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "llega": {"inf": "llegar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llega is the ella form."},
        },
    },
    {
        "id": "giftshop", "title": "En la tienda de regalos", "level": "Beginner", "place": "Gift shop",
        "es": "El sábado, María va a la tienda de regalos para comprar un regalo para su amiga Lucía. La tienda vende tazas, velas, tarjetas y juguetes. «Busco un regalo para una amiga», dice María. «Esta taza es muy bonita», dice la dependienta. María mira las velas y elige una vela con olor a lavanda. La dependienta envuelve la taza y la vela en papel de regalo. «¿Quieres una bolsa?», pregunta la dependienta. «Sí, por favor», dice María. María paga en la caja y sale de la tienda contenta. En casa, María escribe una tarjeta para Lucía. «Feliz cumpleaños, Lucía», escribe María. Lucía abre el regalo y sonríe. «Muchas gracias, María», dice Lucía.",
        "en": "On Saturday, María goes to the gift shop to buy a present for her friend Lucía. The shop sells mugs, candles, cards and toys. “I am looking for a present for a friend,” says María. “This mug is very pretty,” says the shop assistant. María looks at the candles and chooses a candle that smells of lavender. The assistant wraps the mug and the candle in gift paper. “Do you want a bag?” asks the assistant. “Yes, please,” says María. María pays at the till and leaves the shop happy. At home, María writes a card for Lucía. “Happy birthday, Lucía,” writes María. Lucía opens the present and smiles. “Thank you very much, María,” says Lucía.",
        "sentences": [
            {"es": "El sábado, María va a la tienda de regalos para comprar un regalo para su amiga Lucía.", "en": "On Saturday, María goes to the gift shop to buy a present for her friend Lucía."},
            {"es": "María mira las velas y elige una vela con olor a lavanda.", "en": "María looks at the candles and chooses a candle that smells of lavender."},
            {"es": "La dependienta envuelve la taza y la vela en papel de regalo.", "en": "The assistant wraps the mug and the candle in gift paper."},
            {"es": "Lucía abre el regalo y sonríe.", "en": "Lucía opens the present and smiles."},
        ],
        "cloze": [
            {"s": "La tienda ___ tazas, velas, tarjetas y juguetes.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "María ___ las velas y elige una vela con olor a lavanda.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "La dependienta ___ la taza y la vela en papel de regalo.", "a": "envuelve", "note": "Envolver is stem-changing: o changes to ue (envuelve).", "tense": "present"},
            {"s": "Lucía ___ el regalo y sonríe.", "a": "abre", "note": "Abrir is regular: abre is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "ella", "note": "Ir is irregular: voy, vas, va."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "busco": {"inf": "buscar", "tense": "present", "person": "yo", "note": "Regular -ar verb: busco is the yo form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "elige": {"inf": "elegir", "tense": "present", "person": "ella", "note": "Elegir is stem-changing: e changes to i (elige)."},
            "envuelve": {"inf": "envolver", "tense": "present", "person": "ella", "note": "Envolver is stem-changing: o changes to ue (envuelve)."},
            "quieres": {"inf": "querer", "tense": "present", "person": "tú", "note": "Querer is stem-changing: e changes to ie (quieres)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "ella", "note": "Regular -ir verb: escribe is the ella form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "ella", "note": "Regular -ir verb: abre is the ella form."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "ella", "note": "Sonreír is stem-changing: e changes to í (sonríe)."},
        },
    },
    {
        "id": "wineshop", "title": "En la bodega", "level": "Beginner", "place": "Wine shop",
        "es": "El domingo, Pedro va a la bodega para comprar vino para la cena de Navidad. La bodega vende vino tinto, vino blanco y cava. «Busco un vino tinto bueno», dice Pedro. «Este Rioja es muy bueno», dice el bodeguero. Pedro mira las botellas y elige un Rioja de 2019. El bodeguero pone la botella en una caja de madera. «¿Quieres dos botellas?», pregunta el bodeguero. «Sí, dos botellas, por favor», dice Pedro. Pedro paga en la caja y guarda las botellas en el coche. En casa, Pedro pone el vino en la mesa. «El vino es perfecto para la cena», dice Pedro.",
        "en": "On Sunday, Pedro goes to the wine shop to buy wine for the Christmas dinner. The wine shop sells red wine, white wine and cava. “I am looking for a good red wine,” says Pedro. “This Rioja is very good,” says the shopkeeper. Pedro looks at the bottles and chooses a 2019 Rioja. The shopkeeper puts the bottle in a wooden box. “Do you want two bottles?” asks the shopkeeper. “Yes, two bottles, please,” says Pedro. Pedro pays at the till and puts the bottles in the car. At home, Pedro puts the wine on the table. “The wine is perfect for dinner,” says Pedro.",
        "sentences": [
            {"es": "El domingo, Pedro va a la bodega para comprar vino para la cena de Navidad.", "en": "On Sunday, Pedro goes to the wine shop to buy wine for the Christmas dinner."},
            {"es": "«Este Rioja es muy bueno», dice el bodeguero.", "en": "“This Rioja is very good,” says the shopkeeper."},
            {"es": "El bodeguero pone la botella en una caja de madera.", "en": "The shopkeeper puts the bottle in a wooden box."},
            {"es": "En casa, Pedro pone el vino en la mesa.", "en": "At home, Pedro puts the wine on the table."},
        ],
        "cloze": [
            {"s": "La bodega ___ vino tinto, vino blanco y cava.", "a": "vende", "note": "Vender is regular: vende is the ella form.", "tense": "present"},
            {"s": "Pedro ___ las botellas y elige un Rioja de 2019.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "El bodeguero ___ la botella en una caja de madera.", "a": "pone", "note": "Poner is a yo-go -er verb: pongo, pones, pone.", "tense": "present"},
            {"s": "«El vino ___ perfecto para la cena», dice Pedro.", "a": "es", "note": "Ser is for what something is: el vino es perfecto.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is irregular: voy, vas, va."},
            "vende": {"inf": "vender", "tense": "present", "person": "ella", "note": "Regular -er verb: vende is the ella form."},
            "busco": {"inf": "buscar", "tense": "present", "person": "yo", "note": "Regular -ar verb: busco is the yo form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is for what something is: el vino es perfecto."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "elige": {"inf": "elegir", "tense": "present", "person": "él", "note": "Elegir is stem-changing: e changes to i (elige)."},
            "pone": {"inf": "poner", "tense": "present", "person": "él", "note": "Poner is a yo-go -er verb: pongo, pones, pone."},
            "quieres": {"inf": "querer", "tense": "present", "person": "tú", "note": "Querer is stem-changing: e changes to ie (quieres)."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "él", "note": "Regular -ar verb: guarda is the él form."},
        },
    },
]


def fmt(st):
    out = ["    {",
           "      id: '%s', title: '%s', level: '%s', place: '%s'," % (st["id"], st["title"], st["level"], st["place"]),
           "      es: '%s'," % st["es"],
           "      en: '%s'," % st["en"],
           "      sentences: ["]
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
    # last story (gardencentre) ends "    }\n  ]," before SELF_TALK_PROMPTS
    marker = "    }\n  ],\n\n  SELF_TALK_PROMPTS:"
    assert marker in text, "insert marker not found"
    block = ",\n".join(fmt(st) for st in STORIES)
    text = text.replace(marker, "    },\n" + block + "\n  ],\n\n  SELF_TALK_PROMPTS:", 1)
    open(path, "w", encoding="utf-8").write(text)
    print("inserted", len(STORIES), "stories")


if __name__ == "__main__":
    main()
