/* Graded stories — original, written for this app. Same plot at three
   CEFR levels: A1 short present-tense sentences, A2 past tense with
   connectors, B1 subordinate clauses and richer vocabulary. Format
   inspiration only from bilingual graded readers: Spanish first,
   comprehension questions, glossary, English as a check after reading.
   No text from any published book or app.
   Questions: a plain {q, a} is shared only when every level's text
   supports it. Where levels diverge, the question carries
   byLevel: {A1:{q,a}, A2:{q,a}, B1:{q,a}} and the reader shows the
   selected level's own question and model answer. */
var ANF_GRADED = [
 {
  "id": "mercado-manana",
  "hook": "Te falta una moneda en el mercado. ¿Qué haces?",
  "title": "El mercado de la mañana",
  "place": "México",
  "hue": 28,
  "about": "Lucía va al mercado por mangos y pierde una moneda en el camino.",
  "questions": [
   {
    "q": "¿Qué quiere comprar Lucía?",
    "a": "Mangos."
   },
   {
    "q": "¿Qué le falta cuando va a pagar?",
    "a": "Una moneda."
   },
   {
    "q": "¿Qué hace el vendedor?",
    "a": "Le da un mango más."
   },
   {
    "q": "¿Cómo están los mangos?",
    "a": "Muy dulces."
   }
  ],
  "glossary": [
   {
    "es": "mercado",
    "en": "market"
   },
   {
    "es": "vendedor",
    "en": "vendor/seller"
   },
   {
    "es": "bolsa",
    "en": "bag"
   },
   {
    "es": "moneda",
    "en": "coin"
   },
   {
    "es": "dulce",
    "en": "sweet"
   },
   {
    "es": "sonreír",
    "en": "to smile"
   },
   {
    "es": "puesto",
    "en": "stall"
   },
   {
    "es": "amable",
    "en": "kind"
   }
  ],
  "levels": {
   "A1": [
    {
     "es": "Lucía va al mercado por la mañana.",
     "en": "Lucía goes to the market in the morning."
    },
    {
     "es": "El mercado está cerca de su casa.",
     "en": "The market is near her house."
    },
    {
     "es": "Ella quiere mangos dulces para su familia.",
     "en": "She wants sweet mangoes for her family."
    },
    {
     "es": "Un vendedor amable tiene mangos grandes.",
     "en": "A kind vendor has big mangoes."
    },
    {
     "es": "Lucía busca su dinero en la bolsa.",
     "en": "Lucía looks for her money in her bag."
    },
    {
     "es": "¡Le falta una moneda!",
     "en": "One coin is missing!"
    },
    {
     "es": "El vendedor sonríe y le da un mango más.",
     "en": "The vendor smiles and gives her one more mango."
    },
    {
     "es": "Lucía dice: «Muchas gracias, señor».",
     "en": "Lucía says: “Thank you very much, sir.”"
    },
    {
     "es": "En casa, su familia come los mangos.",
     "en": "At home, her family eats the mangoes."
    },
    {
     "es": "Los mangos están muy dulces.",
     "en": "The mangoes are very sweet."
    }
   ],
   "A2": [
    {
     "es": "Ayer por la mañana, Lucía fue al mercado porque quería mangos para su familia.",
     "en": "Yesterday morning, Lucía went to the market because she wanted mangoes for her family."
    },
    {
     "es": "El mercado estaba lleno de gente y olía a pan caliente.",
     "en": "The market was full of people and smelled of warm bread."
    },
    {
     "es": "Primero compró tomates y después buscó los mangos más dulces.",
     "en": "First she bought tomatoes and then she looked for the sweetest mangoes."
    },
    {
     "es": "Un vendedor amable le mostró una caja de mangos grandes.",
     "en": "A kind vendor showed her a box of big mangoes."
    },
    {
     "es": "Cuando Lucía abrió su bolsa, descubrió que le faltaba una moneda.",
     "en": "When Lucía opened her bag, she discovered that a coin was missing."
    },
    {
     "es": "Buscó en el suelo, pero no encontró nada.",
     "en": "She looked on the ground, but she found nothing."
    },
    {
     "es": "Entonces el vendedor sonrió y le regaló un mango más.",
     "en": "Then the vendor smiled and gave her an extra mango as a gift."
    },
    {
     "es": "Lucía le dio las gracias y prometió volver el sábado.",
     "en": "Lucía thanked him and promised to come back on Saturday."
    },
    {
     "es": "Al llegar a casa, preparó un jugo con los mangos.",
     "en": "When she got home, she made juice with the mangoes."
    },
    {
     "es": "Toda la familia dijo que era el jugo más dulce del verano.",
     "en": "The whole family said it was the sweetest juice of the summer."
    }
   ],
   "B1": [
    {
     "es": "Aunque el sol apenas salía, el mercado ya estaba lleno de vendedores que anunciaban sus productos a gritos.",
     "en": "Although the sun was barely rising, the market was already full of vendors loudly advertising their goods."
    },
    {
     "es": "Lucía había ido con la intención de comprar mangos, puesto que su madre quería preparar un postre para la visita del domingo.",
     "en": "Lucía had gone intending to buy mangoes, since her mother wanted to prepare a dessert for Sunday's visitors."
    },
    {
     "es": "Después de comparar varios puestos, se detuvo ante uno donde los mangos brillaban como si acabaran de lavarlos.",
     "en": "After comparing several stalls, she stopped at one where the mangoes shone as if they had just been washed."
    },
    {
     "es": "El vendedor, un hombre de sonrisa fácil, le aseguró que eran los más dulces de la temporada.",
     "en": "The vendor, a man with an easy smile, assured her they were the sweetest of the season."
    },
    {
     "es": "Sin embargo, al abrir la bolsa para pagar, Lucía se dio cuenta de que le faltaba una moneda.",
     "en": "However, when she opened her bag to pay, Lucía realized a coin was missing."
    },
    {
     "es": "Revisó cada bolsillo con creciente vergüenza mientras la fila detrás de ella esperaba en silencio.",
     "en": "She checked every pocket with growing embarrassment while the line behind her waited in silence."
    },
    {
     "es": "Lejos de enojarse, el vendedor le guiñó un ojo y añadió un mango extra a la bolsa.",
     "en": "Far from getting angry, the vendor winked at her and added an extra mango to the bag."
    },
    {
     "es": "«La próxima vez me la paga», le dijo, como si se conocieran de toda la vida.",
     "en": "“You can pay me next time,” he told her, as if they had known each other all their lives."
    },
    {
     "es": "Lucía regresó a casa pensando que la amabilidad, a veces, vale más que el dinero.",
     "en": "Lucía went home thinking that kindness is sometimes worth more than money."
    },
    {
     "es": "Y el domingo, cuando sirvió el postre, contó la historia antes de que alguien probara el primer bocado.",
     "en": "And on Sunday, when she served the dessert, she told the story before anyone tasted the first bite."
    }
   ]
  }
 },
 {
  "id": "tren-costa",
  "hook": "Vas en tren a la costa. ¿Qué quieres ver desde la ventana?",
  "title": "El tren a la costa",
  "place": "España",
  "hue": 205,
  "about": "Diego toma un tren temprano y ve el mar por primera vez en años.",
  "questions": [
   {
    "q": "¿Adónde viaja Diego?",
    "a": "A la costa."
   },
   {
    "byLevel": {
     "A1": {"q": "¿Dónde se sienta en el tren?", "a": "Cerca de la ventana."},
     "A2": {"q": "¿Dónde se sienta en el tren?", "a": "Junto a la ventana."},
     "B1": {"q": "¿Por dónde mira Diego de vez en cuando?", "a": "Por la ventana."}
    }
   },
   {
    "q": "¿Quién está al lado de Diego en el tren?",
    "a": "Una señora."
   },
   {
    "q": "¿Qué ve Diego desde el tren?",
    "a": "El mar."
   }
  ],
  "glossary": [
   {
    "es": "estación",
    "en": "station"
   },
   {
    "es": "billete",
    "en": "ticket"
   },
   {
    "es": "ventana",
    "en": "window"
   },
   {
    "es": "paisaje",
    "en": "landscape"
   },
   {
    "es": "colina",
    "en": "hill"
   },
   {
    "es": "nieta",
    "en": "granddaughter"
   },
   {
    "es": "retraso",
    "en": "delay"
   },
   {
    "es": "despertador",
    "en": "alarm clock"
   }
  ],
  "levels": {
   "A1": [
    {
     "es": "Diego va a la estación temprano.",
     "en": "Diego goes to the station early."
    },
    {
     "es": "Compra un billete para la costa.",
     "en": "He buys a ticket to the coast."
    },
    {
     "es": "El tren llega a las ocho.",
     "en": "The train arrives at eight."
    },
    {
     "es": "Diego se sienta cerca de la ventana.",
     "en": "Diego sits near the window."
    },
    {
     "es": "El campo es verde y tranquilo.",
     "en": "The countryside is green and calm."
    },
    {
     "es": "Una señora lee un libro a su lado.",
     "en": "A lady reads a book beside him."
    },
    {
     "es": "De repente, Diego ve el mar.",
     "en": "Suddenly, Diego sees the sea."
    },
    {
     "es": "El mar es azul y enorme.",
     "en": "The sea is blue and huge."
    },
    {
     "es": "Diego sonríe como un niño.",
     "en": "Diego smiles like a child."
    },
    {
     "es": "Hoy es un buen día.",
     "en": "Today is a good day."
    }
   ],
   "A2": [
    {
     "es": "El sábado pasado, Diego se levantó muy temprano para tomar el tren a la costa.",
     "en": "Last Saturday, Diego got up very early to take the train to the coast."
    },
    {
     "es": "En la estación compró un billete y un café caliente.",
     "en": "At the station he bought a ticket and a hot coffee."
    },
    {
     "es": "El tren salió a las ocho en punto, sin ningún retraso.",
     "en": "The train left at eight sharp, with no delay at all."
    },
    {
     "es": "Diego se sentó junto a la ventana porque quería ver el paisaje.",
     "en": "Diego sat by the window because he wanted to see the landscape."
    },
    {
     "es": "Durante el viaje, los campos verdes cambiaron poco a poco.",
     "en": "During the trip, the green fields changed little by little."
    },
    {
     "es": "Una señora mayor le contó que viajaba a ver a su nieta.",
     "en": "An older lady told him she was travelling to see her granddaughter."
    },
    {
     "es": "De repente, entre dos colinas, apareció el mar.",
     "en": "Suddenly, between two hills, the sea appeared."
    },
    {
     "es": "Diego no veía el mar desde hacía cinco años.",
     "en": "Diego had not seen the sea for five years."
    },
    {
     "es": "Sacó una foto y se la envió a su hermana.",
     "en": "He took a photo and sent it to his sister."
    },
    {
     "es": "Cuando el tren llegó, Diego bajó con una sonrisa enorme.",
     "en": "When the train arrived, Diego got off with a huge smile."
    }
   ],
   "B1": [
    {
     "es": "Hacía cinco años que Diego no viajaba a la costa, de modo que aquella mañana se levantó antes de que sonara el despertador.",
     "en": "Diego had not travelled to the coast for five years, so that morning he got up before the alarm went off."
    },
    {
     "es": "En la estación, mientras esperaba su café, observó a los viajeros que corrían con las maletas a cuestas.",
     "en": "At the station, while he waited for his coffee, he watched the travellers running with their suitcases."
    },
    {
     "es": "El tren partió puntualmente y, a medida que la ciudad quedaba atrás, el paisaje se volvió más verde y silencioso.",
     "en": "The train left on time and, as the city fell behind, the landscape became greener and quieter."
    },
    {
     "es": "La señora que se sentaba a su lado le confesó que viajaba para conocer a su primera nieta.",
     "en": "The lady sitting beside him confessed that she was travelling to meet her first granddaughter."
    },
    {
     "es": "Diego la escuchó con atención, aunque de vez en cuando miraba por la ventana con cierta impaciencia.",
     "en": "Diego listened to her attentively, although from time to time he looked out of the window with some impatience."
    },
    {
     "es": "Sabía que, en algún punto del trayecto, el mar aparecería entre las colinas.",
     "en": "He knew that, at some point in the journey, the sea would appear between the hills."
    },
    {
     "es": "Cuando por fin lo vio, tan azul que parecía pintado, sintió una alegría difícil de explicar.",
     "en": "When he finally saw it, so blue it seemed painted, he felt a joy that was hard to explain."
    },
    {
     "es": "Le sacó una foto a la señora para que la guardara como recuerdo del viaje.",
     "en": "He took a photo of the lady so that she could keep it as a souvenir of the trip."
    },
    {
     "es": "Al bajar del tren, el aire olía a sal y a verano.",
     "en": "As he got off the train, the air smelled of salt and summer."
    },
    {
     "es": "Diego pensó que hay viajes cortos que, sin embargo, cambian el ánimo de todo un año.",
     "en": "Diego thought that there are short trips that, nevertheless, change the mood of a whole year."
    }
   ]
  }
 },
 {
  "id": "bicicleta-tomas",
  "hook": "Vas al trabajo en bici y se pincha una rueda. ¿Qué haces?",
  "title": "La bicicleta de Tomás",
  "place": "Barrio",
  "hue": 140,
  "about": "A Tomás se le pincha una rueda camino al trabajo y un vecino lo ayuda.",
  "questions": [
   {
    "q": "¿Qué le pasa a la bicicleta?",
    "a": "La rueda se queda sin aire."
   },
   {
    "q": "¿Qué no lleva Tomás?",
    "a": "Herramientas."
   },
   {
    "q": "¿Quién lo ayuda?",
    "a": "Un vecino."
   },
   {
    "q": "¿Llega tarde al trabajo?",
    "a": "No, llega a tiempo."
   }
  ],
  "glossary": [
   {
    "es": "rueda",
    "en": "wheel/tire"
   },
   {
    "es": "pinchazo",
    "en": "puncture/flat"
   },
   {
    "es": "herramientas",
    "en": "tools"
   },
   {
    "es": "vecino",
    "en": "neighbor"
   },
   {
    "es": "bomba",
    "en": "pump"
   },
   {
    "es": "clavo",
    "en": "nail"
   },
   {
    "es": "mochila",
    "en": "backpack"
   },
   {
    "es": "fiable",
    "en": "reliable"
   }
  ],
  "levels": {
   "A1": [
    {
     "es": "Tomás va al trabajo en bicicleta.",
     "en": "Tomás goes to work by bicycle."
    },
    {
     "es": "De repente, la rueda no tiene aire.",
     "en": "Suddenly, the tire has no air."
    },
    {
     "es": "Tomás se para en la calle.",
     "en": "Tomás stops in the street."
    },
    {
     "es": "No tiene herramientas.",
     "en": "He has no tools."
    },
    {
     "es": "Un vecino sale de su casa.",
     "en": "A neighbor comes out of his house."
    },
    {
     "es": "El vecino tiene una bomba.",
     "en": "The neighbor has an air pump."
    },
    {
     "es": "Los dos trabajan juntos.",
     "en": "The two of them work together."
    },
    {
     "es": "En diez minutos, la rueda está bien.",
     "en": "In ten minutes, the tire is fine."
    },
    {
     "es": "Tomás da las gracias y sigue su camino.",
     "en": "Tomás thanks him and continues on his way."
    },
    {
     "es": "Llega al trabajo a tiempo.",
     "en": "He arrives at work on time."
    }
   ],
   "A2": [
    {
     "es": "Esta mañana, Tomás salió de casa en bicicleta como todos los días.",
     "en": "This morning, Tomás left home by bicycle as he does every day."
    },
    {
     "es": "A mitad de camino, escuchó un ruido extraño en la rueda trasera.",
     "en": "Halfway there, he heard a strange noise in the back wheel."
    },
    {
     "es": "Se bajó y vio que la rueda estaba casi sin aire.",
     "en": "He got off and saw that the tire was almost out of air."
    },
    {
     "es": "Tomás no llevaba herramientas porque siempre las dejaba en casa.",
     "en": "Tomás was not carrying tools because he always left them at home."
    },
    {
     "es": "Justo entonces, un vecino salió con una taza de café en la mano.",
     "en": "Just then, a neighbor came out with a cup of coffee in his hand."
    },
    {
     "es": "El vecino le prestó una bomba y le ayudó a buscar el pinchazo.",
     "en": "The neighbor lent him a pump and helped him look for the puncture."
    },
    {
     "es": "Entre los dos, repararon la rueda en menos de diez minutos.",
     "en": "Between the two of them, they repaired the tire in less than ten minutes."
    },
    {
     "es": "Tomás le dio las gracias y le prometió un café el fin de semana.",
     "en": "Tomás thanked him and promised him a coffee at the weekend."
    },
    {
     "es": "Después pedaleó rápido, pero con cuidado, hasta la oficina.",
     "en": "Then he pedalled quickly, but carefully, to the office."
    },
    {
     "es": "Llegó a tiempo y decidió llevar herramientas desde ese día.",
     "en": "He arrived on time and decided to carry tools from that day on."
    }
   ],
   "B1": [
    {
     "es": "Tomás solía decir que su bicicleta era el vehículo más fiable del barrio, hasta que aquella mañana la rueda trasera decidió llevarle la contraria.",
     "en": "Tomás used to say his bicycle was the most reliable vehicle in the neighborhood, until that morning when the back tire decided to prove him wrong."
    },
    {
     "es": "El pinchazo lo obligó a detenerse justo frente a la casa de un vecino al que apenas conocía de vista.",
     "en": "The puncture forced him to stop right in front of the house of a neighbor he barely knew by sight."
    },
    {
     "es": "Como no llevaba herramientas —siempre las dejaba en casa por pura pereza—, empezó a calcular cuánto tardaría caminando hasta la oficina.",
     "en": "Since he was not carrying tools — he always left them at home out of sheer laziness — he began calculating how long it would take to walk to the office."
    },
    {
     "es": "El vecino, que salía en ese momento con un café, se ofreció a prestarle una bomba sin que Tomás tuviera que pedirla.",
     "en": "The neighbor, who was coming out at that moment with a coffee, offered to lend him a pump without Tomás having to ask."
    },
    {
     "es": "Mientras uno sujetaba la bicicleta, el otro buscaba el agujero pasando la mano despacio por la rueda.",
     "en": "While one held the bicycle, the other searched for the hole, running his hand slowly over the tire."
    },
    {
     "es": "Resultó ser un clavo pequeño, de esos que parecen inofensivos hasta que arruinan una mañana.",
     "en": "It turned out to be a small nail, one of those that seem harmless until they ruin a morning."
    },
    {
     "es": "En menos de diez minutos la rueda estaba reparada y la conversación, que había empezado por necesidad, ya parecía de viejos amigos.",
     "en": "In less than ten minutes the tire was repaired and the conversation, which had begun out of necessity, already felt like one between old friends."
    },
    {
     "es": "Tomás insistió en invitarlo a café el sábado, aunque el vecino aseguró que no hacía falta.",
     "en": "Tomás insisted on inviting him for coffee on Saturday, although the neighbor assured him it was not necessary."
    },
    {
     "es": "Llegó a la oficina puntualmente, con las manos un poco sucias y el ánimo sorprendentemente bueno.",
     "en": "He arrived at the office on time, with slightly dirty hands and a surprisingly good mood."
    },
    {
     "es": "Desde entonces lleva herramientas en la mochila, no tanto por la bicicleta como por si algún día le toca ser el vecino que ayuda.",
     "en": "Since then he carries tools in his backpack, not so much for the bicycle as in case one day it is his turn to be the neighbor who helps."
    }
   ]
  }
 },
 {
  "id": "carta-abuela",
  "hook": "Tu abuela vive lejos. ¿Qué le escribes en una carta?",
  "title": "Una carta para la abuela",
  "place": "Pueblo",
  "hue": 330,
  "about": "Ana escribe una carta a mano para su abuela y la lleva al correo.",
  "questions": [
   {
    "q": "¿Para quién escribe Ana?",
    "a": "Para su abuela."
   },
   {
    "byLevel": {
     "A1": {"q": "¿Dónde vive la abuela?", "a": "En un pueblo lejos de la ciudad."},
     "A2": {"q": "¿Dónde vive la abuela?", "a": "En un pueblo pequeño, a tres horas de la ciudad."},
     "B1": {"q": "¿Qué dibuja Ana al final de la página?", "a": "Una flor."}
    }
   },
   {
    "byLevel": {
     "A1": {"q": "¿Qué compra Ana en la oficina de correos?", "a": "Un sello bonito."},
     "A2": {"q": "¿Qué compra Ana en la oficina de correos?", "a": "Un sello con un faro."},
     "B1": {"q": "¿Qué sello elige el empleado para Ana?", "a": "El sello más bonito que tiene, uno con un faro."}
    }
   },
   {
    "byLevel": {
     "A1": {"q": "¿Qué hace la abuela al final?", "a": "Lee la carta y sonríe."},
     "A2": {"q": "¿Qué hace la abuela al final?", "a": "Lee la carta dos veces y la guarda junto a su cama."},
     "B1": {"q": "¿Qué hace la abuela al final?", "a": "Lee la carta en voz alta en la cocina y esa misma tarde se pone a responder."}
    }
   }
  ],
  "glossary": [
   {
    "es": "carta",
    "en": "letter"
   },
   {
    "es": "sobre",
    "en": "envelope"
   },
   {
    "es": "sello",
    "en": "stamp"
   },
   {
    "es": "buzón",
    "en": "mailbox"
   },
   {
    "es": "pueblo",
    "en": "village"
   },
   {
    "es": "bolígrafo",
    "en": "pen"
   },
   {
    "es": "faro",
    "en": "lighthouse"
   },
   {
    "es": "dirección",
    "en": "address"
   }
  ],
  "levels": {
   "A1": [
    {
     "es": "Ana escribe una carta para su abuela.",
     "en": "Ana writes a letter for her grandmother."
    },
    {
     "es": "La abuela vive en un pueblo lejos de la ciudad.",
     "en": "Her grandmother lives in a village far from the city."
    },
    {
     "es": "Ana escribe con un bolígrafo azul.",
     "en": "Ana writes with a blue pen."
    },
    {
     "es": "Cuenta cosas de su escuela.",
     "en": "She tells things about her school."
    },
    {
     "es": "Pone la carta en un sobre blanco.",
     "en": "She puts the letter in a white envelope."
    },
    {
     "es": "Va a la oficina de correos.",
     "en": "She goes to the post office."
    },
    {
     "es": "Compra un sello bonito.",
     "en": "She buys a pretty stamp."
    },
    {
     "es": "El empleado sonríe y toma la carta.",
     "en": "The clerk smiles and takes the letter."
    },
    {
     "es": "La carta viaja tres días.",
     "en": "The letter travels for three days."
    },
    {
     "es": "La abuela lee la carta y sonríe.",
     "en": "Her grandmother reads the letter and smiles."
    }
   ],
   "A2": [
    {
     "es": "El domingo pasado, Ana decidió escribirle una carta a su abuela en vez de llamarla.",
     "en": "Last Sunday, Ana decided to write her grandmother a letter instead of calling her."
    },
    {
     "es": "Su abuela vivía en un pueblo pequeño, a tres horas de la ciudad.",
     "en": "Her grandmother lived in a small village, three hours from the city."
    },
    {
     "es": "Ana le contó cómo era su escuela nueva y quiénes eran sus amigas.",
     "en": "Ana told her what her new school was like and who her friends were."
    },
    {
     "es": "También dibujó una flor al final de la página, como hacía de niña.",
     "en": "She also drew a flower at the end of the page, as she used to do as a child."
    },
    {
     "es": "Después metió la carta en un sobre y escribió la dirección con cuidado.",
     "en": "Then she put the letter in an envelope and wrote the address carefully."
    },
    {
     "es": "En la oficina de correos, el empleado le vendió un sello con un faro.",
     "en": "At the post office, the clerk sold her a stamp with a lighthouse on it."
    },
    {
     "es": "«Llegará el miércoles», le dijo mientras guardaba el sobre.",
     "en": "“It will arrive on Wednesday,” he told her as he put the envelope away."
    },
    {
     "es": "Ana volvió a casa pensando en la sorpresa de su abuela.",
     "en": "Ana went home thinking about her grandmother's surprise."
    },
    {
     "es": "El miércoles, la abuela encontró la carta en su buzón.",
     "en": "On Wednesday, her grandmother found the letter in her mailbox."
    },
    {
     "es": "La leyó dos veces y la guardó junto a su cama.",
     "en": "She read it twice and kept it beside her bed."
    }
   ],
   "B1": [
    {
     "es": "Aunque Ana hablaba con su abuela casi todos los domingos, aquel día sintió que una llamada no era suficiente.",
     "en": "Although Ana spoke with her grandmother almost every Sunday, that day she felt that a phone call was not enough."
    },
    {
     "es": "Quería que su abuela pudiera guardar sus palabras, releerlas cuando quisiera y tocar el papel que ella había tocado.",
     "en": "She wanted her grandmother to be able to keep her words, reread them whenever she wished, and touch the paper she had touched."
    },
    {
     "es": "Le escribió sobre la escuela nueva, sobre la amiga que le prestaba los apuntes y sobre el miedo que ya casi no sentía.",
     "en": "She wrote to her about the new school, about the friend who lent her notes, and about the fear she hardly felt anymore."
    },
    {
     "es": "Al final de la página dibujó una flor, tal como hacía cuando era niña y apenas sabía escribir su nombre.",
     "en": "At the end of the page she drew a flower, just as she used to when she was a child and barely knew how to write her name."
    },
    {
     "es": "Escribió la dirección despacio, con la letra más clara que pudo, porque no quería que la carta se perdiera por un descuido.",
     "en": "She wrote the address slowly, in the clearest handwriting she could, because she did not want the letter to get lost through carelessness."
    },
    {
     "es": "En correos, el empleado, al ver el sobre, le preguntó si era para alguien especial.",
     "en": "At the post office, the clerk, seeing the envelope, asked her if it was for someone special."
    },
    {
     "es": "«Para mi abuela», respondió Ana, y él eligió el sello más bonito que tenía, uno con un faro.",
     "en": "“For my grandmother,” Ana replied, and he chose the prettiest stamp he had, one with a lighthouse."
    },
    {
     "es": "Durante tres días, Ana imaginó el viaje de la carta por carreteras que nunca había visto.",
     "en": "For three days, Ana imagined the letter's journey along roads she had never seen."
    },
    {
     "es": "Cuando por fin llegó, su abuela la leyó en voz alta en la cocina, como si Ana estuviera sentada frente a ella.",
     "en": "When it finally arrived, her grandmother read it aloud in the kitchen, as if Ana were sitting in front of her."
    },
    {
     "es": "Esa misma tarde, la abuela sacó papel y bolígrafo: era su turno de responder.",
     "en": "That same afternoon, her grandmother took out paper and a pen: it was her turn to reply."
    }
   ]
  }
 },
 {
  "id": "partido-domingo",
  "hook": "Llueve antes de un partido de fútbol. ¿Juegas o esperas?",
  "title": "El partido del domingo",
  "place": "Cancha del barrio",
  "hue": 95,
  "about": "Un partido de fútbol bajo la lluvia se decide en el último minuto.",
  "questions": [
   {
    "q": "¿Cómo está el tiempo durante el partido?",
    "a": "Llueve un poco."
   },
   {
    "q": "¿Qué equipo va ganando al principio?",
    "a": "El equipo rojo."
   },
   {
    "q": "¿Quién marca el gol del empate?",
    "a": "Marcos."
   },
   {
    "q": "¿Cómo termina el partido?",
    "a": "Empatado; comparten naranjas."
   }
  ],
  "glossary": [
   {
    "es": "partido",
    "en": "match/game"
   },
   {
    "es": "cancha",
    "en": "field/court"
   },
   {
    "es": "portero",
    "en": "goalkeeper"
   },
   {
    "es": "portería",
    "en": "goal (frame)"
   },
   {
    "es": "empatado",
    "en": "tied/drawn"
   },
   {
    "es": "barro",
    "en": "mud"
   },
   {
    "es": "revancha",
    "en": "rematch"
   },
   {
    "es": "gritar",
    "en": "to shout"
   }
  ],
  "levels": {
   "A1": [
    {
     "es": "Hoy hay un partido en el barrio.",
     "en": "Today there is a match in the neighborhood."
    },
    {
     "es": "Los niños juegan al fútbol.",
     "en": "The children play soccer."
    },
    {
     "es": "El cielo está gris y llueve un poco.",
     "en": "The sky is gray and it is raining a little."
    },
    {
     "es": "El equipo rojo va ganando.",
     "en": "The red team is winning."
    },
    {
     "es": "El equipo azul corre mucho.",
     "en": "The blue team runs a lot."
    },
    {
     "es": "Marcos tiene la pelota.",
     "en": "Marcos has the ball."
    },
    {
     "es": "Marcos patea fuerte.",
     "en": "Marcos kicks hard."
    },
    {
     "es": "¡Gol! El partido está empatado.",
     "en": "Goal! The match is tied."
    },
    {
     "es": "Todos gritan de alegría.",
     "en": "Everyone shouts with joy."
    },
    {
     "es": "Después comen naranjas juntos.",
     "en": "Afterwards they eat oranges together."
    }
   ],
   "A2": [
    {
     "es": "El domingo pasado, los niños del barrio jugaron un partido en la cancha de tierra.",
     "en": "Last Sunday, the neighborhood children played a match on the dirt field."
    },
    {
     "es": "Aunque llovía un poco, nadie quiso quedarse en casa.",
     "en": "Although it was raining a little, nobody wanted to stay home."
    },
    {
     "es": "El equipo rojo marcó el primer gol en los primeros minutos.",
     "en": "The red team scored the first goal in the first minutes."
    },
    {
     "es": "El equipo azul corrió y corrió, pero la pelota no entraba.",
     "en": "The blue team ran and ran, but the ball would not go in."
    },
    {
     "es": "Casi al final, Marcos recibió un pase cerca del área.",
     "en": "Near the end, Marcos received a pass close to the box."
    },
    {
     "es": "Respiró, miró la portería y pateó con todas sus fuerzas.",
     "en": "He breathed, looked at the goal, and kicked with all his strength."
    },
    {
     "es": "La pelota entró justo por la esquina.",
     "en": "The ball went in right in the corner."
    },
    {
     "es": "Todos gritaron, incluso los del equipo rojo.",
     "en": "Everyone shouted, even those on the red team."
    },
    {
     "es": "El partido terminó empatado, uno a uno.",
     "en": "The match ended tied, one to one."
    },
    {
     "es": "Después, compartieron naranjas bajo un árbol grande.",
     "en": "Afterwards, they shared oranges under a big tree."
    }
   ],
   "B1": [
    {
     "es": "La cancha de tierra del barrio no tenía gradas ni líneas pintadas, pero los domingos se llenaba como si fuera un estadio.",
     "en": "The neighborhood dirt field had no stands or painted lines, but on Sundays it filled up as if it were a stadium."
    },
    {
     "es": "Aquel día, a pesar de la lluvia fina que caía desde temprano, ningún jugador faltó a la cita.",
     "en": "That day, despite the fine rain that had been falling since early morning, not a single player missed the appointment."
    },
    {
     "es": "El equipo rojo se adelantó enseguida gracias a un disparo que sorprendió a todos, incluido al portero.",
     "en": "The red team took the lead right away thanks to a shot that surprised everyone, including the goalkeeper."
    },
    {
     "es": "El equipo azul dominó el resto del partido, aunque cada ataque terminaba en las manos del portero o fuera de la portería.",
     "en": "The blue team dominated the rest of the match, although every attack ended in the goalkeeper's hands or wide of the goal."
    },
    {
     "es": "Cuando ya casi nadie creía en el empate, Marcos recibió un pase que parecía demasiado largo.",
     "en": "When almost nobody believed in the equalizer anymore, Marcos received a pass that seemed too long."
    },
    {
     "es": "Corrió tras la pelota resbalando en el barro y, sin pensarlo demasiado, pateó desde fuera del área.",
     "en": "He ran after the ball, slipping in the mud, and, without thinking too much, shot from outside the box."
    },
    {
     "es": "La pelota describió una curva perfecta y entró por la esquina, donde ningún portero habría llegado.",
     "en": "The ball traced a perfect curve and went in at the corner, where no goalkeeper would have reached."
    },
    {
     "es": "El grito fue tan grande que hasta los vecinos que miraban desde las ventanas aplaudieron.",
     "en": "The shout was so loud that even the neighbors watching from their windows applauded."
    },
    {
     "es": "El empate supo a victoria para unos y a lección para otros, pero nadie se fue enojado.",
     "en": "The draw tasted like victory to some and like a lesson to others, but nobody left angry."
    },
    {
     "es": "Bajo el árbol grande, compartiendo naranjas, acordaron la revancha para el domingo siguiente, lloviera o no.",
     "en": "Under the big tree, sharing oranges, they agreed on the rematch for the following Sunday, rain or shine."
    }
   ]
  }
 },
 {
  "id": "biblioteca-gato",
  "hook": "No encuentras un libro. ¿Dónde lo buscas primero?",
  "title": "El gato de la biblioteca",
  "place": "Biblioteca",
  "hue": 265,
  "about": "Un gato duerme entre los libros y ayuda a encontrar uno perdido.",
  "questions": [
   {
    "q": "¿Cómo se llama el gato?",
    "a": "Simón."
   },
   {
    "q": "¿Qué busca la niña?",
    "a": "Un libro de animales."
   },
   {
    "q": "¿Dónde se sienta Simón?",
    "a": "Junto a un estante bajo, donde está el libro."
   },
   {
    "byLevel": {
     "A1": {"q": "¿Qué hace la niña después?", "a": "Lee con Simón a su lado."},
     "A2": {"q": "¿Qué hace la niña después?", "a": "Lee toda la tarde con Simón dormido a su lado."},
     "B1": {"q": "¿Qué hacen todos ahora cuando se pierde un libro en la biblioteca?", "a": "Miran primero dónde duerme el gato."}
    }
   }
  ],
  "glossary": [
   {
    "es": "biblioteca",
    "en": "library"
   },
   {
    "es": "estante",
    "en": "shelf"
   },
   {
    "es": "bibliotecaria",
    "en": "librarian"
   },
   {
    "es": "tarea",
    "en": "homework"
   },
   {
    "es": "caja",
    "en": "box"
   },
   {
    "es": "tranquila",
    "en": "quiet/calm"
   },
   {
    "es": "escondido",
    "en": "hidden"
   },
   {
    "es": "mobiliario",
    "en": "furniture"
   }
  ],
  "levels": {
   "A1": [
    {
     "es": "La biblioteca es tranquila y grande.",
     "en": "The library is quiet and big."
    },
    {
     "es": "Un gato naranja duerme entre los libros.",
     "en": "An orange cat sleeps among the books."
    },
    {
     "es": "El gato se llama Simón.",
     "en": "The cat is called Simón."
    },
    {
     "es": "Una niña busca un libro de animales.",
     "en": "A girl is looking for a book about animals."
    },
    {
     "es": "No encuentra el libro.",
     "en": "She cannot find the book."
    },
    {
     "es": "Simón abre los ojos.",
     "en": "Simón opens his eyes."
    },
    {
     "es": "El gato camina entre las mesas.",
     "en": "The cat walks between the tables."
    },
    {
     "es": "Se sienta cerca de un estante bajo.",
     "en": "He sits near a low shelf."
    },
    {
     "es": "¡El libro está allí!",
     "en": "The book is there!"
    },
    {
     "es": "La niña lee con Simón a su lado.",
     "en": "The girl reads with Simón beside her."
    }
   ],
   "A2": [
    {
     "es": "En la biblioteca del barrio vivía un gato naranja llamado Simón.",
     "en": "In the neighborhood library there lived an orange cat called Simón."
    },
    {
     "es": "Simón dormía casi siempre entre los libros de historia.",
     "en": "Simón almost always slept among the history books."
    },
    {
     "es": "Una tarde, una niña llegó buscando un libro de animales para su tarea.",
     "en": "One afternoon, a girl arrived looking for a book about animals for her homework."
    },
    {
     "es": "Buscó en el estante correcto, pero el libro no estaba.",
     "en": "She looked on the right shelf, but the book was not there."
    },
    {
     "es": "La bibliotecaria revisó la computadora y dijo que el libro estaba en la sala.",
     "en": "The librarian checked the computer and said the book was in the room."
    },
    {
     "es": "En ese momento, Simón se despertó y caminó entre las mesas.",
     "en": "At that moment, Simón woke up and walked between the tables."
    },
    {
     "es": "Se sentó frente a un estante bajo y miró a la niña.",
     "en": "He sat in front of a low shelf and looked at the girl."
    },
    {
     "es": "Detrás de unas cajas, la niña encontró el libro perdido.",
     "en": "Behind some boxes, the girl found the lost book."
    },
    {
     "es": "Alguien lo había dejado allí por error.",
     "en": "Someone had left it there by mistake."
    },
    {
     "es": "La niña leyó toda la tarde con Simón dormido a su lado.",
     "en": "The girl read all afternoon with Simón asleep beside her."
    }
   ],
   "B1": [
    {
     "es": "Nadie sabía exactamente cuándo había llegado Simón a la biblioteca, pero todos coincidían en que ya formaba parte del mobiliario.",
     "en": "Nobody knew exactly when Simón had arrived at the library, but everyone agreed he was already part of the furniture."
    },
    {
     "es": "Dormía entre los libros de historia, quizá porque eran los más gruesos y, por tanto, los más cómodos.",
     "en": "He slept among the history books, perhaps because they were the thickest and therefore the most comfortable."
    },
    {
     "es": "Aquella tarde, una niña entró con la prisa de quien tiene una tarea para el día siguiente.",
     "en": "That afternoon, a girl came in with the hurry of someone who has homework due the next day."
    },
    {
     "es": "Buscaba un libro de animales que, según la computadora, estaba en la sala, aunque en el estante no aparecía por ninguna parte.",
     "en": "She was looking for a book about animals that, according to the computer, was in the room, although it was nowhere to be seen on the shelf."
    },
    {
     "es": "La bibliotecaria, acostumbrada a estos misterios, le sugirió que revisara las mesas cercanas.",
     "en": "The librarian, used to these mysteries, suggested she check the nearby tables."
    },
    {
     "es": "Fue entonces cuando Simón, que parecía dormir profundamente, se levantó y cruzó la sala con paso decidido.",
     "en": "It was then that Simón, who seemed to be sleeping deeply, got up and crossed the room with a determined step."
    },
    {
     "es": "Se sentó frente a un estante bajo, junto a unas cajas que nadie había movido en semanas, y esperó.",
     "en": "He sat in front of a low shelf, next to some boxes nobody had moved in weeks, and waited."
    },
    {
     "es": "La niña, intrigada, se acercó y descubrió el libro escondido detrás de las cajas.",
     "en": "The girl, intrigued, came closer and discovered the book hidden behind the boxes."
    },
    {
     "es": "Alguien lo había dejado allí por error, o quizá Simón lo había estado guardando para ella.",
     "en": "Someone had left it there by mistake, or perhaps Simón had been keeping it for her."
    },
    {
     "es": "Desde ese día, cuando un libro se pierde en la biblioteca, todos miran primero dónde duerme el gato.",
     "en": "Since that day, when a book gets lost in the library, everyone first looks at where the cat is sleeping."
    }
   ]
  }
 }
];

