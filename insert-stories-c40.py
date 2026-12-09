#!/usr/bin/env python3
"""Cycle 40 (content round 15): append stories 145-152 (mountain,
waterfall, desert, island, village, palace, bridge, laboratory)
to app/data/v3-content.js. Same shape as insert-stories-c37.py
(round 14). Usage: python3 insert-stories-c40.py (run from repo root)
"""
import json

STORIES = [
    {
        "id": "mountain", "title": "En la montaña", "level": "Beginner", "place": "Mountain",
        "es": "El sábado por la mañana, Carlos sube una montaña con su amigo Pablo. Los dos llevan mochilas con agua y comida. «Mira el camino», dice Pablo. «Es largo, pero vale la pena». Carlos mira el sendero y ve las rocas altas. «El aire es puro aquí», dice Carlos. Los dos caminan despacio y hablan del paisaje. Pablo señala un águila en el cielo. «Esa ave vive en la montaña», explica Pablo. Carlos toma una foto del valle y sonríe. Al final del día, los dos bajan la montaña y vuelven a casa muy cansados y contentos.",
        "en": "On Saturday morning, Carlos climbs a mountain with his friend Pablo. The two carry backpacks with water and food. “Look at the path,” says Pablo. “It is long, but it is worth it.” Carlos looks at the trail and sees the tall rocks. “The air is pure here,” says Carlos. The two walk slowly and talk about the landscape. Pablo points to an eagle in the sky. “That bird lives in the mountain,” Pablo explains. Carlos takes a photo of the valley and smiles. At the end of the day, the two go down the mountain and return home very tired and happy.",
        "sentences": [
            {"es": "El sábado por la mañana, Carlos sube una montaña con su amigo Pablo.", "en": "On Saturday morning, Carlos climbs a mountain with his friend Pablo."},
            {"es": "Los dos caminan despacio y hablan del paisaje.", "en": "The two walk slowly and talk about the landscape."},
            {"es": "Pablo señala un águila en el cielo.", "en": "Pablo points to an eagle in the sky."},
            {"es": "Al final del día, los dos bajan la montaña y vuelven a casa muy cansados y contentos.", "en": "At the end of the day, the two go down the mountain and return home very tired and happy."},
        ],
        "cloze": [
            {"s": "Carlos ___ una montaña con su amigo Pablo.", "a": "sube", "note": "Subir is regular: sube is the él form.", "tense": "present"},
            {"s": "Los dos ___ mochilas con agua y comida.", "a": "llevan", "note": "Llevar is regular: llevan is the ellos form.", "tense": "present"},
            {"s": "Pablo ___ un águila en el cielo.", "a": "señala", "note": "Señalar is regular: señala is the él form.", "tense": "present"},
            {"s": "Carlos ___ una foto del valle y sonríe.", "a": "toma", "note": "Tomar is regular: toma is the él form.", "tense": "present"},
        ],
        "verbs": {
            "sube": {"inf": "subir", "tense": "present", "person": "él", "note": "Regular -ir verb: sube is the él form."},
            "llevan": {"inf": "llevar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: llevan is the ellos form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "vale": {"inf": "valer", "tense": "present", "person": "él", "note": "Valer is irregular: valgo, vales, vale."},
            "ve": {"inf": "ver", "tense": "present", "person": "él", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "caminan": {"inf": "caminar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: caminan is the ellos form."},
            "hablan": {"inf": "hablar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: hablan is the ellos form."},
            "señala": {"inf": "señalar", "tense": "present", "person": "él", "note": "Regular -ar verb: señala is the él form."},
            "vive": {"inf": "vivir", "tense": "present", "person": "ella", "note": "Regular -ir verb: vive is the ella form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "él", "note": "Regular -ar verb: toma is the él form."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "él", "note": "Sonreír is stem-changing: e changes to i (sonríe)."},
            "bajan": {"inf": "bajar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: bajan is the ellos form."},
            "vuelven": {"inf": "volver", "tense": "present", "person": "ellos", "note": "Volver is stem-changing: o changes to ue (vuelven)."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is totally irregular: soy, eres, es."},
        },
    },
    {
        "id": "waterfall", "title": "En la cascada", "level": "Beginner", "place": "Waterfall",
        "es": "El domingo, Ana visita una cascada con su familia. El camino baja entre los árboles y llega al río. «Escucha el agua», dice su padre. «La cascada está cerca». Ana corre al río y ve el agua blanca. «El agua cae desde arriba», dice su madre. Ana se sienta en una roca y mira la cascada. Su hermano toma fotos y grita de alegría. «Qué bonita es la cascada», dice Ana. Al final, la familia come bocadillos junto al río y vuelve a casa.",
        "en": "On Sunday, Ana visits a waterfall with her family. The path goes down between the trees and reaches the river. “Listen to the water,” says her father. “The waterfall is near.” Ana runs to the river and sees the white water. “The water falls from above,” says her mother. Ana sits on a rock and looks at the waterfall. Her brother takes photos and shouts with joy. “How pretty the waterfall is,” says Ana. In the end, the family eats sandwiches by the river and goes home.",
        "sentences": [
            {"es": "El domingo, Ana visita una cascada con su familia.", "en": "On Sunday, Ana visits a waterfall with her family."},
            {"es": "Ana corre al río y ve el agua blanca.", "en": "Ana runs to the river and sees the white water."},
            {"es": "Ana se sienta en una roca y mira la cascada.", "en": "Ana sits on a rock and looks at the waterfall."},
            {"es": "Al final, la familia come bocadillos junto al río y vuelve a casa.", "en": "In the end, the family eats sandwiches by the river and goes home."},
        ],
        "cloze": [
            {"s": "Ana ___ una cascada con su familia.", "a": "visita", "note": "Visitar is regular: visita is the ella form.", "tense": "present"},
            {"s": "Ana ___ al río y ve el agua blanca.", "a": "corre", "note": "Correr is regular: corre is the ella form.", "tense": "present"},
            {"s": "Ana se ___ en una roca y mira la cascada.", "a": "sienta", "note": "Sentarse is reflexive and stem-changing: e changes to ie (se sienta).", "tense": "present"},
            {"s": "La familia ___ bocadillos junto al río.", "a": "come", "note": "Comer is regular: come is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "baja": {"inf": "bajar", "tense": "present", "person": "él", "note": "Regular -ar verb: baja is the él form."},
            "llega": {"inf": "llegar", "tense": "present", "person": "él", "note": "Regular -ar verb: llega is the él form."},
            "escucha": {"inf": "escuchar", "tense": "imperative", "person": "tú", "note": "The tú command of escuchar is escucha."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "corre": {"inf": "correr", "tense": "present", "person": "ella", "note": "Regular -er verb: corre is the ella form."},
            "ve": {"inf": "ver", "tense": "present", "person": "ella", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "cae": {"inf": "caer", "tense": "present", "person": "ella", "note": "Regular -er verb: cae is the ella form."},
            "sienta": {"inf": "sentarse", "tense": "present", "person": "ella", "note": "Sentarse is reflexive and stem-changing: e changes to ie (se sienta)."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "él", "note": "Regular -ar verb: toma is the él form."},
            "grita": {"inf": "gritar", "tense": "present", "person": "él", "note": "Regular -ar verb: grita is the él form."},
            "come": {"inf": "comer", "tense": "present", "person": "ella", "note": "Regular -er verb: come is the ella form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
            "esta": {"inf": "estar", "tense": "present", "person": "ella", "note": "Estar is irregular: estoy, estás, está."},
        },
    },
    {
        "id": "desert", "title": "En el desierto", "level": "Beginner", "place": "Desert",
        "es": "El lunes, Diego viaja al desierto con su tío. El sol brilla y el calor es fuerte. «Bebe agua», dice su tío. «En el desierto, el agua es vida». Diego mira las dunas y ve un cactus grande. «El cactus guarda agua», explica su tío. Los dos caminan por la arena y hablan poco. De repente, Diego ve huellas en la arena. «Son huellas de un zorro», dice su tío. Al atardecer, el cielo se pone rojo y Diego toma una foto.",
        "en": "On Monday, Diego travels to the desert with his uncle. The sun shines and the heat is strong. “Drink water,” says his uncle. “In the desert, water is life.” Diego looks at the dunes and sees a big cactus. “The cactus stores water,” his uncle explains. The two walk on the sand and talk little. Suddenly, Diego sees footprints in the sand. “They are fox footprints,” says his uncle. At sunset, the sky turns red and Diego takes a photo.",
        "sentences": [
            {"es": "El lunes, Diego viaja al desierto con su tío.", "en": "On Monday, Diego travels to the desert with his uncle."},
            {"es": "Diego mira las dunas y ve un cactus grande.", "en": "Diego looks at the dunes and sees a big cactus."},
            {"es": "Los dos caminan por la arena y hablan poco.", "en": "The two walk on the sand and talk little."},
            {"es": "Al atardecer, el cielo se pone rojo y Diego toma una foto.", "en": "At sunset, the sky turns red and Diego takes a photo."},
        ],
        "cloze": [
            {"s": "Diego ___ al desierto con su tío.", "a": "viaja", "note": "Viajar is regular: viaja is the él form.", "tense": "present"},
            {"s": "El sol ___ y el calor es fuerte.", "a": "brilla", "note": "Brillar is regular: brilla is the él form.", "tense": "present"},
            {"s": "Los dos ___ por la arena y hablan poco.", "a": "caminan", "note": "Caminar is regular: caminan is the ellos form.", "tense": "present"},
            {"s": "Diego ___ una foto.", "a": "toma", "note": "Tomar is regular: toma is the él form.", "tense": "present"},
        ],
        "verbs": {
            "viaja": {"inf": "viajar", "tense": "present", "person": "él", "note": "Regular -ar verb: viaja is the él form."},
            "brilla": {"inf": "brillar", "tense": "present", "person": "él", "note": "Regular -ar verb: brilla is the él form."},
            "bebe": {"inf": "beber", "tense": "imperative", "person": "tú", "note": "The tú command of beber is bebe."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "ve": {"inf": "ver", "tense": "present", "person": "él", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "él", "note": "Regular -ar verb: guarda is the él form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "caminan": {"inf": "caminar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: caminan is the ellos form."},
            "hablan": {"inf": "hablar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: hablan is the ellos form."},
            "son": {"inf": "ser", "tense": "present", "person": "ellos", "note": "Ser is totally irregular: son is the ellos form."},
            "pone": {"inf": "ponerse", "tense": "present", "person": "él", "note": "Ponerse is reflexive: el cielo se pone rojo."},
            "toma": {"inf": "tomar", "tense": "present", "person": "él", "note": "Regular -ar verb: toma is the él form."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is totally irregular: soy, eres, es."},
        },
    },
    {
        "id": "island", "title": "En la isla", "level": "Beginner", "place": "Island",
        "es": "El martes, Lucía llega a una isla en barco. El mar es azul y la playa es blanca. «Vamos a nadar», dice su amiga Marta. «El agua está caliente». Lucía nada en el mar y ve peces de colores. «Mira los peces», dice Lucía. Marta toma una foto y ríe. Después, las dos comen pescado en un restaurante pequeño. «El pescado aquí es fresco», dice el camarero. Lucía compra una postal y escribe a su madre. Al final del día, las dos miran la puesta de sol.",
        "en": "On Tuesday, Lucía arrives on an island by boat. The sea is blue and the beach is white. “Let us go swimming,” says her friend Marta. “The water is warm.” Lucía swims in the sea and sees colorful fish. “Look at the fish,” says Lucía. Marta takes a photo and laughs. Afterwards, the two eat fish in a small restaurant. “The fish here is fresh,” says the waiter. Lucía buys a postcard and writes to her mother. At the end of the day, the two watch the sunset.",
        "sentences": [
            {"es": "El martes, Lucía llega a una isla en barco.", "en": "On Tuesday, Lucía arrives on an island by boat."},
            {"es": "Lucía nada en el mar y ve peces de colores.", "en": "Lucía swims in the sea and sees colorful fish."},
            {"es": "Después, las dos comen pescado en un restaurante pequeño.", "en": "Afterwards, the two eat fish in a small restaurant."},
            {"es": "Al final del día, las dos miran la puesta de sol.", "en": "At the end of the day, the two watch the sunset."},
        ],
        "cloze": [
            {"s": "Lucía ___ a una isla en barco.", "a": "llega", "note": "Llegar is regular: llega is the ella form.", "tense": "present"},
            {"s": "Lucía ___ en el mar y ve peces de colores.", "a": "nada", "note": "Nadar is regular: nada is the ella form.", "tense": "present"},
            {"s": "Las dos ___ pescado en un restaurante pequeño.", "a": "comen", "note": "Comer is regular: comen is the ellas form.", "tense": "present"},
            {"s": "Lucía ___ una postal y escribe a su madre.", "a": "compra", "note": "Comprar is regular: compra is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "llega": {"inf": "llegar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llega is the ella form."},
            "vamos": {"inf": "ir", "tense": "present", "person": "nosotros", "note": "Ir is totally irregular: vamos is the nosotros form."},
            "nada": {"inf": "nadar", "tense": "present", "person": "ella", "note": "Regular -ar verb: nada is the ella form."},
            "ve": {"inf": "ver", "tense": "present", "person": "ella", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "mira": {"inf": "mirar", "tense": "imperative", "person": "tú", "note": "The tú command of mirar is mira."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "rie": {"inf": "reír", "tense": "present", "person": "ella", "note": "Reír is irregular: río, ríes, ríe."},
            "comen": {"inf": "comer", "tense": "present", "person": "ellas", "note": "Regular -er verb: comen is the ellas form."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is totally irregular: soy, eres, es."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "ella", "note": "Regular -ir verb: escribe is the ella form."},
            "miran": {"inf": "mirar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: miran is the ellas form."},
            "esta": {"inf": "estar", "tense": "present", "person": "ella", "note": "Estar is irregular: estoy, estás, está."},
        },
    },
    {
        "id": "village", "title": "En el pueblo", "level": "Beginner", "place": "Village",
        "es": "El miércoles, Sara visita un pueblo pequeño con su abuela. Las calles son tranquilas y las casas son viejas. «Este es mi pueblo», dice la abuela. «Aquí nací yo». Sara mira la iglesia y el mercado. «El mercado abre los sábados», dice la abuela. Sara compra pan y queso en el mercado. «El pan aquí es muy bueno», dice el panadero. Después, las dos pasean por la plaza, hablan con los vecinos y saludan a todos. «Todos me conocen», dice la abuela. Al final, Sara y su abuela cenan en casa.",
        "en": "On Wednesday, Sara visits a small village with her grandmother. The streets are quiet and the houses are old. “This is my village,” says her grandmother. “I was born here.” Sara looks at the church and the market. “The market opens on Saturdays,” says her grandmother. Sara buys bread and cheese at the market. “The bread here is very good,” says the baker. Afterwards, the two stroll through the square, talk with the neighbors and greet everyone. “Everyone knows me,” says her grandmother. In the end, Sara and her grandmother have dinner at home.",
        "sentences": [
            {"es": "El miércoles, Sara visita un pueblo pequeño con su abuela.", "en": "On Wednesday, Sara visits a small village with her grandmother."},
            {"es": "Sara mira la iglesia y el mercado.", "en": "Sara looks at the church and the market."},
            {"es": "Sara compra pan y queso en el mercado.", "en": "Sara buys bread and cheese at the market."},
            {"es": "Al final, Sara y su abuela cenan en casa.", "en": "In the end, Sara and her grandmother have dinner at home."},
        ],
        "cloze": [
            {"s": "Sara ___ un pueblo pequeño con su abuela.", "a": "visita", "note": "Visitar is regular: visita is the ella form.", "tense": "present"},
            {"s": "Sara ___ la iglesia y el mercado.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Sara ___ pan y queso en el mercado.", "a": "compra", "note": "Comprar is regular: compra is the ella form.", "tense": "present"},
            {"s": "Las dos ___ por la plaza.", "a": "pasean", "note": "Pasear is regular: pasean is the ellas form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "son": {"inf": "ser", "tense": "present", "person": "ellas", "note": "Ser is totally irregular: son is the ellas form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice."},
            "naci": {"inf": "nacer", "tense": "preterite", "person": "yo", "note": "The preterite yo form of nacer is nací."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "pasean": {"inf": "pasear", "tense": "present", "person": "ellas", "note": "Regular -ar verb: pasean is the ellas form."},
            "hablan": {"inf": "hablar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: hablan is the ellas form."},
            "saludan": {"inf": "saludar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: saludan is the ellas form."},
            "conocen": {"inf": "conocer", "tense": "present", "person": "ellos", "note": "Conocer is irregular in the yo form: conozco; conocen is the ellos form."},
            "cenan": {"inf": "cenar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: cenan is the ellas form."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is totally irregular: soy, eres, es."},
        },
    },
    {
        "id": "palace", "title": "En el palacio", "level": "Beginner", "place": "Palace",
        "es": "El jueves, Pedro visita un palacio antiguo con su clase. La guía abre la puerta grande y saluda al grupo. «Bienvenidos al palacio», dice la guía. «Este palacio tiene cien años». Pedro mira los cuadros y las alfombras rojas. «Los reyes vivían aquí», explica la guía. Los estudiantes suben la escalera y entran en el salón grande. «Aquí bailaban los reyes», dice la guía. Pedro toma fotos y escribe en su cuaderno. Al final, la clase sale al jardín y ve la fuente.",
        "en": "On Thursday, Pedro visits an old palace with his class. The guide opens the big door and greets the group. “Welcome to the palace,” says the guide. “This palace is one hundred years old.” Pedro looks at the paintings and the red carpets. “The kings lived here,” the guide explains. The students go up the stairs and enter the big hall. “The kings danced here,” says the guide. Pedro takes photos and writes in his notebook. In the end, the class goes out to the garden and sees the fountain.",
        "sentences": [
            {"es": "El jueves, Pedro visita un palacio antiguo con su clase.", "en": "On Thursday, Pedro visits an old palace with his class."},
            {"es": "Pedro mira los cuadros y las alfombras rojas.", "en": "Pedro looks at the paintings and the red carpets."},
            {"es": "Los estudiantes suben la escalera y entran en el salón grande.", "en": "The students go up the stairs and enter the big hall."},
            {"es": "Al final, la clase sale al jardín y ve la fuente.", "en": "In the end, the class goes out to the garden and sees the fountain."},
        ],
        "cloze": [
            {"s": "Pedro ___ un palacio antiguo con su clase.", "a": "visita", "note": "Visitar is regular: visita is the él form.", "tense": "present"},
            {"s": "Pedro ___ los cuadros y las alfombras rojas.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "Los estudiantes ___ la escalera.", "a": "suben", "note": "Subir is regular: suben is the ellos form.", "tense": "present"},
            {"s": "Pedro ___ fotos y escribe en su cuaderno.", "a": "toma", "note": "Tomar is regular: toma is the él form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "él", "note": "Regular -ar verb: visita is the él form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "ella", "note": "Regular -ir verb: abre is the ella form."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "ella", "note": "Regular -ar verb: saluda is the ella form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice."},
            "tiene": {"inf": "tener", "tense": "present", "person": "él", "note": "Tener is irregular: tengo, tienes, tiene."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "vivian": {"inf": "vivir", "tense": "imperfect", "person": "ellos", "note": "The imperfect of vivir: vivía, vivías, vivía, vivíamos, vivíais, vivían."},
            "explica": {"inf": "explicar", "tense": "present", "person": "ella", "note": "Regular -ar verb: explica is the ella form."},
            "suben": {"inf": "subir", "tense": "present", "person": "ellos", "note": "Regular -ir verb: suben is the ellos form."},
            "entran": {"inf": "entrar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: entran is the ellos form."},
            "bailaban": {"inf": "bailar", "tense": "imperfect", "person": "ellos", "note": "The imperfect of bailar: bailaba, bailabas, bailaba, bailábamos, bailabais, bailaban."},
            "toma": {"inf": "tomar", "tense": "present", "person": "él", "note": "Regular -ar verb: toma is the él form."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "él", "note": "Regular -ir verb: escribe is the él form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "ve": {"inf": "ver", "tense": "present", "person": "ella", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
        },
    },
    {
        "id": "bridge", "title": "En el puente", "level": "Beginner", "place": "Bridge",
        "es": "El viernes, Marta cruza un puente viejo con su hermano. El río pasa debajo y el agua suena fuerte. «No mires abajo», dice su hermano. «Mira al frente». Marta respira hondo y sigue adelante. «El puente es seguro», dice su hermano. Los dos caminan hasta el centro del puente. Marta observa el río y ve un barco pequeño. «El barco lleva fruta», dice su hermano. Al otro lado, los dos bajan al pueblo y compran helado.",
        "en": "On Friday, Marta crosses an old bridge with her brother. The river passes below and the water sounds loud. “Do not look down,” says her brother. “Look ahead.” Marta breathes deeply and keeps going. “The bridge is safe,” says her brother. The two walk to the center of the bridge. Marta watches the river and sees a small boat. “The boat carries fruit,” says her brother. On the other side, the two go down to the village and buy ice cream.",
        "sentences": [
            {"es": "El viernes, Marta cruza un puente viejo con su hermano.", "en": "On Friday, Marta crosses an old bridge with her brother."},
            {"es": "Marta respira hondo y sigue adelante.", "en": "Marta breathes deeply and keeps going."},
            {"es": "Los dos caminan hasta el centro del puente.", "en": "The two walk to the center of the bridge."},
            {"es": "Al otro lado, los dos bajan al pueblo y compran helado.", "en": "On the other side, the two go down to the village and buy ice cream."},
        ],
        "cloze": [
            {"s": "Marta ___ un puente viejo con su hermano.", "a": "cruza", "note": "Cruzar is regular: cruza is the ella form.", "tense": "present"},
            {"s": "Los dos ___ hasta el centro del puente.", "a": "caminan", "note": "Caminar is regular: caminan is the ellos form.", "tense": "present"},
            {"s": "Marta ___ el río y ve un barco pequeño.", "a": "observa", "note": "Observar is regular: observa is the ella form.", "tense": "present"},
            {"s": "Los dos bajan al pueblo y ___ helado.", "a": "compran", "note": "Comprar is regular: compran is the ellos form.", "tense": "present"},
        ],
        "verbs": {
            "cruza": {"inf": "cruzar", "tense": "present", "person": "ella", "note": "Regular -ar verb: cruza is the ella form."},
            "pasa": {"inf": "pasar", "tense": "present", "person": "él", "note": "Regular -ar verb: pasa is the él form."},
            "suena": {"inf": "sonar", "tense": "present", "person": "ella", "note": "Sonar is stem-changing: o changes to ue (suena)."},
            "mires": {"inf": "mirar", "tense": "subjunctive", "person": "tú", "note": "Negative commands use the subjunctive: no mires."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice."},
            "mira": {"inf": "mirar", "tense": "imperative", "person": "tú", "note": "The tú command of mirar is mira."},
            "respira": {"inf": "respirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: respira is the ella form."},
            "sigue": {"inf": "seguir", "tense": "present", "person": "ella", "note": "Seguir is stem-changing: e changes to i (sigue)."},
            "es": {"inf": "ser", "tense": "present", "person": "él", "note": "Ser is totally irregular: soy, eres, es."},
            "caminan": {"inf": "caminar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: caminan is the ellos form."},
            "observa": {"inf": "observar", "tense": "present", "person": "ella", "note": "Regular -ar verb: observa is the ella form."},
            "ve": {"inf": "ver", "tense": "present", "person": "ella", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "lleva": {"inf": "llevar", "tense": "present", "person": "él", "note": "Regular -ar verb: lleva is the él form."},
            "bajan": {"inf": "bajar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: bajan is the ellos form."},
            "compran": {"inf": "comprar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: compran is the ellos form."},
        },
    },
    {
        "id": "laboratory", "title": "En el laboratorio", "level": "Beginner", "place": "Laboratory",
        "es": "El sábado, Elena trabaja en un laboratorio con su profesora. Las dos llevan batas blancas y gafas. «Primero, miramos el microscopio», dice la profesora. «Las células son muy pequeñas». Elena mira por el microscopio y ve las células. «Ahora mezclamos los líquidos», dice la profesora. Elena mezcla dos líquidos y el color cambia. «El líquido se pone azul», dice Elena. La profesora escribe los resultados y sonríe. Al final, Elena lava los tubos y guarda todo.",
        "en": "On Saturday, Elena works in a laboratory with her teacher. The two wear white coats and glasses. “First, we look at the microscope,” says the teacher. “The cells are very small.” Elena looks through the microscope and sees the cells. “Now we mix the liquids,” says the teacher. Elena mixes two liquids and the color changes. “The liquid turns blue,” says Elena. The teacher writes down the results and smiles. In the end, Elena washes the test tubes and puts everything away.",
        "sentences": [
            {"es": "El sábado, Elena trabaja en un laboratorio con su profesora.", "en": "On Saturday, Elena works in a laboratory with her teacher."},
            {"es": "Elena mira por el microscopio y ve las células.", "en": "Elena looks through the microscope and sees the cells."},
            {"es": "Elena mezcla dos líquidos y el color cambia.", "en": "Elena mixes two liquids and the color changes."},
            {"es": "Al final, Elena lava los tubos y guarda todo.", "en": "In the end, Elena washes the test tubes and puts everything away."},
        ],
        "cloze": [
            {"s": "Elena ___ en un laboratorio con su profesora.", "a": "trabaja", "note": "Trabajar is regular: trabaja is the ella form.", "tense": "present"},
            {"s": "Elena ___ por el microscopio y ve las células.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Elena ___ dos líquidos y el color cambia.", "a": "mezcla", "note": "Mezclar is regular: mezcla is the ella form.", "tense": "present"},
            {"s": "Elena ___ los tubos y guarda todo.", "a": "lava", "note": "Lavar is regular: lava is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "trabaja": {"inf": "trabajar", "tense": "present", "person": "ella", "note": "Regular -ar verb: trabaja is the ella form."},
            "llevan": {"inf": "llevar", "tense": "present", "person": "ellas", "note": "Regular -ar verb: llevan is the ellas form."},
            "miramos": {"inf": "mirar", "tense": "present", "person": "nosotros", "note": "Regular -ar verb: miramos is the nosotros form."},
            "dice": {"inf": "decir", "tense": "present", "person": "ella", "note": "Decir is irregular: digo, dices, dice."},
            "son": {"inf": "ser", "tense": "present", "person": "ellas", "note": "Ser is totally irregular: son is the ellas form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "ve": {"inf": "ver", "tense": "present", "person": "ella", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "mezclamos": {"inf": "mezclar", "tense": "present", "person": "nosotros", "note": "Regular -ar verb: mezclamos is the nosotros form."},
            "mezcla": {"inf": "mezclar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mezcla is the ella form."},
            "cambia": {"inf": "cambiar", "tense": "present", "person": "él", "note": "Regular -ar verb: cambia is the él form."},
            "pone": {"inf": "ponerse", "tense": "present", "person": "él", "note": "Ponerse is reflexive: el líquido se pone azul."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "ella", "note": "Regular -ir verb: escribe is the ella form."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "ella", "note": "Sonreír is stem-changing: e changes to i (sonríe)."},
            "lava": {"inf": "lavar", "tense": "present", "person": "ella", "note": "Regular -ar verb: lava is the ella form."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "ella", "note": "Regular -ar verb: guarda is the ella form."},
        },
    },
]


def fmt(st):
    out = ["    {"]
    out.append("      id: '%s', title: '%s', level: '%s', place: '%s'," % (
        st["id"], st["title"], st["level"], st["place"]))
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
