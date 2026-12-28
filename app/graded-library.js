/* Biblioteca graduada — 32 original graded stories (8 each A1/A2/B1/B2)
   written for this app, inspired by a free graded-story site studied
   Dec 2026 (fluentwithstories.com: 32 free stories A1 10/A2 10/B1 8/
   B2 4, level filter, key vocabulary, slow audio, one quiz, writing
   prompt). No story, text or illustration copied; ours adds tap gloss,
   pre-teach flashcards, key words -> spaced review queue, progress,
   and listen with a verified local Spanish voice only (substitute
   labelled, network voice never used, no voice = read aloud).
   Pure logic exported for scripts/verify-graded-library.js; the DOM
   card self-mounts into Stories and hides if that view is absent. */
(function (root) {
  'use strict';
// Original graded stories for AnFSpanish. Written for this app; no text copied from any site.
const STORIES = [
{id:"a1-mercado",level:"A1",title:"En el mercado",minutes:2,
 vocab:[["mercado","market"],["manzanas","apples"],["bolsa","bag"],["caras","expensive (f. pl.)"],["baratas","cheap (f. pl.)"],["gracias","thank you"]],
 text:["Lucía va al mercado el sábado. El mercado es grande y hay mucha gente.","Lucía quiere manzanas. Las manzanas rojas son caras, pero las verdes son baratas.","Compra seis manzanas verdes y pan. Pone todo en su bolsa.","«Gracias», dice Lucía. Vuelve a casa contenta."],
 questions:[["¿Cuándo va Lucía al mercado?",["El lunes","El sábado","El domingo"],1],["¿Qué manzanas compra?",["Las rojas","Las verdes","Ninguna"],1],["¿Dónde pone la comida?",["En su bolsa","En el coche","En la mesa"],0]]},
{id:"a1-perro",level:"A1",title:"El perro de Tomás",minutes:2,
 vocab:[["perro","dog"],["parque","park"],["pelota","ball"],["corre","runs"],["agua","water"],["cansado","tired"]],
 text:["Tomás tiene un perro pequeño. Se llama Roco.","Cada mañana, Tomás y Roco van al parque. Roco corre detrás de una pelota.","Después, Roco bebe agua. Está cansado pero contento.","Tomás dice: «Eres un buen perro, Roco»."],
 questions:[["¿Cómo se llama el perro?",["Tomás","Roco","Parque"],1],["¿Dónde juegan?",["En el parque","En la escuela","En casa"],0],["¿Cómo está Roco después?",["Triste","Enfadado","Cansado"],2]]},
{id:"a1-escuela",level:"A1",title:"El primer día",minutes:2,
 vocab:[["escuela","school"],["maestra","teacher (f.)"],["libro","book"],["amiga","friend (f.)"],["nerviosa","nervous (f.)"],["sonríe","smiles"]],
 text:["Hoy es el primer día de escuela para Ana. Está un poco nerviosa.","La maestra es amable. Ana tiene un libro nuevo y una mochila azul.","En la clase, Ana conoce a una amiga. Se llama Marta.","Al final del día, Ana sonríe. La escuela es buena."],
 questions:[["¿Cómo está Ana al principio?",["Nerviosa","Cansada","Contenta"],0],["¿De qué color es la mochila?",["Roja","Azul","Verde"],1],["¿Cómo se llama su amiga?",["Ana","Lucía","Marta"],2]]},
{id:"a1-cafe",level:"A1",title:"Un café con leche",minutes:2,
 vocab:[["café","coffee"],["leche","milk"],["mesa","table"],["ventana","window"],["llueve","it rains"],["caliente","hot"]],
 text:["Es lunes y llueve. Pablo entra en un café pequeño.","Pide un café con leche. El café está caliente y bueno.","Pablo se sienta en una mesa cerca de la ventana. Mira la lluvia.","Lee su libro y bebe despacio. Es una mañana tranquila."],
 questions:[["¿Qué tiempo hace?",["Hace sol","Llueve","Nieva"],1],["¿Qué pide Pablo?",["Té","Agua","Café con leche"],2],["¿Dónde se sienta?",["Cerca de la ventana","En la calle","En la cocina"],0]]},
{id:"a1-familia",level:"A1",title:"La familia de Rosa",minutes:2,
 vocab:[["familia","family"],["madre","mother"],["padre","father"],["hermano","brother"],["cocina","cooks (here; also \u2018kitchen\u2019)"],["junta","together (f.)"]],
 text:["Rosa vive con su familia en una casa pequeña.","Su madre es profesora y su padre trabaja en un hospital.","Su hermano menor tiene diez años. Le gusta el fútbol.","Los domingos, la familia cocina junta. Es el día favorito de Rosa."],
 questions:[["¿Quién es profesora?",["La madre","El padre","Rosa"],0],["¿Cuántos años tiene el hermano?",["Ocho","Diez","Doce"],1],["¿Qué hacen los domingos?",["Viajan","Cocinan juntos","Trabajan"],1]]},
{id:"a1-playa",level:"A1",title:"Un día en la playa",minutes:2,
 vocab:[["playa","beach"],["mar","sea"],["sol","sun"],["arena","sand"],["nada","swims (nadar; not \u2018nothing\u2019 here)"],["sombrilla","beach umbrella"]],
 text:["Hoy hace sol. Elena va a la playa con sus amigos.","El mar es azul y la arena está caliente.","Elena nada en el mar. Después, lee bajo una sombrilla.","Es un día perfecto. Elena no quiere volver a casa."],
 questions:[["¿Con quién va Elena?",["Sola","Con sus amigos","Con su madre"],1],["¿Qué hace en el mar?",["Nada","Duerme","Come"],0],["¿Dónde lee?",["En casa","Bajo una sombrilla","En el coche"],1]]},
{id:"a1-gato",level:"A1",title:"El gato perdido",minutes:2,
 vocab:[["gato","cat"],["busca","looks for"],["jardín","garden"],["árbol","tree"],["ruido","noise"],["felices","happy (pl.)"]],
 text:["El gato de Carmen no está en casa. Carmen lo busca en todas partes.","Lo busca en la cocina y en el jardín. No está.","Después, escucha un ruido en un árbol. ¡El gato está en el árbol!","Carmen lo baja con cuidado. Ahora los dos están felices."],
 questions:[["¿Qué busca Carmen?",["Su perro","Su gato","Su libro"],1],["¿Dónde está el gato?",["En la cocina","En el jardín","En un árbol"],2],["¿Cómo están al final?",["Felices","Tristes","Nerviosos"],0]]},
{id:"a1-tren",level:"A1",title:"El tren a la ciudad",minutes:2,
 vocab:[["tren","train"],["ciudad","city"],["billete","ticket"],["asiento","seat"],["llega","arrives"],["temprano","early"]],
 text:["Miguel va a la ciudad en tren. Compra su billete en la estación.","El tren llega temprano. Miguel busca su asiento.","Por la ventana ve campos verdes y pueblos pequeños.","En una hora llega a la ciudad. Su hermana lo espera."],
 questions:[["¿Cómo va Miguel a la ciudad?",["En coche","En tren","A pie"],1],["¿Qué ve por la ventana?",["El mar","Campos verdes","Montañas de nieve"],1],["¿Quién lo espera?",["Su madre","Su amigo","Su hermana"],2]]},
{id:"a2-viaje",level:"A2",title:"El viaje en autobús",minutes:3,
 vocab:[["autobús","bus"],["pueblo","village / town"],["maleta","suitcase"],["olvidó","forgot (olvidar)"],["conductor","driver"],["devolvió","gave back"]],
 text:["El verano pasado, Sara viajó en autobús a un pueblo pequeño cerca de las montañas. Llevaba una maleta roja y un libro.","Cuando bajó del autobús, se dio cuenta de un problema: se le olvidó el teléfono en el asiento. El autobús ya se iba.","Sara corrió y gritó. El conductor la vio por el espejo y paró el autobús.","El conductor le devolvió el teléfono con una sonrisa. «Ten más cuidado», le dijo. Sara le dio las gracias tres veces."],
 questions:[["¿Adónde viajó Sara?",["A la playa","A un pueblo cerca de las montañas","A una ciudad grande"],1],["¿Qué olvidó en el autobús?",["Su maleta","Su libro","Su teléfono"],2],["¿Quién paró el autobús?",["El conductor","Un pasajero","Sara"],0]]},
{id:"a2-cumpleanos",level:"A2",title:"Un cumpleaños sorpresa",minutes:3,
 vocab:[["cumpleaños","birthday"],["sorpresa","surprise"],["pastel","cake"],["velas","candles"],["escondidos","hidden"],["gritaron","shouted"]],
 text:["Ayer fue el cumpleaños de Diego, pero él pensó que todos lo habían olvidado. Nadie le dijo nada en todo el día.","Por la tarde, Diego llegó a casa. La casa estaba oscura y silenciosa.","Cuando encendió la luz, sus amigos salieron de detrás del sofá. Estaban escondidos. «¡Sorpresa!», gritaron todos.","Había un pastel grande con treinta velas. Diego sopló las velas y pidió un deseo. Fue su mejor cumpleaños."],
 questions:[["¿Qué pensó Diego?",["Que todos olvidaron su cumpleaños","Que había una fiesta","Que su casa estaba vacía para siempre"],0],["¿Dónde estaban los amigos?",["En la cocina","Escondidos detrás del sofá","En el jardín"],1],["¿Cuántas velas tenía el pastel?",["Veinte","Treinta","Cuarenta"],1]]},
{id:"a2-trabajo",level:"A2",title:"El nuevo trabajo",minutes:3,
 vocab:[["trabajo","job / work"],["oficina","office"],["jefe","boss"],["nervioso","nervous"],["aprendió","learned"],["equipo","team"]],
 text:["La semana pasada, Andrés empezó un trabajo nuevo en una oficina. El primer día estaba muy nervioso.","Su jefe le presentó al equipo. Todos fueron amables y le explicaron las tareas con paciencia.","Andrés cometió algunos errores, pero aprendió rápido. Al final de la semana, ya conocía los nombres de todos.","El viernes, su jefe le dijo: «Buen trabajo». Andrés volvió a casa contento."],
 questions:[["¿Cuándo empezó Andrés el trabajo?",["Ayer","La semana pasada","El mes pasado"],1],["¿Cómo fue el equipo?",["Amable","Frío","Silencioso"],0],["¿Qué le dijo el jefe el viernes?",["Llega temprano","Buen trabajo","Vuelve mañana"],1]]},
{id:"a2-lluvia",level:"A2",title:"La tormenta",minutes:3,
 vocab:[["tormenta","storm"],["viento","wind"],["paraguas","umbrella"],["mojada","wet (f.)"],["refugio","shelter"],["arcoíris","rainbow"]],
 text:["El sábado por la tarde, Marta caminaba por el centro cuando empezó una tormenta fuerte. El viento era frío y la lluvia caía rápido.","Marta no tenía paraguas. En pocos minutos estaba completamente mojada.","Corrió hasta una librería y buscó refugio allí. El dueño le dio una toalla y un té caliente.","Cuando la tormenta terminó, Marta salió y vio un arcoíris sobre la ciudad. A veces, un mal momento termina bien."],
 questions:[["¿Qué empezó el sábado?",["Una fiesta","Una tormenta","Un concierto"],1],["¿Dónde buscó refugio Marta?",["En un café","En una librería","En su casa"],1],["¿Qué vio al final?",["Nieve","Un arcoíris","El mar"],1]]},
{id:"a2-receta",level:"A2",title:"La receta de la abuela",minutes:3,
 vocab:[["receta","recipe"],["abuela","grandmother"],["ingredientes","ingredients"],["mezcló","mixed"],["horno","oven"],["delicioso","delicious"]],
 text:["La abuela de Paula hacía el mejor pan del barrio, pero nunca escribió la receta. «La tengo aquí», decía, tocándose la cabeza.","Un domingo, Paula le pidió que le enseñara. Compraron los ingredientes juntas: harina, agua, sal y levadura.","Paula mezcló la masa con las manos mientras su abuela miraba y corregía. Después pusieron el pan en el horno.","El pan salió dorado y delicioso. Esa noche, Paula escribió la receta en un cuaderno para no olvidarla nunca."],
 questions:[["¿Dónde tenía la abuela la receta?",["En un libro","En su cabeza","En la cocina"],1],["¿Qué compraron?",["Fruta y leche","Harina, agua, sal y levadura","Huevos y azúcar"],1],["¿Qué hizo Paula esa noche?",["Escribió la receta","Vendió el pan","Llamó a su abuela"],0]]},
{id:"a2-bicicleta",level:"A2",title:"La bicicleta vieja",minutes:3,
 vocab:[["bicicleta","bicycle"],["rueda","wheel"],["arregló","fixed"],["vecino","neighbour"],["prestó","lent"],["herramientas","tools"]],
 text:["Jorge tenía una bicicleta vieja en el garaje. La rueda trasera estaba rota y nadie la usaba desde hacía años.","Un día, su vecino don Pedro la vio y le prestó sus herramientas. «Una bicicleta buena no se tira», le dijo.","Jorge arregló la rueda, limpió la cadena y pintó el cuadro de verde. Tardó todo el fin de semana.","El lunes fue al trabajo en bicicleta. Llegó más rápido que en coche y con mejor humor."],
 questions:[["¿Qué estaba roto?",["El asiento","La rueda trasera","La cadena"],1],["¿Quién le prestó herramientas?",["Su jefe","Su vecino","Su hermano"],1],["¿De qué color pintó la bicicleta?",["Rojo","Azul","Verde"],2]]},
{id:"a2-examen",level:"A2",title:"El examen de historia",minutes:3,
 vocab:[["examen","exam"],["estudió","studied"],["apuntes","notes"],["pregunta","question"],["recordó","remembered"],["aprobó","passed"]],
 text:["Lucía tenía un examen de historia el jueves y estaba preocupada. Había muchas fechas y nombres.","Estudió cada tarde con sus apuntes. Su hermano le hacía preguntas y ella respondía en voz alta.","En el examen, una pregunta era muy difícil. Lucía respiró, pensó en sus apuntes y recordó la respuesta.","Una semana después, la profesora le dio la nota: aprobó con un nueve. Lucía llamó a su hermano para darle las gracias."],
 questions:[["¿De qué era el examen?",["De matemáticas","De historia","De ciencias"],1],["¿Cómo estudió Lucía?",["Con sus apuntes cada tarde","Solo la noche anterior","Con vídeos"],0],["¿Qué nota sacó?",["Un seis","Un siete","Un nueve"],2]]},
{id:"a2-mar",level:"A2",title:"El faro",minutes:3,
 vocab:[["faro","lighthouse"],["barco","ship / boat"],["noche","night"],["luz","light"],["pescador","fisherman"],["seguro","safe"]],
 text:["En la costa había un faro blanco y rojo. Cada noche, su luz giraba sobre el mar.","El pescador Manuel salía en su barco antes del amanecer. La luz del faro le mostraba el camino seguro entre las rocas.","Una noche de niebla, Manuel no veía nada. Solo seguía la luz, despacio, hasta llegar al puerto.","«Ese faro es mi mejor amigo», decía siempre. Y tenía razón."],
 questions:[["¿De qué colores era el faro?",["Blanco y rojo","Azul y verde","Amarillo"],0],["¿Cuándo salía Manuel?",["Al mediodía","Antes del amanecer","Por la tarde"],1],["¿Qué siguió en la niebla?",["La luna","La luz del faro","Otro barco"],1]]},
{id:"b1-mudanza",level:"B1",title:"La mudanza",minutes:4,
 vocab:[["mudanza","move (house)"],["barrio","neighbourhood"],["cajas","boxes"],["solitarias","lonely (f. pl.)"],["acostumbrarse","to get used to"],["vecinos","neighbours"]],
 text:["Cuando Marta aceptó el trabajo en otra ciudad, sabía que la mudanza sería difícil. Había vivido en el mismo barrio durante quince años y conocía cada calle.","El día de la mudanza, sus amigos la ayudaron a cargar las cajas. Al cerrar la puerta por última vez, Marta sintió que dejaba una parte de su vida atrás.","Las primeras semanas en la ciudad nueva fueron solitarias. Echaba de menos su café de siempre y a sus vecinos, que la saludaban cada mañana.","Pero poco a poco empezó a acostumbrarse. Encontró un mercado parecido, hizo amigos en el trabajo y descubrió un parque precioso cerca de casa. Entendió que un hogar no es solo un lugar: también es lo que construimos en él."],
 questions:[["¿Por qué se mudó Marta?",["Por un trabajo nuevo","Para estudiar","Por su familia"],0],["¿Cuánto tiempo vivió en su barrio?",["Cinco años","Quince años","Veinte años"],1],["¿Qué entendió al final?",["Que debía volver","Que un hogar también se construye","Que la ciudad era mejor"],1]]},
{id:"b1-jardin",level:"B1",title:"El jardín comunitario",minutes:4,
 vocab:[["huerto","vegetable garden"],["semillas","seeds"],["regar","to water"],["cosecha","harvest"],["compartir","to share"],["terreno","plot of land"]],
 text:["Detrás de la biblioteca había un terreno vacío lleno de piedras y hierba alta. Un grupo de vecinos propuso convertirlo en un huerto comunitario.","Al principio, el ayuntamiento dudó, pero los vecinos presentaron un plan claro: cada familia cuidaría una parte y iban a compartir la cosecha.","En primavera plantaron semillas de tomate, lechuga y zanahoria. Los niños aprendieron a regar sin gastar demasiada agua, y los mayores enseñaron trucos que ningún libro explicaba.","En agosto, la primera cosecha llenó varias mesas. Lo más importante no fueron los tomates, sino que vecinos que apenas se conocían ahora se saludaban por su nombre."],
 questions:[["¿Dónde estaba el terreno?",["Detrás de la biblioteca","Junto al río","En la plaza"],0],["¿Qué plantaron en primavera?",["Flores","Tomate, lechuga y zanahoria","Árboles frutales"],1],["¿Qué fue lo más importante?",["Los tomates","El dinero","Que los vecinos se conocieran"],2]]},
{id:"b1-carta",level:"B1",title:"La carta que nunca llegó",minutes:4,
 vocab:[["carta","letter"],["sobre","envelope (here; also \u2018on/about\u2019)"],["dirección","address"],["destinataria","recipient (f.)"],["antigua","old (f.)"],["entregó","delivered / handed over"]],
 text:["En la oficina de correos, Elena encontró una carta muy antigua detrás de un mueble. El sobre estaba amarillo y la dirección apenas se leía.","La carta era de 1962. Un joven escribía a su novia para pedirle que lo esperara hasta su regreso del servicio militar.","Elena investigó durante semanas. Descubrió que la destinataria todavía vivía en el mismo pueblo, ahora con ochenta años.","Cuando Elena le entregó la carta, la mujer la abrió con manos temblorosas. «Él volvió, nos casamos y vivimos felices», dijo sonriendo. «Pero siempre quise saber qué decía esta carta»."],
 questions:[["¿De qué año era la carta?",["1952","1962","1972"],1],["¿Quién la escribió?",["Un soldado joven","Un cartero","Un profesor"],0],["¿Qué pasó con la pareja?",["Nunca se vieron","Se casaron y fueron felices","Se mudaron lejos"],1]]},
{id:"b1-empresa",level:"B1",title:"Empezar de cero",minutes:4,
 vocab:[["empresa","company"],["ahorros","savings"],["clientes","clients"],["riesgo","risk"],["fracasar","to fail"],["orgulloso","proud"]],
 text:["Después de diez años trabajando para otros, Raúl decidió abrir su propia empresa de reparación de bicicletas. Usó casi todos sus ahorros y sabía que el riesgo era grande.","Los primeros meses fueron duros. Había días sin clientes y noches en las que pensaba que iba a fracasar.","Pero Raúl hizo algo distinto: explicaba cada reparación y enseñaba a los clientes a cuidar su bicicleta. La gente empezó a recomendarlo a sus amigos.","Un año después contrató a su primer empleado. No era rico, pero estaba orgulloso: había construido algo suyo, pieza a pieza."],
 questions:[["¿Qué empresa abrió Raúl?",["Una tienda de coches","Reparación de bicicletas","Una cafetería"],1],["¿Qué hacía distinto?",["Precios muy bajos","Explicaba y enseñaba a los clientes","Trabajaba de noche"],1],["¿Cómo se sentía un año después?",["Orgulloso","Arrepentido","Cansado de todo"],0]]},
{id:"b1-rio",level:"B1",title:"El río en verano",minutes:4,
 vocab:[["río","river"],["sequía","drought"],["puente","bridge"],["orilla","riverbank"],["prohibió","forbade"],["cuidar","to look after"]],
 text:["Aquel verano hizo tanto calor que el río bajó más que nunca. Los mayores del pueblo hablaban de una sequía parecida hacía cuarenta años.","Los niños ya no podían bañarse donde antes, porque el agua apenas les llegaba a las rodillas. En la orilla aparecieron piedras que nadie había visto.","El ayuntamiento prohibió regar los jardines durante el día y pidió a todos cuidar cada litro. Algunos se quejaron, pero la mayoría colaboró.","Cuando por fin llovió en septiembre, el pueblo entero salió al puente a mirar. El río volvía a sonar como antes, y todos entendieron mejor su valor."],
 questions:[["¿Qué pasó con el río?",["Se desbordó","Bajó por la sequía","Se congeló"],1],["¿Qué prohibió el ayuntamiento?",["Bañarse","Regar jardines durante el día","Cruzar el puente"],1],["¿Cuándo llovió por fin?",["En agosto","En septiembre","En octubre"],1]]},
{id:"b1-teatro",level:"B1",title:"La obra de teatro",minutes:4,
 vocab:[["obra","play (theatre)"],["escenario","stage"],["ensayando","rehearsing"],["público","audience"],["olvidó","forgot (olvidar)"],["aplausos","applause"]],
 text:["El grupo de teatro del instituto llevaba tres meses ensayando una obra clásica. Carmen, la protagonista, se sabía el texto de memoria.","La noche del estreno, el salón estaba lleno. Carmen salió al escenario, miró al público y, de repente, olvidó su primera frase.","El silencio duró unos segundos eternos. Entonces su compañero improvisó una pregunta que no estaba en el guion, y Carmen recordó todo.","La obra terminó con grandes aplausos. Carmen aprendió que en el teatro, como en la vida, lo importante no es no fallar, sino saber seguir."],
 questions:[["¿Cuánto tiempo ensayaron?",["Un mes","Tres meses","Un año"],1],["¿Qué le pasó a Carmen en el escenario?",["Se cayó","Olvidó su primera frase","Se rio"],1],["¿Quién la ayudó?",["El director","Su compañero","El público"],1]]},
{id:"b1-abuelo",level:"B1",title:"Las historias del abuelo",minutes:4,
 vocab:[["abuelo","grandfather"],["juventud","youth"],["grabadora","recorder"],["memoria","memory"],["grabar","to record"],["tesoro","treasure"]],
 text:["Cada domingo, el abuelo de Iván contaba historias de su juventud: el viaje en barco, el trabajo en el campo, la primera radio del pueblo.","Iván se dio cuenta de que aquellas historias solo existían en la memoria de su abuelo. Si él faltaba algún día, se perderían para siempre.","Así que llevó una grabadora y empezó a grabar cada domingo. Al principio el abuelo estaba tímido, pero pronto hablaba como si volviera a tener veinte años.","Hoy la familia tiene horas de grabaciones. Para Iván, son un tesoro más valioso que cualquier herencia."],
 questions:[["¿Cuándo contaba historias el abuelo?",["Cada domingo","Cada noche","En Navidad"],0],["¿Por qué grabó Iván las historias?",["Para venderlas","Para que no se perdieran","Para la escuela"],1],["¿Cómo se sentía el abuelo al grabar?",["Enfadado","Tímido al principio","Aburrido"],1]]},
{id:"b1-clima",level:"B1",title:"Un invierno distinto",minutes:4,
 vocab:[["invierno","winter"],["nieve","snow"],["calefacción","heating"],["ahorrar","to save"],["factura","bill"],["manta","blanket"]],
 text:["Aquel invierno fue el más frío en décadas. La nieve cubrió las calles durante semanas y la calefacción funcionaba todo el día.","Cuando llegó la primera factura, la familia de Nuria se asustó: era el doble de lo normal. Tenían que ahorrar energía sin pasar frío.","Bajaron la calefacción dos grados, cerraron las habitaciones que no usaban y cada uno tenía su manta en el sofá. También cocinaban más sopas y guisos, que calentaban la casa y el ánimo.","Al final del invierno, la factura bajó mucho. Nuria descubrió que algunos cambios pequeños, hechos juntos, pesan menos de lo que parecen."],
 questions:[["¿Cómo fue aquel invierno?",["Suave","El más frío en décadas","Lluvioso"],1],["¿Qué les asustó?",["La nieve","La factura","El viento"],1],["¿Qué cambios hicieron?",["Se mudaron","Bajaron la calefacción y usaron mantas","Compraron otra casa"],1]]},
{id:"b2-biblioteca",level:"B2",title:"La última biblioteca",minutes:5,
 vocab:[["presupuesto","budget"],["recortes","cuts"],["firmas","signatures"],["sostenían","argued / maintained"],["a largo plazo","in the long term"],["patrimonio","heritage"]],
 text:["Cuando el ayuntamiento anunció que la biblioteca del barrio cerraría por falta de presupuesto, casi nadie lo creyó. Era el único lugar donde los estudiantes podían estudiar en silencio y donde los jubilados leían el periódico cada mañana.","Lucía, que había aprendido a leer entre aquellas estanterías, organizó una recogida de firmas. En dos semanas reunió más de cuatro mil, aunque algunos vecinos sostenían que protestar no serviría de nada frente a los recortes.","En la reunión con la concejala, Lucía no habló solo de libros. Presentó datos: cursos de informática para mayores, ayuda con trámites, un club de lectura que llevaba veinte años funcionando. Argumentó que cerrar la biblioteca saldría más caro a largo plazo que mantenerla.","La biblioteca no solo sobrevivió: el ayuntamiento aprobó una pequeña reforma. Lucía comprendió que defender el patrimonio de un barrio exige algo más que nostalgia; exige pruebas, paciencia y vecinos dispuestos a presentarse."],
 questions:[["¿Por qué querían cerrar la biblioteca?",["Por falta de presupuesto","Por una reforma","Porque no iba nadie"],0],["¿Cuántas firmas reunió Lucía?",["Cuatrocientas","Más de cuatro mil","Cuarenta mil"],1],["¿Qué argumentó Lucía?",["Que los libros eran bonitos","Que cerrarla saldría más caro a largo plazo","Que ella trabajaría gratis"],1]]},
{id:"b2-emigrante",level:"B2",title:"Volver después de veinte años",minutes:5,
 vocab:[["emigró","emigrated"],["arraigo","roots / rootedness"],["distancia","distance"],["reconocía","recognised"],["pertenecía","belonged"],["regresar","to return"]],
 text:["Andrés emigró a los veintidós años con una maleta y la promesa de volver en dos. Pasaron veinte, durante los cuales construyó una vida, una familia y una carrera en otro país.","Al regresar para la jubilación de su madre, caminó por calles que reconocía y, al mismo tiempo, desconocía. La panadería de su infancia era ahora una tienda de teléfonos; sin embargo, el olor del mercado seguía siendo exactamente el mismo.","Sus amigos de juventud lo recibieron con cariño, pero las conversaciones revelaban una distancia inevitable: ellos compartían recuerdos recientes que él no tenía, y él contaba una vida que ellos apenas imaginaban.","En el avión de vuelta, Andrés entendió que el arraigo no es un lugar único. Pertenecía a dos sitios a la vez, y aunque eso a veces dolía, también era una forma de riqueza."],
 questions:[["¿Cuánto tiempo pasó fuera Andrés?",["Dos años","Veinte años","Diez años"],1],["¿Qué seguía igual en su pueblo?",["La panadería","El olor del mercado","Su casa"],1],["¿Qué entendió al final?",["Que debía quedarse","Que pertenecía a dos sitios","Que emigrar fue un error"],1]]},
{id:"b2-agua",level:"B2",title:"El acuerdo del agua",minutes:5,
 vocab:[["embalse","reservoir"],["regadío","irrigation"],["negociar","to negotiate"],["escasez","scarcity"],["reparto","distribution / sharing out"],["sequía","drought"]],
 text:["La sequía había reducido el embalse a menos de un tercio de su capacidad, y los agricultores de la comarca se disputaban cada litro para el regadío.","El alcalde convocó a representantes de los cinco pueblos afectados. Las primeras reuniones fueron tensas: cada uno defendía sus cultivos como si fueran los únicos.","Una ingeniera joven propuso algo distinto: medir el consumo real de cada explotación y negociar un reparto según la necesidad, no según la costumbre. Algunos protestaron, pero los datos eran difíciles de discutir.","El acuerdo no dejó a nadie completamente satisfecho, lo cual, según la ingeniera, era señal de que era justo. Aquel verano, pese a la escasez, nadie perdió toda su cosecha."],
 questions:[["¿Cuál era el problema?",["Una inundación","La escasez de agua por la sequía","El precio de los cultivos"],1],["¿Qué propuso la ingeniera?",["Cerrar el embalse","Repartir según la necesidad medida","Traer agua de lejos"],1],["¿Por qué era justo el acuerdo según ella?",["Porque todos ganaron","Porque nadie quedó del todo satisfecho","Porque lo firmó el alcalde"],1]]},
{id:"b2-oficio",level:"B2",title:"El último relojero",minutes:5,
 vocab:[["relojes","watches / clocks"],["taller","workshop"],["piezas","parts / pieces"],["aprendiz","apprentice"],["paciencia","patience"],["heredados","inherited"]],
 text:["Don Aurelio llevaba cincuenta años reparando relojes en un taller diminuto, rodeado de piezas que ya nadie fabricaba. Sus clientes venían de toda la provincia, a menudo con relojes heredados de sus abuelos.","Cuando cumplió setenta años, su familia le pidió que se jubilara. Él respondía que un oficio como el suyo no se abandona: se transmite, si es que aparece alguien dispuesto a aprenderlo.","Ese alguien fue Nadia, una estudiante de ingeniería que entró un día a preguntar cómo funcionaba un mecanismo de cuerda y se quedó tres horas mirando. Empezó como aprendiz los sábados.","Dos años después, Nadia reparaba sola los relojes más sencillos. Don Aurelio decía que la paciencia no se enseña con palabras, sino compartiendo el banco de trabajo."],
 questions:[["¿Cuánto tiempo llevaba don Aurelio en el oficio?",["Veinte años","Cincuenta años","Setenta años"],1],["¿Quién fue su aprendiz?",["Su hija","Nadia, una estudiante","Un vecino"],1],["¿Cómo se enseña la paciencia según él?",["Con libros","Compartiendo el banco de trabajo","Con exámenes"],1]]},
{id:"b2-prensa",level:"B2",title:"La noticia que no era",minutes:5,
 vocab:[["titular","headline"],["rumor","rumour"],["verificación","verification"],["fuente","source"],["desmintió","denied / debunked"],["difundir","to spread"]],
 text:["El titular apareció un martes por la mañana y en pocas horas todo el pueblo lo compartía: iban a cerrar la fábrica que empleaba a trescientas personas.","Marina, periodista del diario local, llamó a la empresa antes de publicar nada. La dirección lo desmintió, pero el rumor ya corría más rápido que cualquier verificación.","Su artículo explicó paso a paso cómo había nacido el bulo: una foto antigua, un comentario sacado de contexto y decenas de reenvíos sin comprobar la fuente.","La fábrica no cerró, aunque el susto dejó una lección. Marina solía decir que difundir una noticia tarda un segundo, pero deshacer el daño puede llevar meses."],
 questions:[["¿Qué decía el titular?",["Que la fábrica cerraba","Que la fábrica crecía","Que habría huelga"],0],["¿Qué hizo Marina antes de publicar?",["Compartió el rumor","Llamó a la empresa para verificar","Esperó una semana"],1],["¿Cómo nació el bulo?",["De un comunicado oficial","De una foto antigua y reenvíos sin comprobar","De una entrevista"],1]]},
{id:"b2-cocina",level:"B2",title:"Cocinar para desconocidos",minutes:5,
 vocab:[["comedor social","soup kitchen / community canteen"],["voluntarios","volunteers"],["donaciones","donations"],["dignidad","dignity"],["turnos","shifts"],["aprovechar","to make use of"]],
 text:["El comedor social del barrio funcionaba con donaciones irregulares y un grupo de voluntarios que se turnaban según podían. Algunos días sobraba pan; otros, faltaba casi todo.","Carmen, cocinera jubilada, propuso organizar los turnos y aprovechar mejor lo que llegaba: con verduras feas se hacían sopas excelentes, y el pan duro se convertía en pudín.","Insistió además en un detalle que algunos consideraban menor: servir en platos de verdad, con mantel, y llamar a cada persona por su nombre. La dignidad, decía, también alimenta.","Con el tiempo, varios comensales empezaron a ayudar en la cocina. El comedor dejó de ser un lugar donde unos daban y otros recibían, para convertirse en una mesa compartida."],
 questions:[["¿Cómo funcionaba el comedor?",["Con un presupuesto fijo","Con donaciones y voluntarios","Como un restaurante"],1],["¿Qué detalle defendía Carmen?",["Servir con dignidad: platos, mantel y nombres","Cobrar poco","Cerrar los domingos"],0],["¿Qué cambió con el tiempo?",["Cerró el comedor","Algunos comensales empezaron a ayudar","Llegaron más donaciones"],1]]},
{id:"b2-montana",level:"B2",title:"La ruta de invierno",minutes:5,
 vocab:[["sendero","path / trail"],["refugio","mountain hut / shelter"],["previsión","forecast"],["retroceder","to turn back"],["cumbre","summit"],["experiencia","experience"]],
 text:["Pablo y su hermana llevaban meses preparando la subida a la cumbre más alta de la sierra. Conocían el sendero de verano, pero en invierno la montaña cambia de carácter.","La previsión anunciaba viento fuerte a partir del mediodía. Aun así salieron temprano, con la idea de llegar al refugio antes de que empeorara el tiempo.","A mitad de camino, la niebla cerró el sendero y las marcas desaparecieron bajo la nieve. Pablo quiso seguir; su hermana, con más experiencia, insistió en retroceder mientras aún podían orientarse.","Bajaron sin hacer cumbre y con cierta frustración. Semanas después supieron que aquella tarde hubo un rescate en la misma ruta. Entendieron que renunciar a tiempo también es una forma de llegar."],
 questions:[["¿Qué anunciaba la previsión?",["Sol todo el día","Viento fuerte desde el mediodía","Lluvia ligera"],1],["¿Por qué retrocedieron?",["Por cansancio","Porque la niebla ocultó el sendero","Porque se acabó la comida"],1],["¿Qué supieron semanas después?",["Que la ruta cerró","Que hubo un rescate aquella tarde","Que otros hicieron cumbre"],1]]},
{id:"b2-herencia",level:"B2",title:"La casa de la herencia",minutes:5,
 vocab:[["heredaron","inherited (heredar)"],["incómodas","uncomfortable (f. pl.)"],["mediadora","mediator (f.)"],["acuerdo","agreement"],["recuerdos","memories"],["alquilarla","to rent it out"]],
 text:["Al morir su madre, los tres hermanos heredaron la casa familiar. Uno quería venderla cuanto antes, otra deseaba quedársela, y el tercero no decía nada, que era su manera de decirlo todo.","Las primeras conversaciones fueron incómodas. Cada uno defendía su posición con argumentos económicos, aunque en el fondo hablaban de recuerdos: el patio, la cocina, las Navidades de la infancia.","Una mediadora les ayudó a separar dos preguntas: qué valía la casa en dinero y qué valía para cada uno. Resultó que no todos necesitaban lo mismo.","El acuerdo final fue alquilarla durante dos años y decidir después. No fue perfecto, pero les dio tiempo, y a veces el tiempo es exactamente lo que una familia necesita para no romperse."],
 questions:[["¿Qué heredaron los hermanos?",["Un negocio","La casa familiar","Un terreno"],1],["¿De qué hablaban en el fondo?",["De dinero","De recuerdos","De impuestos"],1],["¿Cuál fue el acuerdo?",["Venderla enseguida","Alquilarla dos años y decidir después","Demolerla"],1]]},
];

  var LEVELS = ['A1', 'A2', 'B1', 'B2'];
  var KEY = 'anf-graded-library-v1';
  var LADDER = [1, 3, 7, 16, 35]; /* days */
  var WRITING = {
    A1: 'Escribe tres frases sobre tu día. Usa dos palabras de la lista.',
    A2: 'Escribe un párrafo corto: ¿qué pasó ayer? Usa tres palabras de la lista.',
    B1: 'Escribe tu opinión sobre el tema de la historia en cinco frases.',
    B2: 'Escribe un argumento a favor y otro en contra del tema de la historia.'
  };

  function storyById(id) {
    for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) return STORIES[i];
    return null;
  }
  function byLevel(level) {
    return STORIES.filter(function (s) { return level === 'ALL' || s.level === level; });
  }
  function wordCount(s) { return s.text.join(' ').split(/\s+/).filter(Boolean).length; }
  function cardId(storyId, es) { return es.toLowerCase(); } /* keyed by word: duplicates across stories share one card */

  /* Pure SRS: grade 'again' -> due in 10 minutes, step resets;
     'good' -> next ladder step. Never invents mastery. */
  function schedule(card, grade, now) {
    var step = card && Number.isInteger(card.step) ? Math.min(Math.max(card.step, -1), LADDER.length - 1) : -1;
    if (grade === 'again') return { step: -1, due: now + 10 * 60 * 1000, reps: ((card && card.reps) || 0) + 1 };
    var next = Math.min(step + 1, LADDER.length - 1);
    return { step: next, due: now + LADDER[next] * 86400000, reps: ((card && card.reps) || 0) + 1 };
  }
  function dueCards(state, now) {
    return Object.keys(state.cards).filter(function (id) {
      var c = state.cards[id];
      return c && typeof c.due === 'number' && c.due <= now;
    }).sort(function (a, b) { return state.cards[a].due - state.cards[b].due; });
  }
  /* Hostile-state fence: unknown stories/cards dropped, numbers
     clamped, corrupt shapes become empty — never a crash, never
     invented progress. */
  function sanitizeState(raw) {
    var out = { done: {}, quiz: {}, cards: {} };
    if (!raw || typeof raw !== 'object') return out;
    if (raw.done && typeof raw.done === 'object') {
      Object.keys(raw.done).forEach(function (id) {
        if (storyById(id) && raw.done[id] === true) out.done[id] = true;
      });
    }
    if (raw.quiz && typeof raw.quiz === 'object') {
      Object.keys(raw.quiz).forEach(function (id) {
        var q = raw.quiz[id];
        if (storyById(id) && Number.isInteger(q) && q >= 0 && q <= 3) out.quiz[id] = q;
      });
    }
    if (raw.cards && typeof raw.cards === 'object') {
      var knownWords = {};
      STORIES.forEach(function (st) { st.vocab.forEach(function (v) { knownWords[v[0].toLowerCase()] = true; }); });
      Object.keys(raw.cards).forEach(function (id) {
        var word = id.indexOf('::') >= 0 ? id.split('::')[1] : id; /* migrate old story::word keys */
        if (!knownWords[word]) return;
        var c = raw.cards[id];
        if (!c || typeof c !== 'object') return;
        if (typeof c.due !== 'number' || !isFinite(c.due)) return;
        out.cards[word] = {
          step: Number.isInteger(c.step) ? Math.min(Math.max(c.step, -1), LADDER.length - 1) : -1,
          due: Math.min(Math.max(c.due, 0), Date.now() + 400 * 86400000),
          reps: Number.isInteger(c.reps) && c.reps >= 0 ? Math.min(c.reps, 100000) : 0
        };
      });
    }
    return out;
  }
  function progress(state) {
    var per = {};
    LEVELS.forEach(function (l) {
      var list = byLevel(l);
      per[l] = { done: list.filter(function (s) { return state.done[s.id]; }).length, total: list.length };
    });
    return { per: per, done: Object.keys(state.done).length, total: STORIES.length };
  }
  /* Split a paragraph into plain/gloss tokens: key-vocab words
     (case-insensitive, whole word, accents exact) become tappable.
     Multi-word vocab matches as a phrase. */
  function glossTokens(paragraph, vocab) {
    var phrases = vocab.map(function (v) { return v[0]; })
      .sort(function (a, b) { return b.length - a.length; });
    var lower = paragraph.toLowerCase();
    var tokens = [], i = 0;
    while (i < paragraph.length) {
      var hit = null;
      for (var p = 0; p < phrases.length; p++) {
        var ph = phrases[p].toLowerCase();
        if (lower.substr(i, ph.length) !== ph) continue;
        var before = i === 0 ? ' ' : paragraph[i - 1];
        var after = paragraph[i + ph.length] || ' ';
        if (/[\wáéíóúüñ]/i.test(before) || /[\wáéíóúüñ]/i.test(after)) continue;
        hit = phrases[p]; break;
      }
      if (hit) {
        var en = '';
        vocab.forEach(function (v) { if (v[0] === hit) en = v[1]; });
        tokens.push({ text: paragraph.substr(i, hit.length), gloss: en, es: hit });
        i += hit.length;
      } else {
        var j = i + 1;
        while (j < paragraph.length) {
          var stop = false;
          for (var q = 0; q < phrases.length; q++) {
            if (lower.substr(j, phrases[q].length) === phrases[q].toLowerCase()) { stop = true; break; }
          }
          if (stop) break;
          j++;
        }
        tokens.push({ text: paragraph.slice(i, j) });
        i = j;
      }
    }
    return tokens;
  }

  function shuffledOptions(storyId, qi, options, answerIdx) {
    /* Correct answer rotates evenly through positions (32/32/32 over
       the library) so position-tapping scores at chance; the two
       distractors swap by a stable hash. */
    var storyIdx = 0;
    for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === storyId) storyIdx = i;
    var pos = (storyIdx * 3 + qi) % 3;
    var others = options.map(function (_, i) { return i; }).filter(function (i) { return i !== answerIdx; });
    var seed = 0, key = storyId + ':' + qi;
    for (var j = 0; j < key.length; j++) seed = (seed * 31 + key.charCodeAt(j)) >>> 0;
    if (seed % 2) others.reverse();
    var out = others.slice();
    out.splice(pos, 0, answerIdx);
    return out;
  }
  var api = { STORIES: STORIES, LEVELS: LEVELS, LADDER: LADDER, WRITING: WRITING,
    storyById: storyById, byLevel: byLevel, wordCount: wordCount, cardId: cardId,
    schedule: schedule, dueCards: dueCards, sanitizeState: sanitizeState,
    progress: progress, glossTokens: glossTokens, shuffledOptions: shuffledOptions };
  root.ANF_GRADED_LIBRARY = api;
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }
  if (typeof document === 'undefined') return;

  function canPersist() {
    return !!(root.AnFSpanishSafe && typeof root.AnFSpanishSafe.shouldPersist === 'function' &&
      root.AnFSpanishSafe.shouldPersist());
  }
  function load() {
    if (!canPersist()) return sanitizeState(null); /* private session: no durable progress shown or kept */
    try { return sanitizeState(JSON.parse(root.localStorage.getItem(KEY) || '{}')); }
    catch (e) { return sanitizeState(null); }
  }
  function save(state) {
    if (!canPersist()) return false; /* fail closed if the guard is absent */
    try { root.localStorage.setItem(KEY, JSON.stringify(state)); return true; }
    catch (e) { return false; }
  }
  /* Verified local voice only (same rule as Escenas): localService
     Spanish voice in the chosen variant, substitute labelled,
     network voices never used, no voice = honest read-aloud. */
  function localSpanishVoice() {
    if (!root.speechSynthesis || !root.speechSynthesis.getVoices) return null;
    var vs = root.speechSynthesis.getVoices() || [];
    var want = 'es-mx';
    try { var v = root.localStorage.getItem('anf-spanish-voice'); want = v === 'es' ? 'es-es' : v === 'ar' ? 'es-ar' : 'es-mx'; } catch (e) {}
    var fallback = null;
    for (var i = 0; i < vs.length; i++) {
      if (!vs[i].lang || !vs[i].localService) continue;
      if (/bad news|good news|bells|boing|bubbles|cellos|deranged|hysterical|pipe organ|trinoids|zarvox/i.test(vs[i].name || '')) continue;
      var lang = vs[i].lang.replace('_', '-').toLowerCase();
      if (lang === want) return { voice: vs[i], exact: true, want: want };
      if (lang.indexOf('es') === 0 && !fallback) fallback = vs[i];
    }
    return fallback ? { voice: fallback, exact: false, want: want } : null;
  }
  var hearToken = 0;
  function hear(text, statusEl, rate) {
    var token = ++hearToken;
    function attempt(waited) {
      if (token !== hearToken) return;
      var voices = (root.speechSynthesis && root.speechSynthesis.getVoices) ? (root.speechSynthesis.getVoices() || []) : [];
      if (!voices.length && root.speechSynthesis && !waited) {
        if (statusEl) statusEl.textContent = 'Checking this device’s voices…';
        var doneWait = false;
        var go = function () { if (!doneWait) { doneWait = true; attempt(true); } };
        if (root.speechSynthesis.addEventListener) root.speechSynthesis.addEventListener('voiceschanged', go, { once: true });
        setTimeout(go, 900);
        return;
      }
      var found = localSpanishVoice();
      var v = found && found.voice;
      if (!v || !root.SpeechSynthesisUtterance) {
        if (statusEl) statusEl.textContent = 'No local Spanish voice reported on this device — nothing was played. Read it aloud yourself.';
        return;
      }
      root.speechSynthesis.cancel();
      var label = found.exact ? 'local ' + v.lang + ' voice (' + v.name + ')'
        : 'substitute local ' + v.lang + ' voice (' + v.name + ') — no local ' + found.want + ' voice, variant differs';
      /* Sentence by sentence so long stories do not stall the engine. */
      var parts = text.match(/[^.!?…]+[.!?…]+["»”']?\s*/g) || [text];
      var idx = 0;
      function next() {
        if (token !== hearToken || idx >= parts.length) {
          if (token === hearToken && statusEl) statusEl.textContent = 'Finished with this device’s ' + label + '. Ears verdict is yours.';
          return;
        }
        var u = new root.SpeechSynthesisUtterance(parts[idx].trim());
        u.voice = v; u.lang = v.lang; u.rate = rate || 0.92;
        u.onstart = function () { if (statusEl) statusEl.textContent = 'Playing sentence ' + (idx + 1) + ' of ' + parts.length + ' with this device’s ' + label + '.'; };
        var settled = false;
        var watchdog = setTimeout(function () {
          if (settled || token !== hearToken) return;
          settled = true;
          if (root.speechSynthesis) root.speechSynthesis.cancel();
          if (statusEl) statusEl.textContent = 'Voice stalled and was stopped — nothing more was heard.';
        }, 20000 + parts[idx].length * 200);
        u.onend = function () { if (settled) return; settled = true; clearTimeout(watchdog); idx++; next(); };
        u.onerror = function () { if (settled || token !== hearToken) return; settled = true; clearTimeout(watchdog); if (statusEl) statusEl.textContent = 'Voice failed to play — nothing more was heard.'; };
        root.speechSynthesis.speak(u);
      }
      next();
    }
    attempt(false);
  }
  function stopHear(statusEl) {
    hearToken++;
    if (root.speechSynthesis) root.speechSynthesis.cancel();
    if (statusEl) statusEl.textContent = 'Stopped.';
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function mount() {
    var host = document.getElementById('view-stories') || document.querySelector('main');
    if (!host || document.getElementById('graded-library')) return;
    var state = load();
    var level = 'ALL';
    var drafts = {};
    var sec = el('section', 'card'); sec.id = 'graded-library';
    sec.innerHTML =
      '<h2>Biblioteca graduada — historias A1 a B2</h2>' +
      '<p class="muted small">32 short original stories written for this app (8 each at A1, A2, B1, B2; ' +
      '37–151 words each — a few minutes with the words and questions, not long readers). Levels are by ' +
      'authored difficulty, not checked against a CEFR word list, and there is no full English translation — ' +
      'key-word meanings only. Inspired by a free graded-story site studied Dec 2026; no story, text or ' +
      'illustration copied. This shelf is separate from the same-plot graded stories below. Learn the key ' +
      'words first, tap highlighted words while reading, listen with this device’s verified local Spanish ' +
      'voice if it has one (otherwise read aloud yourself), answer three questions, and send key words to ' +
      'this library’s own review queue (separate from the main Review deck). Progress stays on this device; ' +
      'private-session progress is not saved or shown.</p>' +
      '<p class="gl-progress muted small" aria-live="polite"></p>' +
      '<div class="gl-levels" role="group" aria-label="Story level"></div>' +
      '<div class="gl-list"></div>' +
      '<div class="gl-reader"></div>' +
      '<h3>Repaso — palabras guardadas</h3>' +
      '<p class="gl-srs-status muted small" aria-live="polite"></p>' +
      '<div class="gl-srs"></div>';
    var list0 = document.getElementById('story-list');
    if (list0 && list0.parentNode === host) host.insertBefore(sec, list0);
    else host.appendChild(sec);
    if (root.MutationObserver) {
      new root.MutationObserver(function () {
        if (!document.getElementById('graded-library')) mount();
      }).observe(host, { childList: true });
    }
    var style = el('style');
    style.textContent =
      '#graded-library button{min-height:48px;min-width:48px}' +
      '#graded-library .gl-levels button{margin:0 6px 8px 0}' +
      '#graded-library .gl-levels button[aria-pressed="true"]{outline:3px solid currentColor;outline-offset:2px;font-weight:700}' +
      '#graded-library .gl-story{display:block;width:100%;text-align:left;margin:8px 0;padding:12px}' +
      '#graded-library .gl-vocab{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin:10px 0}' +
      '#graded-library .gl-word{padding:10px;text-align:left}' +
      '#graded-library .gl-gloss{background:none;border:none;border-bottom:2px dotted currentColor;padding:14px 3px;margin:-14px -1px;min-height:0;min-width:0;font:inherit;color:inherit;cursor:pointer;position:relative}' +
      '#graded-library .gl-text{font-size:1.12rem;line-height:1.65}' +
      '#graded-library .gl-q button{display:block;width:100%;text-align:left;margin:6px 0;padding:12px}' +
      '#graded-library textarea{width:100%;min-height:96px}';
    sec.appendChild(style);

    var progressEl = sec.querySelector('.gl-progress');
    var levelsEl = sec.querySelector('.gl-levels');
    var listEl = sec.querySelector('.gl-list');
    var readerEl = sec.querySelector('.gl-reader');
    var srsStatus = sec.querySelector('.gl-srs-status');
    var srsEl = sec.querySelector('.gl-srs');

    function persist(statusEl) {
      var okSave = save(state);
      if (!okSave && statusEl) {
        statusEl.textContent += ' (Not saved: private session or storage unavailable — this will not be kept.)';
      }
      return okSave;
    }
    function renderProgress() {
      var p = progress(state);
      progressEl.textContent = 'Finished ' + p.done + ' of ' + p.total + ' stories · ' +
        LEVELS.map(function (l) { return l + ' ' + p.per[l].done + '/' + p.per[l].total; }).join(' · ') +
        ' · ' + Object.keys(state.cards).length + ' words in review.';
    }
    function renderLevels() {
      levelsEl.innerHTML = '';
      ['ALL'].concat(LEVELS).forEach(function (l) {
        var b = el('button', null, l === 'ALL' ? 'Todas (32)' : l + ' (' + byLevel(l).length + ')');
        b.type = 'button';
        b.setAttribute('aria-pressed', level === l ? 'true' : 'false');
        b.onclick = function () { level = l; renderLevels(); renderList(); };
        levelsEl.appendChild(b);
      });
    }
    function renderList() {
      listEl.innerHTML = '';
      byLevel(level).forEach(function (s) {
        var b = el('button', 'gl-story');
        b.type = 'button';
        var mark = state.done[s.id] ? '✓ ' : '';
        var quiz = state.quiz[s.id] != null ? ' · questions ' + state.quiz[s.id] + '/3' : '';
        b.textContent = mark + s.level + ' · ' + s.title + ' · ' + wordCount(s) + ' words · about ' +
          s.minutes + ' min with words + questions' + quiz;
        b.onclick = function () { openStory(s); };
        listEl.appendChild(b);
      });
    }
    function addCard(story, es, statusEl) {
      var id = cardId(story.id, es);
      if (state.cards[id]) {
        if (statusEl) statusEl.textContent = '“' + es + '” is already in your review queue.';
        return false;
      }
      state.cards[id] = { step: -1, due: Date.now(), reps: 0 };
      renderProgress(); renderSrs();
      if (statusEl) statusEl.textContent = '“' + es + '” added to this library’s review queue — due now below.';
      persist(statusEl);
      return true;
    }
    function openStory(s) {
      stopHear(null);
      readerEl.innerHTML = '';
      var status = el('p', 'muted small'); status.setAttribute('aria-live', 'polite');
      var head = el('h3', null, s.level + ' · ' + s.title); head.tabIndex = -1;
      readerEl.appendChild(head);
      readerEl.appendChild(el('p', 'muted small',
        wordCount(s) + ' words · about ' + s.minutes + ' minutes. First, the key words — tap one to see its meaning and hear it.'));
      var vocabEl = el('div', 'gl-vocab');
      s.vocab.forEach(function (v) {
        var b = el('button', 'gl-word', v[0]);
        b.type = 'button';
        b.setAttribute('aria-label', 'Key word ' + v[0] + ': show meaning and hear it');
        var shown = false;
        b.onclick = function () {
          shown = !shown;
          b.textContent = shown ? v[0] + ' — ' + v[1] : v[0];
          if (shown) hear(v[0], status);
        };
        vocabEl.appendChild(b);
      });
      readerEl.appendChild(vocabEl);
      var addAll = el('button', null, 'Add all key words to review');
      addAll.type = 'button';
      addAll.onclick = function () {
        var added = 0;
        s.vocab.forEach(function (v) {
          var id = cardId(s.id, v[0]);
          if (!state.cards[id]) { state.cards[id] = { step: -1, due: Date.now(), reps: 0 }; added++; }
        });
        renderProgress(); renderSrs();
        status.textContent = added ? added + ' words added to this library’s review queue.' :
          'All key words are already in this library’s review queue.';
        persist(status);
      };
      readerEl.appendChild(addAll);
      var listen = el('button', null, 'Listen to the story');
      listen.type = 'button';
      listen.onclick = function () { hear(s.text.join(' '), status, s.level === 'A1' ? 0.85 : 0.92); };
      var stop = el('button', null, 'Stop');
      stop.type = 'button';
      stop.onclick = function () { stopHear(status); };
      readerEl.appendChild(listen); readerEl.appendChild(stop);
      readerEl.appendChild(status);
      readerEl.appendChild(el('p', 'muted small', 'Tap a highlighted word for its meaning here.'));
      var glossLine = el('p', 'small'); glossLine.setAttribute('aria-live', 'polite');
      s.text.forEach(function (para) {
        var p = el('p', 'gl-text');
        glossTokens(para, s.vocab).forEach(function (t) {
          if (!t.gloss) { p.appendChild(document.createTextNode(t.text)); return; }
          var b = el('button', 'gl-gloss', t.text);
          b.type = 'button';
          b.setAttribute('aria-label', t.text + ': show meaning');
          b.onclick = function () {
            glossLine.textContent = '';
            glossLine.appendChild(document.createTextNode(t.es + ' — ' + t.gloss + '. '));
            var add = el('button', null, 'Add to review');
            add.type = 'button';
            add.onclick = function () { addCard(s, t.es, status); };
            glossLine.appendChild(add);
          };
          p.appendChild(b);
        });
        readerEl.appendChild(p);
      });
      readerEl.appendChild(glossLine);
      readerEl.appendChild(el('h3', null, 'Preguntas'));
      var answered = {}, right = 0;
      s.questions.forEach(function (q, qi) {
        var box = el('div', 'gl-q');
        box.appendChild(el('p', null, (qi + 1) + '. ' + q[0]));
        var fb = el('p', 'small'); fb.setAttribute('aria-live', 'polite');
        shuffledOptions(s.id, qi, q[1], q[2]).forEach(function (oi) {
          var opt = q[1][oi];
          var b = el('button', null, opt);
          b.type = 'button';
          b.onclick = function () {
            if (answered[qi]) return;
            answered[qi] = true;
            var ok = oi === q[2];
            if (ok) right++;
            fb.textContent = ok ? 'Correcto.' :
              'No — la respuesta es: ' + q[1][q[2]] + '. Vuelve a leer esa parte.';
            if (Object.keys(answered).length === s.questions.length) {
              if (state.quiz[s.id] == null || right > state.quiz[s.id]) state.quiz[s.id] = right;
              if (right >= 2) state.done[s.id] = true;
              renderProgress(); renderList();
              fb.textContent += right >= 2
                ? ' Historia terminada: ' + right + ' de ' + s.questions.length + '.'
                : ' ' + right + ' de ' + s.questions.length + ' — todavía no cuenta como terminada; relee y reintenta.';
              persist(fb);
            }
          };
          box.appendChild(b);
        });
        box.appendChild(fb);
        readerEl.appendChild(box);
      });
      readerEl.appendChild(el('h3', null, 'Escribe un poco'));
      readerEl.appendChild(el('p', 'muted small', 'Sobre «' + s.title + '»: ' + WRITING[s.level] +
        ' This writing is not saved, sent or graded; the draft stays here while the app is open.'));
      var ta = el('textarea');
      ta.value = drafts[s.id] || '';
      ta.oninput = function () { drafts[s.id] = ta.value; };
      ta.setAttribute('aria-label', 'Your writing practice');
      readerEl.appendChild(ta);
      var doneBtn = el('button', null, state.done[s.id] ? 'Finished ✓' : 'Mark as finished');
      doneBtn.type = 'button';
      doneBtn.onclick = function () {
        state.done[s.id] = true;
        renderProgress(); renderList();
        doneBtn.textContent = 'Finished ✓';
        status.textContent = 'Marked finished by you. Scoring 2 of 3 questions also finishes a story.';
        persist(status);
      };
      readerEl.appendChild(doneBtn);
      readerEl.scrollIntoView({ block: 'start' });
      head.focus({ preventScroll: true });
    }
    function renderSrs() {
      var now = Date.now();
      var due = dueCards(state, now);
      var total = Object.keys(state.cards).length;
      srsStatus.textContent = total === 0
        ? 'No words yet. Open a story and add its key words.'
        : due.length + ' due now · ' + total + ' words in the queue. ' +
          'Again returns in 10 minutes; Bien moves to the next step (1, 3, 7, 16, 35 days).';
      srsEl.innerHTML = '';
      if (!due.length) return;
      var id = due[0];
      var story = null, pair = null;
      STORIES.forEach(function (st) {
        st.vocab.forEach(function (v) {
          if (!pair && v[0].toLowerCase() === id) { story = st; pair = v; }
        });
      });
      if (!pair) return;
      var card = el('div', 'card');
      card.appendChild(el('p', 'muted small', story.level + ' · ' + story.title));
      card.appendChild(el('h3', null, pair[0]));
      var sentence = '';
      story.text.forEach(function (para) {
        para.split(/(?<=[.!?…])\s+/).forEach(function (sent) {
          if (!sentence && sent.toLowerCase().indexOf(pair[0].toLowerCase()) >= 0) sentence = sent;
        });
      });
      if (sentence) card.appendChild(el('p', 'muted small', sentence));
      var answer = el('p', 'small', '');
      var show = el('button', null, 'Show meaning');
      show.type = 'button';
      show.onclick = function () {
        answer.textContent = pair[0] + ' — ' + pair[1];
        again.disabled = false; good.disabled = false; good.focus();
      };
      var again = el('button', null, 'Otra vez');
      again.type = 'button'; again.disabled = true;
      again.onclick = function () {
        state.cards[id] = schedule(state.cards[id], 'again', Date.now());
        persist(); renderSrs();
      };
      var good = el('button', null, 'Bien');
      good.type = 'button'; good.disabled = true;
      good.onclick = function () {
        state.cards[id] = schedule(state.cards[id], 'good', Date.now());
        persist(); renderSrs();
      };
      card.appendChild(answer);
      card.appendChild(show); card.appendChild(again); card.appendChild(good);
      srsEl.appendChild(card);
    }
    renderProgress(); renderLevels(); renderList(); renderSrs();
    root.addEventListener('storage', function (e) {
      if (e.key !== KEY) return;
      state = load(); renderProgress(); renderList(); renderSrs();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(typeof window !== 'undefined' ? window : globalThis);