/* Ten-chapter graded novel — original, written for this app. One
   continuous plot; each chapter the same beats at A1/A2/B1, Spanish
   first, questions, glossary, English as a check after reading.
   No text from any published book or app. */
var ANF_NOVEL = {
 "id": "cuaderno-abuela-rosa",
 "title": "El cuaderno de la abuela Rosa",
 "place": "La costa",
 "hue": 205,
 "about": "Ana encuentra el cuaderno de recetas de su abuela Rosa, sigue una dirección hasta la costa y cocina su camino de vuelta a la familia.",
 "chapters": [
  {
   "about": "Ana encuentra el cuaderno de recetas de su abuela Rosa y decide viajar a la costa.",
   "glossary": [
    {
     "en": "wardrobe",
     "es": "armario"
    },
    {
     "en": "box",
     "es": "caja"
    },
    {
     "en": "wood",
     "es": "madera"
    },
    {
     "en": "notebook",
     "es": "cuaderno"
    },
    {
     "en": "ribbon",
     "es": "cinta"
    },
    {
     "en": "address",
     "es": "dirección"
    },
    {
     "en": "coast",
     "es": "costa"
    },
    {
     "en": "bag",
     "es": "bolsa"
    }
   ],
   "id": "cap-1",
   "levels": {
    "A1": [
     {
      "en": "Ana helps her mother on Saturday.",
      "es": "Ana ayuda a su madre el sábado."
     },
     {
      "en": "In the wardrobe there is a wooden box.",
      "es": "En el armario hay una caja de madera."
     },
     {
      "en": "There is a notebook and a blue ribbon.",
      "es": "Hay un cuaderno y una cinta azul."
     },
     {
      "en": "It is her grandmother Rosa's handwriting.",
      "es": "Es la letra de su abuela Rosa."
     },
     {
      "en": "There are recipes and notes on every page.",
      "es": "Hay recetas y notas en cada página."
     },
     {
      "en": "One page has an address by the sea.",
      "es": "Una página tiene una dirección junto al mar."
     },
     {
      "en": "Her mother talks about Rosa's Sundays.",
      "es": "Su madre habla de los domingos de Rosa."
     },
     {
      "en": "Ana decides to go to the coast.",
      "es": "Ana decide ir a la costa."
     },
     {
      "en": "She packs her bag.",
      "es": "Prepara su bolsa."
     },
     {
      "en": "She puts the notebook in the bag.",
      "es": "Pone el cuaderno en la bolsa."
     }
    ],
    "A2": [
     {
      "en": "On Saturday, Ana helped her mother because the house was dirty.",
      "es": "El sábado, Ana ayudó a su madre porque la casa estaba sucia."
     },
     {
      "en": "When she opened the wardrobe, she found an old wooden box in a corner.",
      "es": "Cuando abrió el armario, encontró una caja vieja de madera en un rincón."
     },
     {
      "en": "Inside the box there was a notebook and a very pretty blue ribbon.",
      "es": "Dentro de la caja había un cuaderno y una cinta azul muy bonita."
     },
     {
      "en": "Ana recognized her grandmother Rosa's handwriting and felt very happy.",
      "es": "Ana reconoció la letra de su abuela Rosa y se puso muy contenta."
     },
     {
      "en": "In the notebook there were food recipes and short notes for the family.",
      "es": "En el cuaderno había recetas de comida y notas cortas para la familia."
     },
     {
      "en": "Then she saw an empty page with only an address by the sea.",
      "es": "Después vio una página vacía con solo una dirección junto al mar."
     },
     {
      "en": "Her mother remembered that Rosa cooked for everyone on Sundays at home.",
      "es": "Su madre recordó que Rosa cocinaba para todos, los domingos, en casa."
     },
     {
      "en": "Then Ana decided to travel to the coast to see that mysterious place.",
      "es": "Entonces Ana decidió viajar a la costa para conocer ese lugar misterioso."
     },
     {
      "en": "That night she packed her bag with clothes and things for the trip.",
      "es": "Esa noche preparó su bolsa con ropa y cosas para el viaje."
     },
     {
      "en": "Before going to sleep, she put Rosa's notebook inside her bag.",
      "es": "Antes de dormir, puso el cuaderno de Rosa dentro de su bolsa."
     }
    ],
    "B1": [
     {
      "en": "On Saturday, Ana was helping her mother clean the house, although she preferred to go out for a quiet walk.",
      "es": "El sábado, Ana ayudaba a su madre a limpiar la casa, aunque prefería salir a caminar tranquila."
     },
     {
      "en": "While she was tidying the wardrobe, she discovered a wooden box that seemed to have been hidden in a corner for many years.",
      "es": "Mientras ordenaba el armario, descubrió una caja de madera que parecía llevar muchos años escondida en un rincón."
     },
     {
      "en": "When she opened it carefully, she found an old notebook tied with a blue ribbon that still kept a very bright color.",
      "es": "Al abrirla con cuidado, encontró un cuaderno viejo atado con una cinta azul que todavía conservaba un color muy vivo."
     },
     {
      "en": "As soon as she saw the first page, she recognized the round handwriting of her grandmother Rosa, who had died three years earlier.",
      "es": "En cuanto vio la primera página, reconoció la letra redonda de su abuela Rosa, que había muerto hacía tres años."
     },
     {
      "en": "The notebook was full of handwritten recipes and brief notes that Rosa left for whoever cooked afterwards.",
      "es": "El cuaderno estaba lleno de recetas escritas a mano y de notas breves que Rosa dejaba para quien cocinara después."
     },
     {
      "en": "However, one page was almost empty, except for an address by the sea that Ana did not know at all.",
      "es": "Sin embargo, una página estaba casi vacía, salvo por una dirección junto al mar que Ana no conocía de nada."
     },
     {
      "en": "Her mother, while looking at the notebook, remembered the Sundays when Rosa cooked for the whole family without any hurry.",
      "es": "Su madre, mientras miraba el cuaderno, recordó los domingos en que Rosa cocinaba para toda la familia sin prisa alguna."
     },
     {
      "en": "Although she did not know what she would find, Ana decided to travel to the coast to look for the house at that address.",
      "es": "Aunque no sabía qué iba a encontrar, Ana decidió viajar a la costa para buscar la casa de aquella dirección."
     },
     {
      "en": "That same afternoon she packed her bag with comfortable clothes, a light coat, and everything she needed to spend a few days away.",
      "es": "Esa misma tarde preparó su bolsa con ropa cómoda, un abrigo ligero y todo lo necesario para pasar unos días fuera."
     },
     {
      "en": "Before closing the bag, she tucked the notebook among her clothes so that it would not be damaged during the bus trip.",
      "es": "Antes de cerrar la bolsa, guardó el cuaderno entre su ropa para que no se dañara durante el viaje en autobús."
     }
    ]
   },
   "questions": [
    {
     "a": "Una caja de madera.",
     "q": "¿Qué encuentra Ana en el armario?"
    },
    {
     "a": "De su abuela Rosa.",
     "q": "¿De quién es el cuaderno?"
    },
    {
     "a": "Una dirección junto al mar.",
     "q": "¿Qué tiene una página del cuaderno?"
    },
    {
     "a": "A la costa.",
     "q": "¿Adónde decide ir Ana?"
    }
   ],
   "title": "Capítulo 1 · La caja en el armario"
  },
  {
   "about": "Una foto antigua de Rosa joven lleva a Ana a buscar a Carmen junto al mar.",
   "glossary": [
    {
     "en": "photo",
     "es": "foto"
    },
    {
     "en": "boat",
     "es": "barco"
    },
    {
     "en": "date",
     "es": "fecha"
    },
    {
     "en": "man",
     "es": "hombre"
    },
    {
     "en": "uncle",
     "es": "tío"
    },
    {
     "en": "near",
     "es": "cerca"
    },
    {
     "en": "ticket",
     "es": "boleto"
    },
    {
     "en": "soup",
     "es": "sopa"
    }
   ],
   "id": "cap-2",
   "levels": {
    "A1": [
     {
      "en": "A photo falls from the notebook.",
      "es": "Una foto cae del cuaderno."
     },
     {
      "en": "Young Rosa is with a man next to a boat.",
      "es": "La joven Rosa está con un hombre junto a un barco."
     },
     {
      "en": "On the back there is a date: 1972.",
      "es": "Detrás hay una fecha: 1972."
     },
     {
      "en": "Her mother does not know the man.",
      "es": "Su madre no conoce al hombre."
     },
     {
      "en": "Ana calls her uncle Tomás.",
      "es": "Ana llama a su tío Tomás."
     },
     {
      "en": "Tomás laughs and says: ask Carmen.",
      "es": "Tomás ríe y dice: «Pregunta a Carmen»."
     },
     {
      "en": "Carmen lives near the address.",
      "es": "Carmen vive cerca de la dirección."
     },
     {
      "en": "Ana buys a bus ticket.",
      "es": "Ana compra un boleto de autobús."
     },
     {
      "en": "At night she reads a soup recipe.",
      "es": "De noche lee una receta de sopa."
     },
     {
      "en": "Ana dreams of the sea.",
      "es": "Ana sueña con el mar."
     }
    ],
    "A2": [
     {
      "en": "When Ana opened the notebook, an old photo suddenly fell to the floor.",
      "es": "Cuando Ana abrió el cuaderno, una foto antigua cayó al suelo de repente."
     },
     {
      "en": "In the photo, young Rosa was next to a man and a boat.",
      "es": "En la foto, la joven Rosa estaba junto a un hombre y un barco."
     },
     {
      "en": "On the back of the photo there was a handwritten date: the year 1972.",
      "es": "Detrás de la foto había una fecha escrita a mano: el año 1972."
     },
     {
      "en": "Her mother looked at the photo, but she did not know the man.",
      "es": "Su madre miró la foto, pero no conocía al hombre."
     },
     {
      "en": "Then Ana phoned her uncle Tomás to ask him.",
      "es": "Entonces Ana llamó por teléfono a su tío Tomás para preguntarle."
     },
     {
      "en": "Tomás burst out laughing and told her to ask Carmen.",
      "es": "Tomás se echó a reír y le dijo que preguntara a Carmen."
     },
     {
      "en": "Carmen lived near the address that Ana found in the notebook.",
      "es": "Carmen vivía cerca de la dirección que Ana encontró en el cuaderno."
     },
     {
      "en": "After the call, Ana bought a bus ticket to the coast.",
      "es": "Después de hablar, Ana compró un boleto de autobús para la costa."
     },
     {
      "en": "That night, before going to sleep, she read the recipe for a vegetable soup.",
      "es": "Esa noche, antes de dormir, leyó la receta de una sopa de verduras."
     },
     {
      "en": "When she finally fell asleep, Ana dreamed of the sea and of boats.",
      "es": "Cuando por fin se durmió, Ana soñó con el mar y con barcos."
     }
    ],
    "B1": [
     {
      "en": "While Ana was leafing through the notebook in the kitchen, an old photo slipped from between the pages and fell softly to the floor.",
      "es": "Mientras Ana hojeaba el cuaderno en la cocina, una foto antigua se deslizó entre las páginas y cayó suavemente al suelo."
     },
     {
      "en": "In the picture, a very young Rosa was smiling next to an unknown man, with a fishing boat behind them.",
      "es": "En la imagen, una Rosa muy joven sonreía junto a un hombre desconocido, con un barco de pesca detrás de ellos."
     },
     {
      "en": "When she turned it over, Ana discovered that someone had written a date by hand on the back: the year 1972.",
      "es": "Al darle la vuelta, Ana descubrió que alguien había escrito una fecha a mano en el reverso: el año 1972."
     },
     {
      "en": "Although her mother looked at the photo for a good while, she could not say who that man with the calm smile was.",
      "es": "Aunque su madre miró la foto durante un buen rato, no supo decir quién era aquel hombre de sonrisa tranquila."
     },
     {
      "en": "Without wasting time, Ana phoned her uncle Tomás so that he would tell her what he knew about the man.",
      "es": "Sin perder tiempo, Ana llamó por teléfono a su tío Tomás para que le contara lo que supiera del hombre."
     },
     {
      "en": "Tomás burst out laughing when he heard the question and advised her to speak directly with a certain Carmen.",
      "es": "Tomás se echó a reír al escuchar la pregunta y le aconsejó que hablara directamente con una tal Carmen."
     },
     {
      "en": "According to her uncle, Carmen still lived very close to the address written on the almost empty page of the notebook.",
      "es": "Según su tío, Carmen todavía vivía muy cerca de la dirección que aparecía escrita en la página casi vacía del cuaderno."
     },
     {
      "en": "That same afternoon, Ana bought a bus ticket to the coast without her mother trying to stop her at any point.",
      "es": "Esa misma tarde, Ana compró un boleto de autobús para la costa sin que su madre intentara detenerla en ningún momento."
     },
     {
      "en": "At night, already in bed, she carefully read the recipe for the vegetable soup that Rosa always made.",
      "es": "Por la noche, ya en la cama, leyó con atención la receta de la sopa de verduras que Rosa preparaba siempre."
     },
     {
      "en": "When she finally fell asleep, she dreamed of the sea, of distant boats, and of a young Rosa who was laughing.",
      "es": "Cuando por fin se quedó dormida, soñó con el mar, con barcos lejanos y con una Rosa joven que reía."
     }
    ]
   },
   "questions": [
    {
     "a": "Una foto.",
     "q": "¿Qué cae del cuaderno?"
    },
    {
     "a": "1972.",
     "q": "¿Qué fecha hay detrás de la foto?"
    },
    {
     "a": "A su tío Tomás.",
     "q": "¿A quién llama Ana?"
    },
    {
     "a": "Un boleto de autobús.",
     "q": "¿Qué compra Ana?"
    }
   ],
   "title": "Capítulo 2 · Una foto antigua"
  },
  {
   "about": "Ana compra los ingredientes de la sopa de Rosa y descubre que todavía falta algo.",
   "glossary": [
    {
     "en": "market",
     "es": "mercado"
    },
    {
     "en": "list",
     "es": "lista"
    },
    {
     "en": "tomatoes",
     "es": "tomates"
    },
    {
     "en": "garlic",
     "es": "ajo"
    },
    {
     "en": "vegetables",
     "es": "verduras"
    },
    {
     "en": "vendor",
     "es": "vendedor"
    },
    {
     "en": "parsley",
     "es": "perejil"
    },
    {
     "en": "to rain",
     "es": "llover"
    }
   ],
   "id": "cap-3",
   "levels": {
    "A1": [
     {
      "en": "Ana goes to the market with a list.",
      "es": "Ana va al mercado con una lista."
     },
     {
      "en": "She buys tomatoes, garlic, bread, and vegetables.",
      "es": "Compra tomates, ajo, pan y verduras."
     },
     {
      "en": "An old vendor remembers Rosa.",
      "es": "Un vendedor viejo recuerda a Rosa."
     },
     {
      "en": "He gives Ana free parsley.",
      "es": "Le da perejil gratis a Ana."
     },
     {
      "en": "Ana writes a note in the notebook.",
      "es": "Ana escribe una nota en el cuaderno."
     },
     {
      "en": "Suddenly it starts to rain.",
      "es": "De pronto empieza a llover."
     },
     {
      "en": "Ana runs home.",
      "es": "Ana corre a casa."
     },
     {
      "en": "Her mother tastes the soup.",
      "es": "Su madre prueba la sopa."
     },
     {
      "en": "It is good, but something is missing.",
      "es": "Está buena, pero falta algo."
     },
     {
      "en": "Ana smiles: tomorrow is the trip.",
      "es": "Ana sonríe: mañana es el viaje."
     }
    ],
    "A2": [
     {
      "en": "On Saturday Ana went to the market with a list from the recipe.",
      "es": "El sábado Ana fue al mercado con una lista de la receta."
     },
     {
      "en": "She bought tomatoes, garlic, bread, and fresh vegetables to make Rosa's soup.",
      "es": "Compró tomates, ajo, pan y verduras frescas para preparar la sopa de Rosa."
     },
     {
      "en": "An old vendor remembered Rosa when Ana said her name.",
      "es": "Un vendedor viejo recordó a Rosa cuando Ana dijo su nombre."
     },
     {
      "en": "Then he gave her a bunch of parsley for free and wished her luck.",
      "es": "Entonces le dio un ramo de perejil gratis y le deseó suerte."
     },
     {
      "en": "Ana wrote a short note in the notebook to remember that lovely moment.",
      "es": "Ana escribió una nota corta en el cuaderno para recordar ese momento bonito."
     },
     {
      "en": "When she left the market, it started to rain hard over the neighborhood streets.",
      "es": "Cuando salió del mercado, empezó a llover fuerte sobre las calles del barrio."
     },
     {
      "en": "Ana ran home with the bags because she did not want to get any wetter.",
      "es": "Ana corrió a casa con las bolsas porque no quería mojarse más."
     },
     {
      "en": "At home she made the soup and her mother tasted it carefully.",
      "es": "En casa preparó la sopa y su madre la probó con cuidado."
     },
     {
      "en": "The soup was good, but her mother said that something important was still missing.",
      "es": "La sopa estaba buena, pero su madre dijo que todavía faltaba algo importante."
     },
     {
      "en": "Ana smiled because the next day her trip to the coast began.",
      "es": "Ana sonrió porque al día siguiente empezaba su viaje a la costa."
     }
    ],
    "B1": [
     {
      "en": "On Saturday, before setting out on the trip, Ana went to the market with the list she had copied from the recipe.",
      "es": "El sábado, antes de emprender el viaje, Ana fue al mercado con la lista que había copiado de la receta."
     },
     {
      "en": "She bought ripe tomatoes, garlic, crusty bread, and the vegetables she needed to make the soup just as Rosa used to make it.",
      "es": "Compró tomates maduros, ajo, pan crujiente y las verduras que necesitaba para preparar la sopa tal como la hacía Rosa."
     },
     {
      "en": "An elderly vendor, who heard Rosa's name, told her that he remembered her very well from those distant years.",
      "es": "Un vendedor ya mayor, que escuchó el nombre de Rosa, le contó que la recordaba muy bien de aquellos años lejanos."
     },
     {
      "en": "Before Ana could pay him for everything, the man gave her a bunch of fresh parsley and wished her lots of luck.",
      "es": "Antes de que Ana pudiera pagarle todo, el hombre le regaló un ramo de perejil fresco y le deseó mucha suerte."
     },
     {
      "en": "So as not to forget that encounter, Ana wrote a brief note in the notebook, next to the soup recipe.",
      "es": "Para no olvidar aquel encuentro, Ana escribió una nota breve en el cuaderno, al lado de la receta de la sopa."
     },
     {
      "en": "While she was heading home with the bags full, the sky suddenly darkened and it began to rain hard.",
      "es": "Mientras volvía hacia casa con las bolsas llenas, el cielo se oscureció de pronto y empezó a llover con fuerza."
     },
     {
      "en": "Although her hands were full, Ana ran the last few streets without stopping, because she did not want the bread to get wet.",
      "es": "Aunque llevaba las manos ocupadas, Ana corrió las últimas calles sin detenerse, porque no quería que el pan se mojara."
     },
     {
      "en": "Once in the kitchen, she made the soup following each step, and her mother tasted it in silence with a small spoon.",
      "es": "Ya en la cocina, preparó la sopa siguiendo cada paso, y su madre la probó en silencio con una cuchara pequeña."
     },
     {
      "en": "The soup was good, her mother admitted, although it was missing something that neither of them could name at that moment.",
      "es": "La sopa estaba buena, reconoció su madre, aunque le faltaba algo que ninguna de las dos supo nombrar en ese momento."
     },
     {
      "en": "Ana smiled without saying anything, because she knew that the next day the trip to the coast would give her the answer.",
      "es": "Ana sonrió sin decir nada, porque sabía que al día siguiente el viaje a la costa le daría la respuesta."
     }
    ]
   },
   "questions": [
    {
     "a": "Al mercado.",
     "q": "¿Adónde va Ana con una lista?"
    },
    {
     "a": "Tomates, ajo, pan y verduras.",
     "q": "¿Qué compra Ana?"
    },
    {
     "a": "Perejil gratis.",
     "q": "¿Qué le da el vendedor a Ana?"
    },
    {
     "a": "Está buena, pero falta algo.",
     "q": "¿Cómo está la sopa?"
    }
   ],
   "title": "Capítulo 3 · El mercado del sábado"
  },
  {
   "about": "Ana viaja en autobús hacia la costa con el cuaderno de Rosa en la bolsa.",
   "glossary": [
    {
     "en": "window",
     "es": "ventana"
    },
    {
     "en": "stain",
     "es": "mancha"
    },
    {
     "en": "word",
     "es": "palabra"
    },
    {
     "en": "town",
     "es": "pueblo"
    },
    {
     "en": "driver",
     "es": "conductor"
    },
    {
     "en": "salt",
     "es": "sal"
    },
    {
     "en": "station",
     "es": "estación"
    },
    {
     "en": "port",
     "es": "puerto"
    }
   ],
   "id": "cap-4",
   "levels": {
    "A1": [
     {
      "en": "Early, Ana sits next to the window.",
      "es": "Temprano, Ana se sienta junto a la ventana."
     },
     {
      "en": "The old man beside her talks about the sea.",
      "es": "El hombre mayor a su lado habla del mar."
     },
     {
      "en": "Ana reads her notebook.",
      "es": "Ana lee su cuaderno."
     },
     {
      "en": "One recipe has a stain and a word is missing.",
      "es": "Una receta tiene una mancha y falta una palabra."
     },
     {
      "en": "The bus stops in a town; Ana has coffee.",
      "es": "El autobús para en un pueblo; Ana toma café."
     },
     {
      "en": "The driver says: the coast is near.",
      "es": "El conductor dice: «La costa está cerca»."
     },
     {
      "en": "Ana smells the salt in the air.",
      "es": "Ana huele la sal en el aire."
     },
     {
      "en": "She arrives at a small station.",
      "es": "Llega a una estación pequeña."
     },
     {
      "en": "The street is near the port.",
      "es": "La calle está cerca del puerto."
     },
     {
      "en": "She walks with her bag and her heart racing.",
      "es": "Camina con su bolsa y el corazón acelerado."
     }
    ],
    "A2": [
     {
      "en": "Ana took the bus very early and sat next to the window.",
      "es": "Ana tomó el autobús muy temprano y se sentó junto a la ventana."
     },
     {
      "en": "An old man sat beside her and talked about the sea.",
      "es": "Un hombre viejo se sentó a su lado y habló del mar."
     },
     {
      "en": "During the trip, Ana read Rosa's notebook very carefully.",
      "es": "Durante el viaje, Ana leyó el cuaderno de Rosa con mucha atención."
     },
     {
      "en": "One recipe had a big stain and an important word was missing from it.",
      "es": "Una receta tenía una mancha grande y faltaba una palabra importante en ella."
     },
     {
      "en": "Then the bus stopped in a small town and Ana had a coffee.",
      "es": "Después el autobús paró en un pueblo pequeño y Ana tomó un café."
     },
     {
      "en": "When they got back on the bus, the driver announced that the coast was already near.",
      "es": "Cuando volvieron al autobús, el conductor anunció que la costa ya estaba cerca."
     },
     {
      "en": "Then Ana smelled the salt of the sea through the open bus window.",
      "es": "Entonces Ana olió la sal del mar por la ventana abierta del autobús."
     },
     {
      "en": "At the end of the trip, the bus arrived at a small, quiet station.",
      "es": "Al final del viaje, el autobús llegó a una estación pequeña y tranquila."
     },
     {
      "en": "The address in the notebook was on a street near the old port.",
      "es": "La dirección del cuaderno estaba en una calle cerca del puerto viejo."
     },
     {
      "en": "Ana walked with her bag because her heart was beating very fast with excitement.",
      "es": "Ana caminó con su bolsa porque su corazón latía muy rápido de emoción."
     }
    ],
    "B1": [
     {
      "en": "Ana got on the bus at dawn and chose a seat by the window to watch the landscape during the journey.",
      "es": "Ana subió al autobús al amanecer y eligió un asiento junto a la ventana para mirar el paisaje durante el trayecto."
     },
     {
      "en": "An older man who sat beside her spoke to her about the sea like someone speaking of a dear old friend.",
      "es": "Un hombre mayor que se sentó a su lado le habló del mar como quien habla de un viejo amigo querido."
     },
     {
      "en": "While the bus moved through green fields, Ana read Rosa's notebook without lifting her eyes from the pages.",
      "es": "Mientras el autobús avanzaba entre campos verdes, Ana leyó el cuaderno de Rosa sin levantar la vista de las páginas."
     },
     {
      "en": "In one of the recipes there was a dark stain covering a word, and Ana could not guess what it was.",
      "es": "En una de las recetas había una mancha oscura que tapaba una palabra, y Ana no logró adivinar cuál era."
     },
     {
      "en": "Halfway along the road, the bus stopped in a small town where Ana got off to have a hot coffee.",
      "es": "A mitad del camino, el autobús se detuvo en un pueblo pequeño donde Ana bajó a tomar un café caliente."
     },
     {
      "en": "When they set off again, the driver announced over the loudspeaker that the coast was now very close.",
      "es": "Cuando reanudaron la marcha, el conductor anunció por el altavoz que la costa estaba ya muy cerca de allí."
     },
     {
      "en": "Soon afterwards, Ana noticed the smell of salt coming through the window and knew that the sea was near.",
      "es": "Poco después, Ana percibió el olor a sal que entraba por la ventana y supo que el mar estaba cerca."
     },
     {
      "en": "When she finally reached her destination, she got off at a small station where almost no one was waiting on the platform.",
      "es": "Al llegar por fin a su destino, bajó en una estación pequeña donde casi no había gente esperando en el andén."
     },
     {
      "en": "According to the notebook, the address she was looking for was on a quiet street, a few steps from the port and the boats.",
      "es": "Según el cuaderno, la dirección que buscaba estaba en una calle tranquila, a pocos pasos del puerto y de los barcos."
     },
     {
      "en": "With her bag on her shoulder and her heart beating fast, Ana set off toward the street without looking back.",
      "es": "Con la bolsa al hombro y el corazón latiendo deprisa, Ana echó a andar hacia la calle sin mirar atrás."
     }
    ]
   },
   "questions": [
    {
     "a": "Junto a la ventana.",
     "q": "¿Dónde se sienta Ana?"
    },
    {
     "a": "Del mar.",
     "q": "¿De qué habla el hombre mayor?"
    },
    {
     "a": "Una palabra.",
     "q": "¿Qué falta en una receta?"
    },
    {
     "a": "Del puerto.",
     "q": "¿Cerca de qué está la calle?"
    }
   ],
   "title": "Capítulo 4 · El autobús a la costa"
  },
  {
   "about": "Ana llega a la casa de Carmen junto al mar y la historia de Rosa está por empezar.",
   "glossary": [
    {
     "en": "door",
     "es": "puerta"
    },
    {
     "en": "garden",
     "es": "jardín"
    },
    {
     "en": "lemon tree",
     "es": "limonero"
    },
    {
     "en": "neighbor",
     "es": "vecino"
    },
    {
     "en": "cat",
     "es": "gato"
    },
    {
     "en": "basket",
     "es": "canasta"
    },
    {
     "en": "tea",
     "es": "té"
    },
    {
     "en": "story",
     "es": "historia"
    }
   ],
   "id": "cap-5",
   "levels": {
    "A1": [
     {
      "en": "The white house has a blue door.",
      "es": "La casa blanca tiene una puerta azul."
     },
     {
      "en": "Ana knocks on the door, but nobody answers.",
      "es": "Ana toca la puerta, pero nadie responde."
     },
     {
      "en": "There is a lemon tree in the garden.",
      "es": "Hay un limonero en el jardín."
     },
     {
      "en": "A neighbor boy says: Carmen is at the port.",
      "es": "Un niño vecino dice: «Carmen está en el puerto»."
     },
     {
      "en": "Ana waits and eats bread.",
      "es": "Ana espera y come pan."
     },
     {
      "en": "A cat follows her.",
      "es": "Un gato la sigue."
     },
     {
      "en": "Carmen, eighty years old, arrives with a basket.",
      "es": "Carmen, de ochenta años, llega con una canasta."
     },
     {
      "en": "Carmen sees the notebook and cries.",
      "es": "Carmen ve el cuaderno y llora."
     },
     {
      "en": "Carmen invites her into the house.",
      "es": "Carmen la invita a entrar en casa."
     },
     {
      "en": "They drink tea and tomorrow the story begins.",
      "es": "Toman té y mañana empieza la historia."
     }
    ],
    "A2": [
     {
      "en": "When she arrived, Ana saw a white house with a very pretty blue door.",
      "es": "Cuando llegó, Ana vio una casa blanca con una puerta azul muy bonita."
     },
     {
      "en": "She knocked on the door several times, but nobody answered from inside the house.",
      "es": "Tocó la puerta varias veces, pero nadie respondió desde dentro de la casa."
     },
     {
      "en": "Then she looked at the garden and saw a big lemon tree next to the wall.",
      "es": "Entonces miró el jardín y vio un limonero grande junto a la pared."
     },
     {
      "en": "A neighbor boy told her that Carmen was working at the port.",
      "es": "Un niño vecino le dijo que Carmen estaba en el puerto trabajando."
     },
     {
      "en": "Ana waited at the door and ate a little bread meanwhile.",
      "es": "Ana esperó en la puerta y comió un poco de pan mientras tanto."
     },
     {
      "en": "Then a gray cat appeared and followed her all around the garden.",
      "es": "Después apareció un gato gris que la siguió por todo el jardín."
     },
     {
      "en": "Carmen arrived, an eighty-year-old woman, strong and carrying a basket.",
      "es": "Llegó Carmen, una mujer de ochenta años, fuerte y con una canasta."
     },
     {
      "en": "When Carmen saw the notebook, her eyes filled with tears.",
      "es": "Cuando Carmen vio el cuaderno, se le llenaron los ojos de lágrimas."
     },
     {
      "en": "Then she invited her into the house because she wanted to talk with her.",
      "es": "Entonces la invitó a entrar en la casa porque quería hablar con ella."
     },
     {
      "en": "They drank tea together and Carmen promised to tell her the whole story the next day.",
      "es": "Tomaron té juntas y Carmen prometió contarle toda la historia al día siguiente."
     }
    ],
    "B1": [
     {
      "en": "At the end of the street, Ana finally found the white house with the blue door that she had been looking for for days.",
      "es": "Al final de la calle, Ana encontró por fin la casa blanca de la puerta azul que buscaba desde hacía días."
     },
     {
      "en": "Although she knocked on the door several times and waited in silence, nobody answered from inside that very quiet house.",
      "es": "Aunque tocó la puerta varias veces y esperó en silencio, nadie respondió desde el interior de aquella casa tan tranquila."
     },
     {
      "en": "While she waited by the gate, she looked at the well-kept garden and a lemon tree laden with yellow fruit that scented the air.",
      "es": "Mientras aguardaba junto a la verja, observó el jardín cuidado y un limonero cargado de frutos amarillos que perfumaba el aire."
     },
     {
      "en": "A boy from the neighboring house came over to tell her that Carmen had gone to the port and would be a little while.",
      "es": "Un niño de la casa vecina se acercó para decirle que Carmen había ido al puerto y tardaría un poco."
     },
     {
      "en": "Not knowing what else to do, Ana sat down to wait by the door and ate a piece of bread.",
      "es": "Sin saber qué más hacer, Ana se sentó a esperar junto a la puerta y comió un trozo de pan."
     },
     {
      "en": "Suddenly a tabby cat appeared and, without making a sound, began to follow her around the garden as if it knew her.",
      "es": "De pronto apareció un gato atigrado que, sin hacer ruido, empezó a seguirla por el jardín como si la conociera."
     },
     {
      "en": "After a while Carmen arrived, an eighty-year-old woman, strong and upright, with a basket in her hand.",
      "es": "Al cabo de un rato llegó Carmen, mujer de ochenta años, fuerte y erguida, con una canasta en la mano."
     },
     {
      "en": "As soon as Carmen saw the notebook that Ana was holding in her hands, her eyes filled with held-back tears.",
      "es": "En cuanto Carmen vio el cuaderno que Ana llevaba en las manos, los ojos se le llenaron de lágrimas contenidas."
     },
     {
      "en": "Without asking questions yet, she invited her into the house so that she could rest after such a long trip.",
      "es": "Sin hacer preguntas todavía, la invitó a pasar a la casa para que descansara después de un viaje tan largo."
     },
     {
      "en": "Now with a cup of tea in her hands, Carmen promised her that the story would begin tomorrow, without fail.",
      "es": "Ya con una taza de té entre las manos, Carmen le prometió que la historia empezaría mañana, sin falta alguna."
     }
    ]
   },
   "questions": [
    {
     "a": "Es azul.",
     "q": "¿De qué color es la puerta?"
    },
    {
     "a": "En el puerto.",
     "q": "¿Dónde está Carmen?"
    },
    {
     "a": "Un gato.",
     "q": "¿Qué animal sigue a Ana?"
    },
    {
     "a": "Té.",
     "q": "¿Qué toman Ana y Carmen?"
    }
   ],
   "title": "Capítulo 5 · La casa junto al mar"
  },
  {
   "about": "Carmen le cuenta a Ana la historia de Rosa y de Miguel.",
   "glossary": [
    {
     "en": "fisherman",
     "es": "pescador"
    },
    {
     "en": "port",
     "es": "puerto"
    },
    {
     "en": "recipe",
     "es": "receta"
    },
    {
     "en": "letter",
     "es": "carta"
    },
    {
     "en": "sea",
     "es": "mar"
    },
    {
     "en": "apron",
     "es": "delantal"
    },
    {
     "en": "restaurant",
     "es": "restaurante"
    },
    {
     "en": "Sunday",
     "es": "domingo"
    }
   ],
   "id": "cap-6",
   "levels": {
    "A1": [
     {
      "en": "Carmen says: “Rosa used to cook at the port.”",
      "es": "Carmen dice: «Rosa cocinaba en el puerto»."
     },
     {
      "en": "Miguel is a fisherman and her first love.",
      "es": "Miguel es pescador y su primer amor."
     },
     {
      "en": "Rosa leaves the town and gets married.",
      "es": "Rosa deja el pueblo y se casa."
     },
     {
      "en": "The recipes are from the restaurant.",
      "es": "Las recetas son del restaurante."
     },
     {
      "en": "Carmen keeps letters from Rosa.",
      "es": "Carmen guarda cartas de Rosa."
     },
     {
      "en": "Ana reads a letter slowly.",
      "es": "Ana lee una carta despacio."
     },
     {
      "en": "Rosa used to miss the sea very much.",
      "es": "Rosa extrañaba mucho el mar."
     },
     {
      "en": "Carmen gives the apron to Ana.",
      "es": "Carmen da el delantal a Ana."
     },
     {
      "en": "Ana cries and laughs too.",
      "es": "Ana llora y ríe también."
     },
     {
      "en": "Ana decides to cook soup on Sunday.",
      "es": "Ana decide cocinar sopa el domingo."
     }
    ],
    "A2": [
     {
      "en": "Carmen said that Rosa, when she was young, cooked at the port.",
      "es": "Carmen contó que Rosa, cuando era joven, cocinaba en el puerto."
     },
     {
      "en": "The man in the photo was Miguel, a fisherman and her first love.",
      "es": "El hombre de la foto era Miguel, un pescador y su primer amor."
     },
     {
      "en": "Rosa left the town and married Ana's grandfather in the city.",
      "es": "Rosa dejó el pueblo y se casó con el abuelo en la ciudad."
     },
     {
      "en": "That is why the recipes in the notebook came from that restaurant by the sea.",
      "es": "Por eso, las recetas del cuaderno venían de aquel restaurante junto al mar."
     },
     {
      "en": "For years, Carmen kept the letters Rosa sent her in a box.",
      "es": "Durante años, Carmen guardó en una caja las cartas que Rosa le envió."
     },
     {
      "en": "Ana opened a letter carefully and read it aloud.",
      "es": "Ana abrió una carta con cuidado y la leyó en voz alta."
     },
     {
      "en": "In the letter, Rosa said that she missed the sea every day.",
      "es": "En la carta, Rosa decía que extrañaba el mar todos los días."
     },
     {
      "en": "Then Carmen gave Ana Rosa's old apron.",
      "es": "Entonces Carmen le dio a Ana el viejo delantal de Rosa."
     },
     {
      "en": "Ana cried a little, but afterward she laughed with Carmen.",
      "es": "Ana lloró un poco, pero después se rió con Carmen."
     },
     {
      "en": "In the end, she decided to cook Rosa's soup the following Sunday.",
      "es": "Al final, decidió cocinar la sopa de Rosa el domingo siguiente."
     }
    ],
    "B1": [
     {
      "en": "By the window, Carmen said that Rosa, as a young woman, worked as a cook in a restaurant at the port.",
      "es": "Junto a la ventana, Carmen contó que Rosa, de joven, trabajaba como cocinera en un restaurante del puerto."
     },
     {
      "en": "The smiling man in the photograph was Miguel, a fisherman from the neighborhood and Rosa's first great love.",
      "es": "El hombre sonriente de la fotografía era Miguel, un pescador del barrio y el primer gran amor de Rosa."
     },
     {
      "en": "However, Rosa left the coast to marry Ana's grandfather and start another life in the city.",
      "es": "Sin embargo, Rosa dejó la costa para casarse con el abuelo de Ana y empezar otra vida en la ciudad."
     },
     {
      "en": "That is why many recipes in the notebook were born among stoves, fishing nets, and customers who arrived from the boats.",
      "es": "Por eso, muchas recetas del cuaderno nacieron entre fogones, redes de pesca y clientes que llegaban de los barcos."
     },
     {
      "en": "Although the years passed, Carmen kept the letters Rosa wrote to her from her new home.",
      "es": "Aunque pasaron los años, Carmen conservó las cartas que Rosa le escribía desde su nueva casa."
     },
     {
      "en": "With trembling hands, Ana unfolded one of those letters and read it slowly aloud.",
      "es": "Con las manos temblorosas, Ana desdobló una de aquellas cartas y la leyó despacio en voz alta."
     },
     {
      "en": "In her lines, Rosa confessed that, despite her happiness, she missed the smell and sound of the sea.",
      "es": "En sus líneas, Rosa confesaba que, pese a su felicidad, extrañaba el olor y el sonido del mar."
     },
     {
      "en": "When Ana finished reading, Carmen took from a drawer the embroidered apron that had belonged to Rosa.",
      "es": "Cuando Ana terminó de leer, Carmen sacó de un cajón el delantal bordado que había pertenecido a Rosa."
     },
     {
      "en": "Ana put it on through tears, although she soon laughed when she saw herself reflected in the mirror.",
      "es": "Ana se lo puso entre lágrimas, aunque enseguida se rió al verse reflejada en el espejo."
     },
     {
      "en": "Before saying goodbye, she promised that on Sunday she would cook her grandmother's soup following the notebook.",
      "es": "Antes de despedirse, prometió que el domingo cocinaría la sopa de su abuela siguiendo el cuaderno."
     }
    ]
   },
   "questions": [
    {
     "a": "Miguel es pescador y el primer amor de Rosa.",
     "q": "¿Quién es Miguel?"
    },
    {
     "a": "Carmen guarda cartas de Rosa.",
     "q": "¿Qué guarda Carmen?"
    },
    {
     "a": "Carmen da el delantal a Ana.",
     "q": "¿Qué da Carmen a Ana?"
    },
    {
     "a": "La sopa de Rosa.",
     "q": "¿Qué decide cocinar Ana el domingo?"
    }
   ],
   "title": "Capítulo 6 · La vecina Carmen"
  },
  {
   "about": "Ana y Carmen buscan la palabra que falta en la receta de la sopa.",
   "glossary": [
    {
     "en": "page",
     "es": "página"
    },
    {
     "en": "smoked paprika",
     "es": "pimentón ahumado"
    },
    {
     "en": "lemon",
     "es": "limón"
    },
    {
     "en": "market",
     "es": "mercado"
    },
    {
     "en": "fish",
     "es": "pescado"
    },
    {
     "en": "soup",
     "es": "sopa"
    },
    {
     "en": "childhood",
     "es": "infancia"
    },
    {
     "en": "proud",
     "es": "orgullosa"
    }
   ],
   "id": "cap-7",
   "levels": {
    "A1": [
     {
      "en": "One page has a big stain.",
      "es": "Una página tiene una mancha grande."
     },
     {
      "en": "Carmen remembers smoked paprika and lemon.",
      "es": "Carmen recuerda pimentón ahumado y limón."
     },
     {
      "en": "Ana and Carmen go to the market.",
      "es": "Ana y Carmen van al mercado."
     },
     {
      "en": "A fisherman gives fish to Ana.",
      "es": "Un pescador da pescado a Ana."
     },
     {
      "en": "Ana cooks and Carmen watches.",
      "es": "Ana cocina y Carmen mira."
     },
     {
      "en": "The soup smells like childhood.",
      "es": "La sopa huele a infancia."
     },
     {
      "en": "Ana tastes it: almost, almost perfect.",
      "es": "Ana prueba: casi, casi perfecta."
     },
     {
      "en": "Ana adds lemon at the end.",
      "es": "Ana pone limón al final."
     },
     {
      "en": "Perfect! Ana writes the word.",
      "es": "¡Perfecta! Ana escribe la palabra."
     },
     {
      "en": "Carmen smiles: “Rosa is proud.”",
      "es": "Carmen sonríe: «Rosa está orgullosa»."
     }
    ],
    "A2": [
     {
      "en": "On the soup page there was a stain and an important word was missing.",
      "es": "En la página de la sopa había una mancha y faltaba una palabra importante."
     },
     {
      "en": "Carmen thought for a moment and remembered the smoked paprika and also the lemon.",
      "es": "Carmen pensó un momento y recordó el pimentón ahumado y también el limón."
     },
     {
      "en": "Afterward they went together to the port market to buy everything they needed.",
      "es": "Después fueron juntas al mercado del puerto para comprar todo lo necesario."
     },
     {
      "en": "A fisherman friend of Carmen's gave them a fresh, very large fish.",
      "es": "Un pescador amigo de Carmen les dio un pescado fresco y muy grande."
     },
     {
      "en": "In the kitchen, Ana prepared the soup while Carmen watched her attentively.",
      "es": "En la cocina, Ana preparó la sopa mientras Carmen la miraba con atención."
     },
     {
      "en": "When the soup began to boil, it smelled like her childhood home.",
      "es": "Cuando la sopa empezó a hervir, olía como la casa de su infancia."
     },
     {
      "en": "Ana tasted it with a spoon, but it was still missing something small.",
      "es": "Ana la probó con una cuchara, pero todavía le faltaba algo pequeño."
     },
     {
      "en": "Then she added a few drops of lemon just before turning off the heat.",
      "es": "Entonces añadió unas gotas de limón justo antes de apagar el fuego."
     },
     {
      "en": "This time the soup turned out perfect and Ana wrote the word in the notebook.",
      "es": "Esta vez la sopa quedó perfecta y Ana escribió la palabra en el cuaderno."
     },
     {
      "en": "Carmen smiled and said that Rosa would be very proud of her granddaughter.",
      "es": "Carmen sonrió y dijo que Rosa estaría muy orgullosa de su nieta."
     }
    ],
    "B1": [
     {
      "en": "While reviewing the recipe, Ana discovered that an old stain hid exactly the word for the main ingredient.",
      "es": "Al revisar la receta, Ana descubrió que una mancha antigua ocultaba justo la palabra del ingrediente principal."
     },
     {
      "en": "Carmen closed her eyes, remembered Rosa's stoves, and mentioned smoked paprika with a touch of lemon.",
      "es": "Carmen cerró los ojos, recordó los fogones de Rosa y mencionó el pimentón ahumado con un toque de limón."
     },
     {
      "en": "Without wasting time, they walked to the port market, where the sellers were already packing up their stalls.",
      "es": "Sin perder tiempo, caminaron hasta el mercado del puerto, donde los vendedores ya recogían sus puestos."
     },
     {
      "en": "A fisherman who had known Carmen since childhood gave them the freshest fish from his crate.",
      "es": "Un pescador que conocía a Carmen desde niña les regaló el pescado más fresco de su caja."
     },
     {
      "en": "Back at home, Ana followed each step while Carmen watched in silence from her chair.",
      "es": "De vuelta en casa, Ana siguió cada paso mientras Carmen observaba en silencio desde su silla."
     },
     {
      "en": "The steam rising from the pot brought Ana bright memories of her childhood.",
      "es": "El vapor que salía de la olla le trajo a Ana recuerdos luminosos de su infancia."
     },
     {
      "en": "She tasted the soup carefully and noticed that, although it was delicious, it was not yet Rosa's.",
      "es": "Probó la sopa con cuidado y notó que, aunque estaba rica, aún no era la de Rosa."
     },
     {
      "en": "Following Carmen's advice, she added the lemon at the end, when the soup was already resting.",
      "es": "Siguiendo el consejo de Carmen, añadió el limón al final, cuando la sopa ya reposaba."
     },
     {
      "en": "The flavor changed completely, so Ana wrote the missing word in clear handwriting in the notebook.",
      "es": "El sabor cambió por completo, así que Ana escribió la palabra perdida con letra clara en el cuaderno."
     },
     {
      "en": "With shining eyes, Carmen assured her that Rosa, wherever she was, would feel proud of her.",
      "es": "Con los ojos brillantes, Carmen aseguró que Rosa, donde estuviera, se sentiría orgullosa de ella."
     }
    ]
   },
   "questions": [
    {
     "a": "Una mancha.",
     "q": "¿Qué tiene la página?"
    },
    {
     "a": "Carmen recuerda el pimentón ahumado y el limón.",
     "q": "¿Qué recuerda Carmen?"
    },
    {
     "a": "Van al mercado.",
     "q": "¿Adónde van Ana y Carmen?"
    },
    {
     "a": "Limón.",
     "q": "¿Qué pone Ana en la sopa al final?"
    }
   ],
   "title": "Capítulo 7 · La receta perdida"
  },
  {
   "about": "Ana cocina para la fiesta y se siente en casa en el barrio.",
   "glossary": [
    {
     "en": "party",
     "es": "fiesta"
    },
    {
     "en": "neighborhood",
     "es": "barrio"
    },
    {
     "en": "neighbors",
     "es": "vecinos"
    },
    {
     "en": "tables",
     "es": "mesas"
    },
    {
     "en": "chairs",
     "es": "sillas"
    },
    {
     "en": "flowers",
     "es": "flores"
    },
    {
     "en": "stars",
     "es": "estrellas"
    },
    {
     "en": "toast",
     "es": "brindis"
    }
   ],
   "id": "cap-8",
   "levels": {
    "A1": [
     {
      "en": "On Saturday there is a party in the neighborhood.",
      "es": "El sábado hay fiesta en el barrio."
     },
     {
      "en": "Ana helps Carmen with the pot.",
      "es": "Ana ayuda a Carmen con la olla."
     },
     {
      "en": "The neighbors bring tables and chairs.",
      "es": "Los vecinos traen mesas y sillas."
     },
     {
      "en": "There is music and the children dance.",
      "es": "Hay música y los niños bailan."
     },
     {
      "en": "Ana serves the hot soup.",
      "es": "Ana sirve la sopa caliente."
     },
     {
      "en": "The old people remember Rosa.",
      "es": "Las personas mayores recuerdan a Rosa."
     },
     {
      "en": "Everyone makes a toast to Rosa.",
      "es": "Todos hacen un brindis por Rosa."
     },
     {
      "en": "The boy from the garden gives flowers.",
      "es": "El niño del jardín da flores."
     },
     {
      "en": "Ana dances in the street.",
      "es": "Ana baila en la calle."
     },
     {
      "en": "There are stars; Ana feels at home.",
      "es": "Hay estrellas; Ana se siente en casa."
     }
    ],
    "A2": [
     {
      "en": "On Saturday afternoon, the whole neighborhood celebrated its party in the street.",
      "es": "El sábado por la tarde, todo el barrio celebró su fiesta en la calle."
     },
     {
      "en": "Ana helped Carmen cook a big pot of soup for everyone.",
      "es": "Ana ayudó a Carmen a cocinar una olla grande de sopa para todos."
     },
     {
      "en": "The neighbors brought tables, chairs, and plates from their nearby homes.",
      "es": "Los vecinos trajeron mesas, sillas y platos de sus casas cercanas."
     },
     {
      "en": "A group played cheerful music and the children danced among the tables.",
      "es": "Un grupo tocó música alegre y los niños bailaron entre las mesas."
     },
     {
      "en": "Ana served the soup wearing Rosa's apron and a smile.",
      "es": "Ana sirvió la sopa con el delantal de Rosa y una sonrisa."
     },
     {
      "en": "Several older people tasted the soup and remembered Rosa fondly.",
      "es": "Varias personas mayores probaron la sopa y recordaron a Rosa con cariño."
     },
     {
      "en": "Before dinner, Carmen raised her glass and made a toast to Rosa.",
      "es": "Antes de cenar, Carmen levantó su vaso e hizo un brindis por Rosa."
     },
     {
      "en": "The boy from the garden gave Ana some yellow flowers.",
      "es": "El niño del jardín le dio a Ana unas flores amarillas."
     },
     {
      "en": "After eating, Ana danced with the neighbors until it got dark.",
      "es": "Después de comer, Ana bailó con los vecinos hasta que oscureció."
     },
     {
      "en": "Under the stars over the port, Ana felt that that neighborhood was her home.",
      "es": "Bajo las estrellas del puerto, Ana sintió que aquel barrio era su casa."
     }
    ],
    "B1": [
     {
      "en": "When Saturday arrived, the main street filled with lights, long tables, and neighbors of all ages.",
      "es": "Cuando llegó el sábado, la calle principal se llenó de luces, mesas largas y vecinos de todas las edades."
     },
     {
      "en": "From early on, Ana helped Carmen prepare an enormous pot that perfumed the whole block.",
      "es": "Desde temprano, Ana ayudó a Carmen a preparar una olla enorme que perfumaba toda la cuadra."
     },
     {
      "en": "Each family contributed what it had: tables, chairs, plates, homemade bread, and bottles of fresh water.",
      "es": "Cada familia aportó lo que tenía: mesas, sillas, platos, pan casero y botellas de agua fresca."
     },
     {
      "en": "While a group of young people played guitar, the children danced barefoot on the warm stones.",
      "es": "Mientras un grupo de jóvenes tocaba guitarra, los niños bailaban descalzos sobre las piedras calientes."
     },
     {
      "en": "Wearing Rosa's embroidered apron, Ana served the soup to those waiting in line.",
      "es": "Con el delantal bordado de Rosa, Ana sirvió la sopa a quienes esperaban en fila."
     },
     {
      "en": "Upon tasting it, several elderly people closed their eyes and told stories about Rosa that Ana had never heard.",
      "es": "Al probarla, varios ancianos cerraron los ojos y contaron historias de Rosa que Ana nunca había oído."
     },
     {
      "en": "Carmen, moved, proposed a toast to the cook who, in some way, was still seated among them.",
      "es": "Carmen, emocionada, propuso un brindis por la cocinera que, de algún modo, seguía sentada entre ellos."
     },
     {
      "en": "At that moment, the boy from the garden appeared with a bouquet of flowers for Ana.",
      "es": "En ese momento, el niño del jardín apareció con un ramo de flores para Ana."
     },
     {
      "en": "Although at first she felt shy, Ana ended up dancing in the middle of the street with everyone.",
      "es": "Aunque al principio le daba vergüenza, Ana terminó bailando en medio de la calle con todos."
     },
     {
      "en": "Late at night, under the stars over the port, she understood that she had found a second home.",
      "es": "Ya de noche, bajo las estrellas del puerto, comprendió que había encontrado un segundo hogar."
     }
    ]
   },
   "questions": [
    {
     "a": "La fiesta es el sábado.",
     "q": "¿Cuándo es la fiesta?"
    },
    {
     "a": "Los vecinos traen mesas y sillas.",
     "q": "¿Qué traen los vecinos?"
    },
    {
     "a": "Ana sirve la sopa.",
     "q": "¿Qué sirve Ana?"
    },
    {
     "a": "Ana se siente en casa.",
     "q": "¿Cómo se siente Ana?"
    }
   ],
   "title": "Capítulo 8 · La fiesta del barrio"
  },
  {
   "about": "Ana encuentra una carta de Rosa para su futura nieta.",
   "glossary": [
    {
     "en": "envelope",
     "es": "sobre"
    },
    {
     "en": "granddaughter",
     "es": "nieta"
    },
    {
     "en": "mother",
     "es": "madre"
    },
    {
     "en": "room",
     "es": "cuarto"
    },
    {
     "en": "handwriting",
     "es": "letra"
    },
    {
     "en": "share",
     "es": "comparte"
    },
    {
     "en": "slowly",
     "es": "despacio"
    },
    {
     "en": "sound",
     "es": "sonido"
    }
   ],
   "id": "cap-9",
   "levels": {
    "A1": [
     {
      "en": "On the last page there is an envelope.",
      "es": "En la última página hay un sobre."
     },
     {
      "en": "The letter is for her granddaughter.",
      "es": "La carta es para su nieta."
     },
     {
      "en": "Rosa knows: someone is coming one day.",
      "es": "Rosa sabe que alguien vendrá algún día."
     },
     {
      "en": "Cook slowly, share, call your mom.",
      "es": "Cocina despacio, comparte, llama a mamá."
     },
     {
      "en": "Ana calls her mother and cries.",
      "es": "Ana llama a su madre y llora."
     },
     {
      "en": "Her mother is coming on Sunday.",
      "es": "Su madre viene el domingo."
     },
     {
      "en": "Carmen prepares a pretty room.",
      "es": "Carmen prepara un cuarto bonito."
     },
     {
      "en": "Ana writes her own recipe.",
      "es": "Ana escribe su propia receta."
     },
     {
      "en": "Now there are two different handwritings.",
      "es": "Ahora hay dos letras diferentes."
     },
     {
      "en": "Ana sleeps with the sound of the sea.",
      "es": "Ana duerme con el sonido del mar."
     }
    ],
    "A2": [
     {
      "en": "On the last page of the notebook, Ana found an envelope she had never seen.",
      "es": "En la última página del cuaderno, Ana encontró un sobre que nunca había visto."
     },
     {
      "en": "Inside there was a letter from Rosa for the granddaughter who would one day read it.",
      "es": "Dentro había una carta de Rosa para la nieta que algún día la leería."
     },
     {
      "en": "Rosa wrote that she knew someone from her family would return to the town.",
      "es": "Rosa escribió que sabía que alguien de su familia volvería al pueblo."
     },
     {
      "en": "Her recipe for life was to cook slowly, share food, and call her mother.",
      "es": "Su receta para la vida era cocinar despacio, compartir la comida y llamar a su madre."
     },
     {
      "en": "Ana called her mother that night and the two of them cried together.",
      "es": "Ana llamó a su madre esa noche y las dos lloraron juntas."
     },
     {
      "en": "Her mother promised to come on Sunday with Uncle Tomás.",
      "es": "Su madre prometió venir el domingo con el tío Tomás."
     },
     {
      "en": "Carmen prepared the guest room with clean sheets and flowers.",
      "es": "Carmen preparó el cuarto de invitados con sábanas limpias y flores."
     },
     {
      "en": "Before going to sleep, Ana wrote her own recipe on a new page.",
      "es": "Antes de dormir, Ana escribió su propia receta en una página nueva."
     },
     {
      "en": "Now the notebook had two handwritings: Rosa's and Ana's.",
      "es": "Ahora el cuaderno tenía dos letras: la de Rosa y la de Ana."
     },
     {
      "en": "That night, Ana slept peacefully listening to the soft sound of the sea.",
      "es": "Aquella noche, Ana durmió tranquila escuchando el sonido suave del mar."
     }
    ],
    "B1": [
     {
      "en": "Upon reaching the last page, Ana discovered a yellowed envelope that had gone unnoticed until then.",
      "es": "Al llegar a la última página, Ana descubrió un sobre amarillento que había pasado desapercibido hasta entonces."
     },
     {
      "en": "The letter, written in firm handwriting, was addressed to the granddaughter who would one day inherit the notebook.",
      "es": "La carta, escrita con letra firme, estaba dirigida a la nieta que algún día heredaría el cuaderno."
     },
     {
      "en": "Rosa confessed that she had always believed that someone of her blood would return searching for her roots.",
      "es": "Rosa confesaba que siempre había creído que alguien de su sangre regresaría buscando sus raíces."
     },
     {
      "en": "Her recipe for living was simple: cook without rushing, share the table, and call her mother often.",
      "es": "Su receta para vivir era sencilla: cocinar sin prisa, compartir la mesa y llamar seguido a su madre."
     },
     {
      "en": "Moved, Ana called her mother and both cried while they told each other what they felt.",
      "es": "Conmovida, Ana llamó a su madre y ambas lloraron mientras se contaban lo que sentían."
     },
     {
      "en": "Her mother, between laughter and tears, promised to arrive on Sunday accompanied by Uncle Tomás.",
      "es": "Su madre, entre risas y lágrimas, prometió llegar el domingo acompañada del tío Tomás."
     },
     {
      "en": "Carmen, who had heard everything, began to prepare the guest room with great excitement.",
      "es": "Carmen, que lo había oído todo, empezó a preparar el cuarto de invitados con gran ilusión."
     },
     {
      "en": "That same night, Ana added a recipe of her own to the notebook, written in her own words.",
      "es": "Esa misma noche, Ana añadió al cuaderno una receta suya, escrita con sus propias palabras."
     },
     {
      "en": "When she closed the notebook, she saw that two different handwritings were already conversing among its pages.",
      "es": "Al cerrar el cuaderno, vio que dos letras distintas conversaban ya entre sus páginas."
     },
     {
      "en": "At last she fell asleep lulled by the constant murmur of the waves against the port.",
      "es": "Por fin se durmió arrullada por el rumor constante de las olas contra el puerto."
     }
    ]
   },
   "questions": [
    {
     "a": "El sobre está en la última página.",
     "q": "¿Dónde está el sobre?"
    },
    {
     "a": "La carta es para la futura nieta de Rosa.",
     "q": "¿Para quién es la carta?"
    },
    {
     "a": "Ana llama a su madre.",
     "q": "¿A quién llama Ana?"
    },
    {
     "a": "La madre viene el domingo.",
     "q": "¿Cuándo viene la madre?"
    }
   ],
   "title": "Capítulo 9 · Una carta en el cuaderno"
  },
  {
   "about": "La familia come junta y Ana promete volver cada verano.",
   "glossary": [
    {
     "en": "garden",
     "es": "jardín"
    },
    {
     "en": "lemon tree",
     "es": "limonero"
    },
    {
     "en": "blue ribbon",
     "es": "cinta azul"
    },
    {
     "en": "summer",
     "es": "verano"
    },
    {
     "en": "table",
     "es": "mesa"
    },
    {
     "en": "next",
     "es": "próxima"
    },
    {
     "en": "cook",
     "es": "cocinera"
    },
    {
     "en": "family",
     "es": "familia"
    }
   ],
   "id": "cap-10",
   "levels": {
    "A1": [
     {
      "en": "Her mother and Tomás arrive today.",
      "es": "Su madre y Tomás llegan hoy."
     },
     {
      "en": "The table is in the garden, under the lemon tree.",
      "es": "La mesa está en el jardín, bajo el limonero."
     },
     {
      "en": "Ana cooks soup and fish.",
      "es": "Ana cocina sopa y pescado."
     },
     {
      "en": "Carmen tells the story of the photo and Mom laughs.",
      "es": "Carmen cuenta la historia de la foto y mamá ríe."
     },
     {
      "en": "Everyone toasts to the family.",
      "es": "Todos brindan por la familia."
     },
     {
      "en": "Ana gives the blue ribbon to Mom.",
      "es": "Ana da la cinta azul a mamá."
     },
     {
      "en": "The notebook belongs to both of them.",
      "es": "El cuaderno es de las dos."
     },
     {
      "en": "Ana comes back here every summer.",
      "es": "Ana vuelve aquí cada verano."
     },
     {
      "en": "The family eats together and is happy.",
      "es": "La familia come junta y está feliz."
     },
     {
      "en": "The notebook says: “For the next cook.”",
      "es": "El cuaderno dice: «Para la próxima cocinera»."
     }
    ],
    "A2": [
     {
      "en": "On Sunday her mother and Uncle Tomás arrived with a small suitcase.",
      "es": "El domingo llegaron su madre y el tío Tomás con una maleta pequeña."
     },
     {
      "en": "They set the table in the garden, under the shade of the large lemon tree.",
      "es": "Pusieron la mesa en el jardín, bajo la sombra del limonero grande."
     },
     {
      "en": "Ana cooked Rosa's soup and also fish with lemon.",
      "es": "Ana cocinó la sopa de Rosa y también pescado con limón."
     },
     {
      "en": "Carmen told the story of the photo and her mother laughed a lot.",
      "es": "Carmen contó la historia de la foto y su madre se rió mucho."
     },
     {
      "en": "Before eating, everyone toasted to Rosa and to being together again.",
      "es": "Antes de comer, todos brindaron por Rosa y por estar juntos otra vez."
     },
     {
      "en": "Ana gave her mother the blue ribbon that held the notebook.",
      "es": "Ana le dio a su madre la cinta azul que guardaba el cuaderno."
     },
     {
      "en": "Her mother said that the notebook would belong to both of them forever.",
      "es": "Su madre dijo que el cuaderno sería de las dos para siempre."
     },
     {
      "en": "Ana decided to return every summer and give cooking classes in the neighborhood.",
      "es": "Ana decidió volver cada verano y dar clases de cocina en el barrio."
     },
     {
      "en": "The family ate together, slowly, as Rosa had written in her letter.",
      "es": "La familia comió junta, despacio, como Rosa había escrito en su carta."
     },
     {
      "en": "In the end, Ana left the notebook open: “For the next cook.”",
      "es": "Al final, Ana dejó el cuaderno abierto: «Para la próxima cocinera»."
     }
    ],
    "B1": [
     {
      "en": "On Sunday morning, her mother and Uncle Tomás arrived full of hugs and questions.",
      "es": "El domingo por la mañana, su madre y el tío Tomás llegaron cargados de abrazos y preguntas."
     },
     {
      "en": "Together they placed a long table in the garden, right under the branches of the lemon tree.",
      "es": "Entre todos colocaron una mesa larga en el jardín, justo bajo las ramas del limonero."
     },
     {
      "en": "Ana, wearing Rosa's apron, prepared the recovered soup and a simple fish with lemon.",
      "es": "Ana, con el delantal de Rosa, preparó la sopa recuperada y un pescado sencillo con limón."
     },
     {
      "en": "While they ate, Carmen recounted Miguel's story and Ana's mother could not stop laughing.",
      "es": "Mientras comían, Carmen relató la historia de Miguel y la madre de Ana no paró de reír."
     },
     {
      "en": "Uncle Tomás raised his glass and toasted to the cooks who keep the family united.",
      "es": "El tío Tomás levantó su vaso y brindó por las cocineras que mantienen unida a la familia."
     },
     {
      "en": "Moved, Ana untied the blue ribbon from the notebook and handed it to her mother.",
      "es": "Conmovida, Ana desató la cinta azul del cuaderno y se la entregó a su madre."
     },
     {
      "en": "Her mother accepted it, although she insisted that the notebook would remain a shared treasure.",
      "es": "Su madre la aceptó, aunque insistió en que el cuaderno seguiría siendo un tesoro compartido."
     },
     {
      "en": "Before dessert, Ana announced that she would return every summer and that she would organize cooking classes for children.",
      "es": "Antes del postre, Ana anunció que volvería cada verano y que organizaría clases de cocina para niños."
     },
     {
      "en": "No one was in a hurry: the family ate together, savoring every spoonful and every shared memory.",
      "es": "Nadie tenía prisa: la familia comió junta, saboreando cada cucharada y cada recuerdo compartido."
     },
     {
      "en": "When everyone got up, the notebook remained open on a new page: “For the next cook.”",
      "es": "Cuando todos se levantaron, el cuaderno quedó abierto en una página nueva: «Para la próxima cocinera»."
     }
    ]
   },
   "questions": [
    {
     "a": "Llegan su madre y el tío Tomás.",
     "q": "¿Quiénes llegan?"
    },
    {
     "a": "La mesa está en el jardín.",
     "q": "¿Dónde está la mesa?"
    },
    {
     "a": "Ana cocina sopa y pescado.",
     "q": "¿Qué cocina Ana?"
    },
    {
     "a": "Ana vuelve cada verano.",
     "q": "¿Cuándo vuelve Ana?"
    }
   ],
   "title": "Capítulo 10 · La comida de domingo"
  }
 ]
};
