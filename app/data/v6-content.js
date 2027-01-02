/* AnF Spanish — v6 content data. All original, written for this app.
   RECALL: Pimsleur-style prompted-recall items (English prompt -> say the
   Spanish aloud BEFORE the model appears). SCRIPTS: survival dialogues.
   THINKING: Language Transfer-style pause-and-answer lessons. ROLEPLAY:
   branching conversation simulations. STREET: street-Spanish packs in the
   research's ranked order — fillers first, swearing recognition-only. */
var ANF_V6 = {

  RECALL: [

    { en: "A coffee with milk, please.", es: "Un café con leche, por favor.", t: "food" },
    { en: "To take away.", es: "Para llevar.", t: "food" },
    { en: "It is very good.", es: "Está muy rico.", t: "food" },
    { en: "Hello, how are you?", es: "Hola, ¿cómo estás?", t: "greetings" },
    { en: "Good morning.", es: "Buenos días.", t: "greetings" },
    { en: "My name is Carlos.", es: "Me llamo Carlos.", t: "greetings" },
    { en: "Nice to meet you.", es: "Mucho gusto.", t: "greetings" },
    { en: "See you tomorrow.", es: "Hasta mañana.", t: "greetings" },
    { en: "Thank you very much.", es: "Muchas gracias.", t: "greetings" },
    { en: "You are welcome.", es: "De nada.", t: "greetings" },
    { en: "Excuse me.", es: "Disculpe.", t: "greetings" },
    { en: "I do not understand.", es: "No lo entiendo.", t: "essentials" },
    { en: "Can you repeat that, please?", es: "¿Puedes repetirlo, por favor?", t: "essentials" },
    { en: "I would like a coffee, please.", es: "Quisiera un café, por favor.", t: "food" },
    { en: "A glass of water, please.", es: "Un vaso de agua, por favor.", t: "food" },
    { en: "The bill, please.", es: "La cuenta, por favor.", t: "food" },
    { en: "This is delicious.", es: "Esto está delicioso.", t: "food" },
    { en: "I am vegetarian.", es: "Soy vegetariano.", t: "food" },
    { en: "How much does it cost?", es: "¿Cuánto cuesta?", t: "food" },
    { en: "One kilo of tomatoes, please.", es: "Un kilo de tomates, por favor.", t: "food" },
    { en: "I would like to order.", es: "Quisiera pedir.", t: "food" },
    { en: "Where is the station?", es: "¿Dónde está la estación?", t: "directions" },
    { en: "To the right.", es: "A la derecha.", t: "directions" },
    { en: "To the left.", es: "A la izquierda.", t: "directions" },
    { en: "Straight ahead.", es: "Todo recto.", t: "directions" },
    { en: "Is it far from here?", es: "¿Está lejos de aquí?", t: "directions" },
    { en: "How do I get to the market?", es: "¿Cómo llego al mercado?", t: "directions" },
    { en: "I am lost.", es: "Estoy perdido.", t: "directions" },
    { en: "I am learning Spanish.", es: "Estoy aprendiendo español.", t: "essentials" },
    { en: "Speak more slowly, please.", es: "Hable más despacio, por favor.", t: "essentials" },
    { en: "How do you say this?", es: "¿Cómo se dice esto?", t: "essentials" },
    { en: "I need help.", es: "Necesito ayuda.", t: "essentials" },
    { en: "What time is it?", es: "¿Qué hora es?", t: "essentials" },
    { en: "Where is the bathroom?", es: "¿Dónde está el baño?", t: "essentials" },
    { en: "I do not speak Spanish very well.", es: "No hablo muy bien español.", t: "essentials" },
    { en: "Can you help me?", es: "¿Me puedes ayudar?", t: "essentials" },
    { en: "I want to go home.", es: "Quiero ir a casa.", t: "verbs" },
    { en: "I have two brothers.", es: "Tengo dos hermanos.", t: "verbs" },
    { en: "I am from Kenya.", es: "Soy de Kenia.", t: "verbs" },
    { en: "I am tired.", es: "Estoy cansado.", t: "verbs" },
    { en: "I like music.", es: "Me gusta la música.", t: "verbs" },
    { en: "I can speak a little Spanish.", es: "Puedo hablar un poco de español.", t: "verbs" },
    { en: "I am going to travel tomorrow.", es: "Voy a viajar mañana.", t: "verbs" },
    { en: "Yesterday I went to the market.", es: "Ayer fui al mercado.", t: "verbs" },
    { en: "I was at home all day.", es: "Estuve en casa todo el día.", t: "verbs" },
    { en: "What are you doing today?", es: "¿Qué haces hoy?", t: "small talk" },
    { en: "I work in a school.", es: "Trabajo en una escuela.", t: "small talk" },
    { en: "It is very hot today.", es: "Hace mucho calor hoy.", t: "small talk" },
    { en: "I like this city a lot.", es: "Me gusta mucho esta ciudad.", t: "small talk" },
    { en: "What did you do yesterday?", es: "¿Qué hiciste ayer?", t: "small talk" },
    { en: "See you later.", es: "Hasta luego.", t: "small talk" },
    { en: "Have a good day!", es: "¡Que tengas un buen día!", t: "small talk" },
    { en: "I am happy to be here.", es: "Estoy contento de estar aquí.", t: "small talk" },
    { en: "I have a reservation.", es: "Tengo una reserva.", t: "travel" },
    { en: "A single room, please.", es: "Una habitación individual, por favor.", t: "travel" },
    { en: "How much is the ticket?", es: "¿Cuánto cuesta el billete?", t: "travel" },
    { en: "I would like to check in.", es: "Quisiera registrarme, por favor.", t: "travel" },
    { en: "The train leaves at nine.", es: "El tren sale a las nueve.", t: "travel" },
    { en: "Can I pay by card?", es: "¿Puedo pagar con tarjeta?", t: "travel" },
    { en: "Where is platform two?", es: "¿Dónde está el andén dos?", t: "travel" },
    { en: "I need a taxi.", es: "Necesito un taxi.", t: "travel" },
    { en: "Please take me to the airport.", es: "Lléveme al aeropuerto, por favor.", t: "travel" },
    { en: "I am here on holiday.", es: "Estoy aquí de vacaciones.", t: "travel" }
  ],

  SCRIPTS: [
    {
      id: "meet", title: "Meeting someone new", place: "Anywhere", level: "Beginner",
      intro: "The first minute of any conversation. Learn this one cold and you can start talking to anyone.",
      turns: [
        { w: "u", es: "Hola, ¿cómo estás?", en: "Hello, how are you?" },
        { w: "p", es: "Muy bien, gracias. ¿Y tú?", en: "Very well, thank you. And you?" },
        { w: "u", es: "Me llamo Carlos. ¿Cómo te llamas?", en: "My name is Carlos. What is your name?" },
        { w: "p", es: "Me llamo Ana. Mucho gusto.", en: "My name is Ana. Nice to meet you." },
        { w: "u", es: "Mucho gusto. ¿De dónde eres?", en: "Nice to meet you. Where are you from?" },
        { w: "p", es: "Soy de México. ¿Y tú?", en: "I am from Mexico. And you?" },
        { w: "u", es: "Soy de Kenia. Estoy aprendiendo español.", en: "I am from Kenya. I am learning Spanish." },
        { w: "p", es: "¡Qué bien! Hablas muy bien.", en: "How great! You speak very well." }
      ]
    },
    {
      id: "cafe", title: "Ordering coffee", place: "Café", level: "Beginner",
      intro: "The single most useful script there is. Coffee, water, the bill — the whole exchange in eight lines.",
      turns: [
        { w: "p", es: "Buenos días, ¿qué quieres tomar?", en: "Good morning, what would you like to have?" },
        { w: "u", es: "Quisiera un café, por favor.", en: "I would like a coffee, please." },
        { w: "p", es: "¿Solo o con leche?", en: "Black or with milk?" },
        { w: "u", es: "Con leche, por favor. Y un vaso de agua.", en: "With milk, please. And a glass of water." },
        { w: "p", es: "Muy bien. ¿Algo más?", en: "Very well. Anything else?" },
        { w: "u", es: "No, eso es todo. ¿Cuánto es?", en: "No, that is all. How much is it?" },
        { w: "p", es: "Son tres euros.", en: "That is three euros." },
        { w: "u", es: "Aquí tiene. Muchas gracias.", en: "Here you are. Thank you very much." }
      ]
    },
    {
      id: "restaurant", title: "At the restaurant", place: "Restaurant", level: "Beginner",
      intro: "Order, ask for what you need, and pay — with the polite phrases that make it smooth.",
      turns: [
        { w: "p", es: "Buenas noches. ¿Mesa para cuántos?", en: "Good evening. A table for how many?" },
        { w: "u", es: "Mesa para dos, por favor.", en: "A table for two, please." },
        { w: "p", es: "Por aquí. Aquí tienen la carta.", en: "This way. Here is the menu." },
        { w: "u", es: "Gracias. Quisiera la sopa y el pollo, por favor.", en: "Thank you. I would like the soup and the chicken, please." },
        { w: "p", es: "¿Y para beber?", en: "And to drink?" },
        { w: "u", es: "Una botella de agua, por favor.", en: "A bottle of water, please." },
        { w: "p", es: "Muy bien. Enseguida se lo traigo.", en: "Very well. I will bring it right away." },
        { w: "u", es: "La cuenta, por favor.", en: "The bill, please." }
      ]
    },
    {
      id: "directions", title: "Asking the way", place: "Street", level: "Beginner",
      intro: "Lost is a normal state for a learner. This script gets you found again.",
      turns: [
        { w: "u", es: "Disculpe, ¿dónde está la estación?", en: "Excuse me, where is the station?" },
        { w: "p", es: "Sigue todo recto y gira a la derecha.", en: "Go straight ahead and turn right." },
        { w: "u", es: "¿Está lejos de aquí?", en: "Is it far from here?" },
        { w: "p", es: "No, está a cinco minutos a pie.", en: "No, it is five minutes on foot." },
        { w: "u", es: "¿Puedes hablar más despacio, por favor?", en: "Can you speak more slowly, please?" },
        { w: "p", es: "Claro. Todo recto. Luego, a la derecha.", en: "Of course. Straight ahead. Then, to the right." },
        { w: "u", es: "¿A la derecha después del semáforo?", en: "To the right after the traffic light?" },
        { w: "p", es: "Exacto. No tiene pérdida.", en: "Exactly. You cannot miss it." }
      ]
    },
    {
      id: "market", title: "At the market", place: "Market", level: "Beginner",
      intro: "Buy food the way locals do — quantities, prices, and a little small talk.",
      turns: [
        { w: "p", es: "Buenos días, ¿qué quieres hoy?", en: "Good morning, what do you want today?" },
        { w: "u", es: "Quiero dos kilos de tomates y un kilo de naranjas.", en: "I want two kilos of tomatoes and a kilo of oranges." },
        { w: "p", es: "¿Algo más?", en: "Anything else?" },
        { w: "u", es: "Sí, un poco de pan también.", en: "Yes, a little bread too." },
        { w: "p", es: "Son ocho euros en total.", en: "That is eight euros in total." },
        { w: "u", es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?" },
        { w: "p", es: "Sí, claro.", en: "Yes, of course." },
        { w: "u", es: "Muchas gracias. Hasta luego.", en: "Thank you very much. See you later." }
      ]
    },
    {
      id: "hotel", title: "Checking into a hotel", place: "Hotel", level: "Intermediate",
      intro: "Reservations, rooms, and the key — the whole check-in in eight lines.",
      turns: [
        { w: "p", es: "Buenas tardes. ¿Tiene una reserva?", en: "Good afternoon. Do you have a reservation?" },
        { w: "u", es: "Sí, tengo una reserva a nombre de Carlos.", en: "Yes, I have a reservation under the name Carlos." },
        { w: "p", es: "Un momento, por favor. Sí, aquí está. Tres noches.", en: "One moment, please. Yes, here it is. Three nights." },
        { w: "u", es: "¿A qué hora es el desayuno?", en: "At what time is breakfast?" },
        { w: "p", es: "De siete a diez de la mañana.", en: "From seven to ten in the morning." },
        { w: "u", es: "Perfecto. ¿Dónde está mi habitación?", en: "Perfect. Where is my room?" },
        { w: "p", es: "En la segunda planta. Aquí tiene la llave.", en: "On the second floor. Here is the key." },
        { w: "u", es: "Muchas gracias.", en: "Thank you very much." }
      ]
    },
    {
      id: "stuck", title: "When you get stuck", place: "Anywhere", level: "Beginner",
      intro: "The most important script of all: the phrases that rescue a conversation when you do not understand.",
      turns: [
        { w: "p", es: "Entonces, mañana a las ocho, ¿de acuerdo?", en: "So, tomorrow at eight, agreed?" },
        { w: "u", es: "No lo entiendo. ¿Puedes repetirlo, por favor?", en: "I do not understand. Can you repeat that, please?" },
        { w: "p", es: "Claro. Mañana. A las ocho.", en: "Of course. Tomorrow. At eight." },
        { w: "u", es: "¿Cómo se dice «meeting» en español?", en: "How do you say «meeting» in Spanish?" },
        { w: "p", es: "Se dice «reunión».", en: "You say «reunión»." },
        { w: "u", es: "¿Puedes hablar más despacio, por favor?", en: "Can you speak more slowly, please?" },
        { w: "p", es: "Sí, sin problema.", en: "Yes, no problem." },
        { w: "u", es: "Gracias por tu paciencia.", en: "Thank you for your patience." }
      ]
    }
  ],

  THINKING: [
    {
      id: "th1", title: "Present tense and the big irregulars",
      intro: "Build sentences from words you already know. No memorising tables — work each one out, say it aloud, then check.",
      steps: [
        { x: "Most -ar verbs are simple: take off the -ar and add -o for «I». Hablar becomes hablo. Try it with a verb you know: comprar.", p: "I buy bread. (Use comprar.)", m: "Compro pan.", w: "Compro — the -o ending says «I» all by itself. Spanish usually drops the yo." },
        { x: "The same idea works for -er and -ir verbs: comer becomes como, vivir becomes vivo. The -o ending is the same.", p: "I eat fruit. (Use comer.)", m: "Como fruta.", w: "Como — same -o ending, different verb family. The pattern holds." },
        { x: "A few verbs add -go in the «I» form. Tener becomes tengo, poner becomes pongo, hacer becomes hago, decir becomes digo. You just have to meet these four.", p: "I have two brothers. (Use tener.)", m: "Tengo dos hermanos.", w: "Tengo — the -go ending is the irregular part. The rest of the verb is regular." },
        { x: "Some verbs change their stem vowel: e becomes ie, o becomes ue. Querer becomes quiero, poder becomes puedo, volver becomes vuelvo. It happens in every person except nosotros.", p: "I want coffee. (Use querer.)", m: "Quiero café.", w: "Quiero — the e in quer- opens up to ie. Say it slowly: qui-e-ro." },
        { x: "The three verbs you will use most are all irregular: ser (soy), estar (estoy), ir (voy). They have to be learned as they are — but you already know them from the stories.", p: "I am at home and I am going to the market. (Use estar and ir.)", m: "Estoy en casa y voy al mercado.", w: "Estoy for where you are, voy for where you are going. Two verbs, two jobs." }
      ]
    },
    {
      id: "th2", title: "Ser vs estar — two verbs for «to be»",
      intro: "English has one «to be». Spanish has two, and the choice tells the listener what kind of thing you mean.",
      steps: [
        { x: "Ser is for what something IS — its identity, its nature. Soy Carlos. La casa es grande. El café es de Colombia.", p: "Say: I am Carlos. (Use ser.)", m: "Soy Carlos.", w: "Soy — identity does not change from moment to moment, so it takes ser." },
        { x: "Estar is for how something is right now, and where it is. Estoy cansado. La tienda está cerrada. Estoy en casa.", p: "Say: I am tired. (Use estar.)", m: "Estoy cansado.", w: "Estoy — tired is a state right now, not who you are. Estar carries states and places." },
        { x: "The same adjective changes meaning with the verb. Ser aburrido means a boring person. Estar aburrido means bored right now.", p: "Say: The soup is cold. (The soup right now.)", m: "La sopa está fría.", w: "Está — the soup is cold at this moment. If it were always cold soup, it would be es fría." },
        { x: "Where things are is always estar: Estoy en Madrid. El libro está en la mesa. But where someone is FROM is ser: Soy de Kenia.", p: "Say: I am from Kenya, and I am in Madrid now.", m: "Soy de Kenia y estoy en Madrid ahora.", w: "Soy de — origin is identity. Estoy en — location is a state. One sentence, both verbs." },
        { x: "A quick test: can it change in an hour? If yes, estar. Is it permanent? Ser. Now build one of each.", p: "Say: She is a teacher, and she is happy today.", m: "Ella es profesora y hoy está contenta.", w: "Es profesora — her job, her identity. Está contenta — her mood today." }
      ]
    },
    {
      id: "th3", title: "Gustar — the backwards verb",
      intro: "Gustar works the other way round from English. Once you see the flip, it is easy — and you will use it every day.",
      steps: [
        { x: "In English you say «I like coffee» — you are the subject. In Spanish the coffee is the subject: Me gusta el café. Literally: «The coffee pleases me.»", p: "Say: I like music.", m: "Me gusta la música.", w: "Me gusta — «music pleases me». The thing you like is the subject, so the verb agrees with it." },
        { x: "When the thing is plural, the verb changes: Me gustan los libros. «The books please me.» The verb follows the thing, not you.", p: "Say: I like books.", m: "Me gustan los libros.", w: "Gustan — plural, because libros is plural. Your feelings do not change the verb; the thing does." },
        { x: "With another verb, use the infinitive: Me gusta leer. Me gusta cocinar. The infinitive never changes, so this is the easiest form of all.", p: "Say: I like to read.", m: "Me gusta leer.", w: "Gusta stays singular because leer is one activity. Infinitive after gusta is always safe." },
        { x: "Change the person by changing the little word in front: te gusta (you like), le gusta (he/she likes), nos gusta (we like), les gusta (they like). The verb stays the same.", p: "Say: She likes the cinema.", m: "Le gusta el cine.", w: "Le gusta — «the cinema pleases her». Le points at her; gusta still agrees with el cine." },
        { x: "Me encanta is the stronger version: «I love it.» Me encanta el café. Me encantan las playas. Same backwards logic, more feeling.", p: "Say: I love this city.", m: "Me encanta esta ciudad.", w: "Me encanta — the same backwards pattern, one notch stronger than gusta." }
      ]
    },
    {
      id: "th4", title: "Ir a + infinitive — the near future",
      intro: "You do not need the future tense to talk about tomorrow. Ir a plus a verb does the whole job — and it is the most common way natives do it.",
      steps: [
        { x: "Voy a viajar. «I am going to travel.» Take ir in the present (voy, vas, va, vamos, van), add a, add any verb in the infinitive. That is the near future.", p: "Say: I am going to buy bread.", m: "Voy a comprar pan.", w: "Voy a comprar — voy carries the person, comprar carries the meaning. Two parts, one future." },
        { x: "Change the person and the plan stays the same: Vas a estudiar. Va a llover. Vamos a comer. Van a venir. Only ir changes.", p: "Say: We are going to eat at home.", m: "Vamos a comer en casa.", w: "Vamos a comer — vamos is the nosotros form of ir. The infinitive comer never changes." },
        { x: "Questions work the same way: ¿Qué vas a hacer mañana? «What are you going to do tomorrow?» Just put the question word in front.", p: "Ask: What are you going to do tomorrow?", m: "¿Qué vas a hacer mañana?", w: "¿Qué vas a hacer? — the question word comes first, the rest is the same pattern." },
        { x: "Ir a is also how you say you are going somewhere: Voy al mercado. Voy a casa. Without a verb after a, it means going to a place.", p: "Say: I am going to the market.", m: "Voy al mercado.", w: "Voy al mercado — al is a + el. No verb after it, so it is a place, not a plan." },
        { x: "Put it together: a plan and a place. Voy a comprar pan en el mercado. One sentence, future and place together.", p: "Say: Tomorrow I am going to visit my friend.", m: "Mañana voy a visitar a mi amigo.", w: "Mañana voy a visitar — the time word comes first, then the same ir a pattern." }
      ]
    },
    {
      id: "th5", title: "Preterite vs imperfect — two pasts",
      intro: "Spanish has two past tenses because stories need two kinds of past: what happened, and what things were like while it happened.",
      steps: [
        { x: "The preterite is for finished actions: what happened, once, and it is over. Ayer compré pan. Llegué a las ocho. The story moves forward.", p: "Say: Yesterday I bought bread.", m: "Ayer compré pan.", w: "Compré — preterite, one finished action. The -é ending on an -ar verb says «I did it, it is done»." },
        { x: "The imperfect is for background: what was happening, what things were like, what you used to do. Hacía frío. Era de noche. Vivía en Madrid.", p: "Say: It was cold and it was night.", m: "Hacía frío y era de noche.", w: "Hacía, era — imperfect paints the scene. Nothing finishes here; it just sets the stage." },
        { x: "Put them together the way stories do: Mientras esperaba, llegó el tren. «While I was waiting, the train arrived.» Imperfect for the waiting, preterite for the arrival.", p: "Say: While I was reading, my friend called.", m: "Mientras leía, llamó mi amigo.", w: "Leía — background, ongoing. Llamó — the event that interrupts it. That is the whole trick." },
        { x: "Habits in the past take the imperfect: Cuando era niño, jugaba en el jardín. «When I was a child, I played in the garden.» Repeated, not once.", p: "Say: When I was a child, I lived in a small village.", m: "Cuando era niño, vivía en un pueblo pequeño.", w: "Era, vivía — both imperfect, because this happened again and again, not once." },
        { x: "Some verbs are irregular in the preterite and you will meet them constantly: fui (I went/was), fue, dije (I said), tuvo (he had), hizo (he did/made). Learn them inside sentences.", p: "Say: Yesterday I went to the market and I said hello.", m: "Ayer fui al mercado y dije hola.", w: "Fui, dije — irregular preterites, but you already know them from the stories. Use them, do not memorise a table." }
      ]
    },
    {
      id: "th6", title: "Asking questions",
      intro: "Questions in Spanish are mostly statements with a rising voice. Add a question word and you can ask anything.",
      steps: [
        { x: "The simplest question is a statement with your voice going up at the end: ¿Hablas español? Just say «Hablas español» and lift the end. No word order change needed.", p: "Ask: Do you speak Spanish?", m: "¿Hablas español?", w: "¿Hablas español? — same words as the statement, rising voice at the end. That is the whole grammar." },
        { x: "Question words: ¿Qué? (what), ¿Quién? (who), ¿Dónde? (where), ¿Cuándo? (when), ¿Por qué? (why), ¿Cómo? (how). They always carry an accent.", p: "Ask: Where is the station?", m: "¿Dónde está la estación?", w: "¿Dónde — the accent is part of the word. Dónde asks for a place, and está follows it." },
        { x: "¿Por qué? asks why, and the answer starts with porque — one word, no accent. ¿Por qué llegas tarde? Porque hay mucho tráfico.", p: "Ask: Why are you late?", m: "¿Por qué llegas tarde?", w: "¿Por qué — two words with an accent. The answer, porque, is one word without it." },
        { x: "¿Cuánto? asks how much, and it changes with the noun: ¿Cuánto cuesta? ¿Cuántos libros? ¿Cuánta agua? Match it to the thing.", p: "Ask: How many books do you have?", m: "¿Cuántos libros tienes?", w: "Cuántos — masculine plural, because libros is masculine plural. The question word agrees with the noun." },
        { x: "Questions with verbs you know: ¿Quieres café? ¿Puedes ayudarme? ¿Vas a venir? Start with the verb and your voice does the rest.", p: "Ask: Do you want to go to the cinema?", m: "¿Quieres ir al cine?", w: "¿Quieres ir al cine? — quieres carries the question. No «do» word exists in Spanish; the verb does the job." }
      ]
    }
  ],

  ROLEPLAY: [
    {
      id: "rp-cafe", title: "At the café", place: "Café", level: "Beginner",
      goal: "Order a drink and pay, without freezing.",
      start: "c1",
      nodes: {
        c1: { sp: "t", es: "Hola, ¿qué quieres tomar?", en: "Hello, what would you like to have?", ch: [
          { t: "Quiero un café, por favor.", en: "I want a coffee, please.", n: "c2" },
          { t: "Un té, por favor.", en: "A tea, please.", n: "c2b" },
          { t: "No lo entiendo. ¿Puedes repetirlo?", en: "I do not understand. Can you repeat it?", n: "c-repair" } ] },
        c2: { sp: "t", es: "Claro. ¿Con leche o solo?", en: "Of course. With milk or black?", ch: [
          { t: "Con leche, por favor.", en: "With milk, please.", n: "c3" },
          { t: "Solo, por favor.", en: "Black, please.", n: "c3" } ] },
        c2b: { sp: "t", es: "Claro. ¿Con azúcar?", en: "Of course. With sugar?", ch: [
          { t: "Sí, un poco de azúcar.", en: "Yes, a little sugar.", n: "c3" },
          { t: "No, sin azúcar, gracias.", en: "No, without sugar, thank you.", n: "c3" } ] },
        c3: { sp: "t", es: "Muy bien. ¿Algo más?", en: "Very well. Anything else?", ch: [
          { t: "No, eso es todo. ¿Cuánto es?", en: "No, that is all. How much is it?", n: "c4" },
          { t: "Sí, una tostada también, por favor.", en: "Yes, a toast too, please.", n: "c4b" } ] },
        c4: { sp: "t", es: "Son tres euros.", en: "That is three euros.", ch: [
          { t: "Aquí tiene. Muchas gracias.", en: "Here you are. Thank you very much.", n: "c-end" },
          { t: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", n: "c5" } ] },
        c4b: { sp: "t", es: "Perfecto. Son cinco euros en total.", en: "Perfect. That is five euros in total.", ch: [
          { t: "Aquí tiene. Muchas gracias.", en: "Here you are. Thank you very much.", n: "c-end" } ] },
        c5: { sp: "t", es: "Sí, claro.", en: "Yes, of course.", ch: [
          { t: "Gracias. Hasta luego.", en: "Thank you. See you later.", n: "c-end" } ] },
        "c-repair": { sp: "t", es: "¿Perdón? No te he entendido.", en: "Sorry? I did not understand you.", repair: true, ch: [
          { t: "Quiero un café, por favor.", en: "I want a coffee, please.", n: "c2" },
          { t: "Un té, por favor.", en: "A tea, please.", n: "c2b" } ] },
        "c-end": { sp: "t", es: "¡Gracias a ti! Que tengas un buen día.", en: "Thank you! Have a good day.", end: true, ch: [] }
      }
    },
    {
      id: "rp-market", title: "At the market", place: "Market", level: "Beginner",
      goal: "Buy fruit and vegetables and pay.",
      start: "m1",
      nodes: {
        m1: { sp: "t", es: "Buenos días, ¿qué quieres hoy?", en: "Good morning, what do you want today?", ch: [
          { t: "Quiero dos kilos de tomates.", en: "I want two kilos of tomatoes.", n: "m2" },
          { t: "Quiero un kilo de naranjas, por favor.", en: "I want a kilo of oranges, please.", n: "m2" },
          { t: "No lo entiendo. ¿Puedes hablar más despacio?", en: "I do not understand. Can you speak more slowly?", n: "m-repair" } ] },
        m2: { sp: "t", es: "¿Algo más?", en: "Anything else?", ch: [
          { t: "Sí, un poco de pan también.", en: "Yes, a little bread too.", n: "m3" },
          { t: "No, eso es todo.", en: "No, that is all.", n: "m3" } ] },
        m3: { sp: "t", es: "Son ocho euros en total.", en: "That is eight euros in total.", ch: [
          { t: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", n: "m4" },
          { t: "Aquí tiene. Muchas gracias.", en: "Here you are. Thank you very much.", n: "m-end" } ] },
        m4: { sp: "t", es: "Sí, claro.", en: "Yes, of course.", ch: [
          { t: "Muchas gracias. Hasta luego.", en: "Thank you very much. See you later.", n: "m-end" } ] },
        "m-repair": { sp: "t", es: "¿Perdón? No te he entendido.", en: "Sorry? I did not understand you.", repair: true, ch: [
          { t: "Quiero dos kilos de tomates.", en: "I want two kilos of tomatoes.", n: "m2" },
          { t: "Quiero un kilo de naranjas, por favor.", en: "I want a kilo of oranges, please.", n: "m2" } ] },
        "m-end": { sp: "t", es: "¡Gracias a ti! Hasta la próxima.", en: "Thank you! Until next time.", end: true, ch: [] }
      }
    },
    {
      id: "rp-directions", title: "Asking the way", place: "Street", level: "Beginner",
      goal: "Find the station, even when you do not catch everything.",
      start: "d1",
      nodes: {
        d1: { sp: "t", es: "Disculpe, ¿busca algo?", en: "Excuse me, are you looking for something?", ch: [
          { t: "Sí, ¿dónde está la estación?", en: "Yes, where is the station?", n: "d2" },
          { t: "Estoy perdido. ¿Dónde estoy?", en: "I am lost. Where am I?", n: "d2b" } ] },
        d2: { sp: "t", es: "Sigue todo recto y gira a la derecha.", en: "Go straight ahead and turn right.", ch: [
          { t: "¿Está lejos de aquí?", en: "Is it far from here?", n: "d3" },
          { t: "¿Puedes repetirlo, por favor?", en: "Can you repeat that, please?", n: "d-repair" } ] },
        d2b: { sp: "t", es: "Estás en la calle Mayor, junto al mercado.", en: "You are on Calle Mayor, next to the market.", ch: [
          { t: "¿Dónde está la estación?", en: "Where is the station?", n: "d2" } ] },
        d3: { sp: "t", es: "No, está a cinco minutos a pie.", en: "No, it is five minutes on foot.", ch: [
          { t: "Muchas gracias. Hasta luego.", en: "Thank you very much. See you later.", n: "d-end" },
          { t: "¿A la derecha después del semáforo?", en: "To the right after the traffic light?", n: "d4" } ] },
        d4: { sp: "t", es: "Exacto. No tiene pérdida.", en: "Exactly. You cannot miss it.", ch: [
          { t: "Perfecto, muchas gracias.", en: "Perfect, thank you very much.", n: "d-end" } ] },
        "d-repair": { sp: "t", es: "¿Perdón? No te he entendido.", en: "Sorry? I did not understand you.", repair: true, ch: [
          { t: "¿Está lejos de aquí?", en: "Is it far from here?", n: "d3" },
          { t: "¿Puedes hablar más despacio, por favor?", en: "Can you speak more slowly, please?", n: "d3" } ] },
        "d-end": { sp: "t", es: "¡De nada! Buen viaje.", en: "You are welcome! Have a good trip.", end: true, ch: [] }
      }
    },
    {
      id: "rp-hotel", title: "Checking into a hotel", place: "Hotel", level: "Intermediate",
      goal: "Check in, ask about breakfast, and find your room.",
      start: "h1",
      nodes: {
        h1: { sp: "t", es: "Buenas tardes. ¿Tiene una reserva?", en: "Good afternoon. Do you have a reservation?", ch: [
          { t: "Sí, tengo una reserva a nombre de Carlos.", en: "Yes, I have a reservation under the name Carlos.", n: "h2" },
          { t: "No, quisiera una habitación, por favor.", en: "No, I would like a room, please.", n: "h2b" } ] },
        h2: { sp: "t", es: "Sí, aquí está. Tres noches. ¿Me da su pasaporte, por favor?", en: "Yes, here it is. Three nights. Your passport, please?", ch: [
          { t: "Aquí tiene.", en: "Here you are.", n: "h3" },
          { t: "¿Por qué necesita mi pasaporte?", en: "Why do you need my passport?", n: "h3b" } ] },
        h2b: { sp: "t", es: "¿Para cuántas noches?", en: "For how many nights?", ch: [
          { t: "Para tres noches, por favor.", en: "For three nights, please.", n: "h3" } ] },
        h3: { sp: "t", es: "Gracias. Su habitación está en la segunda planta.", en: "Thank you. Your room is on the second floor.", ch: [
          { t: "¿A qué hora es el desayuno?", en: "At what time is breakfast?", n: "h4" },
          { t: "Perfecto, muchas gracias.", en: "Perfect, thank you very much.", n: "h-end" } ] },
        h3b: { sp: "t", es: "Es la ley. Solo un momento.", en: "It is the law. Just a moment.", ch: [
          { t: "De acuerdo. Aquí tiene.", en: "All right. Here you are.", n: "h3" } ] },
        h4: { sp: "t", es: "De siete a diez de la mañana.", en: "From seven to ten in the morning.", ch: [
          { t: "Gracias. ¿Dónde está el ascensor?", en: "Thank you. Where is the lift?", n: "h5" },
          { t: "Muchas gracias.", en: "Thank you very much.", n: "h-end" } ] },
        h5: { sp: "t", es: "Al final del pasillo, a la derecha.", en: "At the end of the corridor, to the right.", ch: [
          { t: "Perfecto, muchas gracias.", en: "Perfect, thank you very much.", n: "h-end" } ] },
        "h-end": { sp: "t", es: "¡Que tenga una buena estancia!", en: "Have a good stay!", end: true, ch: [] }
      }
    }
  ],

  STREET: [
    {
      id: "fillers", title: "Fillers — the little words that buy you time",
      intro: "Fillers (muletillas, «little crutches») are what make Spanish sound relaxed and natural. They buy you thinking time without switching back to English «um». Pick two or three and use them at the start of sentences.",
      items: [
        { es: "este…", en: "um… (thinking time)", note: "Mexico and Latin America. «Quería, este… preguntarte algo.»" },
        { es: "eh…", en: "uh…", note: "Everywhere. «Eh… no sé.»" },
        { es: "pues… / pues sí", en: "well… / stalling, reluctant agreement", note: "«Pues… no estoy seguro.»" },
        { es: "bueno…", en: "well / okay, changing the topic", note: "«Bueno, ¿empezamos?»" },
        { es: "o sea…", en: "I mean / in other words", note: "Clarifies: «Es caro, o sea, muy caro.» Do not overuse it — it can sound teenage." },
        { es: "a ver…", en: "let's see…", note: "«A ver… creo que es por aquí.»" },
        { es: "es que…", en: "the thing is… (softens an excuse)", note: "«Es que mañana trabajo.»" },
        { es: "la verdad…", en: "honestly / to be honest", note: "«La verdad, no me gustó.»" },
        { es: "mira / oye", en: "look / hey, listen", note: "Gets attention: «Mira, la verdad es que no puedo.»" },
        { es: "¿sabes? / ¿no?", en: "you know? / right?", note: "Checks the listener is with you: «Es difícil, ¿sabes?»" },
        { es: "entonces…", en: "so…", note: "«Entonces, ¿qué hacemos?»" },
        { es: "digamos…", en: "let's say… (softens)", note: "«Llegamos, digamos, a las ocho.»" },
        { es: "¿cómo se dice…?", en: "how do you say…?", note: "An honest stall that natives respect. «Es un… ¿cómo se dice?… un destornillador.»" },
        { es: "vale (Spain) / sale (Mexico) / dale (Argentina)", en: "OK / all right", note: "Agreement words are regional. Learn the one for your region." },
        { es: "¡claro! / ¿en serio? / ¡qué bueno!", en: "of course! / really? / how nice!", note: "Listening reactions — they show you are following along." }
      ],
      quiz: [
        { q: "You need thinking time mid-sentence in Mexico. Which filler fits best?", o: ["este…", "vale", "¿mande?", "¡Aguas!"], a: 0, w: "Este… is the classic Mexican thinking-time filler." },
        { q: "What does «o sea» do in a sentence?", o: ["It asks a question", "It clarifies — «I mean»", "It says goodbye", "It means «very»"], a: 1, w: "O sea introduces a clarification: «Es caro, o sea, muy caro.»" },
        { q: "Your friend says something surprising. Which reaction fits?", o: ["Es que…", "¿En serio?", "Digamos…", "Tipo…"], a: 1, w: "¿En serio? means «Really?» — the natural reaction to surprising news." },
        { q: "You want to soften a refusal. Which filler helps?", o: ["¡Claro!", "Es que…", "Vale", "¿Sabes?"], a: 1, w: "Es que… softens an excuse: «Es que mañana trabajo.»" },
        { q: "In Spain, which word means «OK»?", o: ["Sale", "Dale", "Vale", "Ándale"], a: 2, w: "Vale is Spain's «OK». Sale is Mexico, dale is Argentina." }
      ]
    },
    {
      id: "greetings", title: "Greetings and small talk as spoken",
      intro: "Hola works everywhere, but natives greet with a whole set of short phrases — and the reply is usually one line, not a life story.",
      items: [
        { es: "Hola, ¿qué tal?", en: "Hi, how's it going?", note: "Everywhere. ¿Qué tal? is the most widely understood informal greeting." },
        { es: "¿Qué pasa?", en: "What's up?", note: "Spain, friends." },
        { es: "¿Qué onda?", en: "What's up?", note: "Mexico and Central America." },
        { es: "¿Qué hubo?", en: "What's up?", note: "Colombia and Venezuela." },
        { es: "¿Cómo andás?", en: "How are you going?", note: "Argentina and Uruguay — note the vos form andás." },
        { es: "Buenas", en: "Hi (short for buenos días / tardes / noches)", note: "Casual, any time of day." },
        { es: "Todo bien.", en: "Everything's good.", note: "The standard one-line reply to ¿Qué tal?" },
        { es: "Aquí, tirando.", en: "Getting by.", note: "Spain — a relaxed, honest reply." },
        { es: "Ponme un café. / Dame un café.", en: "Give me a coffee.", note: "Ordering in a bar: direct, not rude. Textbook «por favor» everywhere marks you as foreign." },
        { es: "¿Qué me cuentas? / ¿Qué hay?", en: "What's new? / What's up?", note: "General informal small talk." }
      ],
      quiz: [
        { q: "You meet a friend in Mexico City. What do you say?", o: ["¿Qué onda?", "¿Qué pasa?", "¿Cómo andás?", "¿Dígame?"], a: 0, w: "¿Qué onda? is Mexico's «What's up?» ¿Qué pasa? is Spain, ¿Cómo andás? is Argentina." },
        { q: "Someone asks «¿Qué tal?» — what is a natural one-line reply?", o: ["Muy bien, gracias, ¿y tú? ¿Qué tal tu familia?", "Todo bien.", "Buenos días, señor.", "Adiós."], a: 1, w: "Todo bien. — small talk expects one line, not a life story." },
        { q: "In a Spanish bar, how do locals order a coffee?", o: ["Quisiera un café, por favor, si no es molestia.", "Ponme un café.", "¿Me puede dar un café, por favor?", "Un café, gracias."], a: 1, w: "Ponme un café. — direct is normal in a bar, not rude." },
        { q: "Which greeting uses the vos form?", o: ["¿Qué hubo?", "¿Cómo andás?", "¿Qué onda?", "¿Qué pasa?"], a: 1, w: "¿Cómo andás? — andás is the vos form, Argentina and Uruguay." },
        { q: "What does «Buenas» mean?", o: ["Goodbye", "Good night only", "Hi — short for buenos días/tardes/noches", "Good luck"], a: 2, w: "Buenas is the all-day shortcut for the three buenos greetings." }
      ]
    },
    {
      id: "reductions", title: "Listening decoding — what you actually hear",
      intro: "This is why learners understand written Spanish but not spoken Spanish. Spanish does not get faster — it gets shorter, at predictable points. Train your ear on these and fast speech opens up.",
      items: [
        { es: "pa' (para)", en: "for / to", note: "«Pa' la casa. ¿Pa' qué?»" },
        { es: "na' (nada)", en: "nothing", note: "«Pa' na'» — for «para nada»." },
        { es: "to' (todo)", en: "all / everything", note: "«To' el mundo» — «todo el mundo»." },
        { es: "cansao (cansado)", en: "tired", note: "-ado becomes -ao: pescao, cerrao, comío, pagao." },
        { es: "pos (pues)", en: "well…", note: "The filler pues shortens to pos in fast speech." },
        { es: "ta (está)", en: "is (it is done)", note: "«Ya ta.» — the first syllable of está disappears." },
        { es: "vamoavé (vamos a ver)", en: "let's see", note: "Four words as one — the -s and final -r drop." },
        { es: "quesesto (¿Qué es esto?)", en: "What is this?", note: "Word boundaries vanish in fast speech." },
        { es: "lah casah (las casas)", en: "the houses", note: "Final -s becomes an h sound or drops — Caribbean, Andalusia, Chile." },
        { es: "miamigo (mi amigo)", en: "my friend", note: "Sinalefa: vowels fuse across word boundaries. Spanish links words like a song." },
        { es: "comé (comer)", en: "to eat", note: "Final -r drops in informal Caribbean speech." }
      ],
      quiz: [
        { q: "You hear «pa' la casa». What was actually said?", o: ["Para la casa", "Paga la casa", "Por la casa", "En la casa"], a: 0, w: "Pa' is para with the -ra dropped." },
        { q: "«Estoy cansao» — what is the full written form?", o: ["Estoy cansado", "Estoy casado", "Estoy cansando", "Estoy canto"], a: 0, w: "Cansao is cansado with the -d- dropped — the -ado → -ao pattern." },
        { q: "Why do learners miss words in fast Spanish?", o: ["Natives speak much faster", "Words get shorter and link together", "The grammar changes", "The vocabulary is different"], a: 1, w: "Spanish does not get faster — it gets shorter: sounds drop and words fuse (sinalefa)." },
        { q: "In the Caribbean, what happens to a final -s?", o: ["It becomes a «th» sound", "It becomes an h sound or drops", "It becomes «sh»", "It stays the same"], a: 1, w: "Lah casah — final -s aspirates to h or disappears." },
        { q: "You hear «vamoavé». What is it?", o: ["Vamos a ver", "Vamos a comer", "Vámonos", "Vamos a verlo"], a: 0, w: "Vamoavé is «vamos a ver» with the -s and final -r dropped." }
      ]
    },
    {
      id: "register", title: "Register — tú, usted, vos",
      intro: "One decision before almost every sentence: how formal are we? Getting this right signals respect and belonging. Getting it wrong is socially costly.",
      items: [
        { es: "tú — ¿cómo estás?", en: "you (friends, family, peers)", note: "Dominant in Spain and Mexico. People your age use tú almost immediately in Spain." },
        { es: "usted — ¿cómo está?", en: "you (strangers, elders, officials)", note: "The safest default when unsure — it rarely offends, while a wrong tú can feel too familiar." },
        { es: "vos — ¿cómo andás?", en: "you (Argentina, Uruguay, Paraguay)", note: "Vos replaces tú entirely there. Tenés, sos, podés, querés — learn to recognise it first." },
        { es: "vosotros — ¿vosotros venís?", en: "you all (friends, Spain only)", note: "Spain separates vosotros (friends) from ustedes (formal). Latin America uses ustedes for everyone." },
        { es: "¿Nos tuteamos? / Puedes tutearme.", en: "Shall we use tú? / You can use tú with me.", note: "Switching is an invitation — follow the other person's lead." },
        { es: "Disculpe, ¿me puede ayudar?", en: "Excuse me, can you help me? (formal)", note: "Formal: disculpe + usted verb. Informal: Perdona, ¿me ayudas?" },
        { es: "usted in Colombia", en: "usted even with family", note: "In parts of Colombia and Costa Rica, usted is used even with family and partners (ustedeo)." },
        { es: "vos — vení acá / escuchá", en: "come here / listen (vos commands)", note: "Vos commands stress the last syllable: escuchá, vení, decime." }
      ],
      quiz: [
        { q: "You meet a doctor for the first time. Which pronoun is safest?", o: ["tú", "vos", "usted", "vosotros"], a: 2, w: "Usted — strangers, elders and officials. It rarely offends." },
        { q: "In Argentina, what replaces «tú tienes»?", o: ["Tú tenés", "Vos tenés", "Usted tiene", "Vosotros tenéis"], a: 1, w: "Vos tenés — voseo changes the verb: tenés, sos, podés." },
        { q: "Where is «vosotros» used?", o: ["Everywhere in Latin America", "Spain only", "Argentina only", "Nowhere — it is old-fashioned"], a: 1, w: "Vosotros is Spain-only. Latin America uses ustedes for everyone." },
        { q: "A friend suddenly starts using «usted» with you. What does it signal?", o: ["Respect", "Coldness or irony", "Nothing at all", "That they forgot your name"], a: 1, w: "A friend switching to usted sounds cold or ironic — follow their lead." },
        { q: "How do you politely ask to switch to «tú»?", o: ["¿Nos tuteamos?", "Háblame de usted.", "Usa vos.", "¿Cómo estás?"], a: 0, w: "¿Nos tuteamos? — «Shall we use tú?» It is an invitation, not a demand." }
      ]
    },
    {
      id: "mexico", title: "Mexico — street Spanish, home base",
      intro: "Mexico is the clearest Spanish for many learners — most consonants are pronounced — and its slang is everywhere in music, TV and the US. Learn this set first; other regions are for recognition.",
      items: [
        { es: "¿Qué onda, güey?", en: "What's up, dude?", note: "Güey (wey) = dude, buddy — friends only." },
        { es: "La neta", en: "Honestly / the truth", note: "«La neta, no sé.» — «Honestly, I don't know.»" },
        { es: "¡Aguas!", en: "Watch out!", note: "Literally «waters!» — from people shouting before throwing dirty water into the street." },
        { es: "¿Mande?", en: "What? / Pardon? (polite)", note: "The polite Mexican «what?» — softer than «¿qué?»" },
        { es: "Órale / ándale", en: "Come on / OK / wow", note: "All-purpose: agreement, surprise, hurry up." },
        { es: "¡No manches!", en: "No way! / No kidding!", note: "The soft version. No mames is the same idea but vulgar — not for mixed company." },
        { es: "chido / qué padre", en: "cool / awesome", note: "«¡Qué chido!» — Mexico's «cool»." },
        { es: "la chamba", en: "work / the job", note: "«Tengo chamba.» — «I have work.»" },
        { es: "Ahorita voy.", en: "I'm coming (right now / in a moment / later)", note: "Famously ambiguous — ahorita can mean now, soon, or much later. Context decides." },
        { es: "¿Bueno?", en: "Hello? (on the phone)", note: "Mexico answers the phone with «¿Bueno?» — Spain says «¿Dígame?»" }
      ],
      quiz: [
        { q: "What does «La neta» mean?", o: ["The net / the internet", "Honestly / the truth", "The night", "No way"], a: 1, w: "La neta — «Honestly, the truth.» «La neta, no sé.»" },
        { q: "Someone shouts «¡Aguas!» — what should you do?", o: ["Drink some water", "Watch out", "Come here", "Be quiet"], a: 1, w: "¡Aguas! means «Watch out!» — it once warned of water thrown from above." },
        { q: "Which word means «cool» in Mexico?", o: ["Guay", "Chido", "Copado", "Bacano"], a: 1, w: "Chido is Mexico's «cool». Guay is Spain, copado Argentina, bacano Colombia." },
        { q: "A Mexican friend says «¿Mande?» — what are they doing?", o: ["Saying goodbye", "Politely asking «what?»", "Giving an order", "Saying «come on»"], a: 1, w: "¿Mande? is the polite Mexican way to say «what?»" },
        { q: "What does «la chamba» mean?", o: ["The party", "Work / the job", "The house", "The car"], a: 1, w: "La chamba — work. «Tengo chamba.»" }
      ]
    },
    {
      id: "street-verbs", title: "Street verbs and shortened words",
      intro: "Everyday verbs natives actually use — plus the shortened words that make speech sound casual, not textbook.",
      items: [
        { es: "currar / el curro", en: "to work / the job (Spain)", note: "«Estoy currando.» — «I'm working.»" },
        { es: "pillar", en: "to catch / to get (Spain)", note: "«No pillo nada.» — «I don't get anything.»" },
        { es: "molar", en: "to be cool / to like (Spain)", note: "«Esta canción mola mucho.» — «This song is really great.»" },
        { es: "flipar", en: "to be amazed / to freak out (Spain)", note: "«¡Estoy flipando!» — «I can't believe it!»" },
        { es: "chambear", en: "to work (Mexico)", note: "From la chamba: «Estoy chambeando.»" },
        { es: "janguear", en: "to hang out (Caribbean)", note: "From English «hang out»: «Vamos a janguear esta noche.»" },
        { es: "bici", en: "bike (short for bicicleta)", note: "Shortened words are everyday, not slang: bici, profe, tele, cole." },
        { es: "profe", en: "teacher (short for profesor)", note: "«El profe de español.»" },
        { es: "tele / cole", en: "TV / school (televisión, colegio)", note: "«Veo la tele.» «Voy al cole.»" },
        { es: "ponerse las pilas", en: "to get your act together", note: "Literally «put in the batteries»: «¡Ponte las pilas!»" }
      ],
      quiz: [
        { q: "In Spain, «Estoy currando» means…", o: ["I'm running", "I'm working", "I'm cooking", "I'm studying"], a: 1, w: "Currar is Spain's everyday verb for working." },
        { q: "«No pillo nada» means…", o: ["I don't catch anything / I don't get it", "I don't have a ball", "I don't want anything", "I don't see the pillar"], a: 0, w: "Pillar = to catch or grasp — «No pillo nada» is «I don't get anything.»" },
        { q: "«Vamos a janguear» comes from…", o: ["A Spanish verb for dancing", "English «hang out»", "A type of food", "A card game"], a: 1, w: "Janguear is the Caribbean borrowing of «hang out»." },
        { q: "What is «la tele» short for?", o: ["El teléfono", "La televisión", "El telegrama", "La telepatía"], a: 1, w: "Tele is short for televisión — an everyday shortening, not slang." },
        { q: "«¡Ponte las pilas!» means…", o: ["Charge your phone", "Get your act together", "Put on your shoes", "Turn on the lights"], a: 1, w: "Ponerse las pilas — literally «put in the batteries», means get moving." }
      ]
    },
    {
      id: "swearing", title: "Swearing — recognition only",
      intro: "These words are here so you UNDERSTAND films, songs and friends — not so you can use them. The rule is: mirror, never lead. Never introduce swearing, never use it at work, with elders, or with children. In Spain many of these are casual among friends; the same word can be far stronger in another country.",
      recognitionOnly: true,
      items: [
        { es: "¡Joder!", en: "Damn! / Fuck! (frustration or surprise)", note: "Spain. «¡Joder, se me ha hecho tarde!» — «Damn, I'm late!» Medium strength." },
        { es: "¡Mierda!", en: "Shit!", note: "Something goes wrong: «Mierda, se me ha olvidado.»" },
        { es: "¡Coño! / cojones", en: "Damn! (emphasis, surprise)", note: "Very frequent in Spain and much weaker there than the literal meaning suggests." },
        { es: "Gilipollas / gili", en: "Idiot / jerk (Spain)", note: "Mild insult in Spain." },
        { es: "Cabrón / cabrona", en: "Bastard / bitch — or «clever bastard» by tone", note: "Medium. Tone decides whether it is an insult or admiration." },
        { es: "Puta / hijo de puta", en: "Whore / son of a bitch", note: "High — an insult. «¡Me cago en tu puta madre!» is one of the strongest insults in Spain." },
        { es: "Me cago en…", en: "I shit on… (frustration)", note: "«Me cago en la leche» — frustration. High vulgarity." },
        { es: "Chingar / chingón", en: "To fuck (Mexico) / awesome (chingón)", note: "Mexico-centred. «¡Chingados!» — vulgar. «Chingón» can mean awesome." },
        { es: "No mames", en: "No way! (strong disbelief, Mexico)", note: "Vulgar. The soft version is «No manches»." },
        { es: "Pinche ___", en: "Fucking ___ (intensifier before a noun, Mexico)", note: "«Pinche tráfico» — «fucking traffic». Vulgar." }
      ],
      quiz: [
        { q: "You hear «¡Joder, se me ha hecho tarde!» — what is the speaker feeling?", o: ["Joy", "Frustration at being late", "Hunger", "Sleepiness"], a: 1, w: "¡Joder! here is frustration: «Damn, I'm late!»" },
        { q: "What is the rule for using these words as a learner?", o: ["Use them often to sound native", "Mirror, never lead — recognise, do not introduce", "Use them with elders to show respect", "Use them at work"], a: 1, w: "Mirror, never lead. Recognition only — never introduce them, never use them at work or with elders." },
        { q: "«No mames» vs «No manches» — what is the difference?", o: ["They mean different things", "No mames is vulgar, no manches is the soft version", "One is Spain, one is Mexico", "One is a question"], a: 1, w: "Same idea — strong disbelief. No mames is vulgar; no manches is safe." },
        { q: "In Spain, «¡Coño!» is used…", o: ["Only as a grave insult", "Very frequently, much weaker than its literal meaning", "Never — it is unknown in Spain", "Only by children"], a: 1, w: "In Spain coño is an everyday exclamation, far weaker than its literal meaning." },
        { q: "«Chingón» in Mexico can mean…", o: ["Only something vulgar", "Awesome / badass", "Tired", "Expensive"], a: 1, w: "Chingón can mean awesome — tone and context decide." }
      ]
    },
    {
      id: "false-friends", title: "False friends and danger words",
      intro: "A small list with a high embarrassment-avoidance value. These words look familiar — and mean something else, sometimes something rude.",
      items: [
        { es: "coger", en: "to grab / take (Spain) — vulgar sexual term in most of Latin America", note: "In Spain: «Voy a coger el autobús.» In Latin America, say «tomar» or «agarrar» instead." },
        { es: "mono / mona", en: "cute (Spain) — monkey (Latin America)", note: "«¡Qué mono!» in Spain means «How cute!» In Latin America it means monkey." },
        { es: "concha", en: "shell (Spain) — vulgar in Argentina and Chile", note: "In Argentina, say «caracola» for a shell." },
        { es: "bicho", en: "bug (Spain) — vulgar in parts of the Caribbean", note: "In the Caribbean, do not use bicho for «bug»." },
        { es: "pedo", en: "drunk / problem in Mexico — fart in Argentina", note: "«No hay pedo» in Mexico means «no worries». In Argentina, pedo is a fart." },
        { es: "tinto", en: "black coffee (Colombia) — red wine (Spain)", note: "«¿Nos tomamos un tinto?» in Colombia means coffee, not wine." },
        { es: "embarazada", en: "pregnant — NOT embarrassed", note: "«Estoy embarazada» means «I am pregnant». Embarrassed is «avergonzado»." },
        { es: "éxito", en: "success — NOT exit", note: "«Tener éxito» means «to succeed». Exit is «salida»." },
        { es: "actual", en: "current — NOT actual", note: "«El presidente actual» is the current president. Actual is «real» or «de verdad»." },
        { es: "asistir", en: "to attend — NOT to assist", note: "«Asistir a clase» means «to attend class». To assist is «ayudar»." }
      ],
      quiz: [
        { q: "In Mexico, you want to say «I will take the bus». Which verb is safe?", o: ["Coger", "Tomar", "Pillar", "Agarrar el bus"], a: 1, w: "Coger is vulgar in most of Latin America. Tomar is safe everywhere." },
        { q: "A Colombian friend asks «¿Nos tomamos un tinto?» — what are they offering?", o: ["Red wine", "Black coffee", "Tea", "A cold drink"], a: 1, w: "In Colombia, tinto is black coffee. In Spain it would be red wine." },
        { q: "«Estoy embarazada» means…", o: ["I am embarrassed", "I am pregnant", "I am busy", "I am tired"], a: 1, w: "Embarazada means pregnant — the classic false friend." },
        { q: "In Argentina, why should you not say «concha» for a shell?", o: ["It means «car»", "It is vulgar there", "It means «house»", "Nobody understands it"], a: 1, w: "Concha is vulgar in Argentina and Chile. Say caracola." },
        { q: "«Tener éxito» means…", o: ["To find an exit", "To succeed", "To be excited", "To escape"], a: 1, w: "Éxito is success, not exit. Exit is salida." }
      ]
    },
    {
      id: "intensifiers", title: "Intensifiers and exclamations — colour",
      intro: "Once the core is automatic, these add colour. Use them once you can already say the plain version — they are the seasoning, not the meal.",
      items: [
        { es: "¡Qué guay! / ¡Qué chido! / ¡Qué chévere!", en: "How cool!", note: "Same idea, three regions: guay (Spain), chido (Mexico), chévere (Caribbean/Colombia)." },
        { es: "¡Qué fuerte!", en: "How intense! / No way!", note: "Spain — for surprising or shocking news." },
        { es: "re-bueno / re-lindo / re-caro", en: "really good / really pretty / really expensive", note: "Argentina: re- before an adjective means «really». «Está re-bueno.»" },
        { es: "un montón", en: "a lot / tons", note: "«Tengo un montón de trabajo.» — «I have tons of work.»" },
        { es: "¡No manches!", en: "No way! / No kidding! (Mexico)", note: "The soft, safe version of disbelief." },
        { es: "¡Aguas!", en: "Watch out! (Mexico)", note: "Shouted as a warning — see the Mexico pack." },
        { es: "¡Órale!", en: "Wow! / Come on! / OK! (Mexico)", note: "All-purpose exclamation: surprise, agreement, hurry." },
        { es: "¡Qué padre!", en: "How cool! (Mexico)", note: "Padre means «father» — but «qué padre» means «how cool»." },
        { es: "¡Qué copado!", en: "How great! (Argentina)", note: "Copado — Argentina's «cool»." },
        { es: "¡Qué bacano!", en: "How great! (Colombia)", note: "Bacano — Colombia's «cool»." }
      ],
      quiz: [
        { q: "Which exclamation is from Argentina?", o: ["¡Qué chido!", "¡Qué copado!", "¡Qué guay!", "¡Qué chévere!"], a: 1, w: "Copado is Argentina's «cool». Chido is Mexico, guay is Spain, chévere is Caribbean/Colombia." },
        { q: "What does «re-bueno» mean?", o: ["Good again", "Really good", "Not good", "Goodbye"], a: 1, w: "Re- is Argentina's intensifier: re-bueno is «really good»." },
        { q: "«Tengo un montón de trabajo» means…", o: ["I have a mountain of work", "I have tons of work", "I have no work", "I have a small job"], a: 1, w: "Un montón means «a lot / tons»." },
        { q: "«¡Qué padre!» in Mexico means…", o: ["What a father!", "How cool!", "How sad!", "How expensive!"], a: 1, w: "Qué padre is Mexico's «how cool!» — padre here has nothing to do with fathers." },
        { q: "Which of these is the safe, soft way to say «No way!» in Mexico?", o: ["No mames", "No manches", "Chingados", "Pinche"], a: 1, w: "No manches is the soft version. No mames is vulgar." }
      ]
    },
    {
      id: "spain", title: "Spain — everyday street Spanish",
      intro: "The words you hear on every Spanish street, bar and group chat. Spain's everyday talk is quick and friendly: these ten are safe to use with people your own age and with anyone who speaks to you first in an informal way.",
      items: [
        { es: "tío / tía", en: "mate, guy / girl (to a friend)", note: "Between friends it works like «mate» or «dude»: «Tío, no me lo creo.» It is also the ordinary word for uncle — the context tells you. Skip it with strangers and older people." },
        { es: "chaval / chavala", en: "kid, young person", note: "Spain. «Unos chavales juegan al fútbol en la plaza.» Friendly for teenagers and young adults." },
        { es: "un mogollón (de)", en: "loads (of), a huge amount", note: "«Hoy tengo un mogollón de cosas que hacer.» Colloquial; works with people and things." },
        { es: "quedar", en: "to arrange to meet", note: "«¿Quedamos a las ocho?» — «Shall we meet at eight?» Do not mix it up with quedarse (to stay)." },
        { es: "¡Venga!", en: "Come on! / OK, then / right, bye", note: "A very Spanish all-purpose word: urging («¡Venga, que llegamos tarde!»), agreeing, or closing a call («Venga, hasta luego»)." },
        { es: "¡Qué va!", en: "No way! / Not at all!", note: "Strong, friendly denial: «—¿Te molesta la música? —¡Qué va!»" },
        { es: "estar hecho polvo", en: "to be exhausted or very down", note: "«Estoy hecho polvo después de la mudanza.» Hecho polvo literally means «turned to dust»; a woman says «hecha polvo»." },
        { es: "pasar de", en: "not to care about, to skip", note: "«Paso de ir al cine hoy.» Informal. Saying «Paso de ti» to a person sounds rude." },
        { es: "majo / maja", en: "nice, kind (of a person)", note: "«Tu vecina es muy maja.» A warm, everyday compliment for a person's character." },
        { es: "ni idea", en: "no idea", note: "«—¿Dónde está Marta? —Ni idea.» Short and neutral; «yo qué sé» is stronger and can sound abrupt." }
      ],
      quiz: [
        { q: "A friend in Spain asks «¿Quedamos a las ocho?» What is she suggesting?", o: ["Shall we meet at eight?", "Shall we stay until eight?", "Are we late for eight?", "Did we finish at eight?"], a: 0, w: "Quedar is to arrange to meet. Quedarse is the verb for staying." },
        { q: "«—¿Te molesta la música? —¡Qué va!» means…", o: ["Yes, a lot", "Not at all", "Maybe later", "What is it?"], a: 1, w: "¡Qué va! is a friendly «not at all» or «no way»." },
        { q: "«Estoy hecho polvo» means…", o: ["I am covered in dust", "I am exhausted", "I am very rich", "I am lost"], a: 1, w: "Hecho polvo is the everyday way to say you are wiped out." },
        { q: "Which word is a friendly way to call a friend in Spain?", o: ["tío", "señor", "usted", "estimado"], a: 0, w: "Tío is the informal «mate / dude» between friends. The others are formal." },
        { q: "«Paso de ir al cine» means…", o: ["I am going past the cinema", "I would love to go to the cinema", "I do not feel like going to the cinema", "I went to the cinema"], a: 2, w: "Pasar de is informal for «I will skip it, I am not interested»." }
      ]
    },
    {
      id: "rioplatense", title: "Argentina and Uruguay — the Río de la Plata",
      intro: "Argentine and Uruguayan Spanish has its own rhythm, its own vos forms and a lot of everyday words you will not find in Spain. These ten are the common ones. The words come from the Academies' dictionaries of Spanish and of Americanisms (DLE, DAMER).",
      items: [
        { es: "che", en: "hey, mate (to get attention, or showing surprise)", note: "Argentina and Uruguay. «Che, ¿venís?» The Academy's dictionary lists it for Argentina, Bolivia, Paraguay and Uruguay." },
        { es: "el laburo / laburar", en: "job / to work", note: "Argentina and Uruguay, from Italian. «Mañana tengo laburo temprano.» Informal; in writing use trabajo." },
        { es: "el bondi", en: "the bus (city bus)", note: "Argentina, Paraguay and Uruguay. «Perdí el bondi.» In Buenos Aires you will also see and hear colectivo." },
        { es: "pibe / piba", en: "kid, young guy / girl", note: "Argentina and Uruguay. «Es un pibe muy simpático.» In Spain the same idea is chaval / chavala." },
        { es: "la guita", en: "money, cash", note: "Everyday informal word for money: «No tengo guita este mes.»" },
        { es: "la fiaca", en: "laziness, can't-be-bothered feeling", note: "Argentina. «Hoy tengo fiaca.» In Uruguay the same word can also mean hunger." },
        { es: "morfar", en: "to eat", note: "Argentina and Uruguay, informal. «¿Vamos a morfar algo?» Friendly among friends." },
        { es: "trucho", en: "fake, forged", note: "Argentina and Uruguay. «Es un billete trucho.» Used for anything counterfeit or not genuine." },
        { es: "los pochoclos", en: "popcorn", note: "Argentina. «Compramos pochoclos para la película.» Other countries say palomitas, cotufas or crispetas." },
        { es: "el mate: «gracias»", en: "thanks = I do not want any more", note: "When you share mate, saying «gracias» tells the server you are finished. If you want another round, just hand the mate back and wait." }
      ],
      quiz: [
        { q: "Which word means «job» in Argentina and Uruguay?", o: ["laburo", "pochoclo", "trucho", "fiaca"], a: 0, w: "Laburo is the everyday word for work or a job there; laburar is the verb." },
        { q: "«Hoy tengo fiaca» means…", o: ["I have a fever", "I feel lazy today", "I am very rich", "I am in a hurry"], a: 1, w: "Fiaca is laziness — that can't-be-bothered feeling." },
        { q: "Which word is the Argentine word for popcorn?", o: ["palomitas", "pochoclos", "cotufas", "crispetas"], a: 1, w: "Pochoclos is Argentina's. Palomitas is the general word, cotufas is Venezuela, crispetas is Colombia." },
        { q: "In an Argentine mate circle, you say «gracias» when…", o: ["you want more", "you do not want any more", "you want to leave", "you love it"], a: 1, w: "Saying gracias signals that you are finished with the mate." },
        { q: "A «billete trucho» is…", o: ["a very old note", "a new note", "a fake note", "a large note"], a: 2, w: "Trucho means fake or forged." }
      ]
    },
    {
      id: "colombia", title: "Colombia — everyday street Spanish",
      intro: "Colombian Spanish is known for its clear, polite sound and a warm, friendly set of everyday words. These ten are the common ones, checked against the Academies' dictionaries (DLE, DAMER) and ordinary Colombian usage; the register notes say where each one fits.",
      items: [
        { es: "parce / parcero", en: "mate, buddy", note: "Colombia, especially Medellín and Antioquia. «Parce, ¿qué más?» Friendly between friends of any age; not for a boss or a stranger." },
        { es: "bacano / bacana", en: "great, cool", note: "Colombia. «Esa película estuvo muy bacana.» Positive and informal. In Mexico the word for cool is chido." },
        { es: "la vaina", en: "the thing, the stuff", note: "Colombia and the Caribbean. «¿Y esta vaina para qué sirve?» A handy word for anything you cannot name. It can also mean a nuisance, and it is blunt in formal settings." },
        { es: "un tinto", en: "a small black coffee", note: "In Colombia «un tinto» is coffee, not red wine. «¿Nos tomamos un tinto?» Ask for «un café con leche» if you want milk." },
        { es: "de una", en: "right away, sure, let's do it", note: "Colombia and Ecuador. «—¿Vamos al cine? —¡De una!» Agreeing at once and with enthusiasm." },
        { es: "¡Pilas!", en: "Watch out! Be alert!", note: "Colombia and Ecuador. «¡Pilas con el escalón!» From the sense of being sharp and charged. Also used as advice: «Hay que estar pilas»." },
        { es: "rumbear", en: "to go out partying, to dance", note: "Colombia, Venezuela and the Caribbean. «Este sábado vamos a rumbear.» Rumba here is a party night out." },
        { es: "¿Me regala…?", en: "Could you give me…? (a polite request)", note: "In Colombia «regalar» is used when asking for service, not only for presents: «¿Me regala un vaso de agua?» It is polite, not a request for something free." },
        { es: "a la orden", en: "at your service, how can I help?", note: "A shop or street seller says «A la orden» to greet you. Reply with what you want: «Buenas, quiero dos empanadas»." },
        { es: "sumercé", en: "you (very polite, warm)", note: "Used in Boyacá, Cundinamarca and around Bogotá, from «su merced». «¿Cómo está sumercé?» It can sound affectionate to older people. Visitors do better with usted." }
      ],
      quiz: [
        { q: "«¿Nos tomamos un tinto?» is an invitation to…", o: ["drink red wine", "have a small black coffee", "have a cold beer", "eat dinner"], a: 1, w: "In Colombia, un tinto is a small black coffee." },
        { q: "Which word means «great, cool» in Colombia?", o: ["bacano", "chido", "copado", "guay"], a: 0, w: "Bacano is Colombian. Chido is Mexican, copado is Argentine, and guay is Spain's." },
        { q: "«—¿Vamos al cine? —¡De una!» means…", o: ["No way", "Maybe later", "Sure, let's go", "Only one ticket"], a: 2, w: "De una agrees immediately and gladly." },
        { q: "A seller says «A la orden». You should…", o: ["pay at once", "say what you would like", "say goodbye", "ask for a receipt"], a: 1, w: "A la orden is a greeting that means how can I help: answer with your request." },
        { q: "«¡Pilas con el escalón!» means…", o: ["Look out for the step!", "Take the stairs!", "Charge the battery!", "Jump the step!"], a: 0, w: "Pilas is a warning to stay alert; here, mind the step." }
      ]
    },
    {
      id: "same-thing", title: "Same thing, three countries — Spain, Mexico, Argentina",
      intro: "One idea, three everyday words. Learn the pair for the country you will be in first, then recognise the others. These are ordinary words in each place, not slang, and all appear in the Academies' dictionaries (DLE, DAMER).",
      items: [
        { es: "móvil / celular", en: "mobile phone", note: "Spain says «móvil»: «Se me ha olvidado el móvil.» Mexico and Argentina say «celular»: «Dejé el celular en casa.»" },
        { es: "ordenador / computadora", en: "computer", note: "Spain: «ordenador». Mexico and Argentina: «computadora» (also «compu» in speech)." },
        { es: "coche / carro / auto", en: "car", note: "Spain says «coche», Argentina says «auto», and Mexico mostly says «carro» (you will hear «coche» and «auto» there too)." },
        { es: "piso / departamento", en: "flat, apartment", note: "Spain: «un piso». Mexico and Argentina: «un departamento»; in Mexico friends also say «depa». «Busco un piso» in Madrid, «busco un departamento» in Buenos Aires or Mexico City." },
        { es: "zumo / jugo", en: "fruit juice", note: "Spain: «un zumo de naranja». Mexico and Argentina: «un jugo de naranja»." },
        { es: "autobús / camión / colectivo", en: "bus", note: "Spain: «autobús». In Mexico, «camión» is a common word for a city bus. In Buenos Aires, «colectivo» is the city bus, and «bondi» is the friendly word for it." },
        { es: "vale / dale / órale", en: "OK, all right", note: "Spain: «Vale, quedamos a las ocho.» Argentina: «Dale, nos vemos.» Mexico: «Órale» or «va» for agreeing: «Va, nos vemos allá.»" },
        { es: "dinero: pasta / lana / plata", en: "money (informal)", note: "Informal words: «pasta» in Spain, «lana» in Mexico, «plata» in Argentina. «Dinero» is the neutral word everywhere." },
        { es: "coger", en: "to take, to catch (Spain only)", note: "In Spain «coger el autobús» is perfectly normal. In Mexico and Argentina «coger» is vulgar, so use «tomar» or «agarrar»: «Voy a tomar el colectivo»." },
        { es: "ahorita / ahora mismo", en: "right now, in a moment", note: "In Mexico «ahorita» can mean right now or in a little while, so listen to the tone. Spain says «ahora mismo» for right now, and Argentina says «ya» or «ahora»." }
      ],
      quiz: [
        { q: "You want to say «mobile phone» in Argentina. Which word fits best?", o: ["móvil", "celular", "ordenador", "jugo"], a: 1, w: "Argentina and Mexico say celular; móvil is Spain's word." },
        { q: "A friend in Mexico City says «Ya voy a tomar el camión». What is she doing?", o: ["Taking a truck to work", "Taking the bus", "Taking a taxi", "Driving her car"], a: 1, w: "In Mexico, camión is a common word for a city bus." },
        { q: "Which sentence is perfectly normal in Spain but should be avoided in Mexico and Argentina?", o: ["Voy a coger el autobús.", "Voy a tomar el autobús.", "Voy a esperar el autobús.", "Voy a perder el autobús."], a: 0, w: "«Coger» is ordinary in Spain, but vulgar in Mexico and Argentina, where tomar or agarrar are used." },
        { q: "In Buenos Aires someone says «Dale». It means…", o: ["Give it to him", "OK, all right", "Wait a minute", "No way"], a: 1, w: "Dale is the everyday Argentine «OK, sure»." },
        { q: "Which word means «flat, apartment» in Spain?", o: ["piso", "depa", "colectivo", "jugo"], a: 0, w: "Piso is Spain's word; Mexico and Argentina say departamento." }
      ]
    },
    {
      id: "eating-out", title: "Eating out — Spain, Mexico, Argentina",
      intro: "Restaurant words that change at the border. Spain, Mexico and Argentina all share the basics; these are the places where the waiter may say something you did not expect.",
      items: [
        { es: "la cuenta", en: "the bill", note: "Ask for «la cuenta, por favor» in Spain, Mexico and Argentina alike. In all three, «¿me cobra, por favor?» also works." },
        { es: "la propina", en: "the tip", note: "In Mexico and Argentina a tip of about ten percent is expected and often not included. In Spain it is smaller and more optional: people often just round up." },
        { es: "tapas / botanas / picada", en: "snacks to share", note: "Spain: «unas tapas» or «raciones». Mexico: «botanas» come with drinks. Argentina: «una picada» is a board of cold cuts and cheese." },
        { es: "el menú del día", en: "set-price lunch (Spain)", note: "In Spain «el menú del día» is a cheap fixed lunch with starter, main and dessert. In Mexico the similar thing is «la comida corrida»; in Argentina, «el menú ejecutivo»." },
        { es: "mesero / camarero / mozo", en: "waiter", note: "Mexico: «mesero». Spain: «camarero». Argentina: «mozo». To call them, «perdón» or «disculpe» works everywhere." },
        { es: "para llevar", en: "to take away", note: "«¿Es para llevar o para tomar aquí?» is heard in all three." },
        { es: "caña / chela / cerveza tirada", en: "a glass of draught beer", note: "Spain: «una caña». Mexico: «una chela» (informal) or «una cerveza». Argentina: «un chopp» is a draught beer." },
        { es: "tomar algo", en: "to have a drink", note: "«¿Tomamos algo?» is a friendly invitation in all three countries. It does not have to mean alcohol." },
        { es: "sobremesa", en: "talking at the table after eating", note: "In all three cultures people stay and talk after the meal. Do not rush: asking for the bill straight away can feel abrupt." },
        { es: "¿Qué me recomienda?", en: "What do you recommend?", note: "A polite way to ask. In Argentina you may hear «¿Qué me recomendás?» with the vos form among friends." }
      ],
      quiz: [
        { q: "In Argentina, who brings you your food?", o: ["el mozo", "el mesero", "el camarero de mesa", "el chela"], a: 0, w: "Mozo is the common Argentine word; mesero is Mexican and camarero is Spain's." },
        { q: "A «picada» in Buenos Aires is…", o: ["a bill", "a board of cold cuts and cheese to share", "a spicy sauce", "a type of beer"], a: 1, w: "Picada is a shared board of cold cuts, cheese and olives." },
        { q: "Which is a cheap fixed-price lunch in Spain?", o: ["la propina", "la picada", "el menú del día", "la sobremesa"], a: 2, w: "Menú del día: starter, main course, dessert and a drink at a set price." },
        { q: "«¿Tomamos algo?» means…", o: ["Shall we go home?", "Shall we have a drink?", "Shall we pay?", "Shall we cook?"], a: 1, w: "It is an easy invitation to go for a drink or a coffee." },
        { q: "In Spain, a «caña» is…", o: ["a small glass of draught beer", "a sugar cane", "a fishing rod", "a plate of ham"], a: 0, w: "Una caña is a small draught beer in Spain." }
      ]
    },
    {
      id: "messaging", title: "Texting and everyday chat — Spain, Mexico, Argentina",
      intro: "Short, relaxed phrases you will see in messages and hear between friends. Learn the one for your country, and recognise the others.",
      items: [
        { es: "q / xq / tqm", en: "que / porque / te quiero mucho", note: "Common texting shortcuts in Spanish: «q» for que, «xq» for porque, «tqm» for te quiero mucho. Used in all three countries, among friends." },
        { es: "jaja / jeje", en: "haha", note: "Spanish laughs with a j, because j sounds like English h: «jajaja». Some people write «jajajaja» for a big laugh." },
        { es: "¿Qué onda? / ¿Qué tal? / ¿Todo bien?", en: "what's up?", note: "Mexico: «¿Qué onda?». Spain: «¿Qué tal?» or «¿Cómo andas?». Argentina: «¿Todo bien?» or «¿Cómo andás?»." },
        { es: "nos vemos", en: "see you", note: "Used to say goodbye in all three countries, often with a time: «Nos vemos mañana»." },
        { es: "avísame / avisame", en: "let me know", note: "Spain and Mexico: «avísame». Argentina with vos: «avisame» (no accent). Both are imperatives." },
        { es: "me quedé sin batería", en: "my battery died", note: "Very common excuse when a message goes unanswered. Same in all three countries." },
        { es: "te mando un audio", en: "I will send you a voice note", note: "Voice notes are very common in all three countries, especially in Argentina and Mexico where friends send long ones." },
        { es: "escríbeme / escribime", en: "message me", note: "Spain and Mexico: «escríbeme» or «mándame un mensaje». Argentina, with vos: «escribime» or «mandame un mensaje»." },
        { es: "en un rato", en: "in a while", note: "A relaxed way to say you will do something soon, without a precise time. Used in Spain, Mexico and Argentina." },
        { es: "no pasa nada", en: "it's no problem", note: "The standard reply to «perdón» or when someone apologizes for being late. Used across all three." }
      ],
      quiz: [
        { q: "«tqm» in a text means…", o: ["te quiero mucho", "te quedo mal", "tengo que marcharme", "todo queda mañana"], a: 0, w: "Tqm is the shortcut for te quiero mucho." },
        { q: "Which greeting is most typical of Mexico?", o: ["¿Qué onda?", "¿Todo bien, che?", "¿Qué hay, tío?", "¿Cómo andás?"], a: 0, w: "Qué onda is the classic Mexican «what's up?»." },
        { q: "Argentina: how do you tell a friend «let me know»?", o: ["Avisame", "Avísame", "Avisa", "Avisadme"], a: 0, w: "With vos the imperative is «avisame»." },
        { q: "«Jajaja» is…", o: ["a laugh", "a cry", "a greeting", "a question"], a: 0, w: "In Spanish the laugh is written with a j: jajaja." },
        { q: "Someone says «perdón por llegar tarde». A kind reply is…", o: ["No pasa nada", "Te quiero mucho", "Nos vemos mañana", "Me quedé sin batería"], a: 0, w: "No pasa nada tells them it is no problem." }
      ]
    },
    {
      id: "work", title: "At work and the office — Spain, Mexico, Argentina",
      intro: "Everyday words for the workplace. The formal words (jefe, reunión, sueldo) travel well; the slang for «job» and «pay» is where each country has its own habit.",
      items: [
        { es: "el trabajo / la chamba / el laburo / el curro", en: "work, a job (informal)", note: "Informal words for work: Mexico «la chamba» (chambear), Argentina «el laburo» (laburar), Spain «el curro» (currar). «El trabajo» is neutral and safe everywhere." },
        { es: "el jefe / la jefa", en: "the boss", note: "Used in all three countries. In Spain people also call a friendly stranger «jefe», but at work it simply means the boss." },
        { es: "el sueldo / la nómina / la quincena", en: "salary, pay", note: "«El sueldo» is understood everywhere. In Spain «la nómina» is both the payslip and the monthly pay. In Mexico «la quincena» is the pay that comes every two weeks." },
        { es: "el aguinaldo", en: "end-of-year bonus (Mexico, Argentina)", note: "In Mexico and Argentina «el aguinaldo» is an extra payment due in December. In Spain the similar idea is «la paga extra»." },
        { es: "la reunión / la junta", en: "the meeting", note: "«Reunión» is used in all three. In Mexico «la junta» is also very common: «Estoy en una junta»." },
        { es: "los compañeros de trabajo", en: "co-workers", note: "«Compañero» is the neutral word. «Colega» is also heard in Spain and Argentina. Among friends in Argentina you may hear «compañero de laburo»." },
        { es: "el currículum / el CV", en: "résumé, CV", note: "Said «el ce uve» or written «CV» in all three countries. «Mandar el currículum» is how you apply." },
        { es: "estar de baja / la incapacidad / la licencia", en: "to be on sick leave", note: "Spain: «estar de baja». Mexico: «tener incapacidad» (from the doctor or social security). Argentina: «estar de licencia» (por enfermedad)." },
        { es: "el teletrabajo / el home office", en: "working from home", note: "Spain: «teletrabajar» is the usual word. In Mexico and Argentina «home office» is very common, said with the English words." },
        { es: "me despidieron / me echaron / me corrieron", en: "I was fired", note: "«Despedir» is the neutral word in all three. «Me echaron» is common in Spain and Argentina; in Mexico «me corrieron» is a casual way to say it." }
      ],
      quiz: [
        { q: "In Argentina, «el laburo» means…", o: ["the job, work", "the lunch break", "the boss", "the office"], a: 0, w: "Laburo is the informal Argentine word for work." },
        { q: "In Mexico, «la quincena» is…", o: ["the pay received every two weeks", "a holiday week", "a type of contract", "a monthly report"], a: 0, w: "La quincena is the fortnightly pay period." },
        { q: "Which word is Mexican for «a work meeting» in casual speech?", o: ["la junta", "la baja", "el curro", "la nómina"], a: 0, w: "Junta is very common in Mexico; reunión works everywhere." },
        { q: "«Estar de baja» in Spain means…", o: ["to be on sick leave", "to be fired", "to be on holiday", "to be late"], a: 0, w: "Estar de baja is to be off work because of illness." },
        { q: "The extra December payment called «aguinaldo» is typical of…", o: ["Mexico and Argentina", "Spain only", "Nowhere", "Only Mexico City"], a: 0, w: "Aguinaldo is the year-end bonus in Mexico and Argentina; Spain says paga extra." }
      ]
    },
    {
      id: "health", title: "At the doctor and the pharmacy — Spain, Mexico, Argentina",
      intro: "Words you need when you feel unwell. The medical vocabulary is shared; the names for appointments, emergency rooms and colds change from country to country.",
      items: [
        { es: "la farmacia de guardia / de 24 horas / de turno", en: "the late-night pharmacy", note: "Spain: «farmacia de guardia». Mexico: «farmacia de 24 horas» (several chains stay open all night). Argentina: «farmacia de turno», the one on duty that night." },
        { es: "la receta", en: "the prescription", note: "Used in all three countries. «¿Se vende sin receta?» (Is it sold without a prescription?) is a question you will use at any counter." },
        { es: "la cita / el turno", en: "the appointment", note: "Spain and Mexico: «pedir cita». Argentina: «sacar un turno». «Cita» in Argentina sounds more like a date." },
        { es: "urgencias / la guardia", en: "the emergency room", note: "Spain and Mexico: «urgencias» («ir a urgencias»). Argentina: «la guardia» (a hospital or clinic emergency room)." },
        { es: "me duele la cabeza / tengo dolor de cabeza", en: "I have a headache", note: "«Me duele...» works in all three countries with any body part: «me duele la garganta», «me duele el estómago»." },
        { es: "el resfriado / la gripa / el resfrío", en: "the cold", note: "Spain: «un resfriado» or «un catarro». Mexico: «la gripa» is the everyday word. Argentina: «un resfrío». Everyone understands «resfriado»." },
        { es: "estoy constipado / estoy resfriado", en: "I have a cold (Spain) — careful", note: "In Spain «estar constipado» means to have a cold. In Mexico and Argentina «constipado» is usually linked to constipation, so say «estoy resfriado» or «tengo gripa / un resfrío» there." },
        { es: "la pastilla / el comprimido / la tableta", en: "the pill, the tablet", note: "«Pastilla» is understood in all three. «Comprimido» is the word on the box in Spain and Argentina. In Mexico the box often says «tabletas»." },
        { es: "¿Cada cuántas horas la tomo?", en: "How often do I take it?", note: "Works in all three countries. The answer you will hear: «cada ocho horas» (every eight hours), «dos veces al día» (twice a day), «con las comidas» (with meals)." },
        { es: "la Seguridad Social / el IMSS / la obra social", en: "health coverage", note: "Spain: «la Seguridad Social» and the «tarjeta sanitaria». Mexico: «el IMSS» is the social security health service for workers. Argentina: «la obra social» (or «la prepaga» for private cover)." }
      ],
      quiz: [
        { q: "In Argentina, «sacar un turno» means…", o: ["to book an appointment", "to take a taxi", "to leave early", "to pick up a medicine"], a: 0, w: "Turno is the Argentine word for an appointment; Spain and Mexico say cita." },
        { q: "Where is «la guardia» the usual word for the emergency room?", o: ["Argentina", "Spain", "Mexico", "all three equally"], a: 0, w: "In Argentina it is la guardia; Spain and Mexico say urgencias." },
        { q: "In Mexico, «tengo gripa» means…", o: ["I have a cold", "I am hungry", "I am tired", "I have a prescription"], a: 0, w: "La gripa is the everyday word for a cold in Mexico." },
        { q: "Why is «estoy constipado» risky outside Spain?", o: ["It can suggest constipation", "It means «I am cold»", "It is not a word", "It means «I am tired»"], a: 0, w: "In Spain it means to have a cold; elsewhere it is often linked to constipation." },
        { q: "«La obra social» is health coverage in…", o: ["Argentina", "Spain only", "nowhere", "Mexico only"], a: 0, w: "La obra social is the Argentine term; Spain says Seguridad Social and Mexico often says IMSS." }
      ]
    },

    {
      id: "bank", title: "At the bank and with money — Spain, Mexico, Argentina",
      intro: "Everyday banking words. The formal terms travel, but how people talk about cash machines, accounts and paying is where the countries differ.",
      items: [
        { es: "el cajero automático / el cajero", en: "ATM, cash machine", note: "Understood everywhere. Spain and Argentina usually say «cajero automático»; Mexico often shortens to «el cajero»." },
        { es: "sacar dinero / retirar efectivo", en: "to withdraw cash", note: "«Sacar dinero del cajero» works in all three. Mexico also uses «retirar efectivo»." },
        { es: "la cuenta corriente / la cuenta de cheques", en: "current account / checking account", note: "Spain: «cuenta corriente». Mexico: «cuenta de cheques». Argentina uses both «cuenta corriente» and «cuenta bancaria»." },
        { es: "la tarjeta de débito / la tarjeta de crédito", en: "debit card / credit card", note: "The same words in all three countries. «Pagar con tarjeta» is universal." },
        { es: "el PIN / la clave", en: "PIN number", note: "Spain often says «el PIN». Mexico and Argentina commonly say «la clave» or «el NIP» in Mexico." },
        { es: "hacer una transferencia / enviar dinero", en: "to make a transfer", note: "«Hacer una transferencia» is clear everywhere. For smaller amounts people say «te envío el dinero»." },
        { es: "el cambio / la cotización", en: "exchange rate", note: "Spain and Mexico: «el cambio». Argentina often uses «la cotización del dólar»." },
        { es: "pagar en efectivo / pagar con tarjeta", en: "pay in cash / pay by card", note: "Both phrases work in Spain, Mexico and Argentina." },
        { es: "la comisión / el cargo", en: "fee, charge", note: "«Cobran una comisión» is understood. Mexico sometimes says «el cargo por servicio»." },
        { es: "¿Me puede dar el saldo?", en: "Can you give me the balance?", note: "A polite way to ask at the counter or on the phone in all three countries." }
      ],
      quiz: [
        { q: "In Mexico, the everyday short word for an ATM is…", o: ["el cajero", "el banco", "la sucursal", "el pin"], a: 0, w: "Mexico often shortens cajero automático to el cajero." },
        { q: "What does Spain usually call a checking account?", o: ["cuenta corriente", "cuenta de cheques", "cuenta de ahorros only", "cuenta dólar"], a: 0, w: "Spain uses cuenta corriente; Mexico prefers cuenta de cheques." },
        { q: "«La clave» for a bank card is common in…", o: ["Mexico and Argentina", "only Spain", "nowhere", "only formal writing"], a: 0, w: "Mexico and Argentina commonly say la clave or el NIP for the PIN." },
        { q: "«Hacer una transferencia» means…", o: ["to transfer money", "to withdraw cash", "to open an account", "to pay a fee"], a: 0, w: "It means to make a bank transfer." },
        { q: "In Argentina people often talk about «la cotización» for…", o: ["the exchange rate", "the ATM fee", "the account number", "the PIN"], a: 0, w: "La cotización del dólar is the everyday way to talk about the exchange rate in Argentina." }
      ]
    },

    {
      id: "transport", title: "Public transport — bus, metro, taxi — Spain, Mexico, Argentina",
      intro: "Getting around town. The vehicle names change more than the questions you ask.",
      items: [
        { es: "el autobús / el bus / el camión / el colectivo", en: "the bus", note: "Spain: autobús or bus. Mexico: camión or microbús. Argentina: colectivo or bondi. Everyone understands «el bus»." },
        { es: "el metro / el subte", en: "the underground / subway", note: "Spain and Mexico: el metro. Argentina: el subte (from subterráneo)." },
        { es: "la parada / la estación", en: "the stop / the station", note: "«La parada del bus» works everywhere. Metro stations are «estación» in all three." },
        { es: "¿Cuánto es el billete?", en: "How much is the ticket?", note: "Clear in Spain, Mexico and Argentina. Argentina may also say «¿Cuánto sale el boleto?»" },
        { es: "un billete sencillo / un viaje", en: "a single ticket", note: "Spain often says «billete sencillo». Mexico and Argentina commonly use «un viaje» or «un boleto»." },
        { es: "el taxi / el remis", en: "the taxi", note: "Taxi is universal. In Argentina «remis» is a pre-booked private car that is cheaper than a street taxi." },
        { es: "¿Puede parar aquí, por favor?", en: "Can you stop here, please?", note: "Works with bus drivers and taxi drivers in all three countries." },
        { es: "a la derecha / a la izquierda / todo recto", en: "right / left / straight ahead", note: "The same direction words everywhere." },
        { es: "¿Está lejos?", en: "Is it far?", note: "A useful short question when asking for directions." },
        { es: "me he perdido / estoy perdido", en: "I am lost", note: "Spain prefers «me he perdido»; Mexico and Argentina often say «estoy perdido»." }
      ],
      quiz: [
        { q: "In Argentina the city bus is often called…", o: ["el colectivo", "el camión", "el autobús only", "el metro"], a: 0, w: "Argentina uses colectivo or bondi; Mexico uses camión." },
        { q: "What is the Argentine word for the subway?", o: ["el subte", "el metro only", "el tren", "el bondi"], a: 0, w: "Argentina says el subte; Spain and Mexico say el metro." },
        { q: "«Remis» in Argentina means…", o: ["a pre-booked private car", "a bus stop", "a metro line", "a taxi rank"], a: 0, w: "A remis is a private car you book in advance, cheaper than a street taxi." },
        { q: "«Me he perdido» is more typical of…", o: ["Spain", "Mexico only", "Argentina only", "formal writing"], a: 0, w: "Spain uses me he perdido; Mexico and Argentina often say estoy perdido." },
        { q: "«¿Cuánto es el billete?» asks for…", o: ["the ticket price", "the next stop", "the driver's name", "the timetable"], a: 0, w: "It asks how much the ticket costs." }
      ]
    },

    {
      id: "home", title: "At home and with family — Spain, Mexico, Argentina",
      intro: "The words for house, family and everyday home life. Most are shared; a few regional habits appear.",
      items: [
        { es: "la casa / el piso / el departamento", en: "the house / the apartment", note: "Casa is universal. Spain says piso for an apartment; Mexico and Argentina say departamento." },
        { es: "la familia", en: "the family", note: "The same word everywhere. «Mi familia» works in Spain, Mexico and Argentina." },
        { es: "mamá / papá / mamá y papá", en: "mum / dad", note: "Mamá and papá are used in all three countries. Spain also uses madre and padre more in formal settings." },
        { es: "los hermanos / las hermanas", en: "brothers / sisters", note: "Universal. «Mis hermanos» can mean brothers and sisters together." },
        { es: "el abuelo / la abuela", en: "grandfather / grandmother", note: "The same in Spain, Mexico and Argentina. Affectionate short forms: abuelito, abuelita." },
        { es: "estoy en casa", en: "I am at home", note: "Works everywhere. Spain sometimes says «estoy en casa» or «estoy en el piso»." },
        { es: "voy a casa", en: "I am going home", note: "Clear in all three countries." },
        { es: "la cocina / el salón / la sala", en: "the kitchen / the living room", note: "Cocina is shared. Spain says salón or comedor; Mexico and Argentina often say sala." },
        { es: "el dormitorio / la habitación / el cuarto", en: "the bedroom", note: "Spain: dormitorio or habitación. Mexico and Argentina commonly use cuarto or recámara (Mexico)." },
        { es: "¿Vives solo o con tu familia?", en: "Do you live alone or with your family?", note: "A natural question in all three countries." }
      ],
      quiz: [
        { q: "In Spain an apartment is usually called…", o: ["un piso", "un departamento", "una casa only", "un cuarto"], a: 0, w: "Spain uses piso; Mexico and Argentina use departamento." },
        { q: "«La sala» for the living room is common in…", o: ["Mexico and Argentina", "only Spain", "nowhere", "formal writing"], a: 0, w: "Mexico and Argentina often say sala; Spain prefers salón." },
        { q: "«Voy a casa» means…", o: ["I am going home", "I live alone", "the house is big", "I am cooking"], a: 0, w: "It means I am going home." },
        { q: "Mamá and papá are used…", o: ["in all three countries", "only in Spain", "only with children", "never with adults"], a: 0, w: "Mamá and papá are everyday words in Spain, Mexico and Argentina." },
        { q: "In Mexico a bedroom is often called…", o: ["el cuarto or la recámara", "only el piso", "el salón", "la cocina"], a: 0, w: "Mexico commonly uses cuarto or recámara for the bedroom." }
      ]
    }
    ,{
      id: "weather", title: "Weather and small talk — Spain, Mexico, Argentina",
      intro: "Weather is the safest way to start a conversation in any of the three countries. The core phrases are shared; a few words for heat, cold and rain are local.",
      items: [
        { es: "Hace calor / hace frío", en: "It is hot / it is cold", note: "Weather uses «hacer» in all three countries: «hace sol», «hace viento», «hace mucho calor». For people you say «tengo calor» / «tengo frío», never «soy»." },
        { es: "¡Qué calor!", en: "It is so hot!", note: "The easiest way to open a chat at a bus stop. Add «hoy» or «hoy más que ayer»: it works everywhere." },
        { es: "Está lloviendo / está nublado", en: "It is raining / it is cloudy", note: "Estar for the state of the sky right now. Spain also says «está chispeando» for a light drizzle; «lloviznar» is understood everywhere." },
        { es: "el chubasco / el aguacero / el chaparrón", en: "a rain shower, a downpour", note: "Spain: «chubasco» and «chaparrón» are common in forecasts. Mexico: «aguacero» is a heavy rain, and the afternoon storms of the rainy season are «tormentas». Argentina: «chaparrón» and «tormenta»." },
        { es: "el bochorno / el calor húmedo / la humedad", en: "muggy heat", note: "«Bochorno» is the Spanish word for sticky heat. In Buenos Aires summer people simply say «hay mucha humedad». «Calor seco» is dry heat." },
        { es: "la sensación térmica", en: "the «feels like» temperature", note: "Used by forecasts in Spain, Mexico and Argentina: «La sensación térmica es de treinta y cinco grados»." },
        { es: "grados centígrados / grados Celsius", en: "degrees centigrade / Celsius", note: "All three countries use Celsius: «Estamos a veinte grados»." },
        { es: "¿Qué tal el tiempo por tu zona?", en: "How is the weather where you are?", note: "«El tiempo» means both weather and time; context settles it. Argentines may ask «¿Cómo está el clima?»; in Spain «clima» is more the climate in general." },
        { es: "Se viene el frío / se acerca el invierno", en: "Cold weather is coming", note: "«Se viene» is common in Argentina and Mexico for something approaching. Spain says «viene el frío» or «se acerca el invierno»." },
        { es: "Mañana va a hacer buen día", en: "Tomorrow will be a nice day", note: "«Ir a + infinitive» is the usual future in speech in all three countries. «Buen día» is also a daytime greeting in Argentina." }
      ],
      quiz: [
        { q: "To say you feel hot, you say…", o: ["tengo calor", "soy calor", "estoy calor", "hago calor"], a: 0, w: "People use tener for feeling hot or cold; hacer is for the weather." },
        { q: "Which word means a sudden downpour in Spain?", o: ["chaparrón", "bochorno", "sensación", "centígrado"], a: 0, w: "Chaparrón and chubasco are the usual forecast words." },
        { q: "«Bochorno» means…", o: ["sticky, muggy heat", "a cold wind", "a rain shower", "a clear sky"], a: 0, w: "Bochorno is heavy, humid heat." },
        { q: "All three countries measure temperature in…", o: ["Celsius", "Fahrenheit", "Kelvin", "no scale"], a: 0, w: "Spain, Mexico and Argentina use grados centígrados / Celsius." },
        { q: "«La sensación térmica» is…", o: ["the feels-like temperature", "the rainy season", "the weather forecast", "a thermometer"], a: 0, w: "It is the temperature as the body feels it." }
      ]
    }

    ,{
      id: "plans", title: "Going out and making plans — Spain, Mexico, Argentina",
      intro: "Arranging to meet friends is the heart of social life in all three countries. The skeleton is shared; the verbs for meeting, joining in and feeling lazy change by country.",
      items: [
        { es: "¿Quedamos el sábado?", en: "Shall we meet on Saturday?", note: "«Quedar» (to arrange to meet) is everyday Spanish in Spain. In Mexico «¿Nos vemos el sábado?» is just as common, and in Argentina «¿Nos juntamos el sábado?». All three are understood everywhere." },
        { es: "¿A qué hora y dónde nos vemos?", en: "What time and where do we meet?", note: "Works in all three countries; it settles the two facts that matter. Argentines often say «¿A qué hora nos juntamos?»." },
        { es: "¿Te apuntas? / ¿Te late? / ¿Te copás?", en: "Are you in? Do you fancy it?", note: "Three local ways to ask if someone joins a plan. «Apuntarse» is Spain; «¿Te late?» is Mexican (does it appeal to you); «¿Te copás?» is Río de la Plata, with voseo (copar, to get into it). Answer «¡Me apunto!», «¡Va!» or «¡Dale!»." },
        { es: "¡Dale! / ¡Va! / ¡Vale!", en: "OK! Sure!", note: "The word for agreeing: «dale» in Argentina, «va» or «sale» in Mexico, «vale» in Spain. Mexicans and Argentines understand «vale» but do not use it much." },
        { es: "Avísame cuando llegues", en: "Let me know when you arrive", note: "Spain and Mexico: «avísame». Argentina uses the vos command: «avisame». Same verb, only the stress moves." },
        { es: "Ya voy para allá / ya estoy llegando", en: "I'm on my way / I'm almost there", note: "Handy because everyone is a little late. In Mexico «ahorita voy» can mean anything from now to later; do not count on a minute. In Spain «ahora voy» is the usual form." },
        { es: "Salir de tapas / ir de antro / ir a un boliche", en: "To go out for tapas / clubbing", note: "«Ir de tapas» or «salir de copas» is Spain; «antro» is a Mexican club; «boliche» is the Argentine nightclub (in Spain it means a bowling alley or a small business). All three use «salir a tomar algo»." },
        { es: "Me da pereza / flojera / fiaca", en: "I can't be bothered", note: "Spain: «me da pereza». Mexico: «me da flojera». Argentina: «tengo fiaca». «Pereza» is understood everywhere." },
        { es: "Me dejó plantado", en: "He stood me up", note: "«Dejar plantado» is understood in all three countries; in Mexico «me dio un plantón» is also heard. It is the verb to learn when a friend does not turn up." },
        { es: "Dividimos la cuenta / pagamos a escote", en: "Let's split the bill", note: "«Dividir la cuenta» works everywhere. «A escote» (each pays an equal share) is the Spanish expression recorded in the Academy dictionary and common in Spain. In Argentina you may hear «a la americana» for each paying their own; a native-speaker check is wanted." }
      ],
      quiz: [
        { q: "In Spain, «¿Quedamos el sábado?» means…", o: ["shall we meet on Saturday?", "are we staying until Saturday?", "is there anything left on Saturday?", "shall we leave on Saturday?"], a: 0, w: "Quedar is to arrange to meet." },
        { q: "Which phrase is the Mexican way to ask «do you fancy it?»", o: ["¿Te late?", "¿Te copás?", "¿Te apuntas?", "¿Te toca?"], a: 0, w: "«¿Te late?» is Mexican; «te copás» is Argentine and «te apuntas» Spanish." },
        { q: "«Boliche» in Argentina is…", o: ["a nightclub", "a bowling ball", "a bus", "a bakery"], a: 0, w: "In Argentina a boliche is a nightclub." },
        { q: "How do you say «I can't be bothered» in Mexico?", o: ["me da flojera", "me da fiaca", "me da cuenta", "me da escote"], a: 0, w: "Flojera is the Mexican word; fiaca is Argentine." },
        { q: "«Me dejó plantado» means…", o: ["he stood me up", "he left me a plant", "he planted a tree", "he left me his keys"], a: 0, w: "Dejar plantado is to leave someone waiting." }
      ]
    }

    ,{
      id: "cafe", title: "Ordering at a café — Spain, Mexico, Argentina",
      intro: "A café is an easy place to practise everyday speech. The order itself is almost the same in all three countries; a few words for the cup size and the bill change.",
      items: [
        { es: "Un café con leche, por favor", en: "A coffee with milk, please", note: "The standard order in Spain. In Mexico people often say «un café con leche» or «un latte»; in Argentina «un café con leche» is clear." },
        { es: "Un cortado / un café cortado", en: "A small coffee with a dash of milk", note: "Spain: cortado is very common. Mexico and Argentina understand it, but may say «café con un poco de leche»." },
        { es: "Un americano / un café americano", en: "An Americano", note: "Understood everywhere. In Spain it is often just «un café solo» for black coffee." },
        { es: "Para llevar / para aquí", en: "To take away / to drink here", note: "Spain and Mexico use «para llevar». Argentina often says «para llevar» or «para takeaway» in cities." },
        { es: "La cuenta, por favor", en: "The bill, please", note: "Universal. In some parts of Mexico people also say «la nota»." },
        { es: "¿Me puede traer un vaso de agua?", en: "Could you bring me a glass of water?", note: "Polite form works in all three countries. Spain may drop the «me» in very casual speech." },
        { es: "Está muy rico / está delicioso", en: "It is very good / delicious", note: "«Rico» is everyday in Spain and Latin America. «Delicioso» is a little more formal but fine everywhere." },
        { es: "No, gracias, estoy bien", en: "No thank you, I am fine", note: "A polite way to refuse a second coffee. Works in Spain, Mexico and Argentina." },
        { es: "¿Aceptan tarjeta?", en: "Do you accept cards?", note: "Clear everywhere. In Spain «tarjeta» is normal; Mexico and Argentina also say «tarjeta de crédito» or «débito»." },
        { es: "Hasta luego, gracias", en: "See you later, thanks", note: "A friendly close. Argentina may add «chau»; Spain and Mexico stick with «hasta luego» or «gracias»." }
      ],
      quiz: [
        { q: "In Spain a small coffee with a little milk is often called…", o: ["un cortado", "un americano", "un vaso", "un piso"], a: 0, w: "Cortado is the everyday word in Spain." },
        { q: "«Para llevar» means…", o: ["to take away", "to drink here", "the bill", "with milk"], a: 0, w: "It means to take away." },
        { q: "«La cuenta» is…", o: ["the bill", "the coffee", "the table", "the water"], a: 0, w: "La cuenta is the bill." },
        { q: "«Está muy rico» is a natural way to say…", o: ["it is very good", "it is cold", "I am full", "I want the bill"], a: 0, w: "It means it is very good." },
        { q: "A polite way to ask for water is…", o: ["¿Me puede traer un vaso de agua?", "Agua ahora", "Dame agua", "Quiero agua ya"], a: 0, w: "The polite form works everywhere." }
      ]
    },
    { id: "supermarket", title: "At the supermarket — Spain, Mexico, Argentina", intro: "Shopping for food uses a handful of everyday words, and a few of them change from country to country: the trolley, the checkout and the way you ask for something at the counter.",
      items: [
      {"es": "¿Dónde están los carritos? / ¿Dónde están los changuitos?", "en": "Where are the shopping trolleys?", "note": "Spain and Mexico: el carrito (Spain also says el carro). Argentina: el changuito, or el chango, which the DLE marks as Argentine for this cart."},
      {"es": "¿Me dice dónde está la leche, por favor?", "en": "Could you tell me where the milk is, please?", "note": "Polite and clear in all three countries. With a shop assistant you know, Spain often uses the tú form: «¿Me dices dónde está la leche?»."},
      {"es": "¿A cuánto está el kilo de tomates?", "en": "How much is a kilo of tomatoes?", "note": "Common everywhere. In Spain you may also hear «¿A cómo están los tomates?», and in Mexico «¿A cómo el kilo?»."},
      {"es": "¿Me pone medio kilo de queso, por favor?", "en": "Could you give me half a kilo of cheese, please?", "note": "At the deli counter, «¿me pone…?» is very typical in Spain. In Mexico and Argentina «¿me da…?» is the usual polite request."},
      {"es": "¿Me da una bolsa, por favor?", "en": "Can I have a bag, please?", "note": "Understood everywhere. In Mexico the shopping is el mandado, so a sturdy reusable bag is often la bolsa del mandado."},
      {"es": "¿La bolsa se cobra?", "en": "Do you charge for the bag?", "note": "Useful because many supermarkets now charge for bags. The answer is often «Sí, cuesta…» followed by the price."},
      {"es": "¿Dónde pago? / ¿Dónde está la caja?", "en": "Where do I pay? / Where is the checkout?", "note": "La caja is the checkout in all three countries. «¿Dónde pago?» is a short, natural question anywhere."},
      {"es": "¿Puedo pagar con tarjeta?", "en": "Can I pay by card?", "note": "Clear in Spain, Mexico and Argentina. At many checkouts you will hear «¿Efectivo o tarjeta?» (cash or card?)."},
      {"es": "Esto está en oferta, ¿verdad?", "en": "This is on offer, isn't it?", "note": "Oferta works in all three. Spain also says «estar de oferta» or «en promoción»; Mexico and Argentina use «promoción» too."},
      {"es": "¿Me da el ticket, por favor?", "en": "Could you give me the receipt, please?", "note": "El ticket is the usual word for the till receipt in Spain and is widely used in Mexico and Argentina; el recibo is also understood."}
      ],
      quiz: [
      {"q": "In Argentina, the shopping trolley is commonly called…", "o": ["el changuito", "el mandado", "la caja", "el ticket"], "a": 0, "w": "Changuito (or chango) is the Argentine word for the supermarket trolley."},
      {"q": "At a deli counter in Spain, a typical way to ask for half a kilo of cheese is…", "o": ["¿Me pone medio kilo de queso?", "¿Dónde pago?", "¿La bolsa se cobra?", "Esto está en oferta"], "a": 0, "w": "«¿Me pone…?» is the usual counter request in Spain."},
      {"q": "«La caja» in a supermarket is…", "o": ["the checkout", "the bag", "the trolley", "the shelf"], "a": 0, "w": "La caja is where you pay."},
      {"q": "In Mexico, the grocery shopping is often called…", "o": ["el mandado", "el changuito", "la oferta", "el carro"], "a": 0, "w": "Hacer el mandado is to do the grocery shopping in Mexico."},
      {"q": "«¿Puedo pagar con tarjeta?» means…", "o": ["Can I pay by card?", "Where is the milk?", "Is this on offer?", "Can I have a bag?"], "a": 0, "w": "Tarjeta is a bank card."}
      ]
    },
    {
      id: "beach", title: "At the beach and on holiday — Spain, Mexico, Argentina",
      intro: "A day at the beach or a short holiday uses a small set of words that work in all three countries, with a few local names for sunscreen, the towel and the way you say you are on vacation.",
      items: [
        { es: "la playa", en: "the beach", note: "The same word everywhere. «Ir a la playa» is to go to the beach." },
        { es: "el mar / el océano", en: "the sea / the ocean", note: "«El mar» is the everyday word. On the Pacific or Atlantic coast people also say «el océano»." },
        { es: "tomar el sol / asolearse", en: "to sunbathe", note: "Spain and Mexico: tomar el sol. Argentina: asolearse is also common." },
        { es: "la toalla", en: "the towel", note: "Understood everywhere. On the beach it is «la toalla de playa»." },
        { es: "la crema solar / el protector solar / el bloqueador", en: "sunscreen", note: "Spain: crema solar or protector solar. Mexico: bloqueador or protector solar. Argentina: protector solar or filtro solar." },
        { es: "el sombrero / la gorra", en: "hat / cap", note: "Sombrero is a wide hat; gorra is a baseball-style cap. Both are used in all three countries." },
        { es: "nadar / bañarse en el mar", en: "to swim / to bathe in the sea", note: "Nadar is to swim. Bañarse is to go into the water for a dip; in some places it can also mean to shower." },
        { es: "el castillo de arena", en: "sandcastle", note: "A children’s beach activity, said the same way in Spain, Mexico and Argentina." },
        { es: "las vacaciones", en: "holiday / vacation", note: "Vacaciones is plural and works everywhere. «Estar de vacaciones» is to be on holiday." },
        { es: "el hotel / el apartamento / el departamento", en: "hotel / apartment", note: "Hotel is the same. Spain and Mexico: apartamento. Argentina: departamento for an apartment." }
      ],
      quiz: [
        { q: "In Mexico, sunscreen is often called…", o: ["el bloqueador", "el changuito", "la toalla", "el mar"], a: 0, w: "Bloqueador is the common Mexican word for sunscreen." },
        { q: "«Tomar el sol» means…", o: ["to sunbathe", "to swim", "to build a sandcastle", "to book a hotel"], a: 0, w: "It means to lie in the sun." },
        { q: "In Argentina an apartment is usually…", o: ["el departamento", "el apartamento", "la playa", "el sombrero"], a: 0, w: "Departamento is the Argentine word." },
        { q: "«Estar de vacaciones» means…", o: ["to be on holiday", "to be at the beach", "to have a towel", "to swim"], a: 0, w: "It means you are on vacation." },
        { q: "A sandcastle is…", o: ["el castillo de arena", "la crema solar", "la gorra", "el mar"], a: 0, w: "Castillo de arena is a sandcastle." }
      ]
    }

    ,{
      id: "post-office", title: "At the post office — Spain, Mexico, Argentina",
      intro: "Sending a letter or a parcel uses a small set of counter phrases. The office is correos everywhere, but the postage stamp and a few service names change between Spain and Latin America.",
      items: [
        { es: "¿Dónde está la oficina de correos?", en: "Where is the post office?", note: "Clear in Spain, Mexico and Argentina. People also say simply «correos»: «Voy a correos»." },
        { es: "Quiero enviar este paquete, por favor.", en: "I would like to send this parcel, please.", note: "Enviar and mandar both work in all three countries. «Paquete» is the usual word for a parcel." },
        { es: "¿Cuánto cuesta mandar esta carta?", en: "How much does it cost to send this letter?", note: "A natural counter question anywhere. «Carta» is a letter; «postal» is a postcard." },
        { es: "¿Me da un sello, por favor? / ¿Me da una estampilla, por favor?", en: "Can I have a stamp, please?", note: "Spain: el sello. Mexico and Argentina: la estampilla, which the DLE marks for those countries as the postage stamp. «Sello» is still understood in Latin America." },
        { es: "Quiero enviarlo certificado.", en: "I want to send it registered.", note: "«Certificado» is the registered service in Spain, Mexico and Argentina. You usually get a receipt as proof." },
        { es: "¿Cuánto tarda en llegar?", en: "How long does it take to arrive?", note: "Useful for letters and parcels. The clerk may answer with days: «Tarda tres o cuatro días»." },
        { es: "¿Me puede pesar este paquete?", en: "Could you weigh this parcel for me?", note: "Polite with «usted», fine at the counter in all three countries." },
        { es: "El código postal es…", en: "The postcode is…", note: "«Código postal» is the standard term in Spain, Mexico and Argentina." },
        { es: "Vengo a recoger un paquete.", en: "I have come to pick up a parcel.", note: "Bring ID. In Spain the clerk may ask for «el DNI»; in Mexico and Argentina, «una identificación» or «el documento»." },
        { es: "¿Tienen un buzón aquí?", en: "Is there a postbox here?", note: "«Buzón» is the postbox in all three. A PO box is «apartado de correos» in Spain, «apartado postal» in Mexico, and «casilla de correo» in Argentina." }
      ],
      quiz: [
        { q: "In Mexico and Argentina, a postage stamp is commonly called…", o: ["la estampilla", "el buzón", "el paquete", "el código postal"], a: 0, w: "Estampilla is the postage stamp in Mexico and Argentina; Spain says el sello." },
        { q: "In Spain, a postage stamp is…", o: ["el sello", "la estampilla", "la casilla", "el apartado"], a: 0, w: "Spain uses el sello for a postage stamp." },
        { q: "«Quiero enviarlo certificado» means…", o: ["I want to send it registered", "I want to weigh it", "I want a stamp", "I want to pick it up"], a: 0, w: "Certificado is registered post." },
        { q: "In Argentina, a PO box is usually…", o: ["una casilla de correo", "un apartado de correos", "un buzón", "un sello"], a: 0, w: "Argentina uses casilla de correo; Spain uses apartado de correos." },
        { q: "«¿Cuánto tarda en llegar?» asks…", o: ["how long it takes to arrive", "how much it costs", "where the postbox is", "whether it is registered"], a: 0, w: "Tardar means to take time." }
      ]
    },
    {
      "id": "train-station",
      "title": "At the train station — Spain, Mexico, Argentina",
      "intro": "Long-distance and commuter trains share a small set of station phrases. The ticket is the word that changes most: Spain says el billete, while Mexico and Argentina usually say el boleto.",
      "items": [
        {
          "es": "¿Dónde está la estación de tren?",
          "en": "Where is the train station?",
          "note": "Clear in Spain, Mexico and Argentina. In a big city people often add the station name, as in «la estación de Atocha»."
        },
        {
          "es": "Un billete a Córdoba, por favor. / Un boleto a Córdoba, por favor.",
          "en": "A ticket to Córdoba, please.",
          "note": "Spain: el billete. Mexico and Argentina: el boleto, the travel ticket in the DLE entry boleto."
        },
        {
          "es": "¿De ida o de ida y vuelta?",
          "en": "One way or return?",
          "note": "«Ida y vuelta» is understood in all three countries. In Mexico a return ticket is also «un boleto de viaje redondo»."
        },
        {
          "es": "¿A qué hora sale el próximo tren?",
          "en": "What time does the next train leave?",
          "note": "A natural question at the ticket window anywhere. The answer often names the platform too."
        },
        {
          "es": "¿De qué andén sale?",
          "en": "Which platform does it leave from?",
          "note": "«El andén» is the platform beside the track in Spain, Mexico and Argentina. The track itself is «la vía»."
        },
        {
          "es": "¿Es este el tren a Rosario?",
          "en": "Is this the train to Rosario?",
          "note": "Useful when two trains leave close together. The staff may point you to another platform."
        },
        {
          "es": "¿El tren para en todas las estaciones?",
          "en": "Does the train stop at every station?",
          "note": "Helps you tell a slow regional train from a fast one. «Parar» is to stop."
        },
        {
          "es": "¿Dónde está la taquilla? / ¿Dónde está la boletería?",
          "en": "Where is the ticket office?",
          "note": "Spain and Mexico: la taquilla. Argentina: la boletería, which the DLE lists alongside taquilla for a ticket office."
        },
        {
          "es": "El tren lleva veinte minutos de retraso.",
          "en": "The train is twenty minutes late.",
          "note": "«Llevar retraso» is the usual way to say a train is running late."
        },
        {
          "es": "Disculpe, ¿este asiento está libre?",
          "en": "Excuse me, is this seat free?",
          "note": "Polite with usted, fine on board in all three countries. Many trains sell numbered seats, shown on the ticket."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico and Argentina, a train ticket is usually…",
          "o": [
            "el boleto",
            "el andén",
            "la vía",
            "el retraso"
          ],
          "a": 0,
          "w": "Mexico and Argentina say el boleto; Spain says el billete."
        },
        {
          "q": "In Spain, a train ticket is…",
          "o": [
            "el billete",
            "el boleto de viaje redondo",
            "la boletería",
            "el pasaje only"
          ],
          "a": 0,
          "w": "Spain uses el billete for a travel ticket."
        },
        {
          "q": "«¿De qué andén sale?» asks…",
          "o": [
            "which platform it leaves from",
            "how much the ticket costs",
            "whether the train is late",
            "where the ticket office is"
          ],
          "a": 0,
          "w": "El andén is the platform."
        },
        {
          "q": "In Argentina, the ticket office is often called…",
          "o": [
            "la boletería",
            "el andén",
            "la vía",
            "el pasaje"
          ],
          "a": 0,
          "w": "Argentina commonly says la boletería; Spain and Mexico say la taquilla."
        },
        {
          "q": "In Mexico, a return ticket can be called…",
          "o": [
            "un boleto de viaje redondo",
            "un andén",
            "una taquilla",
            "un retraso"
          ],
          "a": 0,
          "w": "Viaje redondo is the Mexican way to say a round trip."
        }
      ]
    },
    {
      "id": "hairdresser",
      "title": "At the hairdresser — Spain, Mexico, Argentina",
      "intro": "A haircut is easy to ask for, but you get a better result if you say how much to take off and where you want the length. A few words change by country, above all the hair that falls over the forehead.",
      "items": [
        {
          "es": "¿Dónde hay una peluquería por aquí?",
          "en": "Where is there a hairdresser's near here?",
          "note": "«La peluquería» is understood in Spain, Mexico and Argentina. In Mexico many people also say «el salón de belleza» or «la estética»."
        },
        {
          "es": "Quisiera cortarme el pelo, por favor.",
          "en": "I would like a haircut, please.",
          "note": "«Cortarse el pelo» is the everyday phrase in all three countries. «Quisiera» keeps the request polite."
        },
        {
          "es": "¿Necesito cita?",
          "en": "Do I need an appointment?",
          "note": "«Cita» works everywhere. In Argentina you will also hear «¿Hay que sacar turno?», because a booked slot there is often «un turno»."
        },
        {
          "es": "Solo las puntas, por favor.",
          "en": "Just the ends, please.",
          "note": "The simplest way to ask for a trim. The verb is «despuntar»: «¿Me despunta un poco?»."
        },
        {
          "es": "Un poco más corto por detrás, por favor.",
          "en": "A bit shorter at the back, please.",
          "note": "«Por detrás» is at the back; «por delante» is at the front and «a los lados» is at the sides."
        },
        {
          "es": "¿Me corta el flequillo? / ¿Me corta el fleco?",
          "en": "Could you trim my fringe?",
          "note": "Spain and Argentina: el flequillo. Mexico: el fleco, the word the Diccionario del español de México gives for the hair cut short over the forehead."
        },
        {
          "es": "Quiero que me llegue a los hombros.",
          "en": "I want it to reach my shoulders.",
          "note": "Describing the length on your body is clear in every country, even when the name of a style is not."
        },
        {
          "es": "¿Me lo lava antes de cortarlo?",
          "en": "Could you wash it before cutting it?",
          "note": "«Lo» refers to «el pelo». Many salons wash the hair before the cut as a matter of course."
        },
        {
          "es": "¿Me hace un secado, por favor?",
          "en": "Could you blow-dry it, please?",
          "note": "«El secado» is the blow-dry. In Argentina salons often call a blow-dry with a round brush «el brushing»."
        },
        {
          "es": "¿Cuánto le debo?",
          "en": "How much do I owe you?",
          "note": "A natural way to ask for the price at the end, with «usted», in Spain, Mexico and Argentina."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico, the hair cut short over the forehead is…",
          "o": [
            "el fleco",
            "el flequillo",
            "las puntas",
            "el secado"
          ],
          "a": 0,
          "w": "Mexico says el fleco; Spain and Argentina say el flequillo."
        },
        {
          "q": "In Spain and Argentina, the fringe is…",
          "o": [
            "el flequillo",
            "el fleco",
            "el turno",
            "la estética"
          ],
          "a": 0,
          "w": "Flequillo is the usual word in Spain and Argentina."
        },
        {
          "q": "«Solo las puntas, por favor» asks for…",
          "o": [
            "a trim of the ends only",
            "a very short cut",
            "a hair colour",
            "a blow-dry"
          ],
          "a": 0,
          "w": "Las puntas are the ends of the hair."
        },
        {
          "q": "In Argentina, booking a slot at the hairdresser's is often…",
          "o": [
            "sacar turno",
            "sacar fleco",
            "sacar puntas",
            "sacar secado"
          ],
          "a": 0,
          "w": "In Argentina an appointment is often un turno."
        },
        {
          "q": "«¿Cuánto le debo?» means…",
          "o": [
            "How much do I owe you?",
            "How long will it take?",
            "Do I need an appointment?",
            "Can you wash it?"
          ],
          "a": 0,
          "w": "Deber here means to owe."
        }
      ]
    },
    {
      id: "pharmacy",
      title: "At the pharmacy: over-the-counter advice — Spain, Mexico, Argentina",
      intro: "You need medicine or advice for a minor problem. The pharmacist can recommend something over the counter or tell you when to see a doctor. Words differ a little by country: Spain says la farmacia and el medicamento; Mexico and Argentina also say la farmacia, and Mexico often says la medicina for the drug itself. Bring the box or the name if you have it.",
      items: [
        {"es":"¿Dónde está la farmacia más cercana?","en":"Where is the nearest pharmacy?","note":"Farmacia is the everyday word in Spain, Mexico and Argentina."},
        {"es":"Necesito algo para el dolor de cabeza.","en":"I need something for a headache.","note":"A simple request; the pharmacist will ask more if needed."},
        {"es":"¿Me puede dar algo sin receta?","en":"Can you give me something without a prescription?","note":"Receta is the prescription in all three countries."},
        {"es":"Tengo alergia a la penicilina.","en":"I am allergic to penicillin.","note":"Say this early so the pharmacist avoids that family of drugs."},
        {"es":"¿Cómo se toma esto?","en":"How do I take this?","note":"Ask for the dose and how often; the box also has instructions."},
        {"es":"¿Tiene algún efecto secundario?","en":"Does it have any side effects?","note":"Efecto secundario is the standard term everywhere."},
        {"es":"¿Es para niños o solo para adultos?","en":"Is it for children or only for adults?","note":"Important if you are buying for someone else."},
        {"es":"¿Puedo tomarlo con el estómago vacío?","en":"Can I take it on an empty stomach?","note":"Some medicines need food; ask before you leave."},
        {"es":"¿Cuánto cuesta la caja?","en":"How much does the box cost?","note":"Caja is the box or package of the medicine."},
        {"es":"Gracias, me llevo esta.","en":"Thanks, I will take this one.","note":"A clear close; you can also ask if there is a generic version."}
      ],
      quiz: [
        {"q":"In Spain, Mexico and Argentina the place that sells medicine is…","o":["la farmacia","el hospital","la clínica","el consultorio"],"a":0,"w":"Farmacia is the pharmacy in all three."},
        {"q":"A written order from the doctor is…","o":["la receta","el medicamento","la caja","el efecto"],"a":0,"w":"Receta means prescription."},
        {"q":"«¿Me puede dar algo sin receta?» asks for…","o":["something over the counter","a hospital appointment","a cheaper brand","a refund"],"a":0,"w":"Sin receta means without a prescription."},
        {"q":"Side effects are…","o":["efectos secundarios","recetas","cajas","alergias"],"a":0,"w":"Efectos secundarios is the usual phrase."},
        {"q":"«¿Cómo se toma esto?» means…","o":["How do I take this?","How much does it cost?","Where is the pharmacy?","Is it for children?"],"a":0,"w":"Tomar here means to take the medicine."}
      ]
    },
    {
      "id": "gym",
      "title": "At the gym — Spain, Mexico, Argentina",
      "intro": "Joining a gym means asking about fees, classes and the changing room. The basics are shared, but the sign-up fee, the monthly payment and the locker each have a different everyday word depending on the country.",
      "items": [
        {
          "es": "¿Cuánto cuesta apuntarse al gimnasio? / ¿Cuánto cuesta inscribirse?",
          "en": "How much does it cost to join the gym?",
          "note": "Spain: «apuntarse». Mexico: «inscribirse». In Argentina you will hear «anotarse» and «inscribirse»."
        },
        {
          "es": "¿Cuánto es la cuota mensual? / ¿Cuánto es la mensualidad?",
          "en": "How much is the monthly fee?",
          "note": "«Cuota» is the usual word in Spain and Argentina; in Mexico people more often say «la mensualidad»."
        },
        {
          "es": "¿Hay que pagar matrícula?",
          "en": "Is there a sign-up fee?",
          "note": "In Spain «la matrícula» is a one-off payment when you join. In Mexico the same idea is often «la inscripción»."
        },
        {
          "es": "¿Puedo hacer una clase de prueba?",
          "en": "Can I try a class?",
          "note": "A trial class, often free, is a good way to see the place. Understood in all three countries."
        },
        {
          "es": "¿A qué hora abren por la mañana?",
          "en": "What time do you open in the morning?",
          "note": "Opening times change a lot, so ask before you plan your week."
        },
        {
          "es": "¿Dónde están los vestuarios? / ¿Dónde están los vestidores?",
          "en": "Where are the changing rooms?",
          "note": "Spain and Argentina: «los vestuarios». Mexico: «los vestidores»."
        },
        {
          "es": "¿Hay taquillas? / ¿Hay casilleros?",
          "en": "Are there lockers?",
          "note": "Spain: «la taquilla». Mexico and Argentina: «el casillero»; in Mexico «el locker» is also common."
        },
        {
          "es": "¿Tengo que traer candado?",
          "en": "Do I have to bring a padlock?",
          "note": "Many gyms expect you to bring your own «candado». The question is natural everywhere."
        },
        {
          "es": "¿Qué clases hay por la tarde?",
          "en": "What classes do you have in the afternoon?",
          "note": "Typical answers: «spinning», «pilates», «yoga». Those names are the same in all three countries."
        },
        {
          "es": "¿Puedo darme de baja cuando quiera? / ¿Puedo cancelar cuando quiera?",
          "en": "Can I cancel whenever I want?",
          "note": "«Darse de baja» is to cancel a membership in Spain and Argentina. In Mexico «cancelar la membresía» is the everyday phrase."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico, the changing rooms at a gym are often called…",
          "o": [
            "los vestidores",
            "las taquillas",
            "los candados",
            "las cuotas"
          ],
          "a": 0,
          "w": "Mexico says vestidores; Spain and Argentina say vestuarios."
        },
        {
          "q": "In Spain, a gym locker is usually…",
          "o": [
            "una taquilla",
            "un candado",
            "una matrícula",
            "un vestidor"
          ],
          "a": 0,
          "w": "Taquilla in Spain; casillero in Mexico and Argentina."
        },
        {
          "q": "In Mexico, the monthly payment at a gym is often called…",
          "o": [
            "la mensualidad",
            "la taquilla",
            "el casillero",
            "la baja"
          ],
          "a": 0,
          "w": "Spain and Argentina say la cuota; Mexico often says la mensualidad."
        },
        {
          "q": "«¿Puedo hacer una clase de prueba?» asks about…",
          "o": [
            "trying a class first",
            "buying a locker",
            "a medical test",
            "closing time"
          ],
          "a": 0,
          "w": "A clase de prueba is a trial class."
        },
        {
          "q": "«¿Puedo darme de baja cuando quiera?» means…",
          "o": [
            "Can I cancel whenever I want?",
            "Can I come whenever I want?",
            "Can I pay later?",
            "Can I bring a friend?"
          ],
          "a": 0,
          "w": "Darse de baja is to cancel a membership."
        }
      ]
    }

    ,{
      id: "hotel",
      title: "At the hotel — Spain, Mexico, Argentina",
      intro: "You arrive at a hotel and need to check in, ask about the room or the breakfast. Spain, Mexico and Argentina all use el hotel and la habitación. Spain often says el desayuno for breakfast; Mexico and Argentina say the same. Confirm the nights and the price before you hand over a card.",
      items: [
        { es: "Tengo una reserva a nombre de García.", en: "I have a reservation under the name García.", note: "Reserva is the booking in all three countries." },
        { es: "¿A qué hora es el check-in?", en: "What time is check-in?", note: "Check-in is understood everywhere; Spain may also say la entrada." },
        { es: "¿La habitación tiene wifi?", en: "Does the room have wifi?", note: "Wifi is the same word; some places say conexión inalámbrica." },
        { es: "¿Hasta qué hora está el desayuno?", en: "Until what time is breakfast served?", note: "Desayuno is breakfast in Spain, Mexico and Argentina." },
        { es: "Necesito una habitación con dos camas.", en: "I need a room with two beds.", note: "Habitación is the room; cama is the bed." },
        { es: "¿Puedo dejar el equipaje antes del check-in?", en: "Can I leave my luggage before check-in?", note: "Equipaje is luggage; Spain sometimes says maletas." },
        { es: "¿Hay una caja fuerte en la habitación?", en: "Is there a safe in the room?", note: "Caja fuerte is the room safe." },
        { es: "¿A qué hora es el check-out?", en: "What time is check-out?", note: "Check-out is widely used; Spain may say la salida." },
        { es: "El aire acondicionado no funciona.", en: "The air conditioning is not working.", note: "Aire acondicionado is the usual phrase." },
        { es: "¿Me puede dar la llave, por favor?", en: "Can you give me the key, please?", note: "Llave is the key; some hotels use a card." }
      ],
      quiz: [
        { q: "A booking is a…", o: ["reserva", "habitación", "desayuno", "equipaje"], a: 0, w: "Reserva is the reservation." },
        { q: "Breakfast is…", o: ["el desayuno", "la cena", "el almuerzo", "la merienda"], a: 0, w: "Desayuno is breakfast." },
        { q: "«¿La habitación tiene wifi?» asks about…", o: ["internet in the room", "the price of the room", "the view", "the bathroom"], a: 0, w: "Wifi means wireless internet." },
        { q: "Luggage is…", o: ["el equipaje", "la llave", "el check-in", "el hotel"], a: 0, w: "Equipaje is luggage." },
        { q: "Check-out time is…", o: ["when you must leave", "when you arrive", "breakfast time", "the price"], a: 0, w: "Check-out is the departure time." }
      ]
    }
,
    {
      "id": "car-rental",
      "title": "Renting a car — Spain, Mexico, Argentina",
      "intro": "Renting a car means a few fixed questions: which car, for how long, with what insurance and with how much fuel. The car itself, the driving licence and the toll booth change name from one country to the next.",
      "items": [
        {
          "es": "Quiero alquilar un coche para tres días. / Quiero rentar un auto para tres días.",
          "en": "I want to rent a car for three days.",
          "note": "Spain: «alquilar un coche». Mexico: «rentar» is the everyday verb, and «carro» or «auto» both work. Argentina: «alquilar un auto»."
        },
        {
          "es": "¿Tienen algo automático? / ¿Tienen uno automático?",
          "en": "Do you have an automatic?",
          "note": "Manual cars are the norm in Spain and Argentina, so asking for «un automático» matters. In Mexico automatics are easier to find."
        },
        {
          "es": "¿Me pide el carnet de conducir? / ¿Me pide la licencia de manejar?",
          "en": "Do you need my driving licence?",
          "note": "Spain: «el carné (carnet) de conducir». Mexico: «la licencia de manejar». Argentina: «el carnet» or «la licencia de conducir»."
        },
        {
          "es": "¿El seguro cubre todo? / ¿Es seguro de cobertura amplia?",
          "en": "Does the insurance cover everything?",
          "note": "Spain and Argentina: «seguro a todo riesgo». Mexico: «cobertura amplia» is the phrase you will see on a rental contract."
        },
        {
          "es": "¿El kilometraje es ilimitado?",
          "en": "Is the mileage unlimited?",
          "note": "Understood everywhere. Spanish rental offices count in kilómetros, not miles."
        },
        {
          "es": "¿Cuánto es la fianza? / ¿Cuánto es el depósito en garantía?",
          "en": "How much is the deposit?",
          "note": "Spain: «la fianza». Mexico: «el depósito en garantía». In Argentina «el depósito» or «la garantía»."
        },
        {
          "es": "¿Tengo que devolverlo con el depósito lleno? / ¿Lo devuelvo con el tanque lleno?",
          "en": "Do I have to return it with a full tank?",
          "note": "Spain: «el depósito» of fuel. Mexico and Argentina: «el tanque». A full tank on return is a common rule."
        },
        {
          "es": "¿Hay que pagar peaje en esta autopista? / ¿Hay caseta en esta carretera?",
          "en": "Is there a toll on this motorway?",
          "note": "Spain and Argentina: «el peaje». Mexico: «la caseta», and the toll roads are «autopistas de cuota»."
        },
        {
          "es": "El coche ya tiene un golpe en la puerta. / El carro ya tiene un golpe en la puerta.",
          "en": "The car already has a dent in the door.",
          "note": "Point out any damage before you leave and ask them to note it down. «Un golpe» or «un rayón» (scratch) are understood in all three countries."
        },
        {
          "es": "¿Dónde tengo que dejar las llaves? / ¿Dónde dejo las llaves?",
          "en": "Where do I leave the keys?",
          "note": "Useful for an early return when the office is closed."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico, a driving licence is usually called…",
          "o": [
            "la licencia de manejar",
            "la fianza",
            "el peaje",
            "el depósito"
          ],
          "a": 0,
          "w": "Spain says carnet de conducir; Mexico says licencia de manejar."
        },
        {
          "q": "The toll booth on a Mexican toll road is called…",
          "o": [
            "la caseta",
            "la taquilla",
            "el carnet",
            "el tanque"
          ],
          "a": 0,
          "w": "Mexico: caseta. Spain and Argentina: peaje."
        },
        {
          "q": "In Spain, the deposit you pay when renting a car is often…",
          "o": [
            "la fianza",
            "la caseta",
            "la licencia",
            "el golpe"
          ],
          "a": 0,
          "w": "Fianza in Spain; depósito en garantía in Mexico."
        },
        {
          "q": "«¿Lo devuelvo con el tanque lleno?» asks about…",
          "o": [
            "returning it with full fuel",
            "paying a toll",
            "insurance cover",
            "the driving licence"
          ],
          "a": 0,
          "w": "El tanque lleno is a full tank."
        },
        {
          "q": "A car with no manual gearbox is…",
          "o": [
            "un automático",
            "un golpe",
            "una fianza",
            "un peaje"
          ],
          "a": 0,
          "w": "Un automático is an automatic car."
        }
      ]
    }

    ,{
      id: "dentist",
      title: "At the dentist: a check-up and cleaning — Spain, Mexico, Argentina",
      intro: "A routine visit: the regular check-up, a cleaning and perhaps a small filling. The chair, the cleaning and the filling use a few fixed words; the words for the appointment and the check-up change a little from one country to the next.",
      items: [
        {"es":"Quiero una cita con el dentista. / Quiero un turno con el dentista.","en":"I want an appointment with the dentist.","note":"Spain and Mexico: «una cita». Argentina: «un turno» is the everyday word for an appointment."},
        {"es":"Hoy no me duele nada; vengo solo a la revisión. / Hoy no me duele nada; vengo solo al control.","en":"Nothing hurts today; I am just here for the check-up.","note":"Spain: «la revisión». Mexico and Argentina: «el control» or «el chequeo». «Muela» (back tooth) and «diente» (any tooth) are the same in all three."},
        {"es":"¿Me puede hacer una limpieza? / ¿Me puede hacer una profilaxis?","en":"Can you do a cleaning for me?","note":"Everyday word is «limpieza» everywhere. «Profilaxis» is the formal term you may see on a bill."},
        {"es":"Tengo una caries. / Tengo una cavidad.","en":"I have a cavity.","note":"Spain, Mexico and Argentina all use «caries». «Cavidad» is less common."},
        {"es":"¿Me va a poner anestesia? / ¿Me va a anestesiar?","en":"Are you going to give me anaesthetic?","note":"«Anestesia» is understood everywhere. In Argentina you may hear «anestesia local»."},
        {"es":"¿Hay que cambiar algún empaste? / ¿Hay que cambiar algún relleno?","en":"Does any filling need replacing?","note":"Spain and Argentina: «empaste». Mexico: both «empaste» and «relleno» are used."},
        {"es":"¿Cuánto cuesta la endodoncia? / ¿Cuánto cuesta el tratamiento de conducto?","en":"How much does the root canal cost?","note":"«Endodoncia» is the formal word in all three. Mexico also says «tratamiento de conducto»."},
        {"es":"Me sangran un poco las encías cuando me cepillo. ¿Es normal?","en":"My gums bleed a little when I brush. Is that normal?","note":"«Encías» is the same word in Spain, Mexico and Argentina. A good question to ask at a check-up."},
        {"es":"¿Puedo pagar con tarjeta? / ¿Aceptan tarjeta?","en":"Can I pay by card?","note":"Both phrases work everywhere. In Argentina «tarjeta» is clear; «débito» or «crédito» if you need to specify."},
        {"es":"Gracias, nos vemos en la próxima revisión. / Gracias, nos vemos en el próximo control.","en":"Thanks, see you at the next check-up.","note":"Spain: «revisión». Mexico and Argentina: «control» is also common for a check-up."}
      ],
      quiz: [
        {"q":"In Argentina an appointment is usually…","o":["un turno","una cita","un boleto","una fianza"],"a":0,"w":"Argentina uses «turno» for an appointment."},
        {"q":"A back tooth is called…","o":["una muela","un diente de leche","una encía","un empaste"],"a":0,"w":"Muela is a molar or back tooth."},
        {"q":"The formal word for a cleaning is…","o":["profilaxis","caries","endodoncia","anestesia"],"a":0,"w":"Profilaxis is the formal term for a cleaning."},
        {"q":"To ask whether a filling needs replacing you say…","o":["¿Hay que cambiar algún empaste?","¿Hay que cambiar alguna cita?","¿Hay que cambiar algún turno?","¿Hay que cambiar alguna encía?"],"a":0,"w":"Empaste is a filling; cambiar here means to replace."},
        {"q":"Root-canal treatment is…","o":["endodoncia","limpieza","revisión","turno"],"a":0,"w":"Endodoncia is a root-canal treatment."}
      ]
    },
    {
      "id": "laundry",
      "title": "At the laundry and dry cleaner — Spain, Mexico, Argentina",
      "intro": "Dropping off clothes is a short, polite exchange: what it is, what is wrong with it and when it will be ready. The word for the shop, the washing machine and the zip changes a little from country to country.",
      "items": [
        {
          "es": "Quería dejar esta chaqueta en la tintorería. / Quiero dejar este saco en la tintorería.",
          "en": "I'd like to leave this jacket at the dry cleaner's.",
          "note": "«La tintorería» is the dry cleaner in all three countries. For a jacket: «chaqueta» in Spain, «saco» in Mexico, «saco» or «campera» (casual) in Argentina."
        },
        {
          "es": "¿Para cuándo estaría lista?",
          "en": "When would it be ready?",
          "note": "Polite and used everywhere. You can also say «¿cuándo puedo pasar a recogerla?»."
        },
        {
          "es": "Tiene una mancha de vino aquí.",
          "en": "It has a wine stain here.",
          "note": "Show the stain and say what caused it; the staff will tell you whether it will come out. «Mancha» is the same everywhere."
        },
        {
          "es": "¿Me puede quitar esta mancha o ya no sale?",
          "en": "Can you get this stain out, or will it not come out?",
          "note": "«Salir» is the usual verb for a stain coming out. «Quitar una mancha» is understood in all three countries."
        },
        {
          "es": "Solo necesito que me la planchen. / Nada más que me la planchen.",
          "en": "I only need it ironed.",
          "note": "Spain: «solo» or «nada más». Mexico: «nada más» is very common. «Planchar» is the same in all three."
        },
        {
          "es": "Se me rompió el cierre. / Se me rompió la cremallera.",
          "en": "My zip has broken.",
          "note": "Spain: «la cremallera». Mexico and Argentina: «el cierre» is the everyday word."
        },
        {
          "es": "¿Pueden arreglarme el dobladillo de estos pantalones?",
          "en": "Can you fix the hem of these trousers?",
          "note": "«El dobladillo» is the hem. In Spain you can also hear «el bajo»; trousers are «pantalones» everywhere."
        },
        {
          "es": "¿Tienen lavandería de autoservicio por aquí?",
          "en": "Is there a self-service laundrette round here?",
          "note": "In all three countries «lavandería» is the laundrette. Asking for «autoservicio» makes clear you want to wash it yourself."
        },
        {
          "es": "¿Cuánto cuesta lavar y secar una carga?",
          "en": "How much is it to wash and dry one load?",
          "note": "«Una carga» (a load) is the usual unit in a laundrette. In Argentina «lavarropas» is the washing machine; in Spain and Mexico it is «lavadora»."
        },
        {
          "es": "¿Me da un comprobante? / ¿Me da un ticket?",
          "en": "Can I have a ticket for it?",
          "note": "Spain: «un resguardo» or «un tique». Mexico: «un comprobante» or «una nota». Argentina: «un comprobante» or «un ticket»."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico and Argentina, the everyday word for a clothes zip is…",
          "o": [
            "el cierre",
            "la mancha",
            "el dobladillo",
            "la carga"
          ],
          "a": 0,
          "w": "Spain says cremallera; Mexico and Argentina say cierre."
        },
        {
          "q": "The washing machine in Argentina is usually called…",
          "o": [
            "el lavarropas",
            "la tintorería",
            "el comprobante",
            "el bajo"
          ],
          "a": 0,
          "w": "Argentina: lavarropas. Spain and Mexico: lavadora."
        },
        {
          "q": "«¿Para cuándo estaría lista?» asks…",
          "o": [
            "when it will be ready",
            "how much it costs",
            "what the stain is",
            "where the zip is"
          ],
          "a": 0,
          "w": "Para cuándo = by when."
        },
        {
          "q": "The hem of trousers is…",
          "o": [
            "el dobladillo",
            "la carga",
            "el cierre",
            "la planchada"
          ],
          "a": 0,
          "w": "El dobladillo is the hem."
        },
        {
          "q": "Which shop cleans a suit without washing it at home?",
          "o": [
            "la tintorería",
            "la lavandería de autoservicio",
            "la panadería",
            "el lavarropas"
          ],
          "a": 0,
          "w": "La tintorería is the dry cleaner."
        }
      ]
    },
    {
      "id": "mobile-plan",
      "title": "Mobile phone and internet — Spain, Mexico, Argentina",
      "intro": "Sorting out a phone line or home internet uses a small set of fixed phrases. The word for the phone itself differs: «móvil» in Spain, «celular» in Mexico and Argentina.",
      "items": [
        {
          "es": "Quería contratar una tarifa de móvil. / Quiero contratar un plan de celular.",
          "en": "I'd like to take out a mobile plan.",
          "note": "Spain: «tarifa» and «móvil». Mexico and Argentina: «plan» and «celular». «Contratar» is the verb for signing up to a service everywhere."
        },
        {
          "es": "¿Cuántos datos incluye? / ¿Cuántos gigas incluye?",
          "en": "How much data does it include?",
          "note": "«Datos» is understood in all three countries. «Gigas» is the casual spoken word for gigabytes."
        },
        {
          "es": "¿Hay permanencia? / ¿Tengo que firmar por un año?",
          "en": "Is there a minimum contract period?",
          "note": "«Permanencia» is the standard word in Spain for a minimum contract term. In Mexico and Argentina people usually ask directly about a contract («contrato») or a fixed term."
        },
        {
          "es": "Quiero una tarjeta prepago. / Quiero un chip prepagado.",
          "en": "I want a pay-as-you-go SIM.",
          "note": "«Prepago» works everywhere. In Mexico «chip» is the everyday word for a SIM card."
        },
        {
          "es": "Quiero recargar saldo. / Quiero cargar crédito.",
          "en": "I want to top up my credit.",
          "note": "«Recargar» and «saldo» are used in Spain and Mexico. In Argentina «cargar crédito» is very common."
        },
        {
          "es": "No tengo cobertura aquí. / No tengo señal aquí.",
          "en": "I have no signal here.",
          "note": "«Cobertura» is the neutral word. «Señal» is the everyday one, especially in Mexico and Argentina."
        },
        {
          "es": "¿Me puede dar la contraseña del wifi? / ¿Cuál es la clave del wifi?",
          "en": "Can you give me the wifi password?",
          "note": "«Contraseña» is understood everywhere. «Clave» is very common in Argentina."
        },
        {
          "es": "Se me ha caído el internet. / Se me cayó el internet.",
          "en": "My internet has gone down.",
          "note": "Spain prefers the perfect («se me ha caído») for something that just happened. Mexico and Argentina prefer the simple past («se me cayó»)."
        },
        {
          "es": "Quiero poner fibra en casa. / Quiero instalar internet en casa.",
          "en": "I want fibre installed at home.",
          "note": "«Fibra» (fibra óptica) is the usual word in Spain. In Mexico and Argentina people say «instalar internet» and then ask for the speed."
        },
        {
          "es": "¿Me pueden mandar la factura por correo electrónico? / ¿Me pueden mandar la factura por mail?",
          "en": "Can you send me the bill by email?",
          "note": "«Correo electrónico» is formal and universal. «Mail» is the spoken word in Argentina and common in Mexico."
        }
      ],
      "quiz": [
        {
          "q": "Which word for a mobile phone is the normal one in Spain?",
          "o": [
            "móvil",
            "celular",
            "chip",
            "señal"
          ],
          "a": 0,
          "w": "Spain says «móvil»; Mexico and Argentina say «celular»."
        },
        {
          "q": "In Argentina you top up your phone credit with…",
          "o": [
            "cargar crédito",
            "poner fibra",
            "contratar permanencia",
            "dar la clave"
          ],
          "a": 0,
          "w": "«Cargar crédito» is the everyday Argentine phrase."
        },
        {
          "q": "A SIM card is often called «un ___» in Mexico.",
          "o": [
            "chip",
            "saldo",
            "plan",
            "gigas"
          ],
          "a": 0,
          "w": "«Chip» is the everyday word for a SIM in Mexico."
        },
        {
          "q": "«No tengo ___ aquí» — you cannot make a call. Which fits?",
          "o": [
            "señal",
            "fibra",
            "factura",
            "clave"
          ],
          "a": 0,
          "w": "«Señal» (or «cobertura») means signal."
        },
        {
          "q": "«Se me ___ el internet» in Mexico or Argentina, just now:",
          "o": [
            "cayó",
            "ha caído",
            "caiga",
            "caería"
          ],
          "a": 0,
          "w": "Mexico and Argentina use the simple past for a recent event."
        }
      ]
    },
    {
      "id": "neighbours",
      "title": "Neighbours and the building — Spain, Mexico, Argentina",
      "intro": "Living in a block of flats means short, polite exchanges on the stairs and in the lift: greetings, noise, parcels and the shared bills. The words for the residents' meeting and the building fee change from country to country.",
      "items": [
        {
          "es": "Buenas tardes, soy el nuevo vecino del tercero.",
          "en": "Good afternoon, I'm the new neighbour on the third floor.",
          "note": "«Vecino» is the neighbour in all three countries. In Spain «del tercero» (third floor up) is very common; in Mexico and Argentina you also hear «del tercer piso»."
        },
        {
          "es": "Perdone, ¿podría bajar un poco la música? Mañana madrugo.",
          "en": "Excuse me, could you turn the music down a little? I get up early tomorrow.",
          "note": "A polite request with the conditional «podría». «Madrugar» is to get up early, used everywhere."
        },
        {
          "es": "¿Sabe si hay reunión de vecinos este mes?",
          "en": "Do you know whether there is a residents' meeting this month?",
          "note": "Spain: «la junta de vecinos» or «la comunidad». Mexico: «la junta de condóminos» or «de vecinos». Argentina: «la reunión de consorcio»."
        },
        {
          "es": "¿Cuánto es la cuota de la comunidad? / ¿Cuánto son las expensas?",
          "en": "How much is the building fee?",
          "note": "Spain: «la comunidad» or «la cuota de comunidad». Mexico: «la cuota de mantenimiento». Argentina: «las expensas» (monthly)."
        },
        {
          "es": "Se ha estropeado el ascensor otra vez.",
          "en": "The lift has broken down again.",
          "note": "«El ascensor» is the lift in Spain and Argentina and is understood in Mexico, where «el elevador» is also common."
        },
        {
          "es": "¿Puede abrirme el portal? Se me han olvidado las llaves. / ¿Me abre la puerta? Se me olvidaron las llaves.",
          "en": "Can you open the street door for me? I've forgotten my keys.",
          "note": "Spain: «el portal». Mexico: «el portón» or «la entrada». Argentina: «la puerta de calle»; the intercom is «el portero eléctrico»."
        },
        {
          "es": "Le han dejado un paquete a usted en portería.",
          "en": "A parcel has been left for you at the front desk.",
          "note": "A concierge desk is «la portería» in Spain and Argentina (where the doorman is «el encargado»); in Mexico «la caseta» or «la recepción»."
        },
        {
          "es": "Se oye mucho ruido del piso de arriba por las noches.",
          "en": "There is a lot of noise from the flat upstairs at night.",
          "note": "«El piso» is a flat in Spain; Mexico and Argentina say «el departamento». «De arriba» (upstairs) is the same everywhere."
        },
        {
          "es": "¿Le importa si dejo la bici en el trastero? / ¿Le molesta si dejo la bici en la bodega?",
          "en": "Do you mind if I leave my bike in the storeroom?",
          "note": "Spain: «el trastero». Mexico and Argentina: «la bodega» (Argentina also «la baulera»)."
        },
        {
          "es": "Que tengan un buen fin de semana, hasta luego.",
          "en": "Have a good weekend, see you later.",
          "note": "A friendly sign-off on the stairs. Everywhere it is common to greet neighbours, even people you do not know well."
        }
      ],
      "quiz": [
        {
          "q": "In Argentina, the monthly building fee is usually called…",
          "o": [
            "las expensas",
            "la comunidad",
            "el portal",
            "la bodega"
          ],
          "a": 0,
          "w": "Argentina: expensas. Spain: la comunidad. Mexico: cuota de mantenimiento."
        },
        {
          "q": "The street door of a block in Spain is…",
          "o": [
            "el portal",
            "el trastero",
            "la reunión",
            "el vecino"
          ],
          "a": 0,
          "w": "In Spain el portal is the building's main entrance."
        },
        {
          "q": "A storeroom for bikes in Mexico is typically…",
          "o": [
            "la bodega",
            "el portal",
            "la expensa",
            "el madrugón"
          ],
          "a": 0,
          "w": "Mexico and Argentina: bodega. Spain: trastero."
        },
        {
          "q": "«¿Podría bajar un poco la música?» is…",
          "o": [
            "a polite request",
            "an order",
            "a thank you",
            "a greeting"
          ],
          "a": 0,
          "w": "The conditional podría makes it polite."
        },
        {
          "q": "«Madrugar» means…",
          "o": [
            "to get up early",
            "to make noise",
            "to knock",
            "to move house"
          ],
          "a": 0,
          "w": "Madrugar = to get up early."
        }
      ]
    },
    {
      id: "dentist-visit",
      title: "At the dentist: toothache and an urgent visit — Spain, Mexico, Argentina",
      intro: "Something hurts and you need to be seen today. You book an urgent appointment, describe the pain, ask about cost and cover, and follow the dentist's instructions afterwards. Most words are shared; what changes is how you book and what a filling is called.",
      items: [
        {"es":"Quería pedir cita para hoy; es una urgencia. / Quisiera agendar una cita para hoy; es una urgencia.","en":"I would like an appointment for today; it is an emergency.","note":"«Pedir cita» is the usual phrase in Spain («sacar turno» in Argentina). Mexico prefers «agendar una cita» or «hacer una cita». «Urgencia» is understood everywhere."},
        {"es":"Me duele una muela desde hace dos días.","en":"I've had a toothache for two days.","note":"«Muela» is a molar and is the everyday word for a sore tooth; «diente» is a front tooth. The same in all three countries."},
        {"es":"Creo que se me ha caído un empaste. / Creo que se me cayó una resina.","en":"I think a filling has come out.","note":"Spain: «empaste». Mexico: «resina» or «amalgama»; Argentina: «arreglo» or «empaste»."},
        {"es":"¿Me va a tener que poner anestesia?","en":"Will you have to give me an anaesthetic?","note":"«Anestesia» is the standard word everywhere; «la inyección» is also understood."},
        {"es":"¿Cuánto me va a costar el tratamiento? / ¿Cuánto sale el tratamiento?","en":"How much will the treatment cost?","note":"«Costar» is neutral. «Salir» for price is very common in Argentina and also heard in Spain."},
        {"es":"¿Trabajan con mi seguro? / ¿Trabajan con mi obra social?","en":"Do you work with my insurance?","note":"Argentina: «la obra social» or «la prepaga». Spain: «el seguro» or «la mutua». Mexico: «el seguro»."},
        {"es":"Abra bien la boca y no cierre hasta que le diga.","en":"Open wide and don't close until I tell you.","note":"The dentist uses «usted». «Abrir bien la boca» is a standard instruction in all three countries."},
        {"es":"Tengo la encía inflamada y me sangra al cepillarme.","en":"My gum is swollen and bleeds when I brush.","note":"«Encía» is gum. «Cepillarse los dientes» (all) and «lavarse los dientes» (very common in Mexico and Argentina)."},
        {"es":"Le recomiendo usar hilo dental todos los días.","en":"I recommend you use dental floss every day.","note":"«Hilo dental» is the standard term; «seda dental» is also heard in Mexico."},
        {"es":"No coma nada durante dos horas, hasta que pase la anestesia.","en":"Don't eat anything for two hours, until the anaesthetic wears off.","note":"«Pasar el efecto» or «pasar la anestesia» is the natural way to say it wears off."}
      ],
      quiz: [
        {"q":"A filling is «un empaste» in…","o":["Spain","Mexico only","nowhere","only Peru"],"a":0,"w":"Spain: empaste. Mexico often says resina."},
        {"q":"«Sacar turno» is how you book in…","o":["Argentina","Spain only","never","only on the phone"],"a":0,"w":"Argentina: sacar turno. Spain: pedir cita."},
        {"q":"Which word is the gum?","o":["la encía","la muela","el hilo","el empaste"],"a":0,"w":"Encía = gum."},
        {"q":"«Hilo dental» is…","o":["dental floss","a toothbrush","toothpaste","a filling"],"a":0,"w":"Hilo dental = dental floss."},
        {"q":"In Argentina, health cover through an employer is often…","o":["la obra social","la comunidad","la expensa","la bodega"],"a":0,"w":"Obra social (or prepaga) is the Argentine term."}
      ]
    },
    {
      id: "hardware",
      title: "At the hardware store — Spain, Mexico, Argentina",
      intro: "A trip for screws, paint or a tool uses a few fixed words for the shop, the item and the size. The name of the shop and some tools change a little from one country to the next.",
      items: [
        {
          es: "¿Dónde está la ferretería más cercana? / ¿Dónde queda la ferretería?",
          en: "Where is the nearest hardware store?",
          note: "«Ferretería» is the usual word in Spain, Mexico and Argentina."
        },
        {
          es: "Necesito un destornillador de estrella. / Necesito un desarmador de cruz.",
          en: "I need a Phillips screwdriver.",
          note: "Spain: «destornillador». Mexico and Argentina: «desarmador» is also common."
        },
        {
          es: "¿Tienen tornillos de 4 milímetros? / ¿Tienen tornillos de 4 mm?",
          en: "Do you have 4-millimetre screws?",
          note: "The word «tornillo» is the same everywhere. Sizes are usually in millimetres."
        },
        {
          es: "Quiero un kilo de clavos. / Quiero un kilo de puntillas.",
          en: "I want a kilo of nails.",
          note: "Spain and Mexico: «clavos». Argentina: «puntillas» or «clavos» both appear."
        },
        {
          es: "¿Me puede cortar este listón a medida? / ¿Me puede cortar esta madera a medida?",
          en: "Can you cut this strip to size for me?",
          note: "«A medida» means to measure. «Listón» is a wooden strip in all three countries."
        },
        {
          es: "Necesito pintura blanca mate. / Necesito pintura blanca opaca.",
          en: "I need matte white paint.",
          note: "«Mate» for matte paint is understood everywhere. «Opaca» is also used."
        },
        {
          es: "¿Cuánto cuesta el metro de cable? / ¿A cuánto está el metro de cable?",
          en: "How much is the cable per metre?",
          note: "Both «cuánto cuesta» and «a cuánto está» work in all three countries."
        },
        {
          es: "¿Tienen cinta aislante? / ¿Tienen cinta aisladora?",
          en: "Do you have insulating tape?",
          note: "Spain: «cinta aislante». Mexico and Argentina: «cinta aisladora» or «cinta de aislar»."
        },
        {
          es: "¿Me puede ayudar a cargar esto? / ¿Me echa una mano con esto?",
          en: "Can you help me carry this?",
          note: "«Cargar» is clear everywhere. «Echar una mano» is a friendly request in Spain and Argentina."
        },
        {
          es: "Gracias, nos vemos. / Gracias, hasta luego.",
          en: "Thanks, see you.",
          note: "Both closings are polite and understood in Spain, Mexico and Argentina."
        }
      ],
      quiz: [
        { q: "A Phillips screwdriver is called… in Mexico", o: ["un desarmador de cruz", "un destornillador de estrella", "un martillo", "un alicate"], a: 0, w: "Mexico often says desarmador." },
        { q: "Nails are often called… in Argentina", o: ["puntillas", "tornillos", "clavos only", "listones"], a: 0, w: "Puntillas is common for nails in Argentina." },
        { q: "Insulating tape is… in Spain", o: ["cinta aislante", "cinta aisladora", "cinta de pintar", "cinta de embalar"], a: 0, w: "Spain uses cinta aislante." },
        { q: "The usual word for a hardware store is…", o: ["ferretería", "droguería", "papelería", "librería"], a: 0, w: "Ferretería is the hardware store." },
        { q: "«A medida» means…", o: ["to size / to measure", "on sale", "for free", "in stock"], a: 0, w: "A medida means cut or made to the required size." }
      ]
    }
    ,{
      id: "bakery",
      title: "At the bakery — Spain, Mexico, Argentina",
      intro: "A bakery (panadería) is a daily stop. Spain, Mexico and Argentina use slightly different words for the same breads and pastries. Learn the ones you will actually ask for.",
      items: [
        { es: "Un pan de pueblo, por favor.", en: "A country loaf, please.", note: "Spain: pan de pueblo. Mexico often says pan de barra or bolillo for the long roll. Argentina: pan francés or flauta." },
        { es: "¿Me pone dos medialunas?", en: "Could you give me two croissants?", note: "Medialuna is the everyday croissant in Argentina and Uruguay. Spain says croissant or media luna. Mexico: cuernito." },
        { es: "Quiero una baguette.", en: "I want a baguette.", note: "Understood everywhere; some bakeries call it barra or flauta." },
        { es: "¿Cuánto cuesta un sello para el extranjero?", en: "Do you have whole-wheat bread?", note: "Integral works in all three countries." },
        { es: "¿Está recién hecho?", en: "Is it freshly baked?", note: "Recién hecho is clear everywhere." },
        { es: "Me da un trozo de bizcocho.", en: "Give me a piece of sponge cake.", note: "Bizcocho in Spain and Argentina. Mexico often says pastel or queque for cake." },
        { es: "¿Cuánto es el kilo de pan?", en: "How much is the bread per kilo?", note: "Both «cuánto es» and «a cuánto está» are fine." },
        { es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", note: "Tarjeta works everywhere; some places still prefer efectivo." },
        { es: "Para llevar, por favor.", en: "To take away, please.", note: "Para llevar is universal. Spain also says para llevar; Mexico says para llevar or para llevar." },
        { es: "Gracias, hasta mañana.", en: "Thanks, see you tomorrow.", note: "A regular customer’s closing. Understood everywhere." }
      ],
      quiz: [
        { q: "What is a medialuna in Argentina?", o: ["a croissant", "a baguette", "a cake", "a sandwich"], a: 0, w: "Medialuna is the Argentine name for a croissant." },
        { q: "Whole-wheat bread is usually…", o: ["pan integral", "pan blanco", "pan dulce", "pan tostado"], a: 0, w: "Pan integral means whole-wheat." },
        { q: "A long Spanish loaf is often called…", o: ["pan de pueblo", "bolillo", "flauta", "all of these depending on country"], a: 3, w: "Names vary: pan de pueblo (Spain), bolillo (Mexico), flauta (Argentina)." },
        { q: "«Para llevar» means…", o: ["to take away", "to eat here", "on the house", "freshly baked"], a: 0, w: "Para llevar = to take away." },
        { q: "A piece of sponge cake is…", o: ["un trozo de bizcocho", "un trozo de pan", "un trozo de medialuna", "un trozo de baguette"], a: 0, w: "Bizcocho is the usual word for sponge cake in Spain and Argentina." }
      ]
    }


    ,{
      id: "petrol-station",
      title: "At the petrol station — Spain, Mexico, Argentina",
      intro: "Filling the tank uses a few fixed phrases for the fuel type, the amount and the payment. The name of the station and some words for the pump change a little by country.",
      items: [
        {
          es: "¿Dónde está la gasolinera más cercana? / ¿Dónde queda la estación de servicio?",
          en: "Where is the nearest petrol station?",
          note: "Spain: «gasolinera». Mexico and Argentina: «estación de servicio» or «gasolinera»."
        },
        {
          es: "Lleno de gasolina sin plomo, por favor. / Lleno de nafta, por favor.",
          en: "Fill it up with unleaded petrol, please.",
          note: "Spain and Mexico: «gasolina». Argentina: «nafta» is the everyday word."
        },
        {
          es: "¿Puede poner veinte euros de gasolina? / ¿Me pone veinte litros?",
          en: "Can you put twenty euros of petrol in? / Put twenty litres in.",
          note: "You can ask by money or by litres. Both work in all three countries."
        },
        {
          es: "¿Cuál es el surtidor número tres? / ¿Cuál es la bomba número tres?",
          en: "Which is pump number three?",
          note: "Spain: «surtidor». Mexico and Argentina: «bomba» is also common."
        },
        {
          es: "¿Tienen diésel? / ¿Tienen gasoil?",
          en: "Do you have diesel?",
          note: "Spain: «diésel» or «gasóleo». Mexico: «diésel». Argentina: «gasoil»."
        },
        {
          es: "¿Me puede revisar el nivel del aceite? / ¿Me puede chequear el aceite?",
          en: "Can you check the oil level for me?",
          note: "«Revisar» is standard; «chequear» is also heard in Mexico and Argentina."
        },
        {
          es: "¿Dónde está el aire para las ruedas? / ¿Dónde está el inflador?",
          en: "Where is the air for the tyres?",
          note: "Spain: «aire para las ruedas». Mexico: «aire para las llantas». Argentina: «inflador»."
        },
        {
          es: "Pago en efectivo. / Pago con tarjeta.",
          en: "I am paying in cash. / I am paying by card.",
          note: "The same phrases work in Spain, Mexico and Argentina."
        },
        {
          es: "¿Me da el recibo, por favor? / ¿Me da la factura?",
          en: "Can I have the receipt, please?",
          note: "Spain: «recibo» or «ticket». Mexico and Argentina: «ticket» or «factura» for a formal one."
        },
        {
          es: "Gracias, hasta luego.",
          en: "Thank you, see you later.",
          note: "A simple goodbye works everywhere."
        }
      ],
      quiz: [
        { q: "In Argentina the everyday word for petrol is…", o: ["nafta", "gasolina", "gasoil", "diésel"], a: 0, w: "Argentina uses «nafta»; Spain and Mexico use «gasolina»." },
        { q: "The pump is called…", o: ["el surtidor", "la bomba", "both are used", "el tanque"], a: 2, w: "Spain prefers surtidor; Mexico and Argentina also say bomba." },
        { q: "«Lleno, por favor» means…", o: ["fill it up", "a little", "half", "empty"], a: 0, w: "Lleno = full / fill it up." },
        { q: "Diesel in Spain is often…", o: ["diésel", "nafta", "gasolina", "aceite"], a: 0, w: "Diésel or gasóleo in Spain." },
        { q: "A receipt is…", o: ["el recibo", "el surtidor", "la nafta", "el aceite"], a: 0, w: "Recibo is the receipt." }
      ]
    },
    {
      "id": "football",
      "title": "Football talk — Spain, Mexico, Argentina",
      "intro": "Football is small talk in all three countries. The core words are shared; what changes is the pitch slang, the nicknames for clubs and the way people complain about the referee.",
      "items": [
        {
          "es": "¿Viste el partido de anoche? / ¿Viste el partido anoche?",
          "en": "Did you watch last night's match?",
          "note": "«Partido» is universal. In Spain «ver el partido» is often «echar un vistazo» only for a quick look; Argentina uses «el partido» and «el clásico» for the big derby."
        },
        {
          "es": "¿De qué equipo eres? / ¿De qué equipo sos? / ¿A qué equipo le vas?",
          "en": "Which team do you support?",
          "note": "Spain: «ser de» a team. Argentina: «ser de» with «sos». Mexico: «irle a» a team («¿A qué equipo le vas?»)."
        },
        {
          "es": "Fue un partidazo, acabó empatado a dos.",
          "en": "It was a great match, it ended two-all.",
          "note": "«Partidazo» (great game) and «empatar» are shared. «Acabó» is Spain and Argentina; Mexico often says «quedó»."
        },
        {
          "es": "El árbitro no pitó el penalti. / El árbitro no cobró el penal.",
          "en": "The referee didn't give the penalty.",
          "note": "Spain says «pitar» and «el penalti»; Mexico and Argentina say «cobrar» and «el penal»."
        },
        {
          "es": "Metió un golazo desde fuera del área.",
          "en": "He scored a great goal from outside the box.",
          "note": "«Meter un gol» and «golazo» are used in all three; «el área» is feminine but takes «el»."
        },
        {
          "es": "El portero / El arquero / El portero paró un penal.",
          "en": "The goalkeeper saved a penalty.",
          "note": "«Portero» in Spain and Mexico; «arquero» is the Argentine word and is also heard in Mexico."
        },
        {
          "es": "Estuvo en fuera de juego. / Estaba en offside.",
          "en": "He was offside.",
          "note": "Spain: «fuera de juego». Mexico and Argentina often use «offside» in speech."
        },
        {
          "es": "Vamos a ver el partido en casa de unos amigos. / Vamos a ver el partido a lo de unos amigos.",
          "en": "We're going to watch the match at some friends' place.",
          "note": "«A lo de» + person is typical of Argentina; Spain and Mexico say «en casa de»."
        },
        {
          "es": "Hoy juega mi equipo; no me hables hasta que termine.",
          "en": "My team plays today; don't talk to me until it's over.",
          "note": "A joke every fan shares; the tone is the same in the three countries."
        },
        {
          "es": "Se ha lesionado el delantero y se pierde el resto de la temporada.",
          "en": "The striker is injured and misses the rest of the season.",
          "note": "«Delantero» is the shared word for striker; Argentina often says «el nueve» for the centre-forward."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico, «irle a un equipo» means…",
          "o": [
            "to support a team",
            "to leave a team",
            "to play for a team",
            "to referee"
          ],
          "a": 0,
          "w": "Irle a = to support. Mexican usage."
        },
        {
          "q": "The goalkeeper is «el arquero» especially in…",
          "o": [
            "Argentina",
            "Spain only",
            "nowhere",
            "only on the radio"
          ],
          "a": 0,
          "w": "Arquero is the Argentine word."
        },
        {
          "q": "«Pitar el penalti» is the Spain phrase; Mexico and Argentina say…",
          "o": [
            "cobrar el penal",
            "romper el penal",
            "pasar el penal",
            "dejar el penal"
          ],
          "a": 0,
          "w": "Cobrar el penal."
        },
        {
          "q": "«Partidazo» means…",
          "o": [
            "a great match",
            "a bad match",
            "a cancelled match",
            "a friendly"
          ],
          "a": 0,
          "w": "The -azo ending is augmentative: a great match."
        },
        {
          "q": "«A lo de unos amigos» sounds most Argentine because of…",
          "o": [
            "a lo de",
            "unos",
            "amigos",
            "ver"
          ],
          "a": 0,
          "w": "«A lo de» + person means at someone's place in Argentine speech."
        }
      ]
    },
    {
      "id": "park",
      "title": "At the park — Spain, Mexico, Argentina",
      "intro": "Parks are for walking, sitting and small talk. The words for bench, grass and children are shared; what changes is the name for the playground and how people invite a friend to sit.",
      "items": [
        {
          "es": "¿Vamos a dar un paseo por el parque?",
          "en": "Shall we go for a walk in the park?",
          "note": "«Dar un paseo» is shared. In Mexico people also say «dar una vuelta»."
        },
        {
          "es": "Hay un banco libre bajo el árbol.",
          "en": "There is a free bench under the tree.",
          "note": "«Banco» for bench is the same in the three countries."
        },
        {
          "es": "Los niños están en el columpio / en los juegos / en la plaza de juegos.",
          "en": "The children are on the swing / in the playground.",
          "note": "Spain: «los juegos» or «el parque infantil». Mexico: «los juegos». Argentina: «la plaza de juegos» or «el playón»."
        },
        {
          "es": "El césped está mojado, mejor no nos sentemos.",
          "en": "The grass is wet, better not sit down.",
          "note": "«Césped» is shared; Argentina sometimes says «el pasto»."
        },
        {
          "es": "¿Me prestas la manta para sentarnos?",
          "en": "Can you lend me the blanket so we can sit?",
          "note": "A common request; «manta» is the same word."
        },
        {
          "es": "El perro tiene que ir con correa.",
          "en": "The dog has to be on a leash.",
          "note": "«Correa» is shared. In Spain you also hear «correa» or «cinta»."
        },
        {
          "es": "Hay un puesto de helados al lado de la fuente.",
          "en": "There is an ice-cream stall next to the fountain.",
          "note": "«Fuente» for fountain is universal. Ice-cream: «helado» everywhere."
        },
        {
          "es": "Nos sentamos un rato y vemos pasar a la gente.",
          "en": "We sit for a while and watch people go by.",
          "note": "A relaxed park phrase used in all three places."
        },
        {
          "es": "El sol está fuerte, vamos a la sombra.",
          "en": "The sun is strong, let's go into the shade.",
          "note": "«Sombra» is the shared word for shade."
        },
        {
          "es": "Hasta luego, nos vemos otro día en el parque.",
          "en": "See you later, we'll meet another day in the park.",
          "note": "A natural goodbye after a park visit."
        }
      ],
      "quiz": [
        {
          "q": "In Argentina the playground is often called…",
          "o": [
            "la plaza de juegos",
            "el banco",
            "la fuente",
            "el césped"
          ],
          "a": 0,
          "w": "Plaza de juegos is the Argentine term."
        },
        {
          "q": "«Dar un paseo» means…",
          "o": [
            "to go for a walk",
            "to sit down",
            "to buy ice cream",
            "to walk the dog"
          ],
          "a": 0,
          "w": "Dar un paseo = to go for a walk."
        },
        {
          "q": "The word for bench is…",
          "o": [
            "banco",
            "columpio",
            "pasto",
            "manta"
          ],
          "a": 0,
          "w": "Banco is the bench."
        },
        {
          "q": "«El pasto» is heard especially in…",
          "o": [
            "Argentina",
            "Spain only",
            "Mexico only",
            "nowhere"
          ],
          "a": 0,
          "w": "Pasto is the Argentine word for grass."
        },
        {
          "q": "A fountain in the park is «la…»",
          "o": [
            "fuente",
            "sombra",
            "correa",
            "helado"
          ],
          "a": 0,
          "w": "Fuente = fountain."
        }
      ]
    }
  
    ,{
      id: "library-visit",
      title: "At the library — Spain, Mexico, Argentina",
      intro: "A library (biblioteca) is a quiet place to study or borrow books. Spain, Mexico and Argentina use mostly the same words, with a few regional preferences for “borrow” and “card”.",
      items: [
        { es: "¿Puedo sacar un carnet de la biblioteca?", en: "Can I get a library card?", note: "Carnet works in Spain and Argentina. Mexico often says credencial or tarjeta." },
        { es: "¿Cuántos libros puedo llevarme?", en: "How many books can I take out?", note: "Llevarme is clear everywhere for “take with me”." },
        { es: "¿Hasta cuándo lo puedo tener?", en: "Until when can I keep it?", note: "Tener here means keep / have the book." },
        { es: "¿Me puede renovar el préstamo?", en: "Can you renew the loan for me?", note: "Préstamo is the loan in all three countries." },
        { es: "Busco un libro sobre historia de España. / Busco un libro de historia argentina.", en: "I am looking for a book about Spanish / Argentine history.", note: "Same structure; change the topic to the region." },
        { es: "¿Dónde está la sección de novelas?", en: "Where is the novels section?", note: "Sección works everywhere." },
        { es: "¿Puedo estudiar aquí en silencio?", en: "Can I study here in silence?", note: "Libraries expect quiet; this is polite." },
        { es: "¿Tienen periódicos del día?", en: "Do you have today’s newspapers?", note: "Periódicos is standard; Mexico also says diarios." },
        { es: "Gracias por la ayuda.", en: "Thank you for the help.", note: "A simple thank-you works in Spain, Mexico and Argentina." },
        { es: "Hasta luego.", en: "See you later.", note: "Universal closing." }
      ],
      quiz: [
        { q: "In Mexico a library card is often called…", o: ["credencial", "carnet", "pasaporte", "boleto"], a: 0, w: "Mexico often uses credencial or tarjeta for the library card." },
        { q: "«Préstamo» means…", o: ["loan", "fine", "card", "shelf"], a: 0, w: "Préstamo is the loan of the book." },
        { q: "The word for library is…", o: ["biblioteca", "librería", "papelería", "archivo"], a: 0, w: "Biblioteca = library; librería is a bookshop." },
        { q: "«Renovar» a book means…", o: ["renew the loan", "return it", "buy it", "lose it"], a: 0, w: "Renovar extends the time you can keep it." },
        { q: "A quiet study request uses…", o: ["en silencio", "en voz alta", "con música", "en grupo"], a: 0, w: "En silencio = in silence." }
      ]
    },
    {
      "id": "market-stalls",
      "title": "At the street market — Spain, Mexico, Argentina",
      "intro": "Street markets are loud, quick and friendly. The core phrases for asking prices and amounts are shared; the name of the market itself and of the 'bag' or 'a bit extra' changes by place.",
      "items": [
        {
          "es": "¿A cuánto está el kilo de tomates?",
          "en": "How much is a kilo of tomatoes?",
          "note": "«¿A cuánto está…?» is the standard price question at stalls in all three countries."
        },
        {
          "es": "Póngame medio kilo de manzanas, por favor.",
          "en": "Give me half a kilo of apples, please.",
          "note": "«Póngame» is the classic stall request in Spain; also understood in Mexico and Argentina."
        },
        {
          "es": "Deme un kilo de naranjas.",
          "en": "Give me a kilo of oranges.",
          "note": "«Deme» is the polite imperative in all three; in Argentina among friends «dame» is common."
        },
        {
          "es": "¿Me hace un precio si llevo más?",
          "en": "Will you give me a price if I take more?",
          "note": "Asking for a discount is normal in Mexican tianguis and Argentine ferias; less so in a Spanish mercado municipal."
        },
        {
          "es": "¿Están maduros los aguacates / las paltas?",
          "en": "Are the avocados ripe?",
          "note": "«Aguacate» in Spain and Mexico; «palta» in Argentina."
        },
        {
          "es": "¿Tiene bolsa o tengo que traer la mía?",
          "en": "Do you have a bag or do I need to bring mine?",
          "note": "«Bolsa» is the shared word; many Spanish and Mexican stalls expect you to bring your own."
        },
        {
          "es": "¿Me lo puede pesar otra vez, por favor?",
          "en": "Can you weigh it again, please?",
          "note": "A polite, neutral request."
        },
        {
          "es": "Está carísimo, déjemelo en cinco.",
          "en": "It's very expensive, let me have it for five.",
          "note": "Haggling is common in Mexican markets; the phrase «déjemelo en» is understood elsewhere."
        },
        {
          "es": "¿Qué más le pongo? — Nada más, gracias.",
          "en": "Anything else? — Nothing else, thanks.",
          "note": "A standard exchange across the three countries."
        },
        {
          "es": "¿Aceptan tarjeta o solo efectivo?",
          "en": "Do you take cards or only cash?",
          "note": "Many stalls are cash-only; the question works everywhere."
        }
      ],
      "quiz": [
        {
          "q": "In Argentina the avocado is usually called…",
          "o": [
            "palta",
            "pera",
            "papa",
            "pelta"
          ],
          "a": 0,
          "w": "Argentina says palta."
        },
        {
          "q": "«¿A cuánto está el kilo?» asks…",
          "o": [
            "the price per kilo",
            "the weight",
            "the time",
            "the origin"
          ],
          "a": 0,
          "w": "It is the price question."
        },
        {
          "q": "Which form is the polite 'give me' at a stall?",
          "o": [
            "Deme",
            "Daba",
            "Dando",
            "Dé mí"
          ],
          "a": 0,
          "w": "Deme is the polite imperative with 'me'."
        },
        {
          "q": "A shop that takes only cash is…",
          "o": [
            "solo efectivo",
            "solo tarjeta",
            "solo bolsa",
            "solo kilo"
          ],
          "a": 0,
          "w": "Efectivo = cash."
        },
        {
          "q": "«Póngame» is typically used when you…",
          "o": [
            "order at a stall",
            "say goodbye",
            "ask the time",
            "give directions"
          ],
          "a": 0,
          "w": "It is the classic order verb."
        }
      ]
    },
    {
      "id": "festive-season",
      "title": "Christmas and New Year — Spain, Mexico, Argentina",
      "intro": "The same dates, three different tables. Spain eats late on Nochebuena and counts grapes at midnight on New Year's Eve; Mexico has the posadas before Christmas; Argentina toasts at midnight in summer heat. The greetings are shared.",
      "items": [
        {
          "es": "¡Feliz Navidad y próspero año nuevo!",
          "en": "Merry Christmas and a happy new year!",
          "note": "The standard greeting in all three countries; «felices fiestas» is the all-purpose version."
        },
        {
          "es": "Esta noche es Nochebuena: cenamos en casa de mis abuelos.",
          "en": "Tonight is Christmas Eve: we're having dinner at my grandparents'.",
          "note": "Christmas Eve is the main family meal in all three; in Spain and Argentina it often runs past midnight."
        },
        {
          "es": "En Nochevieja nos tomamos las doce uvas con las campanadas.",
          "en": "On New Year's Eve we eat the twelve grapes with the chimes.",
          "note": "A Spanish custom, one grape per chime at midnight; known in Mexico and Argentina but not universal."
        },
        {
          "es": "Este año nos toca hacer la posada en mi casa.",
          "en": "This year it's our turn to host the posada at my house.",
          "note": "Posadas are Mexican gatherings in the nine days before Christmas, with songs, ponche and a piñata."
        },
        {
          "es": "¿Quién rompe la piñata? Tápenle los ojos.",
          "en": "Who's breaking the piñata? Cover their eyes.",
          "note": "The piñata is typical of Mexican posadas and birthdays; «tápenle» is the ustedes command."
        },
        {
          "es": "A las doce brindamos con sidra y pan dulce.",
          "en": "At twelve we toast with cider and pan dulce.",
          "note": "Typical in Argentina; the weather is hot, so many people eat outdoors and set off fireworks."
        },
        {
          "es": "¿Qué vas a cocinar para la cena? — Pavo y ensalada.",
          "en": "What are you cooking for dinner? — Turkey and salad.",
          "note": "The menu changes by place: in Spain seafood and roast lamb are common, in Mexico tamales or bacalao, in Argentina vitel toné or asado."
        },
        {
          "es": "Los Reyes Magos llegan el seis de enero.",
          "en": "The Three Kings arrive on the sixth of January.",
          "note": "In Spain the Reyes are the main gift day, with the roscón de Reyes; Mexico and Argentina also celebrate it, often as a smaller tradition."
        },
        {
          "es": "Les mando un abrazo grande a todos, nos vemos pronto.",
          "en": "Sending everyone a big hug, see you soon.",
          "note": "«Les mando» (ustedes) works in Mexico and Argentina; in Spain people often say «os mando» to a group of friends."
        },
        {
          "es": "Que el año que viene sea mejor que este.",
          "en": "May next year be better than this one.",
          "note": "«Que sea» is the subjunctive of wishes, common at every New Year's toast."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico, the party in the days before Christmas is called a…",
          "o": [
            "posada",
            "pasada",
            "poesía",
            "plaza"
          ],
          "a": 0,
          "w": "Posadas are the pre-Christmas gatherings."
        },
        {
          "q": "Which custom belongs to a Spanish New Year's Eve?",
          "o": [
            "twelve grapes at midnight",
            "breaking a piñata",
            "a cold sidewalk party",
            "a mate round"
          ],
          "a": 0,
          "w": "The twelve grapes follow the midnight chimes."
        },
        {
          "q": "«Nochebuena» is…",
          "o": [
            "Christmas Eve",
            "New Year's Day",
            "Three Kings Day",
            "Easter night"
          ],
          "a": 0,
          "w": "Nochebuena is 24 December."
        },
        {
          "q": "The ustedes command «Tápenle los ojos» means…",
          "o": [
            "Cover their eyes",
            "Open the door",
            "Light the candles",
            "Wash the plates"
          ],
          "a": 0,
          "w": "Tapar means to cover."
        },
        {
          "q": "Which greeting fits all three countries?",
          "o": [
            "Felices fiestas",
            "Buenas noches y ya",
            "Hasta la Navidad",
            "Año de viejo"
          ],
          "a": 0,
          "w": "«Felices fiestas» is the safe all-purpose greeting."
        }
      ]
    },
    {
      "id": "birthday",
      "title": "Birthday party — Spain, Mexico, Argentina",
      "intro": "Everyone sings, blows out candles and eats cake, but the words change: tarta in Spain, pastel in Mexico, torta in Argentina. The songs differ too, and so does how you address a group of guests.",
      "items": [
        {
          "es": "¡Feliz cumpleaños! ¿Cuántos cumples hoy?",
          "en": "Happy birthday! How old are you today?",
          "note": "«Cumples» here means «turn (years old)»; «cumple» is the everyday short form of «cumpleaños» in all three countries."
        },
        {
          "es": "Te hemos comprado un regalito, ábrelo.",
          "en": "We've bought you a little gift, open it.",
          "note": "«Ábrelo» is the tú command (Spain, Mexico); Argentine vos uses «abrilo»."
        },
        {
          "es": "Apaga las velas y pide un deseo.",
          "en": "Blow out the candles and make a wish.",
          "note": "Literally «apagar» is to put out; the wish tradition is shared by the three countries."
        },
        {
          "es": "Aquí está la tarta; ¿quién quiere un trozo?",
          "en": "Here's the cake; who wants a slice?",
          "note": "Spain says «tarta» and «trozo»; Mexico «pastel» and «rebanada»; Argentina «torta» and «porción»."
        },
        {
          "es": "¡Que lo pases muy bien en tu día!",
          "en": "Have a lovely time on your day!",
          "note": "A common wish; with ustedes it is «que lo pasen muy bien»."
        },
        {
          "es": "Vamos a cantar el cumpleaños feliz antes de cortar la tarta.",
          "en": "We'll sing happy birthday before cutting the cake.",
          "note": "In Mexico the song «Las mañanitas» is traditional and often sung first; in Spain «Cumpleaños feliz» is the norm."
        },
        {
          "es": "¡Que se muerda, que se muerda!",
          "en": "Let them bite it!",
          "note": "A Mexican tradition: the birthday person takes the first bite of the cake, and the guests chant «¡mordida!»; it is not typical of Spain or Argentina."
        },
        {
          "es": "¿Vienes a mi fiesta el sábado? Empieza a las seis.",
          "en": "Are you coming to my party on Saturday? It starts at six.",
          "note": "In Argentina the vos form is «¿venís?»; the same invitation works everywhere."
        },
        {
          "es": "¿Quieres que lleve algo? ¿Bebida, postre?",
          "en": "Do you want me to bring something? Drinks, dessert?",
          "note": "In Mexico «botana» (snacks) is also something guests might bring; in Argentina «algo para picar»."
        },
        {
          "es": "Muchas gracias por venir, lo he pasado genial.",
          "en": "Thank you so much for coming, I had a great time.",
          "note": "«Lo he pasado» is the usual perfect in Spain; in Mexico and Argentina many people say «lo pasé genial»."
        }
      ],
      "quiz": [
        {
          "q": "The Argentine word for birthday cake is usually…",
          "o": [
            "torta",
            "pastel",
            "tarta",
            "bizcocho de boda"
          ],
          "a": 0,
          "w": "Argentina says «torta»; Mexico «pastel»; Spain «tarta»."
        },
        {
          "q": "«Apaga las velas» means…",
          "o": [
            "Blow out the candles",
            "Light the candles",
            "Buy some candles",
            "Count the candles"
          ],
          "a": 0,
          "w": "Apagar is to put out."
        },
        {
          "q": "Which custom is typical of a Mexican birthday?",
          "o": [
            "Biting the cake first",
            "Twelve grapes",
            "A mate round",
            "A cold sidewalk party"
          ],
          "a": 0,
          "w": "The first bite, with «¡mordida!»."
        },
        {
          "q": "«El cumple» is…",
          "o": [
            "the short form of cumpleaños",
            "a kind of cake",
            "a gift",
            "the guest list"
          ],
          "a": 0,
          "w": "Cumple is the colloquial short form."
        },
        {
          "q": "Which sentence is a wish for the birthday person?",
          "o": [
            "Que lo pases muy bien.",
            "Que te apaguen la luz.",
            "Que se vayan ya.",
            "Que no llegue tarde."
          ],
          "a": 0,
          "w": "«Que lo pases muy bien» is the friendly wish."
        }
      ]
    },
    {
      "id": "pool",
      "title": "At the swimming pool — Spain, Mexico, Argentina",
      "intro": "A public pool or a hotel pool uses simple phrases for hours, prices and rules. «La piscina» is understood everywhere; Mexico also says «la alberca».",
      "items": [
        {
          "es": "¿A qué hora abre la piscina?",
          "en": "What time does the pool open?",
          "note": "Spain and Argentina say «piscina»; Mexico often prefers «alberca»."
        },
        {
          "es": "¿Cuánto cuesta la entrada para adultos?",
          "en": "How much is the adult entrance?",
          "note": "«Entrada» works in all three countries."
        },
        {
          "es": "¿Hay que llevar gorra y gafas?",
          "en": "Do I have to bring a cap and goggles?",
          "note": "Spain says «gorra» and «gafas de natación»; Mexico «gorro» and «goggles» or «lentes»."
        },
        {
          "es": "¿Puedo alquilar una toalla?",
          "en": "Can I rent a towel?",
          "note": "«Alquilar» is Spain; Mexico and Argentina also say «rentar»."
        },
        {
          "es": "¿Dónde están los vestuarios?",
          "en": "Where are the changing rooms?",
          "note": "Spain «vestuarios»; Mexico and Argentina «vestidores» or «casilleros»."
        },
        {
          "es": "El agua está fría hoy.",
          "en": "The water is cold today.",
          "note": "A simple observation that works everywhere."
        },
        {
          "es": "¿Hay clases de natación para niños?",
          "en": "Are there swimming lessons for children?",
          "note": "«Natación» is the sport name in all three places."
        },
        {
          "es": "¿Puedo entrar con mi hijo de cinco años?",
          "en": "Can I go in with my five-year-old?",
          "note": "Age rules vary; the question is natural everywhere."
        },
        {
          "es": "Voy a nadar un rato y luego me seco.",
          "en": "I'm going to swim for a bit and then dry off.",
          "note": "«Secarse» is the same verb."
        },
        {
          "es": "Gracias, nos vemos la próxima vez.",
          "en": "Thanks, see you next time.",
          "note": "A friendly closing."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico a swimming pool is often…",
          "o": [
            "la alberca",
            "la piscina only",
            "el mar",
            "la playa"
          ],
          "a": 0,
          "w": "Alberca is the everyday Mexican word."
        },
        {
          "q": "Swimming goggles are…",
          "o": [
            "las gafas de natación",
            "las gorras",
            "las toallas",
            "los vestuarios"
          ],
          "a": 0,
          "w": "Gafas de natación are swimming goggles."
        },
        {
          "q": "«Natación» means…",
          "o": [
            "swimming",
            "diving only",
            "running",
            "gym"
          ],
          "a": 0,
          "w": "Natación is the sport of swimming."
        },
        {
          "q": "To rent a towel in Spain is…",
          "o": [
            "alquilar",
            "rentar only",
            "comprar",
            "pedir"
          ],
          "a": 0,
          "w": "Alquilar is the Spain form; rentar is more Latin American."
        },
        {
          "q": "Changing rooms are…",
          "o": [
            "los vestuarios / vestidores",
            "la alberca",
            "la entrada",
            "la gorra"
          ],
          "a": 0,
          "w": "Vestuarios or vestidores."
        }
      ]
    },
    {
      "id": "optician",
      "title": "At the optician — Spain, Mexico, Argentina",
      "intro": "Whether you need new glasses or a quick repair, the shop is «la óptica» in all three countries. The frames and lenses have different everyday names: «gafas» in Spain, «lentes» in Mexico, «anteojos» in Argentina.",
      "items": [
        {
          "es": "Buenas, quería revisarme la vista.",
          "en": "Hello, I'd like to get my eyes tested.",
          "note": "«Revisar la vista» is understood everywhere; «examen de la vista» is also common in Mexico and Argentina."
        },
        {
          "es": "Se me han roto las gafas; ¿pueden arreglarlas?",
          "en": "My glasses have broken; can you fix them?",
          "note": "Spain says «gafas»; Mexico «lentes» (se me rompieron los lentes); Argentina «anteojos» (se me rompieron los anteojos)."
        },
        {
          "es": "Veo borroso de lejos, sobre todo por la noche.",
          "en": "Things look blurry far away, especially at night.",
          "note": "«De lejos» and «de cerca» are the same everywhere."
        },
        {
          "es": "¿Cuánto cuestan estos marcos?",
          "en": "How much are these frames?",
          "note": "«Montura» is the usual word in Spain; «armazón» in Mexico; «marco» or «armazón» in Argentina."
        },
        {
          "es": "Quiero cristales con filtro para la pantalla.",
          "en": "I want lenses with a screen filter.",
          "note": "Spain says «cristales» (or «lentes»); Mexico «micas» or «cristales»; Argentina «cristales»."
        },
        {
          "es": "¿Tienen lentillas desechables?",
          "en": "Do you have disposable contact lenses?",
          "note": "Spain «lentillas»; Mexico «lentes de contacto»; Argentina «lentes de contacto»."
        },
        {
          "es": "¿Cuánto tardan en tenerlas listas?",
          "en": "How long until they're ready?",
          "note": "A natural question everywhere; answers are usually in days."
        },
        {
          "es": "Necesito una graduación nueva; la de antes ya no me sirve.",
          "en": "I need a new prescription; the old one no longer works for me.",
          "note": "«Graduación» is common in Spain and Mexico; in Argentina «la receta» or «la graduación»."
        },
        {
          "es": "¿Puedo pagar con tarjeta o en efectivo?",
          "en": "Can I pay by card or in cash?",
          "note": "«Efectivo» is the normal word for cash in all three countries."
        },
        {
          "es": "Perfecto, vengo a recogerlas el jueves.",
          "en": "Perfect, I'll come and pick them up on Thursday.",
          "note": "«Recoger» is fine in Spain; in Mexico some people prefer «pasar por ellas», a gentler everyday phrase."
        }
      ],
      "quiz": [
        {
          "q": "In Argentina, glasses are often called…",
          "o": [
            "anteojos",
            "gafas de sol only",
            "lentillas",
            "cristales de sol"
          ],
          "a": 0,
          "w": "Anteojos is the everyday Argentine word."
        },
        {
          "q": "«Las lentillas» in Spain are…",
          "o": [
            "contact lenses",
            "frames",
            "sunglasses",
            "eye drops"
          ],
          "a": 0,
          "w": "Lentillas are contact lenses; Latin America says lentes de contacto."
        },
        {
          "q": "«Veo borroso» means…",
          "o": [
            "I see blurry",
            "I see red",
            "I see double glass",
            "I see far away well"
          ],
          "a": 0,
          "w": "Borroso means blurry."
        },
        {
          "q": "The glasses frame in Mexico is often…",
          "o": [
            "el armazón",
            "la receta",
            "la lentilla",
            "el cristal"
          ],
          "a": 0,
          "w": "Armazón is the common Mexican word for frame."
        },
        {
          "q": "«Graduación» refers to…",
          "o": [
            "the lens prescription",
            "the price",
            "the colour",
            "the shop hours"
          ],
          "a": 0,
          "w": "It is the strength of your lenses."
        }
      ]
    },
    {
      "id": "airport",
      "title": "At the airport — Spain, Mexico, Argentina",
      "intro": "Airport Spanish is much the same in all three countries, but some words change: «tarjeta de embarque» in Spain and «pase de abordar» in Mexico for the boarding pass, and «valija» as a common Argentine word for a suitcase (Spain and Mexico say «maleta»).",
      "items": [
        {
          "es": "Buenos días, vengo a facturar una maleta.",
          "en": "Good morning, I've come to check in a suitcase.",
          "note": "«Facturar» is the standard verb for checking in luggage in all three countries."
        },
        {
          "es": "¿Me da el pase de abordar, por favor? / ¿Me da la tarjeta de embarque, por favor?",
          "en": "Could I have the boarding pass, please?",
          "note": "Spain: «tarjeta de embarque». Mexico: «pase de abordar». Argentina: «tarjeta de embarque» or «pase de abordar»."
        },
        {
          "es": "¿Por qué puerta sale el vuelo a Madrid?",
          "en": "Which gate does the flight to Madrid leave from?",
          "note": "«Puerta» is the gate everywhere; Argentina and Mexico also say «puerta de embarque»."
        },
        {
          "es": "Perdone, mi maleta no ha llegado a la cinta.",
          "en": "Excuse me, my suitcase hasn't arrived on the belt.",
          "note": "Spain says «cinta»; Mexico «banda»; Argentina «cinta». Argentina also says «valija» for a suitcase."
        },
        {
          "es": "El vuelo viene retrasado una hora.",
          "en": "The flight is running an hour late.",
          "note": "«Retrasado» is common in Spain; in Mexico and Argentina «demorado» is just as usual."
        },
        {
          "es": "¿Tengo que pasar el portátil por el control?",
          "en": "Do I have to put my laptop through the check?",
          "note": "Spain: «portátil»; Mexico: «laptop» or «computadora portátil»; Argentina: «notebook» or «laptop»."
        },
        {
          "es": "Solo llevo equipaje de mano.",
          "en": "I'm only carrying hand luggage.",
          "note": "«Equipaje de mano» is understood in all three; Argentina also says «bolso de mano»."
        },
        {
          "es": "¿A qué hora empieza el embarque?",
          "en": "What time does boarding start?",
          "note": "«Embarque» is general; in Mexico «abordaje» is also heard for boarding."
        },
        {
          "es": "Necesito cambiar mi asiento a uno de pasillo.",
          "en": "I need to change my seat to an aisle one.",
          "note": "«Asiento» is universal; «de pasillo» and «de ventana» work in all three."
        },
        {
          "es": "Gracias, que tenga un buen viaje.",
          "en": "Thank you, have a good trip.",
          "note": "A polite everyday farewell with «usted»; «buen viaje» is the same in Spain, Mexico and Argentina."
        }
      ],
      "quiz": [
        {
          "q": "In Mexico, the boarding pass is often…",
          "o": [
            "el pase de abordar",
            "la valija",
            "la cinta",
            "el pasillo"
          ],
          "a": 0,
          "w": "Pase de abordar is the common Mexican phrase."
        },
        {
          "q": "«Facturar una maleta» means…",
          "o": [
            "to check in a suitcase",
            "to pay a bill",
            "to lose luggage",
            "to unpack"
          ],
          "a": 0,
          "w": "Facturar is the check-in verb for luggage."
        },
        {
          "q": "In Argentina a suitcase is also called…",
          "o": [
            "una valija",
            "una cinta",
            "un pasillo",
            "una puerta"
          ],
          "a": 0,
          "w": "Valija is the Argentine word."
        },
        {
          "q": "«El vuelo viene retrasado» means…",
          "o": [
            "the flight is late",
            "the flight is cancelled",
            "the flight is full",
            "the flight is early"
          ],
          "a": 0,
          "w": "Retrasado means delayed."
        },
        {
          "q": "«Equipaje de mano» is…",
          "o": [
            "hand luggage",
            "a lost bag",
            "a suitcase handle",
            "a boarding pass"
          ],
          "a": 0,
          "w": "It is carry-on luggage."
        }
      ]
    },
    {
      "id": "dry-cleaner",
      "title": "At the dry cleaner — Spain, Mexico, Argentina",
      "intro": "Bakeries are everyday stops. The words for bread and the way you order change a little by country, but the core requests are the same.",
      "items": [
        {
          "es": "Buenos días, vengo a recoger la ropa.",
          "en": "Good morning, I've come to pick up the clothes.",
          "note": "«Recoger» is universal for collecting cleaned items."
        },
        {
          "es": "¿Está lista mi chaqueta?",
          "en": "Is my jacket ready?",
          "note": "The question works in all three."
        },
        {
          "es": "¿Me puede planchar esta camisa?",
          "en": "Can you iron this shirt?",
          "note": "«Planchar» is shared; Spain also says «plancha»."
        },
        {
          "es": "¿Cuánto tarda el lavado en seco?",
          "en": "How long does the dry cleaning take?",
          "note": "«Lavado en seco» is the standard term."
        },
        {
          "es": "¿Tiene alguna mancha que no salga?",
          "en": "Is there a stain that won't come out?",
          "note": "A common concern."
        },
        {
          "es": "¿Me la puede dejar para el viernes?",
          "en": "Can you have it ready by Friday?",
          "note": "Polite request for a date."
        },
        {
          "es": "¿Aceptan tarjeta o solo efectivo?",
          "en": "Do you take cards or only cash?",
          "note": "Same everywhere."
        },
        {
          "es": "¿Me pone el ticket, por favor?",
          "en": "Could I have the ticket, please?",
          "note": "«Ticket» or «boleta» in some places."
        },
        {
          "es": "Gracias, hasta luego.",
          "en": "Thanks, see you later.",
          "note": "Normal goodbye."
        },
        {
          "es": "¿Me puede quitar esta mancha de café?",
          "en": "Can you remove this coffee stain?",
          "note": "Specific request."
        }
      ],
      "quiz": [
        {
          "q": "«Recoger la ropa» means…",
          "o": [
            "pick up the clothes",
            "wash the clothes",
            "buy clothes",
            "iron clothes"
          ],
          "a": 0,
          "w": "It is collecting the finished items."
        },
        {
          "q": "Dry cleaning is called…",
          "o": [
            "lavado en seco",
            "lavado húmedo",
            "plancha",
            "mancha"
          ],
          "a": 0,
          "w": "Lavado en seco is the term."
        },
        {
          "q": "Which verb is used for ironing?",
          "o": [
            "planchar",
            "lavar",
            "secar",
            "recoger"
          ],
          "a": 0,
          "w": "Planchar is to iron."
        },
        {
          "q": "A stain is…",
          "o": [
            "una mancha",
            "un ticket",
            "una chaqueta",
            "un viernes"
          ],
          "a": 0,
          "w": "Mancha is a stain."
        },
        {
          "q": "«¿Está lista?» asks if…",
          "o": [
            "it is ready",
            "it is expensive",
            "it is new",
            "it is broken"
          ],
          "a": 0,
          "w": "It checks readiness."
        }
      ]
    },

    {
      id: "pharmacy-visit",
      title: "At the pharmacy: filling a prescription — Spain, Mexico, Argentina",
      intro: "You bring a prescription from the doctor and pick up the medicine. You may need to say what the doctor prescribed, mention an allergy, ask whether your insurance covers it and keep the receipt. Phrases are mostly shared; the words for insurance and receipt change by country.",
      items: [
        {"es":"Traigo una receta del médico. ¿Tiene este medicamento?","en":"I have a prescription from the doctor. Do you have this medicine?","note":"Receta is the prescription in all three countries. Mexico also says «la medicina» for the drug itself."},
        {"es":"El médico me ha recetado un analgésico. / El médico me recetó un analgésico.","en":"The doctor has prescribed me a painkiller.","note":"Spain often uses the perfect «me ha recetado» for today; Mexico and Argentina prefer «me recetó». «Analgésico» is standard; Spain also says «un calmante»."},
        {"es":"¿Me devuelve la receta, por favor?","en":"Can you give me back the prescription, please?","note":"Receta is shared. Ask for it back if it covers more than one box."},
        {"es":"¿El seguro me cubre este jarabe? / ¿La obra social me cubre este jarabe?","en":"Does my insurance cover this syrup?","note":"Spain and Mexico: «el seguro». Argentina: «la obra social» or «la prepaga». Jarabe (syrup) is the same everywhere."},
        {"es":"¿Hace falta receta para esto?","en":"Is a prescription needed for this?","note":"Spain: «¿Hace falta receta?» Mexico: «¿Se necesita receta?»"},
        {"es":"Soy alérgico a la penicilina. ¿Este antibiótico la lleva?","en":"I am allergic to penicillin. Does this antibiotic contain it?","note":"Important safety phrase, the same in all three countries. «Llevar» is the everyday way to say a product contains something."},
        {"es":"¿Me lo puede preparar?","en":"Can you prepare it for me?","note":"For compounded or measured medicines."},
        {"es":"¿Aceptan tarjeta?","en":"Do you take cards?","note":"Same as in shops."},
        {"es":"¿Me da el ticket, por favor?","en":"Could I have the receipt, please?","note":"Ticket in Spain; boleta or factura in some Latin American places. Keep it if you claim the cost back from your insurance."},
        {"es":"Gracias, que se mejore.","en":"Thanks, get well soon.","note":"Polite closing if helping someone else."}
      ],
      quiz: [
        {"q":"How do you hand over a prescription?","o":["Traigo una receta del médico.","¿Dónde está el banco?","¿Cuánto es el kilo?","¿Me corta el pelo?"],"a":0,"w":"Traigo una receta: I have (I bring) a prescription."},
        {"q":"«Receta» means…","o":["prescription","receipt","recipe for cooking only","appointment"],"a":0,"w":"In a pharmacy, receta is the doctor’s prescription."},
        {"q":"A safe way to mention an allergy is…","o":["Tengo alergia a la penicilina.","No me gusta el color.","Estoy cansado.","Quiero dos kilos."],"a":0,"w":"Always state allergies clearly."},
        {"q":"«¿Hace falta receta?» is typical of…","o":["Spain","Mexico only","Argentina only","nowhere"],"a":0,"w":"Spain prefers «hace falta» for “is needed”."},
        {"q":"What should you say when leaving if the pharmacist helped you?","o":["Gracias, que se mejore.","Adiós, no vuelvo.","Hasta nunca.","Nada."],"a":0,"w":"A polite well-wish is appreciated."}
      ]
    }
,
    {
      "id": "pets",
      "title": "Pets and the vet — Spain, Mexico, Argentina",
      "intro": "Talking about pets is easy in all three countries, with a few regional touches: «el perro» and «el gato» are universal, «el veterinario» is the usual vet, and Argentina uses «vos» forms such as «tenés». «Paseo» for a walk is the same everywhere.",
      "items": [
        {
          "es": "Tengo una cita con el veterinario para mi perro.",
          "en": "I have an appointment with the vet for my dog.",
          "note": "«Cita» is the word in Spain and Mexico; in Argentina «turno» is more usual: «tengo turno»."
        },
        {
          "es": "Mi gato no quiere comer desde ayer.",
          "en": "My cat hasn't wanted to eat since yesterday.",
          "note": "Same in all three countries; «desde ayer» fits the present tense for something still going on."
        },
        {
          "es": "¿Le ha puesto las vacunas al cachorro?",
          "en": "Have you given the puppy its vaccinations?",
          "note": "Spain uses «ha puesto» naturally; Mexico and Argentina often prefer «le puso». «Cachorro» is universal."
        },
        {
          "es": "Hay que sacar al perro a pasear dos veces al día.",
          "en": "You have to take the dog out for a walk twice a day.",
          "note": "«Sacar a pasear» is common everywhere; Argentina also says «sacar al perro»."
        },
        {
          "es": "¿Qué pienso le doy? Es un perro pequeño.",
          "en": "What food should I give him? He's a small dog.",
          "note": "«Pienso» is the dry pet food in Spain; Mexico says «croquetas» and Argentina «alimento balanceado»."
        },
        {
          "es": "Se me ha escapado el gato por la ventana.",
          "en": "The cat has escaped through the window.",
          "note": "The «se me» form says it happened by accident; it works in all three countries."
        },
        {
          "es": "Perdone, ¿se pueden llevar mascotas en el autobús?",
          "en": "Excuse me, are pets allowed on the bus?",
          "note": "«Mascota» is the general word in all three countries; formal rules may say «animales de compañía»."
        },
        {
          "es": "Mi perro ladra mucho cuando se queda solo.",
          "en": "My dog barks a lot when he's left alone.",
          "note": "«Ladrar» is the verb for barking everywhere; «quedarse solo» means to be left alone."
        },
        {
          "es": "Necesito una correa nueva y un collar.",
          "en": "I need a new lead and a collar.",
          "note": "«Correa» is the lead in all three countries, and «collar» is universal."
        },
        {
          "es": "Gracias, doctor; ¿cuánto le debo por la consulta?",
          "en": "Thank you, doctor; how much do I owe you for the visit?",
          "note": "«Cuánto le debo» is a polite way to pay in all three countries."
        }
      ],
      "quiz": [
        {
          "q": "In Spain, dry food for pets is called…",
          "o": [
            "el pienso",
            "la correa",
            "el turno",
            "el collar"
          ],
          "a": 0,
          "w": "Pienso is the Spanish word."
        },
        {
          "q": "«Sacar al perro a pasear» means…",
          "o": [
            "to take the dog for a walk",
            "to feed the dog",
            "to wash the dog",
            "to buy a dog"
          ],
          "a": 0,
          "w": "It is the usual phrase for a walk."
        },
        {
          "q": "In Argentina, an appointment is often called…",
          "o": [
            "un turno",
            "una cita",
            "una correa",
            "un pienso"
          ],
          "a": 0,
          "w": "Turno is the common Argentine word."
        },
        {
          "q": "«Mi gato no quiere comer» means…",
          "o": [
            "my cat won't eat",
            "my cat is hungry",
            "my cat is lost",
            "my cat is sleeping"
          ],
          "a": 0,
          "w": "Querer comer is to want to eat."
        },
        {
          "q": "«Cachorro» is a…",
          "o": [
            "puppy",
            "cat",
            "collar",
            "vaccine"
          ],
          "a": 0,
          "w": "Cachorro is a young dog."
        }
      ]
    },
{
  "id": "zoo",
  "title": "At the zoo — Spain, Mexico, Argentina",
  "intro": "A day at the zoo uses the same animal names in Spain, Mexico and Argentina. «Zoo» or «zoológico» works everywhere; tickets and feeding times are easy to ask about.",
  "items": [
    {
      "es": "¿A qué hora abre el zoo?",
      "en": "What time does the zoo open?",
      "note": "«Zoo» is common; the full word is «zoológico» in all three countries."
    },
    {
      "es": "Quiero dos entradas de adulto y una de niño.",
      "en": "I want two adult tickets and one child ticket.",
      "note": "«Entrada» is the ticket; same in Spain, Mexico and Argentina."
    },
    {
      "es": "¿Dónde están los leones?",
      "en": "Where are the lions?",
      "note": "Animal names are the same."
    },
    {
      "es": "No se puede dar de comer a los animales.",
      "en": "You must not feed the animals.",
      "note": "The rule is the same everywhere; «dar de comer» is clear."
    },
    {
      "es": "¿A qué hora comen los elefantes?",
      "en": "What time do the elephants eat?",
      "note": "Same question works in all three."
    },
    {
      "es": "Los monos están en la jaula de la izquierda.",
      "en": "The monkeys are in the cage on the left.",
      "note": "«Jaula» is universal for cage."
    },
    {
      "es": "¿Hay un mapa del zoo?",
      "en": "Is there a map of the zoo?",
      "note": "«Mapa» is the same word."
    },
    {
      "es": "Me gustaría ver las jirafas.",
      "en": "I would like to see the giraffes.",
      "note": "«Me gustaría» is polite in all three."
    },
    {
      "es": "¿Se pueden hacer fotos?",
      "en": "Are photos allowed?",
      "note": "«Hacer fotos» or «sacar fotos»; both understood."
    },
    {
      "es": "Gracias, hasta luego.",
      "en": "Thank you, see you later.",
      "note": "Standard closing."
    }
  ],
  "quiz": [
    {
      "q": "The full word for zoo is…",
      "o": [
        "zoológico",
        "jaula",
        "entrada",
        "mapa"
      ],
      "a": 0,
      "w": "Zoológico is the formal word; zoo is also used."
    },
    {
      "q": "A ticket is called…",
      "o": [
        "entrada",
        "jaula",
        "mapa",
        "león"
      ],
      "a": 0,
      "w": "Entrada means ticket or entrance."
    },
    {
      "q": "You must not… the animals.",
      "o": [
        "dar de comer",
        "ver",
        "fotografiar",
        "preguntar"
      ],
      "a": 0,
      "w": "Dar de comer means to feed."
    },
    {
      "q": "«¿Dónde están los leones?» asks…",
      "o": [
        "where the lions are",
        "what time they eat",
        "how much a ticket costs",
        "if photos are allowed"
      ],
      "a": 0,
      "w": "Dónde means where."
    },
    {
      "q": "A cage is…",
      "o": [
        "jaula",
        "entrada",
        "mapa",
        "zoo"
      ],
      "a": 0,
      "w": "Jaula is a cage."
    }
  ]
}
  ,{
    id: "museum",
    title: "At the museum — Spain, Mexico, Argentina",
    intro: "Museums use the same words in Spain, Mexico and Argentina. «Museo» is universal; ask about tickets, audio guides and closing time the same way everywhere.",
    items: [
      {
        es: "¿Cuánto cuesta la entrada al museo?",
        en: "How much is the entrance to the museum?",
        note: "«Entrada» is the ticket price in all three countries."
      },
      {
        es: "Quiero una entrada de estudiante, por favor.",
        en: "I would like a student ticket, please.",
        note: "Student discount is common; show your card."
      },
      {
        es: "¿A qué hora cierra el museo?",
        en: "What time does the museum close?",
        note: "Same question works in Spain, Mexico and Argentina."
      },
      {
        es: "¿Hay una audioguía en español?",
        en: "Is there an audio guide in Spanish?",
        note: "«Audioguía» is the usual word; some places say «guía de audio»."
      },
      {
        es: "¿Se puede hacer fotos?",
        en: "Can one take photos?",
        note: "«Hacer fotos» is clear; in Mexico and Argentina «tomar fotos» is also common."
      },
      {
        es: "¿Dónde está la sala de arte moderno?",
        en: "Where is the modern art room?",
        note: "«Sala» is the gallery or room."
      },
      {
        es: "Me gustaría ver la exposición temporal.",
        en: "I would like to see the temporary exhibition.",
        note: "«Exposición» is the same everywhere."
      },
      {
        es: "¿Hay un mapa del museo?",
        en: "Is there a map of the museum?",
        note: "«Mapa» is universal."
      },
      {
        es: "La tienda del museo está al final.",
        en: "The museum shop is at the end.",
        note: "«Tienda» works in all three; Spain also says «tienda del museo»."
      },
      {
        es: "Gracias por la visita.",
        en: "Thanks for the visit.",
        note: "A polite close; same in Spain, Mexico and Argentina."
      }
    ],
    quiz: [
      {
        q: "What is the usual word for a museum ticket?",
        o: ["entrada", "boleto", "pase", "ticket"],
        a: 0,
        w: "Entrada is the standard word for the admission ticket."
      },
      {
        q: "«Hacer fotos» means…",
        o: ["take photos", "buy postcards", "see the map", "close the room"],
        a: 0,
        w: "Hacer fotos is to take photographs."
      },
      {
        q: "A temporary exhibition is…",
        o: ["exposición temporal", "sala permanente", "audioguía", "entrada"],
        a: 0,
        w: "Exposición temporal is the temporary show."
      },
      {
        q: "Where is the shop usually?",
        o: ["al final", "al principio", "en la entrada", "en la cafetería"],
        a: 0,
        w: "Often at the end of the visit."
      },
      {
        q: "«Sala» in a museum is…",
        o: ["a room or gallery", "a ticket", "a guide", "a map"],
        a: 0,
        w: "Sala is the gallery or exhibition room."
      }
    ]
  },
    {
      "id": "butcher",
      "title": "At the butcher's — Spain, Mexico, Argentina",
      "intro": "The butcher's is «la carnicería» in all three countries, and you ask for meat by weight: «medio kilo», «un kilo». Cut names change from place to place (filete, bistec, bife), so learn the one you will hear. In Argentina the butcher's counter is a daily stop, and people use «vos»: «¿Me das…?», «¿Me cortás…?».",
      "items": [
        {
          "es": "¿Quién es el último, por favor?",
          "en": "Who is last in the queue, please?",
          "note": "The usual way to find your place in line in Spain, Mexico and Argentina. In Mexico you will also hear «¿Quién sigue?» when it is the next person's turn."
        },
        {
          "es": "Póngame medio kilo de carne picada. / ¿Me da medio kilo de carne molida? / ¿Me das medio kilo de carne picada?",
          "en": "Give me half a kilo of minced meat.",
          "note": "Spain: «póngame» and «carne picada». Mexico: «carne molida». Argentina: «carne picada» with «vos»: «¿Me das…?»."
        },
        {
          "es": "Quiero dos filetes de ternera, finitos. / Quiero dos bisteces delgaditos. / Quiero dos bifes bien finitos.",
          "en": "I want two thin beef steaks.",
          "note": "The same steak has three names: «filete» in Spain, «bistec» in Mexico and «bife» in Argentina. The diminutive «finitos» or «delgaditos» is a friendly way to ask for thin."
        },
        {
          "es": "¿Está fresco el pollo?",
          "en": "Is the chicken fresh?",
          "note": "A natural question in all three countries; «fresco» is the word for fresh."
        },
        {
          "es": "¿Me lo puede cortar en trozos? / ¿Me lo cortás en presas?",
          "en": "Could you cut it into pieces for me?",
          "note": "«Trozos» works everywhere. In Argentina «presas» is common for pieces of chicken, and «cortás» is the «vos» form."
        },
        {
          "es": "Quiero la pechuga sin piel.",
          "en": "I want the breast without the skin.",
          "note": "«Pechuga» is the chicken breast in Spain, Mexico and Argentina; «sin piel» means skinless."
        },
        {
          "es": "¿Tiene chuletas de cerdo?",
          "en": "Do you have pork chops?",
          "note": "«Cerdo» is the standard word in Spain and Argentina. In Mexico «puerco» is just as common: «chuletas de puerco»."
        },
        {
          "es": "¿Cuánto tiempo aguanta en la nevera? / ¿Cuánto tiempo dura en el refrigerador? / ¿Cuánto tiempo aguanta en la heladera?",
          "en": "How long will it keep in the fridge?",
          "note": "Fridge: «la nevera» (also «el frigorífico») in Spain, «el refrigerador» in Mexico, «la heladera» in Argentina."
        },
        {
          "es": "¿Me lo puede envolver por separado?",
          "en": "Could you wrap it separately for me?",
          "note": "«Envolver» is to wrap. Polite «usted» is normal with a shopkeeper; in Argentina «¿Me lo envolvés por separado?» is friendlier."
        },
        {
          "es": "¿Qué le debo? / ¿Cuánto le debo? / ¿Cuánto es?",
          "en": "How much do I owe you?",
          "note": "Spain: «¿Qué le debo?». Mexico: «¿Cuánto le debo?». Argentina: «¿Cuánto es?» is the everyday question."
        }
      ],
      "quiz": [
        {
          "q": "The usual word for a butcher's shop is…",
          "o": [
            "la carnicería",
            "la panadería",
            "la frutería",
            "la pescadería"
          ],
          "a": 0,
          "w": "Carnicería is the butcher's in Spain, Mexico and Argentina."
        },
        {
          "q": "In Mexico, minced meat is usually…",
          "o": [
            "carne molida",
            "carne picada",
            "carne envuelta",
            "carne fresca"
          ],
          "a": 0,
          "w": "Mexico says carne molida; Spain and Argentina say carne picada."
        },
        {
          "q": "A beef steak in Argentina is often called…",
          "o": [
            "un bife",
            "un bistec",
            "un filete de cerdo",
            "una pechuga"
          ],
          "a": 0,
          "w": "Bife in Argentina, bistec in Mexico, filete in Spain."
        },
        {
          "q": "«¿Quién es el último?» is asked to…",
          "o": [
            "find your place in the queue",
            "ask the price",
            "ask for the weight",
            "pay the bill"
          ],
          "a": 0,
          "w": "It checks who is the last person waiting."
        },
        {
          "q": "In Argentina, a fridge is…",
          "o": [
            "la heladera",
            "la nevera",
            "el refrigerador",
            "el congelador"
          ],
          "a": 0,
          "w": "Heladera in Argentina, nevera in Spain, refrigerador in Mexico."
        }
      ]
    },
    {
      "id": "station",
      "title": "At the train station — Spain, Mexico, Argentina",
      "intro": "The train station is «la estación de tren» everywhere. You buy a ticket at «la taquilla» or a machine. In Spain long-distance trains are «AVE» or «larga distancia»; in Mexico «el tren» covers both; in Argentina «el subte» is the metro but trains are «trenes». Ask for the platform with «¿De qué andén sale?».",
      "items": [
        {
          "es": "¿A qué hora sale el próximo tren a Madrid? / ¿A qué hora sale el próximo tren a la Ciudad de México? / ¿A qué hora sale el próximo tren a Buenos Aires?",
          "en": "What time does the next train to the capital leave?",
          "note": "Spain: Madrid. Mexico: Ciudad de México. Argentina: Buenos Aires. «Sale» is leaves."
        },
        {
          "es": "Un billete de ida y vuelta, por favor. / Un boleto de ida y vuelta, por favor. / Un pasaje de ida y vuelta, por favor.",
          "en": "A return ticket, please.",
          "note": "Spain: billete. Mexico: boleto. Argentina: pasaje. Ida y vuelta is return."
        },
        {
          "es": "¿De qué andén sale?",
          "en": "Which platform does it leave from?",
          "note": "Andén is the platform in all three countries."
        },
        {
          "es": "¿Hay asientos libres?",
          "en": "Are there free seats?",
          "note": "Libres means free/available."
        },
        {
          "es": "Quiero un asiento junto a la ventana.",
          "en": "I want a window seat.",
          "note": "Junto a la ventana is next to the window."
        },
        {
          "es": "¿Cuánto tarda el viaje?",
          "en": "How long does the journey take?",
          "note": "Tarda is takes (time)."
        },
        {
          "es": "El tren llega con retraso.",
          "en": "The train is delayed.",
          "note": "Retraso is delay in all regions."
        },
        {
          "es": "¿Dónde está el control de equipaje? / ¿Dónde está la revisión de equipaje?",
          "en": "Where is the baggage check?",
          "note": "Control or revisión both work."
        },
        {
          "es": "Perdí mi billete. / Perdí mi boleto. / Perdí mi pasaje.",
          "en": "I lost my ticket.",
          "note": "Perdí is I lost; regional ticket words."
        },
        {
          "es": "¿Me puede ayudar con la maleta? / ¿Me ayudas con la valija?",
          "en": "Can you help me with the suitcase?",
          "note": "Maleta in Spain/Mexico, valija in Argentina. Vos form in AR."
        }
      ],
      "quiz": [
        {
          "q": "The usual word for a train ticket in Spain is…",
          "o": ["un billete", "un boleto", "un pasaje", "un ticket"],
          "a": 0,
          "w": "Billete in Spain, boleto in Mexico, pasaje in Argentina."
        },
        {
          "q": "«¿De qué andén sale?» asks for…",
          "o": ["the platform", "the price", "the time", "the seat"],
          "a": 0,
          "w": "Andén is the platform."
        },
        {
          "q": "In Argentina a suitcase is often…",
          "o": ["la valija", "la maleta", "el equipaje", "la bolsa"],
          "a": 0,
          "w": "Valija in Argentina, maleta in Spain and Mexico."
        },
        {
          "q": "A return ticket is…",
          "o": ["de ida y vuelta", "solo ida", "abierto", "de grupo"],
          "a": 0,
          "w": "Ida y vuelta means return."
        },
        {
          "q": "«El tren llega con retraso» means…",
          "o": ["the train is delayed", "the train is cancelled", "the train is early", "the train is full"],
          "a": 0,
          "w": "Retraso is delay."
        }
      ]
    }
    ,{
      "id": "florist",
      "title": "At the florist — Spain, Mexico, Argentina",
      "intro": "Buying flowers is simple, but the shop name and a few everyday words shift by country. «La floristería» is the usual name in Spain; Mexico and Argentina also say «la florería». You ask for a bouquet or a bunch, and you can name the occasion.",
      "items": [
        {
          "es": "¿Dónde hay una floristería por aquí? / ¿Dónde hay una florería?",
          "en": "Where is there a florist near here?",
          "note": "Spain: la floristería. Mexico and Argentina: la florería is more common, though floristería is understood."
        },
        {
          "es": "Quiero un ramo de rosas, por favor.",
          "en": "I would like a bouquet of roses, please.",
          "note": "Ramo is the word for a bouquet in Spain, Mexico and Argentina."
        },
        {
          "es": "¿Tienen flores frescas de temporada?",
          "en": "Do you have fresh seasonal flowers?",
          "note": "Fresco means fresh; de temporada means in season. Works in all three countries."
        },
        {
          "es": "Me gustaría algo para un cumpleaños.",
          "en": "I would like something for a birthday.",
          "note": "A natural way to say the occasion. Cumpleaños is the same everywhere."
        },
        {
          "es": "¿Me puede hacer un ramo mixto? / ¿Me puede armar un ramo?",
          "en": "Could you make me a mixed bouquet?",
          "note": "Hacer un ramo is universal. In Mexico and Argentina you will also hear «armar un ramo»."
        },
        {
          "es": "¿Cuánto cuesta este ramo?",
          "en": "How much does this bouquet cost?",
          "note": "A direct question that works in Spain, Mexico and Argentina."
        },
        {
          "es": "Quiero que se las entreguen mañana. / ¿Pueden entregarlas mañana?",
          "en": "I would like them delivered tomorrow.",
          "note": "Entregar is the verb for deliver in all three countries. Spain often says «que se las entreguen»."
        },
        {
          "es": "¿Tienen papel de regalo? / ¿Tienen papel para envolver?",
          "en": "Do you have gift wrapping paper?",
          "note": "Papel de regalo is understood everywhere. Mexico also says «papel para envolver»."
        },
        {
          "es": "Me llevo este, por favor.",
          "en": "I will take this one, please.",
          "note": "A simple closing phrase used in Spain, Mexico and Argentina."
        },
        {
          "es": "Gracias, están muy bonitas.",
          "en": "Thank you, they look very pretty.",
          "note": "Bonitas works for the flowers in all three countries."
        }
      ],
      "quiz": [
        {
          "q": "In Spain the florist is usually called…",
          "o": ["la floristería", "la florería", "el mercado", "la tienda de flores"],
          "a": 0,
          "w": "Floristería is the everyday name in Spain."
        },
        {
          "q": "In Mexico and Argentina the more common name is…",
          "o": ["la florería", "la floristería", "el puesto", "la tienda"],
          "a": 0,
          "w": "Florería is preferred in Mexico and Argentina."
        },
        {
          "q": "A bouquet of flowers is…",
          "o": ["un ramo", "un manojo", "un grupo", "un conjunto"],
          "a": 0,
          "w": "Ramo is the standard word."
        },
        {
          "q": "«¿Tienen flores frescas?» asks if the flowers are…",
          "o": ["fresh", "cheap", "artificial", "scented"],
          "a": 0,
          "w": "Frescas means fresh."
        },
        {
          "q": "To ask for delivery tomorrow you can say…",
          "o": ["¿Pueden entregarlas mañana?", "¿Pueden venderlas mañana?", "¿Pueden cortarlas mañana?", "¿Pueden regarlas mañana?"],
          "a": 0,
          "w": "Entregar means to deliver."
        }
      ]
    }
    ,{
      "id": "library",
      "title": "At the library — Spain, Mexico, Argentina",
      "intro": "Borrowing a book is straightforward, but the card and a few words for the building or the loan vary a little by country. «La biblioteca» is the same everywhere; the library card is «el carné» in Spain and often «la credencial» or «el carnet» in Mexico and Argentina.",
      "items": [
        {
          "es": "¿Dónde está la biblioteca más cercana?",
          "en": "Where is the nearest library?",
          "note": "Biblioteca is the same word in Spain, Mexico and Argentina."
        },
        {
          "es": "Quiero hacerme el carné de la biblioteca. / Quiero la credencial.",
          "en": "I would like to get a library card.",
          "note": "Spain: el carné. Mexico and Argentina: la credencial or el carnet are common."
        },
        {
          "es": "¿Tienen este libro disponible?",
          "en": "Do you have this book available?",
          "note": "Disponible works in all three countries."
        },
        {
          "es": "Me gustaría pedir prestado este libro.",
          "en": "I would like to borrow this book.",
          "note": "Pedir prestado is the standard phrase everywhere."
        },
        {
          "es": "¿Cuánto tiempo puedo quedármelo?",
          "en": "How long can I keep it?",
          "note": "Quedárselo is natural in Spain, Mexico and Argentina."
        },
        {
          "es": "¿Puedo renovar el préstamo?",
          "en": "Can I renew the loan?",
          "note": "Renovar el préstamo is understood in all three countries."
        },
        {
          "es": "¿Hay que pagar una multa si me retraso?",
          "en": "Is there a fine if I am late?",
          "note": "Multa is the usual word; retraso is delay."
        },
        {
          "es": "¿Tienen una sala de estudio silenciosa?",
          "en": "Do you have a quiet study room?",
          "note": "Sala de estudio is common; silenciosa means quiet."
        },
        {
          "es": "Me llevo este, por favor.",
          "en": "I will take this one, please.",
          "note": "A simple phrase used in Spain, Mexico and Argentina."
        },
        {
          "es": "Gracias, lo devolveré a tiempo.",
          "en": "Thank you, I will return it on time.",
          "note": "Devolver means to return; a tiempo is on time everywhere."
        }
      ],
      "quiz": [
        {
          "q": "The library is called…",
          "o": ["la biblioteca", "la librería", "el archivo", "la sala"],
          "a": 0,
          "w": "Biblioteca is the public library."
        },
        {
          "q": "In Spain the library card is usually…",
          "o": ["el carné", "la credencial", "el pase", "la tarjeta"],
          "a": 0,
          "w": "Carné is the everyday name in Spain."
        },
        {
          "q": "To borrow a book you say…",
          "o": ["pedir prestado", "pedir regalado", "pedir vendido", "pedir alquilado"],
          "a": 0,
          "w": "Pedir prestado means to borrow."
        },
        {
          "q": "«¿Puedo renovar el préstamo?» asks if you can…",
          "o": ["renew the loan", "pay the fine", "reserve a room", "return the book"],
          "a": 0,
          "w": "Renovar means to renew."
        },
        {
          "q": "A late fee is called…",
          "o": ["una multa", "un recargo", "un impuesto", "un costo"],
          "a": 0,
          "w": "Multa is the fine."
        }
      ]
    }

    ,{
      id: "tailor",
      title: "At the tailor — Spain, Mexico, Argentina",
      intro: "A tailor (sastre) or clothing repair shop helps with alterations. Spain, Mexico and Argentina share most words; a few service names and how you ask for a hem differ slightly.",
      items: [
        { es: "¿Puede acortar estos pantalones?", en: "Can you shorten these trousers?", note: "Acortar is clear everywhere for shortening." },
        { es: "Necesito un arreglo en la chaqueta.", en: "I need an alteration on the jacket.", note: "Arreglo is the repair/alteration in all three." },
        { es: "¿Cuánto tarda el arreglo?", en: "How long does the alteration take?", note: "Tarda is standard for how long it takes." },
        { es: "¿Me puede poner un parche?", en: "Can you put a patch on it for me?", note: "Parche works in Spain, Mexico and Argentina." },
        { es: "Quiero que me lo deje listo para el viernes.", en: "I want it ready by Friday.", note: "Dejar listo is clear everywhere." },
        { es: "¿Tienen hilo del mismo color?", en: "Do you have thread of the same colour?", note: "Hilo is the thread in all three." },
        { es: "¿Me puede ensanchar la cintura?", en: "Can you let out the waist for me?", note: "Ensanchar is standard for making wider." },
        { es: "Gracias, lo recogeré mañana.", en: "Thank you, I will pick it up tomorrow.", note: "Recoger is universal for picking up." },
        { es: "¿Aceptan tarjeta?", en: "Do you take cards?", note: "Same question everywhere." },
        { es: "Hasta luego.", en: "See you later.", note: "Universal closing." }
      ],
      quiz: [
        { q: "To shorten trousers you say…", o: ["acortar", "alargar", "teñir", "planchar"], a: 0, w: "Acortar = shorten." },
        { q: "An alteration is called…", o: ["un arreglo", "un parche", "un hilo", "un botón"], a: 0, w: "Arreglo is the alteration." },
        { q: "Thread is…", o: ["hilo", "tela", "botón", "cierre"], a: 0, w: "Hilo = thread." },
        { q: "To make the waist wider is…", o: ["ensanchar", "acortar", "zurcir", "remendar"], a: 0, w: "Ensanchar = let out / make wider." },
        { q: "To pick something up later is…", o: ["recoger", "dejar", "pedir", "pagar"], a: 0, w: "Recoger = pick up." }
      ]
    }

    ,{
      id: "correo",
      title: "At the post office — Spain, Mexico, Argentina",
      intro: "Sending a letter or package is straightforward. «La oficina de correos» or «el correo» is understood in Spain, Mexico and Argentina. A few words for the stamp and the window differ slightly.",
      items: [
        { es: "¿Dónde está la oficina de correos más cercana?", en: "Where is the nearest bakery?", note: "Panadería is the same in Spain, Mexico and Argentina." },
        { es: "Quiero enviar esta carta, por favor.", en: "I would like a loaf of bread, please.", note: "Spain: una barra. Mexico: un bolillo or un pan blanco. Argentina: un pan or una flauta." },
        { es: "¿Cuánto cuesta un sello para el extranjero?", en: "Do you have whole-wheat bread?", note: "Integral works in all three countries." },
        { es: "Necesito un sobre, por favor.", en: "I would like two croissants.", note: "Argentina: medialunas. Spain and Mexico: croissants or cruasanes." },
        { es: "¿Está recién hecho?", en: "Is it freshly baked?", note: "Recién hecho is clear everywhere." },
        { es: "¿Me puede cortar la barra en rebanadas?", en: "Can you slice the loaf for me?", note: "Rebanadas is slices in all three." },
        { es: "¿Cuánto es?", en: "How much is it?", note: "A short price question used everywhere." },
        { es: "Me llevo este pan dulce.", en: "I will take this sweet bread.", note: "Pan dulce is common in Mexico; understood elsewhere." },
        { es: "Gracias, hasta mañana.", en: "Thank you, see you tomorrow.", note: "Universal closing." },
        { es: "¿Aceptan tarjeta?", en: "Do you take cards?", note: "Same question in Spain, Mexico and Argentina." }
      ],
      quiz: [
        { q: "The bakery is called…", o: ["la panadería", "la pastelería", "el mercado", "la tienda"], a: 0, w: "Panadería is the everyday name everywhere." },
        { q: "In Spain a long loaf is usually…", o: ["una barra", "un bolillo", "una flauta", "un pan"], a: 0, w: "Barra is the standard in Spain." },
        { q: "In Argentina croissants are often…", o: ["medialunas", "croissants", "cuernos", "palmeras"], a: 0, w: "Medialunas is the Argentine word." },
        { q: "Whole-wheat is…", o: ["integral", "blanco", "dulce", "tostado"], a: 0, w: "Integral = whole-wheat." },
        { q: "To ask if it is freshly baked…", o: ["¿Está recién hecho?", "¿Está viejo?", "¿Está frío?", "¿Está caro?"], a: 0, w: "Recién hecho means freshly made." }
      ]
    },

    {
      id: "bus-station",
      title: "At the bus station — Spain, Mexico, Argentina",
      intro: "The bus station (estación de autobuses or terminal de buses) is a common place for travel. Most phrases are shared; the word for bus and ticket can have preferences.",
      items: [
        { es: "¿Dónde está la estación de autobuses?", en: "Where is the bus station?", note: "Spain: estación de autobuses. Mexico and Argentina: terminal de buses or central de autobuses." },
        { es: "Quiero un boleto a la ciudad.", en: "I want a ticket to the city.", note: "Boleto is used in Mexico and Argentina; Spain often says billete." },
        { es: "¿A qué hora sale el próximo autobús?", en: "What time does the next bus leave?", note: "Autobús is clear everywhere; Argentina also says colectivo for city buses." },
        { es: "¿Cuánto cuesta el billete?", en: "How much is the ticket?", note: "Billete in Spain; boleto in Latin America. Both are understood." },
        { es: "¿Hay asientos disponibles?", en: "Are there seats available?", note: "Asientos is seats in all three countries." },
        { es: "Necesito el andén número tres.", en: "I need platform number three.", note: "Andén is the platform." },
        { es: "¿El autobús tiene aire acondicionado?", en: "Does the bus have air conditioning?", note: "Aire acondicionado is the same." },
        { es: "Quiero un asiento junto a la ventana.", en: "I want a window seat.", note: "Ventana is window everywhere." },
        { es: "Gracias, buen viaje.", en: "Thank you, have a good trip.", note: "Universal polite close." },
        { es: "Hasta luego.", en: "See you later.", note: "Common closing." }
      ],
      quiz: [
        { q: "In Spain the bus station is usually…", o: ["estación de autobuses", "terminal de buses", "central camionera", "aeropuerto"], a: 0, w: "Spain uses estación de autobuses." },
        { q: "A ticket in Mexico is often…", o: ["un boleto", "un billete", "un pasaje", "un ticket"], a: 0, w: "Boleto is common in Mexico." },
        { q: "The platform is…", o: ["el andén", "el asiento", "la ventana", "el boleto"], a: 0, w: "Andén = platform." },
        { q: "«¿A qué hora sale?» asks…", o: ["what time it leaves", "how much it costs", "where it is", "if it has AC"], a: 0, w: "Salir means to leave." },
        { q: "A window seat is…", o: ["junto a la ventana", "junto al pasillo", "en el centro", "arriba"], a: 0, w: "Ventana is the window." }
      ]
    },

    {
      id: "bank-visit",
      title: "At the bank — Spain, Mexico, Argentina",
      intro: "Opening an account or withdrawing cash uses clear, polite phrases. Most terms are shared; the word for the teller window and the account type can vary slightly by country.",
      items: [
        { es: "¿Dónde está el banco más cercano?", en: "Where is the nearest bank?", note: "Banco is the same in Spain, Mexico and Argentina." },
        { es: "Quiero sacar dinero de mi cuenta.", en: "I want to withdraw money from my account.", note: "Sacar dinero is understood everywhere. You can also say retirar." },
        { es: "¿Puedo abrir una cuenta corriente?", en: "Can I open a current account?", note: "Cuenta corriente is standard. In Mexico you may also hear cuenta de cheques." },
        { es: "¿Cuál es el tipo de cambio hoy?", en: "What is the exchange rate today?", note: "Tipo de cambio is the usual term in all three countries." },
        { es: "Necesito un comprobante de la operación.", en: "I need a receipt for the transaction.", note: "Comprobante or ticket is used; Spain also says justificante." },
        { es: "¿Hay cajero automático cerca?", en: "Is there an ATM nearby?", note: "Cajero automático is universal. Argentina also says cajero." },
        { es: "Quiero depositar este cheque.", en: "I want to deposit this cheque.", note: "Cheque is the same spelling. Depositar is clear everywhere." },
        { es: "¿Cuánto es la comisión por la transferencia?", en: "How much is the fee for the transfer?", note: "Comisión is the fee in all three." },
        { es: "Gracias, eso es todo.", en: "Thank you, that is all.", note: "Polite closing used everywhere." },
        { es: "Hasta luego.", en: "See you later.", note: "Common goodbye." }
      ],
      quiz: [
        { q: "To withdraw money you can say…", o: ["sacar dinero", "meter dinero", "cambiar dinero", "guardar dinero"], a: 0, w: "Sacar = take out / withdraw." },
        { q: "A current account is…", o: ["cuenta corriente", "cuenta de ahorro", "tarjeta", "préstamo"], a: 0, w: "Corriente means current/checking." },
        { q: "An ATM is…", o: ["cajero automático", "ventanilla", "oficina", "sucursal"], a: 0, w: "Cajero automático is the machine." },
        { q: "The exchange rate is…", o: ["el tipo de cambio", "la comisión", "el saldo", "el extracto"], a: 0, w: "Tipo de cambio = exchange rate." },
        { q: "A receipt is often…", o: ["un comprobante", "una cuenta", "un billete", "un cheque"], a: 0, w: "Comprobante is a receipt or proof." }
      ]
    },

    {
      id: "cinema",
      title: "At the cinema — Spain, Mexico, Argentina",
      intro: "Going to the movies uses a short set of phrases. The word for the cinema and the ticket is shared; snack and showtime names are the same.",
      items: [
        { es: "¿Dónde está el cine más cercano?", en: "Where is the nearest cinema?", note: "Cine is the everyday word in Spain, Mexico and Argentina." },
        { es: "Quiero dos entradas para la película de las ocho.", en: "I want two tickets for the eight o’clock film.", note: "Entrada is the ticket in all three; Mexico also says boleto." },
        { es: "¿A qué hora empieza la función?", en: "What time does the show start?", note: "Función is the showing or screening." },
        { es: "¿Hay asientos disponibles en la sala 3?", en: "Are there seats available in screen 3?", note: "Sala is the screen or auditorium." },
        { es: "Una palomitas grandes, por favor.", en: "Large popcorn, please.", note: "Palomitas is popcorn everywhere." },
        { es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", note: "Tarjeta is card in all three." },
        { es: "¿Dónde está la fila para entrar?", en: "Where is the line to go in?", note: "Fila is the queue." },
        { es: "La película es en español con subtítulos.", en: "The film is in Spanish with subtitles.", note: "Subtítulos is subtitles." },
        { es: "Gracias, disfruten la función.", en: "Thank you, enjoy the show.", note: "Polite close from the ticket seller." },
        { es: "Hasta la próxima.", en: "Until next time.", note: "Common closing." }
      ],
      quiz: [
        { q: "The cinema is called…", o: ["el cine", "el teatro", "el estadio", "el museo"], a: 0, w: "Cine is the everyday word." },
        { q: "A ticket is…", o: ["una entrada", "un asiento", "una palomitas", "una sala"], a: 0, w: "Entrada is the ticket." },
        { q: "The show or screening is…", o: ["la función", "la entrada", "la fila", "el cine"], a: 0, w: "Función means the showing." },
        { q: "Popcorn is…", o: ["palomitas", "refresco", "helado", "chocolate"], a: 0, w: "Palomitas is popcorn." },
        { q: "«¿A qué hora empieza?» asks…", o: ["what time it starts", "how much it costs", "where it is", "if it has subtitles"], a: 0, w: "Empezar means to start." }
      ]
    },

    {
      id: "theater",
      title: "At the theater — Spain, Mexico, Argentina",
      intro: "A play or a musical uses a short set of phrases. The word for the theater and the ticket is shared; seat and intermission names are the same.",
      items: [
        { es: "¿Dónde está el teatro más cercano?", en: "Where is the nearest theater?", note: "Teatro is the everyday word in Spain, Mexico and Argentina." },
        { es: "Quiero dos entradas para la obra de las siete.", en: "I want two tickets for the seven o’clock play.", note: "Entrada is the ticket; obra is the play." },
        { es: "¿A qué hora empieza la función?", en: "What time does the show start?", note: "Función is the performance." },
        { es: "¿Hay asientos disponibles en el patio de butacas?", en: "Are there seats available in the stalls?", note: "Patio de butacas is the stalls." },
        { es: "¿Cuánto dura el intermedio?", en: "How long is the intermission?", note: "Intermedio is the break." },
        { es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", note: "Tarjeta is card everywhere." },
        { es: "¿Dónde está el guardarropa?", en: "Where is the cloakroom?", note: "Guardarropa is the cloakroom." },
        { es: "La obra es en español.", en: "The play is in Spanish.", note: "Obra is the play." },
        { es: "Gracias, disfruten la función.", en: "Thank you, enjoy the show.", note: "Polite close." },
        { es: "Hasta la próxima.", en: "Until next time.", note: "Common closing." }
      ],
      quiz: [
        { q: "The theater is called…", o: ["el teatro", "el cine", "el estadio", "el museo"], a: 0, w: "Teatro is the everyday word." },
        { q: "A ticket is…", o: ["una entrada", "un asiento", "una obra", "un intermedio"], a: 0, w: "Entrada is the ticket." },
        { q: "The play is…", o: ["la obra", "la función", "la entrada", "el teatro"], a: 0, w: "Obra means the play." },
        { q: "The intermission is…", o: ["el intermedio", "la función", "el patio", "el guardarropa"], a: 0, w: "Intermedio is the break." },
        { q: "«¿A qué hora empieza?» asks…", o: ["what time it starts", "how much it costs", "where it is", "if it has subtitles"], a: 0, w: "Empezar means to start." }
      ]
    },

    {
      id: "bookstore",
      title: "At the bookstore — Spain, Mexico, Argentina",
      intro: "A bookstore (librería) uses shared words across Spain, Mexico and Argentina. Paperback and gift wrap names are the same.",
      items: [
        { es: "¿Dónde está la librería más cercana?", en: "Where is the nearest bookstore?", note: "Librería is the everyday word in all three countries." },
        { es: "Busco un libro de cocina.", en: "I am looking for a cookbook.", note: "Busco is the standard way to say I am looking for." },
        { es: "¿Tienen este título en edición de bolsillo?", en: "Do you have this title in paperback?", note: "Edición de bolsillo is paperback everywhere." },
        { es: "¿Cuánto cuesta este libro?", en: "How much does this book cost?", note: "Cuánto cuesta is shared." },
        { es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", note: "Tarjeta works in Spain, Mexico and Argentina." },
        { es: "¿Hacen envíos a domicilio?", en: "Do you deliver to homes?", note: "Envío a domicilio is home delivery." },
        { es: "Quiero envolverlo para regalo.", en: "I want it wrapped as a gift.", note: "Envolver para regalo is gift wrap." },
        { es: "¿A qué hora cierran?", en: "What time do you close?", note: "Cerrar is to close." },
        { es: "Gracias por la recomendación.", en: "Thank you for the recommendation.", note: "Polite thanks." },
        { es: "Hasta la próxima.", en: "Until next time.", note: "Common closing." }
      ],
      quiz: [
        { q: "A bookstore is called…", o: ["la librería", "la biblioteca", "la tienda", "el mercado"], a: 0, w: "Librería is the bookstore." },
        { q: "Paperback is…", o: ["edición de bolsillo", "tapa dura", "digital", "usado"], a: 0, w: "Bolsillo means pocket, for paperback." },
        { q: "«¿Cuánto cuesta?» asks…", o: ["the price", "the time", "the place", "the author"], a: 0, w: "Cuesta means it costs." },
        { q: "Gift wrap is…", o: ["envolver para regalo", "enviar a domicilio", "pagar con tarjeta", "buscar un libro"], a: 0, w: "Envolver is to wrap." },
        { q: "«¿A qué hora cierran?» asks…", o: ["closing time", "opening time", "the price", "the location"], a: 0, w: "Cierran is they close." }
      ]
    },

    {
      id: "electronics",
      title: "At the electronics store — Spain, Mexico, Argentina",
      intro: "An electronics store uses mostly shared terms. Phone, charger and warranty words are the same in Spain, Mexico and Argentina.",
      items: [
        { es: "¿Dónde está la tienda de electrónica más cercana?", en: "Where is the nearest electronics store?", note: "Tienda de electrónica is common in all three." },
        { es: "Busco un cargador para este teléfono.", en: "I am looking for a charger for this phone.", note: "Cargador is charger everywhere." },
        { es: "¿Tienen este modelo en stock?", en: "Do you have this model in stock?", note: "En stock is shared." },
        { es: "¿Cuánto cuesta?", en: "How much does it cost?", note: "Standard price question." },
        { es: "¿Incluye garantía?", en: "Does it include a warranty?", note: "Garantía is warranty." },
        { es: "¿Puedo pagar en efectivo o con tarjeta?", en: "Can I pay in cash or by card?", note: "Efectivo and tarjeta are shared." },
        { es: "¿Hacen reparaciones?", en: "Do you do repairs?", note: "Reparaciones is repairs." },
        { es: "¿A qué hora cierran?", en: "What time do you close?", note: "Cerrar is to close." },
        { es: "Gracias por la información.", en: "Thank you for the information.", note: "Polite thanks." },
        { es: "Hasta luego.", en: "See you later.", note: "Common closing." }
      ],
      quiz: [
        { q: "An electronics store is…", o: ["la tienda de electrónica", "la librería", "la farmacia", "el mercado"], a: 0, w: "Electrónica is electronics." },
        { q: "A charger is…", o: ["un cargador", "una batería", "un cable", "un teléfono"], a: 0, w: "Cargador is the charger." },
        { q: "Warranty is…", o: ["la garantía", "el stock", "el precio", "la reparación"], a: 0, w: "Garantía is warranty." },
        { q: "«¿Tienen este modelo en stock?» asks…", o: ["if it is in stock", "the price", "the closing time", "if they repair"], a: 0, w: "En stock means in stock." },
        { q: "«¿A qué hora cierran?» asks…", o: ["closing time", "opening time", "the price", "the location"], a: 0, w: "Cierran is they close." }
      ]
    },

    {
      id: "clothing",
      title: "At the clothing store — Spain, Mexico, Argentina",
      intro: "A clothing store (tienda de ropa) uses shared vocabulary. Size, fitting room and price words are the same in Spain, Mexico and Argentina.",
      items: [
        { es: "¿Dónde está la tienda de ropa más cercana?", en: "Where is the nearest clothing store?", note: "Tienda de ropa is common everywhere." },
        { es: "Busco una camisa en talla mediana.", en: "I am looking for a shirt in medium size.", note: "Talla is size in all three countries." },
        { es: "¿Puedo probármela?", en: "Can I try it on?", note: "Probármela is try it on." },
        { es: "¿Dónde están los probadores?", en: "Where are the fitting rooms?", note: "Probadores is fitting rooms." },
        { es: "¿Cuánto cuesta?", en: "How much does it cost?", note: "Standard price question." },
        { es: "¿Tienen este modelo en otro color?", en: "Do you have this model in another colour?", note: "Color is shared." },
        { es: "¿Puedo pagar con tarjeta?", en: "Can I pay by card?", note: "Tarjeta works everywhere." },
        { es: "¿Hacen cambios?", en: "Do you do exchanges?", note: "Cambios is exchanges." },
        { es: "Gracias por la ayuda.", en: "Thank you for the help.", note: "Polite thanks." },
        { es: "Hasta la próxima.", en: "Until next time.", note: "Common closing." }
      ],
      quiz: [
        { q: "A clothing store is…", o: ["la tienda de ropa", "la librería", "la farmacia", "el mercado"], a: 0, w: "Ropa is clothing." },
        { q: "Size is…", o: ["la talla", "el color", "el precio", "el modelo"], a: 0, w: "Talla is size." },
        { q: "Fitting rooms are…", o: ["los probadores", "las camisas", "las tallas", "los cambios"], a: 0, w: "Probadores are fitting rooms." },
        { q: "«¿Puedo probármela?» asks…", o: ["if I can try it on", "the price", "the size", "the colour"], a: 0, w: "Probar is to try." },
        { q: "«¿Hacen cambios?» asks…", o: ["if they do exchanges", "the closing time", "the price", "the location"], a: 0, w: "Cambios means exchanges." }
      ]
    },

    {
      id: "park-visit",
      title: "At the park — Spain, Mexico, Argentina",
      intro: "A park uses shared vocabulary. Bench, path and tree words are the same in Spain, Mexico and Argentina.",
      items: [
        { es: "¿Dónde está el parque más cercano?", en: "Where is the nearest park?", note: "Parque is park everywhere." },
        { es: "Vamos a dar un paseo.", en: "Let us take a walk.", note: "Paseo is a walk." },
        { es: "¿Puedo sentarme en este banco?", en: "Can I sit on this bench?", note: "Banco is bench." },
        { es: "Los niños juegan en el columpio.", en: "The children play on the swing.", note: "Columpio is swing." },
        { es: "El césped está verde.", en: "The grass is green.", note: "Césped is grass." },
        { es: "¿Hay una fuente cerca?", en: "Is there a fountain near?", note: "Fuente is fountain." },
        { es: "Hoy hace buen tiempo.", en: "The weather is good today.", note: "Tiempo is weather." },
        { es: "¿A qué hora cierra el parque?", en: "What time does the park close?", note: "Cierra is closes." },
        { es: "Gracias por el paseo.", en: "Thank you for the walk.", note: "Polite thanks." },
        { es: "Hasta la próxima.", en: "Until next time.", note: "Common closing." }
      ],
      quiz: [
        { q: "A park is…", o: ["el parque", "la playa", "el mercado", "la tienda"], a: 0, w: "Parque is park." },
        { q: "A bench is…", o: ["un banco", "un árbol", "un columpio", "una fuente"], a: 0, w: "Banco is bench." },
        { q: "A walk is…", o: ["un paseo", "un juego", "un día", "un árbol"], a: 0, w: "Paseo is a walk." },
        { q: "«¿Puedo sentarme en este banco?» asks…", o: ["if I can sit on the bench", "the closing time", "the weather", "where the park is"], a: 0, w: "Sentarme is sit myself." },
        { q: "«¿A qué hora cierra el parque?» asks…", o: ["closing time", "opening time", "the price", "the location"], a: 0, w: "Cierra is closes." }
      ]
    },

    {
      id: "airport-phrases",
      title: "At the airport — Spain, Mexico, Argentina",
      intro: "Airport phrases are mostly shared, with small differences in boarding pass and check-in wording between Spain and Latin America.",
      items: [
        { es: "¿Dónde está el mostrador de facturación?", en: "Where is the check-in counter?", note: "Facturación is check-in in Spain; documentar is also used in Latin America." },
        { es: "Necesito facturar mi equipaje.", en: "I need to check my luggage.", note: "Equipaje is luggage everywhere." },
        { es: "¿A qué hora sale el vuelo?", en: "What time does the flight leave?", note: "Vuelo is flight." },
        { es: "¿Me indica la puerta de embarque?", en: "Can you point me to the boarding gate?", note: "Puerta de embarque is boarding gate." },
        { es: "¿Dónde está el control de seguridad?", en: "Where is security control?", note: "Seguridad is security." },
        { es: "¿Puedo llevar esto en el equipaje de mano?", en: "Can I carry this in hand luggage?", note: "Equipaje de mano is hand luggage." },
        { es: "El vuelo tiene retraso.", en: "The flight is delayed.", note: "Retraso is delay." },
        { es: "¿Dónde recojo el equipaje?", en: "Where do I collect the luggage?", note: "Recogida de equipaje is baggage claim." },
        { es: "Perdí mi tarjeta de embarque.", en: "I lost my boarding pass.", note: "In Spain tarjeta de embarque; in Latin America often pase de abordar." },
        { es: "Gracias, buen viaje.", en: "Thanks, have a good trip.", note: "Common closing." }
      ],
      quiz: [
        { q: "Check-in counter is…", o: ["el mostrador de facturación", "la puerta", "el control", "el vuelo"], a: 0, w: "Mostrador de facturación is the check-in counter." },
        { q: "Boarding gate is…", o: ["la puerta de embarque", "el equipaje", "el retraso", "la seguridad"], a: 0, w: "Puerta de embarque is the boarding gate." },
        { q: "Hand luggage is…", o: ["equipaje de mano", "equipaje facturado", "tarjeta", "vuelo"], a: 0, w: "Equipaje de mano is hand luggage." },
        { q: "«El vuelo tiene retraso» means…", o: ["the flight is delayed", "the flight is on time", "I lost the pass", "where is security"], a: 0, w: "Retraso means delay." },
        { q: "In Spain the boarding pass is often…", o: ["tarjeta de embarque", "pase de abordar", "billete de tren", "equipaje"], a: 0, w: "Spain prefers tarjeta de embarque; Latin America often uses pase de abordar." }
      ]
    },

    ,{
      "id": "train-station-phrases",
      "title": "At the train station — Spain, Mexico, Argentina",
      "intro": "Train Spanish is similar across Spain, Mexico and Argentina, but ticket words and platform names vary a little: «billete» or «boleto» for the ticket, and «andén» for the platform everywhere, with local habits for buying.",
      "items": [
        {
          "es": "Buenos días, ¿a qué hora sale el próximo tren a Barcelona?",
          "en": "Good morning, what time does the next train to Barcelona leave?",
          "note": "Tren is train in all three countries."
        },
        {
          "es": "¿Me puede vender un billete de ida y vuelta, por favor?",
          "en": "Could you sell me a return ticket, please?",
          "note": "Spain: billete. Mexico: boleto. Argentina: boleto or pasaje."
        },
        {
          "es": "¿Desde qué andén sale?",
          "en": "Which platform does it leave from?",
          "note": "Andén is the platform in Spain, Mexico and Argentina."
        },
        {
          "es": "El tren tiene un retraso de diez minutos.",
          "en": "The train has a ten-minute delay.",
          "note": "Retraso is delay everywhere."
        },
        {
          "es": "¿Hay asientos libres en el vagón?",
          "en": "Are there free seats in the carriage?",
          "note": "Vagón is carriage; Spain also says coche."
        },
        {
          "es": "Perdone, ¿este tren para en Zaragoza?",
          "en": "Excuse me, does this train stop in Zaragoza?",
          "note": "Parar is to stop."
        },
        {
          "es": "¿Dónde está la taquilla?",
          "en": "Where is the ticket office?",
          "note": "Taquilla is ticket office in Spain and Argentina; Mexico often says boletería."
        },
        {
          "es": "Necesito validar el billete.",
          "en": "I need to validate the ticket.",
          "note": "Validar is standard."
        },
        {
          "es": "¿A qué hora llega a Madrid?",
          "en": "What time does it arrive in Madrid?",
          "note": "Llegar is to arrive."
        },
        {
          "es": "Gracias, buen viaje.",
          "en": "Thanks, have a good trip.",
          "note": "Common closing."
        }
      ],
      "quiz": [
        { "q": "Ticket is…", "o": ["el billete", "el andén", "el retraso", "el vagón"], "a": 0, "w": "Billete (Spain) or boleto (Mexico/Argentina) is the ticket." },
        { "q": "Platform is…", "o": ["el andén", "la taquilla", "el tren", "el billete"], "a": 0, "w": "Andén is the platform everywhere." },
        { "q": "Ticket office is…", "o": ["la taquilla", "el andén", "el vagón", "el retraso"], "a": 0, "w": "Taquilla or boletería." },
        { "q": "«El tren tiene retraso» means…", "o": ["the train is delayed", "the train is on time", "I need a ticket", "where is the platform"], "a": 0, "w": "Retraso means delay." },
        { "q": "In Mexico the ticket is often…", "o": ["boleto", "billete", "pasaje", "andén"], "a": 0, "w": "Mexico prefers boleto; Spain uses billete." }
      ]
    },
    {
      id: "supermarket", title: "At the supermarket — Spain, Mexico, Argentina",
      intro: "Everyday phrases for shopping for food. Regional notes for vocabulary differences.",
      items: [
        { es: "¿Dónde está el pasillo de lácteos?", en: "Where is the dairy aisle?", note: "Pasillo is aisle everywhere. Lácteos is dairy." },
        { es: "¿Tiene leche desnatada?", en: "Do you have skimmed milk?", note: "Desnatada in Spain; Mexico and Argentina often say descremada." },
        { es: "Me lleva dos kilos de manzanas, por favor.", en: "Give me two kilos of apples, please.", note: "Llevar is common for 'give me' at the counter." },
        { es: "¿Están de oferta los yogures?", en: "Are the yogurts on offer?", note: "Oferta is sale everywhere." },
        { es: "¿Aceptan tarjeta?", en: "Do you take cards?", note: "Standard." },
        { es: "¿Me puede poner esto en una bolsa?", en: "Can you put this in a bag for me?", note: "Spain: bolsa; some places use bolsita." },
        { es: "Este pan está un poco duro.", en: "This bread is a bit hard.", note: "Duro is hard/stale." },
        { es: "¿Cuánto es todo?", en: "How much is everything?", note: "Common at checkout." },
        { es: "Quédese con el cambio.", en: "Keep the change.", note: "Standard." },
        { es: "Gracias, hasta luego.", en: "Thanks, see you later.", note: "Common closing." }
      ],
      quiz: [
        { q: "Dairy aisle is…", o: ["el pasillo de lácteos", "la caja", "el pan", "la leche"], a: 0, w: "Pasillo de lácteos." },
        { q: "Skimmed milk in Spain is…", o: ["leche desnatada", "leche entera", "leche descremada", "leche fresca"], a: 0, w: "Desnatada in Spain; descremada in much of Latin America." },
        { q: "On offer means…", o: ["de oferta", "de temporada", "fresco", "caro"], a: 0, w: "De oferta is on sale." },
        { q: "Keep the change is…", o: ["quédese con el cambio", "gracias", "cuánto es", "hasta luego"], a: 0, w: "Quédese con el cambio." },
        { q: "In Mexico skimmed milk is often…", o: ["descremada", "desnatada", "entera", "fresca"], a: 0, w: "Mexico prefers descremada." }
      ]
    }
]

};