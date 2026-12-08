#!/usr/bin/env python3
"""Cycle 32 (content round 12): append stories 121-128 (firestation,
hospital, lawyer, carrental, ferry, spa, bar, taxoffice) to
app/data/v3-content.js. Same shape as insert-stories-c30.py (round 11).
Usage: python3 insert-stories-c32.py   (run from the repo root)
"""
import json

STORIES = [
    {
        "id": "firestation", "title": "En el parque de bomberos", "level": "Beginner", "place": "Fire station",
        "es": "El sábado por la mañana, Lucía visita el parque de bomberos con su clase. Un bombero abre la puerta grande y saluda a los niños. «Buenos días, soy el bombero Pablo», dice el bombero. Pablo enseña a los niños el camión rojo de los bomberos. El camión tiene una escalera muy larga y una manguera grande. «La escalera llega hasta el tercer piso», dice Pablo. «¿Cómo apagan un fuego en una casa?», pregunta Lucía. «Usamos agua y espuma, y siempre trabajamos en equipo», dice Pablo. Pablo muestra a los niños el casco, el traje y las botas. Los niños se prueban el casco y se hacen una foto con Pablo. «Gracias por la visita», dice la profesora. Lucía vuelve a casa y cuenta a su madre todo lo que ha visto.",
        "en": "On Saturday morning, Lucía visits the fire station with her class. A firefighter opens the big door and greets the children. “Good morning, I am the firefighter Pablo,” says the firefighter. Pablo shows the children the red fire truck. The truck has a very long ladder and a big hose. “The ladder reaches the third floor,” says Pablo. “How do you put out a fire in a house?” asks Lucía. “We use water and foam, and we always work as a team,” says Pablo. Pablo shows the children the helmet, the suit and the boots. The children try on the helmet and take a photo with Pablo. “Thank you for the visit,” says the teacher. Lucía goes home and tells her mother everything she has seen.",
        "sentences": [
            {"es": "El sábado por la mañana, Lucía visita el parque de bomberos con su clase.", "en": "On Saturday morning, Lucía visits the fire station with her class."},
            {"es": "Pablo enseña a los niños el camión rojo de los bomberos.", "en": "Pablo shows the children the red fire truck."},
            {"es": "Pablo muestra a los niños el casco, el traje y las botas.", "en": "Pablo shows the children the helmet, the suit and the boots."},
            {"es": "Lucía vuelve a casa y cuenta a su madre todo lo que ha visto.", "en": "Lucía goes home and tells her mother everything she has seen."},
        ],
        "cloze": [
            {"s": "Lucía ___ el parque de bomberos con su clase.", "a": "visita", "note": "Visitar is regular: visita is the ella form.", "tense": "present"},
            {"s": "Pablo ___ a los niños el camión rojo de los bomberos.", "a": "enseña", "note": "Enseñar is regular: enseña is the él form.", "tense": "present"},
            {"s": "La escalera ___ hasta el tercer piso.", "a": "llega", "note": "Llegar is regular: llega is the ella form.", "tense": "present"},
            {"s": "Los niños se ___ el casco y se hacen una foto con Pablo.", "a": "prueban", "note": "Probar is stem-changing: o changes to ue (prueban).", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "abre": {"inf": "abrir", "tense": "present", "person": "él", "note": "Regular -ir verb: abre is the él form."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "él", "note": "Regular -ar verb: saluda is the él form."},
            "soy": {"inf": "ser", "tense": "present", "person": "yo", "note": "Ser is totally irregular: soy is the yo form."},
            "ensena": {"inf": "enseñar", "tense": "present", "person": "él", "note": "Regular -ar verb: enseña is the él form."},
            "tiene": {"inf": "tener", "tense": "present", "person": "él", "note": "Tener is irregular: tengo, tienes, tiene."},
            "llega": {"inf": "llegar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llega is the ella form."},
            "apagan": {"inf": "apagar", "tense": "present", "person": "ellos", "note": "Regular -ar verb: apagan is the ellos form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "usamos": {"inf": "usar", "tense": "present", "person": "nosotros", "note": "Regular -ar verb: usamos is the nosotros form."},
            "trabajamos": {"inf": "trabajar", "tense": "present", "person": "nosotros", "note": "Regular -ar verb: trabajamos is the nosotros form."},
            "muestra": {"inf": "mostrar", "tense": "present", "person": "él", "note": "Mostrar is stem-changing: o changes to ue (muestra)."},
            "prueban": {"inf": "probar", "tense": "present", "person": "ellos", "note": "Probar is stem-changing: o changes to ue (prueban)."},
            "hacen": {"inf": "hacer", "tense": "present", "person": "ellos", "note": "Hacer is a yo-go verb: hago, haces, hace, hacen."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
            "cuenta": {"inf": "contar", "tense": "present", "person": "ella", "note": "Contar is stem-changing: o changes to ue (cuenta)."},
            "visto": {"inf": "ver", "tense": "present perfect", "person": "ella", "note": "Ver has an irregular participle: ha visto — she has seen."},
        },
    },
    {
        "id": "hospital", "title": "En el hospital", "level": "Beginner", "place": "Hospital",
        "es": "El domingo, Carlos lleva a su abuela al hospital. Su abuela tiene fiebre y le duele mucho la cabeza. En la entrada, una enfermera les saluda con una sonrisa. «Buenos días, ¿qué le pasa a su abuela?», pregunta la enfermera. «Tiene fiebre y le duele la cabeza», dice Carlos. La enfermera mide la temperatura y escribe los datos en una ficha. «La temperatura es alta, pero no es grave», dice la enfermera. Un médico escucha el corazón de la abuela con un estetoscopio. «Necesita descansar y beber mucha agua», dice el médico. Carlos compra las medicinas en la farmacia del hospital. La abuela sonríe y dice: «Gracias, Carlos, ya me siento mejor». Carlos acompaña a su abuela a casa en taxi.",
        "en": "On Sunday, Carlos takes his grandmother to the hospital. His grandmother has a fever and her head hurts a lot. At the entrance, a nurse greets them with a smile. “Good morning, what is wrong with your grandmother?” asks the nurse. “She has a fever and her head hurts,” says Carlos. The nurse measures the temperature and writes the data on a form. “The temperature is high, but it is not serious,” says the nurse. A doctor listens to the heart of the grandmother with a stethoscope. “She needs to rest and drink a lot of water,” says the doctor. Carlos buys the medicines at the hospital pharmacy. The grandmother smiles and says: “Thank you, Carlos, I already feel better.” Carlos takes his grandmother home by taxi.",
        "sentences": [
            {"es": "El domingo, Carlos lleva a su abuela al hospital.", "en": "On Sunday, Carlos takes his grandmother to the hospital."},
            {"es": "La enfermera mide la temperatura y escribe los datos en una ficha.", "en": "The nurse measures the temperature and writes the data on a form."},
            {"es": "Un médico escucha el corazón de la abuela con un estetoscopio.", "en": "A doctor listens to the heart of the grandmother with a stethoscope."},
            {"es": "Carlos acompaña a su abuela a casa en taxi.", "en": "Carlos takes his grandmother home by taxi."},
        ],
        "cloze": [
            {"s": "Carlos ___ a su abuela al hospital.", "a": "lleva", "note": "Llevar is regular: lleva is the él form.", "tense": "present"},
            {"s": "Su abuela tiene fiebre y le ___ mucho la cabeza.", "a": "duele", "note": "Doler works like gustar: le duele la cabeza — her head hurts.", "tense": "present"},
            {"s": "La enfermera ___ la temperatura y escribe los datos.", "a": "mide", "note": "Medir is stem-changing: e changes to i (mide).", "tense": "present"},
            {"s": "Carlos ___ las medicinas en la farmacia del hospital.", "a": "compra", "note": "Comprar is regular: compra is the él form.", "tense": "present"},
        ],
        "verbs": {
            "lleva": {"inf": "llevar", "tense": "present", "person": "él", "note": "Regular -ar verb: lleva is the él form."},
            "tiene": {"inf": "tener", "tense": "present", "person": "ella", "note": "Tener is irregular: tengo, tienes, tiene."},
            "duele": {"inf": "doler", "tense": "present", "person": "él", "note": "Doler works like gustar: le duele la cabeza — her head hurts."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "ella", "note": "Regular -ar verb: saluda is the ella form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pregunta is the ella form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "mide": {"inf": "medir", "tense": "present", "person": "ella", "note": "Medir is stem-changing: e changes to i (mide)."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "ella", "note": "Regular -ir verb: escribe is the ella form."},
            "es": {"inf": "ser", "tense": "present", "person": "ella", "note": "Ser is totally irregular: es is the ella form."},
            "escucha": {"inf": "escuchar", "tense": "present", "person": "él", "note": "Regular -ar verb: escucha is the él form."},
            "necesita": {"inf": "necesitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: necesita is the ella form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "él", "note": "Regular -ar verb: compra is the él form."},
            "sonrie": {"inf": "sonreír", "tense": "present", "person": "ella", "note": "Sonreír is stem-changing: e changes to i (sonríe)."},
            "siento": {"inf": "sentir", "tense": "present", "person": "yo", "note": "Sentir is stem-changing: e changes to ie (siento)."},
            "acompaña": {"inf": "acompañar", "tense": "present", "person": "él", "note": "Regular -ar verb: acompaña is the él form."},
        },
    },
    {
        "id": "lawyer", "title": "En el bufete de abogados", "level": "Beginner", "place": "Lawyer’s office",
        "es": "El lunes, Ana visita a una abogada en su bufete. Ana quiere firmar un contrato para su nuevo trabajo. La abogada saluda a Ana y le ofrece un café. «Buenos días, siéntese, por favor», dice la abogada. Ana explica su trabajo y muestra el contrato a la abogada. La abogada lee el contrato con atención y toma notas. «Este contrato es claro, pero falta una fecha», dice la abogada. Ana escribe la fecha y firma el contrato con un bolígrafo. «Ahora el contrato tiene validez», dice la abogada. Ana guarda una copia del contrato en su bolso. «Gracias por su ayuda», dice Ana. Ana sale del bufete contenta y llama a su madre.",
        "en": "On Monday, Ana visits a lawyer at her office. Ana wants to sign a contract for her new job. The lawyer greets Ana and offers her a coffee. “Good morning, please sit down,” says the lawyer. Ana explains her job and shows the contract to the lawyer. The lawyer reads the contract carefully and takes notes. “This contract is clear, but a date is missing,” says the lawyer. Ana writes the date and signs the contract with a pen. “Now the contract is valid,” says the lawyer. Ana keeps a copy of the contract in her bag. “Thank you for your help,” says Ana. Ana leaves the office happy and calls her mother.",
        "sentences": [
            {"es": "El lunes, Ana visita a una abogada en su bufete.", "en": "On Monday, Ana visits a lawyer at her office."},
            {"es": "La abogada lee el contrato con atención y toma notas.", "en": "The lawyer reads the contract carefully and takes notes."},
            {"es": "Ana escribe la fecha y firma el contrato con un bolígrafo.", "en": "Ana writes the date and signs the contract with a pen."},
            {"es": "Ana sale del bufete contenta y llama a su madre.", "en": "Ana leaves the office happy and calls her mother."},
        ],
        "cloze": [
            {"s": "Ana quiere ___ un contrato para su nuevo trabajo.", "a": "firmar", "note": "Firmar is regular: firmar is the infinitive after quiere.", "tense": "present"},
            {"s": "La abogada ___ el contrato con atención y toma notas.", "a": "lee", "note": "Leer is regular: lee is the ella form.", "tense": "present"},
            {"s": "Ana ___ la fecha y firma el contrato.", "a": "escribe", "note": "Escribir is regular: escribe is the ella form.", "tense": "present"},
            {"s": "Ana ___ una copia del contrato en su bolso.", "a": "guarda", "note": "Guardar is regular: guarda is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "visita": {"inf": "visitar", "tense": "present", "person": "ella", "note": "Regular -ar verb: visita is the ella form."},
            "quiere": {"inf": "querer", "tense": "present", "person": "ella", "note": "Querer is stem-changing: e changes to ie (quiere)."},
            "firma": {"inf": "firmar", "tense": "present", "person": "ella", "note": "Regular -ar verb: firma is the ella form."},
            "saluda": {"inf": "saludar", "tense": "present", "person": "ella", "note": "Regular -ar verb: saluda is the ella form."},
            "ofrece": {"inf": "ofrecer", "tense": "present", "person": "ella", "note": "Regular -er verb: ofrece is the ella form."},
            "sientese": {"inf": "sentarse", "tense": "imperative", "person": "usted", "note": "Siéntese is the formal command of sentarse: please sit down."},
            "explica": {"inf": "explicar", "tense": "present", "person": "ella", "note": "Regular -ar verb: explica is the ella form."},
            "muestra": {"inf": "mostrar", "tense": "present", "person": "ella", "note": "Mostrar is stem-changing: o changes to ue (muestra)."},
            "lee": {"inf": "leer", "tense": "present", "person": "ella", "note": "Regular -er verb: lee is the ella form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "falta": {"inf": "faltar", "tense": "present", "person": "ella", "note": "Faltar is regular: falta una fecha — a date is missing."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "ella", "note": "Regular -ir verb: escribe is the ella form."},
            "tiene": {"inf": "tener", "tense": "present", "person": "él", "note": "Tener is irregular: tengo, tienes, tiene."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "ella", "note": "Regular -ar verb: guarda is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "ella", "note": "Salir is irregular: salgo, sales, sale."},
            "llama": {"inf": "llamar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llama is the ella form."},
        },
    },
    {
        "id": "carrental", "title": "En la agencia de alquiler de coches", "level": "Beginner", "place": "Car rental",
        "es": "El viernes, Miguel alquila un coche para el fin de semana. Miguel entra en la agencia y habla con el empleado. «Quiero un coche pequeño y barato», dice Miguel. «Tenemos un coche rojo muy cómodo», dice el empleado. El empleado enseña a Miguel las llaves y el contrato. «El depósito es de doscientos euros», dice el empleado. Miguel paga el depósito con tarjeta y firma el contrato. El empleado explica las reglas: «Devuelva el coche con el depósito lleno». Miguel mira el coche y revisa las ruedas y las luces. «Todo está bien, el coche es perfecto», dice Miguel. Miguel conduce el coche a la playa con sus amigos. El domingo, Miguel devuelve el coche y recoge el depósito.",
        "en": "On Friday, Miguel rents a car for the weekend. Miguel goes into the agency and talks to the employee. “I want a small and cheap car,” says Miguel. “We have a very comfortable red car,” says the employee. The employee shows Miguel the keys and the contract. “The deposit is two hundred euros,” says the employee. Miguel pays the deposit by card and signs the contract. The employee explains the rules: “Return the car with a full tank.” Miguel looks at the car and checks the wheels and the lights. “Everything is fine, the car is perfect,” says Miguel. Miguel drives the car to the beach with his friends. On Sunday, Miguel returns the car and collects the deposit.",
        "sentences": [
            {"es": "El viernes, Miguel alquila un coche para el fin de semana.", "en": "On Friday, Miguel rents a car for the weekend."},
            {"es": "El empleado enseña a Miguel las llaves y el contrato.", "en": "The employee shows Miguel the keys and the contract."},
            {"es": "Miguel mira el coche y revisa las ruedas y las luces.", "en": "Miguel looks at the car and checks the wheels and the lights."},
            {"es": "Miguel conduce el coche a la playa con sus amigos.", "en": "Miguel drives the car to the beach with his friends."},
        ],
        "cloze": [
            {"s": "Miguel ___ un coche para el fin de semana.", "a": "alquila", "note": "Alquilar is regular: alquila is the él form.", "tense": "present"},
            {"s": "Miguel ___ el depósito con tarjeta y firma el contrato.", "a": "paga", "note": "Pagar is regular: paga is the él form.", "tense": "present"},
            {"s": "Miguel ___ el coche y revisa las ruedas y las luces.", "a": "mira", "note": "Mirar is regular: mira is the él form.", "tense": "present"},
            {"s": "El domingo, Miguel ___ el coche y recoge el depósito.", "a": "devuelve", "note": "Devolver is stem-changing: o changes to ue (devuelve).", "tense": "present"},
        ],
        "verbs": {
            "alquila": {"inf": "alquilar", "tense": "present", "person": "él", "note": "Regular -ar verb: alquila is the él form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "él", "note": "Regular -ar verb: entra is the él form."},
            "habla": {"inf": "hablar", "tense": "present", "person": "él", "note": "Regular -ar verb: habla is the él form."},
            "quiero": {"inf": "querer", "tense": "present", "person": "yo", "note": "Querer is stem-changing: e changes to ie (quiero)."},
            "tenemos": {"inf": "tener", "tense": "present", "person": "nosotros", "note": "Tener is irregular: tengo, tienes, tiene, tenemos."},
            "ensena": {"inf": "enseñar", "tense": "present", "person": "él", "note": "Regular -ar verb: enseña is the él form."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "firma": {"inf": "firmar", "tense": "present", "person": "él", "note": "Regular -ar verb: firma is the él form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "devuelva": {"inf": "devolver", "tense": "imperative", "person": "usted", "note": "Devuelva is the formal command of devolver: return the car."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "revisa": {"inf": "revisar", "tense": "present", "person": "él", "note": "Regular -ar verb: revisa is the él form."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: todo está bien — everything is fine."},
            "conduce": {"inf": "conducir", "tense": "present", "person": "él", "note": "Conducir is irregular in the yo form: conduzco, conduce."},
            "devuelve": {"inf": "devolver", "tense": "present", "person": "él", "note": "Devolver is stem-changing: o changes to ue (devuelve)."},
            "recoge": {"inf": "recoger", "tense": "present", "person": "él", "note": "Regular -er verb: recoge is the él form."},
        },
    },
    {
        "id": "ferry", "title": "En el ferri", "level": "Beginner", "place": "Ferry",
        "es": "El sábado, Lucía viaja en ferri a una isla pequeña. Lucía compra el billete en la taquilla del puerto. «El ferri sale a las diez de la mañana», dice el empleado. Lucía sube al ferri y busca un asiento junto a la ventana. El ferri sale del puerto y el mar está en calma. Lucía mira el mar y ve las gaviotas y los barcos. «El viaje dura una hora», dice un marinero. Lucía come un bocadillo y bebe un zumo en la cafetería. El marinero anuncia: «Llegamos a la isla en diez minutos». Lucía baja del ferri y camina hasta el hotel. «La isla es preciosa», dice Lucía. Lucía pasa el día en la playa y vuelve en el ferri de la tarde.",
        "en": "On Saturday, Lucía travels by ferry to a small island. Lucía buys the ticket at the ticket office in the port. “The ferry leaves at ten in the morning,” says the employee. Lucía gets on the ferry and looks for a seat by the window. The ferry leaves the port and the sea is calm. Lucía looks at the sea and sees the seagulls and the boats. “The trip takes one hour,” says a sailor. Lucía eats a sandwich and drinks a juice in the café. The sailor announces: “We arrive at the island in ten minutes.” Lucía gets off the ferry and walks to the hotel. “The island is beautiful,” says Lucía. Lucía spends the day at the beach and returns on the afternoon ferry.",
        "sentences": [
            {"es": "El sábado, Lucía viaja en ferri a una isla pequeña.", "en": "On Saturday, Lucía travels by ferry to a small island."},
            {"es": "Lucía sube al ferri y busca un asiento junto a la ventana.", "en": "Lucía gets on the ferry and looks for a seat by the window."},
            {"es": "Lucía come un bocadillo y bebe un zumo en la cafetería.", "en": "Lucía eats a sandwich and drinks a juice in the café."},
            {"es": "Lucía pasa el día en la playa y vuelve en el ferri de la tarde.", "en": "Lucía spends the day at the beach and returns on the afternoon ferry."},
        ],
        "cloze": [
            {"s": "Lucía ___ el billete en la taquilla del puerto.", "a": "compra", "note": "Comprar is regular: compra is the ella form.", "tense": "present"},
            {"s": "Lucía ___ al ferri y busca un asiento junto a la ventana.", "a": "sube", "note": "Subir is regular: sube is the ella form.", "tense": "present"},
            {"s": "Lucía ___ el mar y ve las gaviotas y los barcos.", "a": "mira", "note": "Mirar is regular: mira is the ella form.", "tense": "present"},
            {"s": "Lucía ___ del ferri y camina hasta el hotel.", "a": "baja", "note": "Bajar is regular: baja is the ella form.", "tense": "present"},
        ],
        "verbs": {
            "viaja": {"inf": "viajar", "tense": "present", "person": "ella", "note": "Regular -ar verb: viaja is the ella form."},
            "compra": {"inf": "comprar", "tense": "present", "person": "ella", "note": "Regular -ar verb: compra is the ella form."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
            "sube": {"inf": "subir", "tense": "present", "person": "ella", "note": "Regular -ir verb: sube is the ella form."},
            "busca": {"inf": "buscar", "tense": "present", "person": "ella", "note": "Regular -ar verb: busca is the ella form."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: el mar está en calma — the sea is calm."},
            "mira": {"inf": "mirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: mira is the ella form."},
            "ve": {"inf": "ver", "tense": "present", "person": "ella", "note": "Ver is irregular only in the yo form: veo, ves, ve."},
            "dura": {"inf": "durar", "tense": "present", "person": "él", "note": "Regular -ar verb: dura is the él form."},
            "come": {"inf": "comer", "tense": "present", "person": "ella", "note": "Regular -er verb: come is the ella form."},
            "bebe": {"inf": "beber", "tense": "present", "person": "ella", "note": "Regular -er verb: bebe is the ella form."},
            "anuncia": {"inf": "anunciar", "tense": "present", "person": "él", "note": "Regular -ar verb: anuncia is the él form."},
            "llegamos": {"inf": "llegar", "tense": "present", "person": "nosotros", "note": "Regular -ar verb: llegamos is the nosotros form."},
            "baja": {"inf": "bajar", "tense": "present", "person": "ella", "note": "Regular -ar verb: baja is the ella form."},
            "camina": {"inf": "caminar", "tense": "present", "person": "ella", "note": "Regular -ar verb: camina is the ella form."},
            "pasa": {"inf": "pasar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pasa is the ella form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "ella", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "spa", "title": "En el balneario", "level": "Beginner", "place": "Spa",
        "es": "El domingo, Ana pasa el día en un balneario con su amiga Marta. En la entrada, Ana paga la entrada y recibe una toalla. «La piscina está a la derecha y la sauna a la izquierda», dice la empleada. Ana nada en la piscina y descansa en una tumbona. «El agua está muy caliente», dice Marta. Ana entra en la sauna y respira el vapor caliente. Después, Ana toma una ducha fría y se siente mejor. Una masajista da a Ana un masaje relajante de media hora. «Relájese y respire despacio», dice la masajista. Ana cierra los ojos y escucha música suave. «Me siento como nueva», dice Ana. Ana y Marta toman un té y vuelven a casa relajadas.",
        "en": "On Sunday, Ana spends the day at a spa with her friend Marta. At the entrance, Ana pays the entrance fee and receives a towel. “The pool is on the right and the sauna is on the left,” says the employee. Ana swims in the pool and rests on a sun lounger. “The water is very hot,” says Marta. Ana goes into the sauna and breathes the hot steam. Then Ana takes a cold shower and feels better. A masseuse gives Ana a relaxing half-hour massage. “Relax and breathe slowly,” says the masseuse. Ana closes her eyes and listens to soft music. “I feel like new,” says Ana. Ana and Marta have a tea and go home relaxed.",
        "sentences": [
            {"es": "El domingo, Ana pasa el día en un balneario con su amiga Marta.", "en": "On Sunday, Ana spends the day at a spa with her friend Marta."},
            {"es": "Ana nada en la piscina y descansa en una tumbona.", "en": "Ana swims in the pool and rests on a sun lounger."},
            {"es": "Una masajista da a Ana un masaje relajante de media hora.", "en": "A masseuse gives Ana a relaxing half-hour massage."},
            {"es": "Ana y Marta toman un té y vuelven a casa relajadas.", "en": "Ana and Marta have a tea and go home relaxed."},
        ],
        "cloze": [
            {"s": "Ana ___ en la piscina y descansa en una tumbona.", "a": "nada", "note": "Nadar is regular: nada is the ella form.", "tense": "present"},
            {"s": "Ana ___ en la sauna y respira el vapor caliente.", "a": "entra", "note": "Entrar is regular: entra is the ella form.", "tense": "present"},
            {"s": "Una masajista ___ a Ana un masaje relajante de media hora.", "a": "da", "note": "Dar is irregular: doy, das, da.", "tense": "present"},
            {"s": "Ana y Marta ___ un té y vuelven a casa relajadas.", "a": "toman", "note": "Tomar is regular: toman is the ellas form.", "tense": "present"},
        ],
        "verbs": {
            "pasa": {"inf": "pasar", "tense": "present", "person": "ella", "note": "Regular -ar verb: pasa is the ella form."},
            "paga": {"inf": "pagar", "tense": "present", "person": "ella", "note": "Regular -ar verb: paga is the ella form."},
            "recibe": {"inf": "recibir", "tense": "present", "person": "ella", "note": "Regular -ir verb: recibe is the ella form."},
            "esta": {"inf": "estar", "tense": "present", "person": "ella", "note": "Estar is for places: la piscina está a la derecha."},
            "nada": {"inf": "nadar", "tense": "present", "person": "ella", "note": "Regular -ar verb: nada is the ella form."},
            "descansa": {"inf": "descansar", "tense": "present", "person": "ella", "note": "Regular -ar verb: descansa is the ella form."},
            "entra": {"inf": "entrar", "tense": "present", "person": "ella", "note": "Regular -ar verb: entra is the ella form."},
            "respira": {"inf": "respirar", "tense": "present", "person": "ella", "note": "Regular -ar verb: respira is the ella form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "ella", "note": "Regular -ar verb: toma is the ella form."},
            "siente": {"inf": "sentir", "tense": "present", "person": "ella", "note": "Sentir is stem-changing: e changes to ie (siente)."},
            "da": {"inf": "dar", "tense": "present", "person": "ella", "note": "Dar is irregular: doy, das, da."},
            "relajese": {"inf": "relajarse", "tense": "imperative", "person": "usted", "note": "Relájese is the formal command of relajarse: relax."},
            "respire": {"inf": "respirar", "tense": "imperative", "person": "usted", "note": "Respire is the formal command of respirar: breathe."},
            "cierra": {"inf": "cerrar", "tense": "present", "person": "ella", "note": "Cerrar is stem-changing: e changes to ie (cierra)."},
            "escucha": {"inf": "escuchar", "tense": "present", "person": "ella", "note": "Regular -ar verb: escucha is the ella form."},
            "vuelven": {"inf": "volver", "tense": "present", "person": "ellas", "note": "Volver is stem-changing: o changes to ue (vuelven)."},
        },
    },
    {
        "id": "bar", "title": "En el bar de tapas", "level": "Beginner", "place": "Tapas bar",
        "es": "El viernes por la noche, Carlos va a un bar de tapas con sus amigos. El bar está lleno de gente y huele a comida rica. Carlos pide una mesa junto a la ventana. «Buenas noches, ¿qué van a tomar?», pregunta el camarero. «Queremos una tortilla y unas patatas bravas», dice Carlos. El camarero trae las tapas y tres vasos de agua. Carlos prueba la tortilla y dice: «Está buenísima». Sus amigos piden más pan y otra ronda de tapas. «La cuenta, por favor», dice Carlos. El camarero trae la cuenta y Carlos paga con tarjeta. «Gracias, hasta mañana», dice el camarero. Carlos vuelve a casa contento y con el estómago lleno.",
        "en": "On Friday night, Carlos goes to a tapas bar with his friends. The bar is full of people and smells of tasty food. Carlos asks for a table by the window. “Good evening, what are you going to have?” asks the waiter. “We want an omelette and some patatas bravas,” says Carlos. The waiter brings the tapas and three glasses of water. Carlos tastes the omelette and says: “It is delicious.” His friends ask for more bread and another round of tapas. “The bill, please,” says Carlos. The waiter brings the bill and Carlos pays by card. “Thank you, see you tomorrow,” says the waiter. Carlos goes home happy and with a full stomach.",
        "sentences": [
            {"es": "El viernes por la noche, Carlos va a un bar de tapas con sus amigos.", "en": "On Friday night, Carlos goes to a tapas bar with his friends."},
            {"es": "«Queremos una tortilla y unas patatas bravas», dice Carlos.", "en": "“We want an omelette and some patatas bravas,” says Carlos."},
            {"es": "El camarero trae las tapas y tres vasos de agua.", "en": "The waiter brings the tapas and three glasses of water."},
            {"es": "Carlos vuelve a casa contento y con el estómago lleno.", "en": "Carlos goes home happy and with a full stomach."},
        ],
        "cloze": [
            {"s": "Carlos ___ una mesa junto a la ventana.", "a": "pide", "note": "Pedir is stem-changing: e changes to i (pide).", "tense": "present"},
            {"s": "El camarero ___ las tapas y tres vasos de agua.", "a": "trae", "note": "Traer is irregular: traigo, traes, trae.", "tense": "present"},
            {"s": "Carlos ___ la tortilla y dice que está buenísima.", "a": "prueba", "note": "Probar is stem-changing: o changes to ue (prueba).", "tense": "present"},
            {"s": "El camarero trae la cuenta y Carlos ___ con tarjeta.", "a": "paga", "note": "Pagar is regular: paga is the él form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is totally irregular: voy, vas, va."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: el bar está lleno de gente."},
            "huele": {"inf": "oler", "tense": "present", "person": "él", "note": "Oler is stem-changing: o changes to ue (huele)."},
            "pide": {"inf": "pedir", "tense": "present", "person": "él", "note": "Pedir is stem-changing: e changes to i (pide)."},
            "van": {"inf": "ir", "tense": "present", "person": "ellos", "note": "Ir is totally irregular: van is the ellos form."},
            "pregunta": {"inf": "preguntar", "tense": "present", "person": "él", "note": "Regular -ar verb: pregunta is the él form."},
            "queremos": {"inf": "querer", "tense": "present", "person": "nosotros", "note": "Querer is stem-changing: e changes to ie (queremos)."},
            "dice": {"inf": "decir", "tense": "present", "person": "él", "note": "Decir is irregular: digo, dices, dice — e changes to i."},
            "trae": {"inf": "traer", "tense": "present", "person": "él", "note": "Traer is irregular: traigo, traes, trae."},
            "prueba": {"inf": "probar", "tense": "present", "person": "él", "note": "Probar is stem-changing: o changes to ue (prueba)."},
            "piden": {"inf": "pedir", "tense": "present", "person": "ellos", "note": "Pedir is stem-changing: e changes to i (piden)."},
            "paga": {"inf": "pagar", "tense": "present", "person": "él", "note": "Regular -ar verb: paga is the él form."},
            "vuelve": {"inf": "volver", "tense": "present", "person": "él", "note": "Volver is stem-changing: o changes to ue (vuelve)."},
        },
    },
    {
        "id": "taxoffice", "title": "En la oficina de impuestos", "level": "Beginner", "place": "Tax office",
        "es": "El lunes, Miguel va a la oficina de impuestos de su ciudad. Miguel necesita ayuda con su declaración de la renta. En la entrada, Miguel toma un número y espera su turno. Miguel espera media hora y mira la pantalla muchas veces. Por fin, una empleada llama a Miguel: «Número cuarenta y dos, por favor». Miguel explica su problema y muestra sus papeles. La empleada revisa los papeles y escribe los datos en el ordenador. «Falta su certificado de ingresos», dice la empleada. Miguel busca el certificado en su carpeta y lo encuentra. «Ahora todo está correcto», dice la empleada. Miguel firma el formulario y guarda el recibo. Miguel sale de la oficina tranquilo y contento.",
        "en": "On Monday, Miguel goes to the tax office in his city. Miguel needs help with his income tax return. At the entrance, Miguel takes a number and waits his turn. Miguel waits half an hour and looks at the screen many times. At last, an employee calls Miguel: “Number forty-two, please.” Miguel explains his problem and shows his papers. The employee checks the papers and writes the data on the computer. “Your income certificate is missing,” says the employee. Miguel looks for the certificate in his folder and finds it. “Now everything is correct,” says the employee. Miguel signs the form and keeps the receipt. Miguel leaves the office calm and happy.",
        "sentences": [
            {"es": "El lunes, Miguel va a la oficina de impuestos de su ciudad.", "en": "On Monday, Miguel goes to the tax office in his city."},
            {"es": "Miguel explica su problema y muestra sus papeles.", "en": "Miguel explains his problem and shows his papers."},
            {"es": "Miguel busca el certificado en su carpeta y lo encuentra.", "en": "Miguel looks for the certificate in his folder and finds it."},
            {"es": "Miguel sale de la oficina tranquilo y contento.", "en": "Miguel leaves the office calm and happy."},
        ],
        "cloze": [
            {"s": "Miguel ___ ayuda con su declaración de la renta.", "a": "necesita", "note": "Necesitar is regular: necesita is the él form.", "tense": "present"},
            {"s": "Miguel ___ media hora y mira la pantalla muchas veces.", "a": "espera", "note": "Esperar is regular: espera is the él form.", "tense": "present"},
            {"s": "La empleada ___ los papeles y escribe los datos en el ordenador.", "a": "revisa", "note": "Revisar is regular: revisa is the ella form.", "tense": "present"},
            {"s": "Miguel ___ el formulario y guarda el recibo.", "a": "firma", "note": "Firmar is regular: firma is the él form.", "tense": "present"},
        ],
        "verbs": {
            "va": {"inf": "ir", "tense": "present", "person": "él", "note": "Ir is totally irregular: voy, vas, va."},
            "necesita": {"inf": "necesitar", "tense": "present", "person": "él", "note": "Regular -ar verb: necesita is the él form."},
            "toma": {"inf": "tomar", "tense": "present", "person": "él", "note": "Regular -ar verb: toma is the él form."},
            "espera": {"inf": "esperar", "tense": "present", "person": "él", "note": "Regular -ar verb: espera is the él form."},
            "mira": {"inf": "mirar", "tense": "present", "person": "él", "note": "Regular -ar verb: mira is the él form."},
            "llama": {"inf": "llamar", "tense": "present", "person": "ella", "note": "Regular -ar verb: llama is the ella form."},
            "explica": {"inf": "explicar", "tense": "present", "person": "él", "note": "Regular -ar verb: explica is the él form."},
            "muestra": {"inf": "mostrar", "tense": "present", "person": "él", "note": "Mostrar is stem-changing: o changes to ue (muestra)."},
            "revisa": {"inf": "revisar", "tense": "present", "person": "ella", "note": "Regular -ar verb: revisa is the ella form."},
            "escribe": {"inf": "escribir", "tense": "present", "person": "ella", "note": "Regular -ar verb: escribe is the ella form."},
            "falta": {"inf": "faltar", "tense": "present", "person": "ella", "note": "Faltar is regular: falta su certificado — his certificate is missing."},
            "busca": {"inf": "buscar", "tense": "present", "person": "él", "note": "Regular -ar verb: busca is the él form."},
            "encuentra": {"inf": "encontrar", "tense": "present", "person": "él", "note": "Encontrar is stem-changing: o changes to ue (encuentra)."},
            "esta": {"inf": "estar", "tense": "present", "person": "él", "note": "Estar is for states: todo está correcto — everything is correct."},
            "firma": {"inf": "firmar", "tense": "present", "person": "él", "note": "Regular -ar verb: firma is the él form."},
            "guarda": {"inf": "guardar", "tense": "present", "person": "él", "note": "Regular -ar verb: guarda is the él form."},
            "sale": {"inf": "salir", "tense": "present", "person": "él", "note": "Salir is irregular: salgo, sales, sale."},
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
