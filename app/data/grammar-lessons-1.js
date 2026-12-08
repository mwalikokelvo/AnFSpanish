var ANF_GRAMMAR_LESSONS = ANF_GRAMMAR_LESSONS || {};

ANF_GRAMMAR_LESSONS['Articles'] = [
  { id: 'articles-1', title: 'El and la', body: 'Every Spanish noun has a gender, masculine or feminine, and the definite article has to match it. Use el before a masculine singular noun and la before a feminine singular noun. You cannot guess gender from the English word — learn each noun with its article.', examples: [
    { es: 'El libro está en la mesa.', en: 'The book is on the table.' },
    { es: 'La casa es grande.', en: 'The house is big.' },
    { es: 'El teléfono está en la cocina.', en: 'The phone is in the kitchen.' },
    { es: 'La abuela vive en la casa.', en: 'The grandmother lives in the house.' }
  ], quiz: [
    { q: 'Which article goes with “casa”?', options: ['el', 'la', 'los', 'un'], a: 1, why: 'Casa is feminine, so it takes la.' },
    { q: 'Which article goes with “libro”?', options: ['la', 'las', 'el', 'una'], a: 2, why: 'Libro is masculine, so it takes el.' },
    { q: 'What does “el” mean?', options: ['a', 'some', 'the (masculine)', 'the (feminine)'], a: 2, why: 'El is the definite article for masculine singular nouns.' }
  ] },
  { id: 'articles-2', title: 'Los and las', body: 'To make a noun plural, add -s after a vowel or -es after a consonant. The article changes too: el becomes los and la becomes las. The article and the noun must agree in number as well as gender.', examples: [
    { es: 'Los libros están en la mesa.', en: 'The books are on the table.' },
    { es: 'Las casas son grandes.', en: 'The houses are big.' },
    { es: 'Los trenes salen por la mañana.', en: 'The trains leave in the morning.' },
    { es: 'Las manzanas están en el mercado.', en: 'The apples are at the market.' }
  ], quiz: [
    { q: 'What is the plural of “el libro”?', options: ['la libro', 'los libros', 'las libro', 'el libros'], a: 1, why: 'El becomes los and libro becomes libros.' },
    { q: 'Which is correct for two feminine nouns?', options: ['los casas', 'las casas', 'el casas', 'la casa'], a: 1, why: 'Feminine plural nouns take las.' },
    { q: 'What is the plural of “la mesa”?', options: ['los mesas', 'las mesas', 'el mesas', 'las mesa'], a: 1, why: 'La becomes las and mesa becomes mesas.' }
  ] },
  { id: 'articles-3', title: 'Un and una', body: 'Un and una mean “a” or “an”, the indefinite articles. Un goes with masculine nouns and una with feminine nouns. Use them the first time you mention something; once it is known, switch to el or la.', examples: [
    { es: 'Quiero un café.', en: 'I want a coffee.' },
    { es: 'Tengo una casa en el pueblo.', en: 'I have a house in the town.' },
    { es: 'Hay un tren a las tres.', en: 'There is a train at three.' },
    { es: 'Ella compra una manzana en el mercado.', en: 'She buys an apple at the market.' }
  ], quiz: [
    { q: 'Which article goes with “tren”?', options: ['una', 'un', 'la', 'las'], a: 1, why: 'Tren is masculine, so it takes un.' },
    { q: 'How do you say “a house”?', options: ['un casa', 'una casa', 'el casa', 'las casa'], a: 1, why: 'Casa is feminine, so it takes una.' },
    { q: 'When do you use “un” instead of “el”?', options: ['when the noun is plural', 'when you mention something for the first time', 'when the noun is feminine', 'when the noun is a place'], a: 1, why: 'Un introduces something new or unknown; el points to something already known.' }
  ] },
  { id: 'articles-4', title: 'Unos and unas', body: 'Unos and unas mean “some” or “a few”. Unos goes with masculine plural nouns and unas with feminine plural nouns. Like un and una, they introduce things that are new to the conversation.', examples: [
    { es: 'Compro unos libros en el mercado.', en: 'I buy some books at the market.' },
    { es: 'Hay unas mesas en el restaurante.', en: 'There are some tables in the restaurant.' },
    { es: 'Quiero unos tomates, por favor.', en: 'I want some tomatoes, please.' },
    { es: 'Ella tiene unas amigas en la ciudad.', en: 'She has some friends in the city.' }
  ], quiz: [
    { q: 'How do you say “some apples” (manzanas)?', options: ['unos manzanas', 'unas manzanas', 'un manzanas', 'las manzana'], a: 1, why: 'Manzanas is feminine plural, so it takes unas.' },
    { q: 'What does “unos” mean?', options: ['the', 'a', 'some (masculine)', 'this'], a: 2, why: 'Unos is the masculine plural indefinite article, meaning some.' },
    { q: 'Which is correct?', options: ['unas libros', 'unos libros', 'una libros', 'un libros'], a: 1, why: 'Libros is masculine plural, so it takes unos.' }
  ] },
  { id: 'articles-5', title: 'When to skip the article', body: 'Sometimes Spanish uses no article at all. After ser with a profession, religion or nationality, drop it: es médico, not es un médico. You also skip the article when the noun is general, not a specific thing: busco trabajo means I am looking for work, any work — not one particular job.', examples: [
    { es: 'Soy profesora en una escuela.', en: 'I am a teacher at a school.' },
    { es: 'Mi hermano es médico.', en: 'My brother is a doctor.' },
    { es: 'Busco trabajo en la ciudad.', en: 'I am looking for work in the city.' },
    { es: '¿Tienes coche?', en: 'Do you have a car?' }
  ], quiz: [
    { q: 'How do you say “I am a teacher” (female)?', options: ['Soy una profesora', 'Soy profesora', 'Soy la profesora', 'Soy un profesora'], a: 1, why: 'After ser, professions take no article.' },
    { q: '“Busco trabajo” means…', options: ['I am looking for the job', 'I am looking for work (in general)', 'I am looking for a job advert', 'I am working'], a: 1, why: 'With no article, trabajo means work in general.' },
    { q: 'Which sentence needs no article?', options: ['Es médico', 'Es el médico', 'Es un médico', 'Es los médicos'], a: 0, why: 'Es médico states his profession, so no article is used.' }
  ] },
  { id: 'articles-6', title: 'Articles with days, languages and infinitives', body: 'Some words almost always take the article. Days of the week take el: el lunes, el martes — Voy el lunes means I am going on Monday. Languages take el too: el español, el inglés — El español es bonito. And an infinitive used as a noun takes el: el fumar es malo, el saber es bueno. The article is part of the job of the word: it turns a day, a language or an action into a thing you can talk about.', examples: [
    { es: 'El lunes voy al mercado.', en: 'On Monday I go to the market.' },
    { es: 'El español es muy bonito.', en: 'Spanish is very beautiful.' },
    { es: 'El fumar es malo para la salud.', en: 'Smoking is bad for your health.' },
    { es: 'Los martes estudio español.', en: 'On Tuesdays I study Spanish.' }
  ], quiz: [
    { q: 'Fill in: “___ lunes voy al mercado.” (On Monday I go to the market.)', options: ['Un', 'La', 'El', 'Los'], a: 2, why: 'Days of the week take el: el lunes.' },
    { q: 'Which sentence is correct? (Spanish is very beautiful.)', options: ['Español es muy bonito.', 'Un español es muy bonito.', 'El español es muy bonito.', 'La español es muy bonito.'], a: 2, why: 'Languages take el: el español. Un would mean “a Spanish person”, la is the wrong gender.' },
    { q: '“El fumar es malo” uses el because…', options: ['fumar is a day of the week', 'the infinitive is used as a noun', 'fumar is a language', 'fumar is a place'], a: 1, why: 'An infinitive used as a noun takes el: el fumar — smoking.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Nouns'] = [
  { id: 'nouns-1', title: 'Masculine or feminine?', body: 'Every Spanish noun is masculine or feminine, and there is no neutral gender. Most nouns ending in -o are masculine and most ending in -a are feminine. The best habit is to learn every noun together with el or la.', examples: [
    { es: 'El libro es interesante.', en: 'The book is interesting.' },
    { es: 'La mesa es grande.', en: 'The table is big.' },
    { es: 'El teléfono es nuevo.', en: 'The phone is new.' },
    { es: 'La cocina está en la casa.', en: 'The kitchen is in the house.' }
  ], quiz: [
    { q: 'Which noun is most likely masculine?', options: ['casa', 'mesa', 'libro', 'cocina'], a: 2, why: 'Libro ends in -o, the common masculine ending.' },
    { q: 'Which noun is most likely feminine?', options: ['libro', 'tren', 'teléfono', 'casa'], a: 3, why: 'Casa ends in -a, the common feminine ending.' },
    { q: 'What is the best way to learn a noun’s gender?', options: ['guess from the English word', 'learn it with el or la', 'assume all nouns are masculine', 'look at the first letter'], a: 1, why: 'Learning the noun with its article fixes the gender in your memory.' }
  ] },
  { id: 'nouns-2', title: 'Tricky endings', body: 'Not every noun follows the -o / -a pattern. Many nouns ending in -e can be either gender, and some -a nouns are masculine, like el problema and el día. Nouns ending in -ción, -sión, -dad and -tad are usually feminine.', examples: [
    { es: 'El problema es difícil.', en: 'The problem is difficult.' },
    { es: 'La estación está cerca del mercado.', en: 'The station is near the market.' },
    { es: 'El día es largo.', en: 'The day is long.' },
    { es: 'La ciudad es bonita.', en: 'The city is pretty.' }
  ], quiz: [
    { q: 'Which noun is masculine even though it ends in -a?', options: ['casa', 'mesa', 'problema', 'cocina'], a: 2, why: 'El problema is masculine despite ending in -a.' },
    { q: 'Which ending usually marks a feminine noun?', options: ['-o', '-ción', '-ma', '-or'], a: 1, why: 'Nouns ending in -ción, like la estación, are usually feminine.' },
    { q: 'What is the article for “día”?', options: ['la', 'el', 'una', 'las'], a: 1, why: 'Día is masculine, so it takes el.' }
  ] },
  { id: 'nouns-3', title: 'Making plurals', body: 'Add -s to a noun that ends in a vowel: casa becomes casas. Add -es to a noun that ends in a consonant: papel becomes papeles. Nouns ending in -z change the z to c before adding -es: lápiz becomes lápices.', examples: [
    { es: 'Las casas son blancas.', en: 'The houses are white.' },
    { es: 'Los papeles están en la mesa.', en: 'The papers are on the table.' },
    { es: 'Tengo dos lápices.', en: 'I have two pencils.' },
    { es: 'Los trenes salen a las ocho.', en: 'The trains leave at eight.' }
  ], quiz: [
    { q: 'What is the plural of “mesa”?', options: ['mesas', 'meses', 'mesa', 'mesos'], a: 0, why: 'Mesa ends in a vowel, so add -s: mesas.' },
    { q: 'What is the plural of “papel”?', options: ['papels', 'papeles', 'papel', 'papeleses'], a: 1, why: 'Papel ends in a consonant, so add -es: papeles.' },
    { q: 'What is the plural of “lápiz”?', options: ['lápizes', 'lápizs', 'lápices', 'lápice'], a: 2, why: 'Nouns ending in -z change z to c: lápices.' }
  ] },
  { id: 'nouns-4', title: 'People and places', body: 'Nouns for people usually have a masculine and a feminine form: amigo and amiga, abuelo and abuela. Place nouns are often feminine, like la ciudad and la estación, but el mercado and el restaurante are masculine. When in doubt, check the article.', examples: [
    { es: 'Mi amigo vive en la ciudad.', en: 'My friend (male) lives in the city.' },
    { es: 'Mi amiga trabaja en el restaurante.', en: 'My friend (female) works in the restaurant.' },
    { es: 'La abuela cocina en la casa.', en: 'The grandmother cooks in the house.' },
    { es: 'El mercado está cerca de la estación.', en: 'The market is near the station.' }
  ], quiz: [
    { q: 'What is the feminine form of “amigo”?', options: ['amiga', 'amigos', 'amigue', 'amigues'], a: 0, why: 'Amigo becomes amiga for a female friend.' },
    { q: 'Which place noun is masculine?', options: ['ciudad', 'estación', 'mercado', 'cocina'], a: 2, why: 'Mercado is masculine: el mercado.' },
    { q: 'How do you say “the grandmother”?', options: ['el abuela', 'la abuelo', 'la abuela', 'el abuelo'], a: 2, why: 'Abuela is feminine, so it takes la.' }
  ] },
  { id: 'nouns-5', title: 'El agua: feminine nouns that take el', body: 'A few feminine nouns begin with a stressed a- sound: agua, águila, alma, aula. To avoid two stressed a sounds in a row, they take el in the singular: el agua, el águila. They are still feminine — the adjectives and plurals show it: el agua fría, las aguas.', examples: [
    { es: 'El agua está fría.', en: 'The water is cold.' },
    { es: 'El águila vuela alto.', en: 'The eagle flies high.' },
    { es: 'Las aguas del río son claras.', en: 'The river’s waters are clear.' },
    { es: 'El aula es grande.', en: 'The classroom is big.' }
  ], quiz: [
    { q: 'Why do we say “el agua”?', options: ['Agua is masculine', 'To avoid two stressed a sounds together', 'Agua is plural', 'It is a mistake'], a: 1, why: 'El agua avoids the clash of la + agua, both stressed on a.' },
    { q: 'Which adjective matches “el agua”?', options: ['frío', 'fría', 'fríos', 'frías'], a: 1, why: 'Agua is feminine, so the adjective is fría.' },
    { q: 'What is the plural of “el águila”?', options: ['los águilas', 'las águilas', 'el águilas', 'las águila'], a: 1, why: 'In the plural the special rule disappears: las águilas.' }
  ] },
  { id: 'nouns-6', title: 'Plurals that never change', body: 'Some nouns look the same in the singular and the plural. Nouns ending in -s whose stress falls before the last syllable do not change: el lunes, los lunes; el paraguas, los paraguas; el análisis, los análisis. Only the article tells you the number.', examples: [
    { es: 'El lunes voy al mercado.', en: 'On Monday I go to the market.' },
    { es: 'Los lunes voy al mercado.', en: 'On Mondays I go to the market.' },
    { es: 'Tengo un paraguas en la casa.', en: 'I have an umbrella at home.' },
    { es: 'Los análisis son difíciles.', en: 'The tests are difficult.' }
  ], quiz: [
    { q: 'What is the plural of “el lunes”?', options: ['lunes', 'luness', 'luneses', 'lunis'], a: 0, why: 'Lunes does not change; only the article changes: los lunes.' },
    { q: 'Which is the plural of “el paraguas”?', options: ['los paraguas', 'las paraguas', 'paraguases', 'los paragua'], a: 0, why: 'Paraguas never changes; only the article shows the plural.' },
    { q: 'Which noun never changes in the plural?', options: ['mesa', 'lápiz', 'análisis', 'papel'], a: 2, why: 'Análisis ends in -s with stress before the last syllable, so it stays the same.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Subject Pronouns'] = [
  { id: 'subject-pronouns-1', title: 'Yo, tú, él, ella', body: 'Yo means I, tú means you (informal, one person), él means he and ella means she. Spanish speakers often drop these pronouns because the verb ending already shows who is acting. Use the pronoun when you want to stress who it is, or to avoid confusion.', examples: [
    { es: 'Yo vivo en la ciudad.', en: 'I live in the city.' },
    { es: 'Tú tienes un teléfono nuevo.', en: 'You have a new phone.' },
    { es: 'Él trabaja en el restaurante.', en: 'He works in the restaurant.' },
    { es: 'Ella cocina en la casa de la abuela.', en: 'She cooks at grandmother’s house.' }
  ], quiz: [
    { q: 'What does “yo” mean?', options: ['you', 'he', 'I', 'she'], a: 2, why: 'Yo is the first-person singular pronoun: I.' },
    { q: 'Which pronoun means “you” (informal)?', options: ['él', 'tú', 'ella', 'yo'], a: 1, why: 'Tú is the informal singular you.' },
    { q: 'Why do Spanish speakers often drop subject pronouns?', options: ['to be polite', 'because the verb ending shows the person', 'because pronouns are rude', 'because the verb has no ending'], a: 1, why: 'The verb ending already tells you who is acting, so the pronoun is often unnecessary.' }
  ] },
  { id: 'subject-pronouns-2', title: 'Usted — the formal you', body: 'Usted is the formal way to say you to one person, used with older people, strangers, and in formal settings. It takes the same verb form as él and ella. In writing it is often shortened to Ud.', examples: [
    { es: '¿Usted quiere un café?', en: 'Would you like a coffee? (formal)' },
    { es: 'Usted vive en la ciudad, ¿verdad?', en: 'You live in the city, right? (formal)' },
    { es: '¿Usted conoce el restaurante?', en: 'Do you know the restaurant? (formal)' },
    { es: 'Usted tiene razón.', en: 'You are right. (formal)' }
  ], quiz: [
    { q: 'When do you use “usted”?', options: ['with close friends', 'with children', 'in formal situations', 'only in writing'], a: 2, why: 'Usted is the polite, formal way to address someone.' },
    { q: 'Which verb form does “usted” take?', options: ['the yo form', 'the tú form', 'the él/ella form', 'the nosotros form'], a: 2, why: 'Usted uses third-person singular verb forms, like él and ella.' },
    { q: 'What is the usual abbreviation of “usted”?', options: ['Ut.', 'Ud.', 'Us.', 'Ust.'], a: 1, why: 'Usted is commonly abbreviated Ud.' }
  ] },
  { id: 'subject-pronouns-3', title: 'Nosotros and nosotras', body: 'Nosotros means we, for a group of men or a mixed group. Nosotras means we, for a group of women only. The same split applies to vosotros (you all, Spain) and ellos/ellas (they).', examples: [
    { es: 'Nosotros vivimos en el apartamento.', en: 'We live in the apartment.' },
    { es: 'Nosotras vamos al mercado.', en: 'We (women) are going to the market.' },
    { es: 'Ellos comen en el restaurante.', en: 'They (men or mixed) eat in the restaurant.' },
    { es: 'Ellas salen a las ocho.', en: 'They (women) leave at eight.' }
  ], quiz: [
    { q: 'What does “nosotras” mean?', options: ['we (men or mixed)', 'we (women only)', 'you all', 'they (women)'], a: 1, why: 'Nosotras is the feminine form of we.' },
    { q: 'Which pronoun means “they” for a group of women?', options: ['ellos', 'ellas', 'nosotras', 'vosotras'], a: 1, why: 'Ellas is the feminine plural for they.' },
    { q: 'A group of three men and two women says “we” as:', options: ['nosotras', 'ellos', 'nosotros', 'ellas'], a: 2, why: 'A mixed group uses the masculine form nosotros.' }
  ] },
  { id: 'subject-pronouns-4', title: 'Vosotros and ustedes', body: 'In Spain, vosotros means you all when talking to friends or family, and ustedes is the formal you all. In most of Latin America, ustedes is used for you all in every situation, and vosotros is not used. Ustedes takes the same verb form as ellos and ellas.', examples: [
    { es: '¿Vosotros queréis comer en el restaurante?', en: 'Do you all want to eat in the restaurant? (Spain, informal)' },
    { es: 'Ustedes viven en la ciudad, ¿no?', en: 'You all live in the city, right?' },
    { es: '¿Ustedes conocen el mercado?', en: 'Do you all know the market?' },
    { es: 'Vosotros tenéis razón.', en: 'You all are right. (Spain, informal)' }
  ], quiz: [
    { q: 'Where is “vosotros” used?', options: ['everywhere in Latin America', 'mainly in Spain', 'only in writing', 'only in Mexico'], a: 1, why: 'Vosotros is the informal plural you used in Spain.' },
    { q: 'In most of Latin America, “you all” is:', options: ['vosotros', 'tú', 'ustedes', 'ellos'], a: 2, why: 'Ustedes serves as you all in Latin America, formal or informal.' },
    { q: 'Which verb form does “ustedes” take?', options: ['the nosotros form', 'the tú form', 'the ellos/ellas form', 'the yo form'], a: 2, why: 'Ustedes uses third-person plural verb forms, like ellos.' }
  ] },
  { id: 'subject-pronouns-5', title: 'The pronoun for emphasis and contrast', body: 'Spanish drops the subject pronoun most of the time, because the verb ending already says who is acting — hablo means “I speak” on its own. So when the pronoun does appear, it means something: emphasis or contrast. Yo hablo español, pero él habla inglés puts the two speakers side by side. ¿Vienes tú o voy yo? asks which of us. Ella sí viene, yo no draws the line between her and me. Use the pronoun when you compare, correct, or insist — and leave it out the rest of the time.', examples: [
    { es: 'Yo hablo español, pero él habla inglés.', en: 'I speak Spanish, but he speaks English.' },
    { es: '¿Vienes tú o voy yo?', en: 'Are you coming, or am I going?' },
    { es: 'Ella sí viene, yo no.', en: 'She is coming, I am not.' },
    { es: 'Nosotros estudiamos, ellos juegan.', en: 'We study, they play.' }
  ], quiz: [
    { q: 'What does the pronoun “yo” add in “Yo hablo español, pero él habla inglés”?', options: ['nothing, it is always needed', 'emphasis and contrast with él', 'it changes the tense', 'it makes it formal'], a: 1, why: 'The pronoun appears to contrast yo with él.' },
    { q: 'Fill in: “¿Vienes ___ o voy yo?” (you, for contrast).', options: ['tú', 'yo', 'él', 'usted'], a: 0, why: 'Tú marks the contrast: you or me.' },
    { q: 'Which sentence uses the pronoun for emphasis?', options: ['Hablo español', 'Yo hablo español, pero él habla inglés', 'Hablas español', 'Habla español'], a: 1, why: 'Yo and él are there to contrast the two speakers.' }
  ] },
  { id: 'subject-pronouns-6', title: 'When to drop the pronoun: hablo, not yo hablo', body: 'Spanish drops the subject pronoun most of the time, because the verb ending already says who is acting. Hablo español is enough — the -o says yo. Comemos en casa is enough — the -emos says nosotros. Keep the pronoun only for emphasis or contrast: yo hablo español, pero ella habla inglés. Or to clear up él/ella/usted, which share the same verb forms.', examples: [
    { es: 'Hablo español todos los días.', en: 'I speak Spanish every day.' },
    { es: 'Comemos en casa.', en: 'We eat at home.' },
    { es: '¿Tú vienes mañana?', en: 'Are you coming tomorrow?' },
    { es: 'Ellos viven en Madrid.', en: 'They live in Madrid.' }
  ], quiz: [
    { q: 'Why can “Hablo español” drop the yo?', options: ['hablo is an infinitive', 'the -o ending already says yo', 'español is the subject', 'yo is never used'], a: 1, why: 'The -o ending marks the first person, so yo adds nothing.' },
    { q: 'Which sentence has NO subject pronoun?', options: ['Yo hablo español todos los días.', 'Hablo español todos los días.', 'Hablo yo español todos los días.', 'Yo hablo español todos los días yo.'], a: 1, why: 'Only “Hablo español todos los días” has no pronoun; the others say yo.' },
    { q: 'Which one-word verb means “we eat”?', options: ['Como', 'Comen', 'Comemos', 'Coméis'], a: 2, why: 'Comemos is the nosotros form; como is yo, comen is ellos, coméis is vosotros.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Alphabet and Syllables'] = [
  { id: 'alphabet-1', title: 'The 27 letters', body: 'The Spanish alphabet has 27 letters: the same 26 as English plus ñ. The letter ñ sounds like the ny in canyon. Most letters sound the same as in English, but a few — like j, ll, and v — are different, so learn them one by one.', examples: [
    { es: 'La ñ está en “mañana” y “niño”.', en: 'Ñ appears in “mañana” and “niño”.' },
    { es: 'La a suena igual en “casa” y “mapa”.', en: 'A sounds the same in “casa” and “mapa”.' },
    { es: 'La j suena como una h fuerte: “jamón”.', en: 'J sounds like a strong h: “jamón”.' },
    { es: 'La v suena casi como la b: “vino”.', en: 'V sounds almost like b: “vino”.' }
  ], quiz: [
    { q: 'How many letters are in the Spanish alphabet?', options: ['26', '27', '28', '25'], a: 1, why: 'Spanish has 27 letters: the English 26 plus ñ.' },
    { q: 'What does “ñ” sound like?', options: ['n', 'ny', 'ng', 'sh'], a: 1, why: 'Ñ sounds like the ny in canyon.' },
    { q: 'Which letter sounds like a strong h in Spanish?', options: ['h', 'j', 'g', 'x'], a: 1, why: 'J is pronounced like a strong English h.' }
  ] },
  { id: 'alphabet-2', title: 'The five vowel sounds', body: 'Spanish has five vowel sounds: a, e, i, o, u. Each one always sounds the same, unlike in English. A is like the a in father, e like the e in bed, i like ee in see, o like o in go, and u like oo in boot.', examples: [
    { es: 'La a de “casa” suena como la a de “father”.', en: 'The a in “casa” sounds like the a in “father”.' },
    { es: 'La e de “mesa” suena como la e de “bed”.', en: 'The e in “mesa” sounds like the e in “bed”.' },
    { es: 'La i de “sí” suena como “ee”.', en: 'The i in “sí” sounds like “ee”.' },
    { es: 'La u de “tú” suena como “oo”.', en: 'The u in “tú” sounds like “oo”.' }
  ], quiz: [
    { q: 'How many vowel sounds does Spanish have?', options: ['three', 'four', 'five', 'six'], a: 2, why: 'Spanish has five vowels: a, e, i, o, u.' },
    { q: 'What does Spanish “i” sound like?', options: ['the i in “sit”', 'the ee in “see”', 'the a in “cat”', 'the o in “hot”'], a: 1, why: 'Spanish i is a clear ee sound.' },
    { q: 'What is special about Spanish vowels?', options: ['they change with the word', 'each one always sounds the same', 'they are all silent', 'there are no vowels'], a: 1, why: 'Each Spanish vowel has one steady sound, which makes reading easy.' }
  ] },
  { id: 'alphabet-3', title: 'Breaking words into syllables', body: 'Spanish words break into syllables cleanly, usually between consonants. A single consonant between two vowels goes with the following vowel: ca-sa, me-sa. Two consonants usually split: mer-ca-do, res-tau-ran-te. Practise clapping the syllables as you read.', examples: [
    { es: 'Ca-sa tiene dos sílabas.', en: 'Ca-sa has two syllables.' },
    { es: 'Mer-ca-do tiene tres sílabas.', en: 'Mer-ca-do has three syllables.' },
    { es: 'Res-tau-ran-te tiene cuatro sílabas.', en: 'Res-tau-ran-te has four syllables.' },
    { es: 'Te-lé-fo-no tiene cuatro sílabas.', en: 'Te-lé-fo-no has four syllables.' }
  ], quiz: [
    { q: 'How many syllables are in “casa”?', options: ['one', 'two', 'three', 'four'], a: 1, why: 'Casa breaks as ca-sa: two syllables.' },
    { q: 'How does “mercado” break into syllables?', options: ['me-rca-do', 'mer-ca-do', 'merc-a-do', 'me-rcado'], a: 1, why: 'The two consonants split: mer-ca-do.' },
    { q: 'A single consonant between two vowels goes with:', options: ['the vowel before it', 'the vowel after it', 'neither vowel', 'both vowels'], a: 1, why: 'It starts the next syllable: ca-sa, not cas-a.' }
  ] },
  { id: 'alphabet-4', title: 'Stress and accents', body: 'In Spanish, the stress usually falls on the second-to-last syllable when a word ends in a vowel, n or s: casa, teléfono is an exception because it carries a written accent. Words ending in other consonants stress the last syllable: ciudad, papel. A written accent (á, é, í, ó, ú) marks the stressed syllable when the pattern breaks.', examples: [
    { es: 'CÁ-sa: el acento cae en la primera sílaba.', en: 'CÁ-sa: the stress falls on the first syllable.' },
    { es: 'Ciu-DÁD: el acento cae en la última sílaba.', en: 'Ciu-DÁD: the stress falls on the last syllable.' },
    { es: 'Te-LÉ-fo-no lleva tilde en la é.', en: 'Te-LÉ-fo-no carries an accent on the é.' },
    { es: '¿DÓN-de está el tren?', en: 'WHERE is the train?' }
  ], quiz: [
    { q: 'Where does the stress usually fall in “casa”?', options: ['on the last syllable', 'on the first syllable', 'on both syllables', 'nowhere'], a: 1, why: 'Casa ends in a vowel, so stress falls on the second-to-last syllable: ca-sa.' },
    { q: 'What does a written accent mark do?', options: ['it makes the letter silent', 'it shows which syllable is stressed', 'it changes the letter’s meaning only', 'it marks a plural'], a: 1, why: 'The accent shows the stressed syllable when it breaks the usual pattern.' },
    { q: 'Which word is stressed on the last syllable?', options: ['casa', 'mesa', 'ciudad', 'libro'], a: 2, why: 'Ciudad ends in a consonant other than n or s, so the stress falls on the last syllable.' }
  ] },
  { id: 'alphabet-5', title: 'Diphthongs and hiatus', body: 'When a strong vowel (a, e, o) meets a weak vowel (i, u) in one syllable, they glide together: bien, puerta, aire. That is a diphthong. When two strong vowels meet, they split into two syllables: ca-os, le-er. And when the weak vowel carries the stress, it takes an accent and breaks the diphthong: dí-a, rí-o, Ma-rí-a.', examples: [
    { es: 'La puerta está abierta.', en: 'The door is open.' },
    { es: 'El aire es fresco.', en: 'The air is fresh.' },
    { es: 'María vive en la ciudad.', en: 'María lives in the city.' },
    { es: 'El río es largo.', en: 'The river is long.' }
  ], quiz: [
    { q: 'In “puerta”, the vowels u-e form…', options: ['two syllables', 'one syllable (a diphthong)', 'a consonant', 'an accent'], a: 1, why: 'A weak vowel plus a strong vowel glides into one syllable.' },
    { q: 'Why does “María” have an accent on the i?', options: ['To mark the plural', 'To show the i is stressed and breaks the diphthong', 'Because it is a verb', 'It is silent'], a: 1, why: 'The accent marks the stressed weak vowel, splitting the syllables: Ma-rí-a.' },
    { q: 'Which word has two strong vowels in two syllables?', options: ['bien', 'caos', 'aire', 'puerta'], a: 1, why: 'Caos splits into ca-os because a and o are both strong vowels.' }
  ] },
  { id: 'alphabet-6', title: 'Silent letters: the h never sounds', body: 'Spanish spelling is almost exactly what you hear — with one big exception: the letter h never sounds. Hola sounds like ola, hacer like acer, hablar like ablar. The h is silent at the start of a word, and it is silent inside too: hoy, hermano, hotel. Learn to write it even though you never hear it — hola with an h, hora with an h, hacer with an h.', examples: [
    { es: 'La hache no se pronuncia.', en: 'The letter h is not pronounced.' },
    { es: 'Hablo con mi hermano.', en: 'I talk with my brother.' },
    { es: 'Hago la tarea en casa.', en: 'I do the homework at home.' },
    { es: 'Hoy es un día bonito.', en: 'Today is a beautiful day.' }
  ], quiz: [
    { q: 'Which word has a silent h?', options: ['casa', 'hola', 'mesa', 'libro'], a: 1, why: 'Hola starts with a silent h; casa, mesa and libro have no h.' },
    { q: 'Fill in: “___ablo con mi hermano.” (I talk with my brother.)', options: ['Ch', 'J', 'H', 'G'], a: 2, why: 'Hablo starts with a silent h.' },
    { q: '“La h no se pronuncia” means…', options: ['The h is very loud.', 'The h is new.', 'The h is not pronounced.', 'The h is long.'], a: 2, why: 'Pronunciar means to pronounce; no se pronuncia means it is not pronounced.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Present'] = [
  { id: 'present-1', title: 'Regular -ar verbs', body: 'To conjugate a regular -ar verb, drop the -ar and add -o, -as, -a, -amos, -áis, -an. Hablar becomes hablo, hablas, habla, hablamos, habláis, hablan. The present tense covers what happens now and what happens regularly.', examples: [
    { es: 'Yo hablo español.', en: 'I speak Spanish.' },
    { es: 'Tú hablas con la abuela.', en: 'You speak with grandmother.' },
    { es: 'Nosotros cocinamos en la casa.', en: 'We cook in the house.' },
    { es: 'Ellos trabajan en el restaurante.', en: 'They work in the restaurant.' }
  ], quiz: [
    { q: 'What is the yo form of “hablar”?', options: ['hablas', 'habla', 'hablo', 'hablan'], a: 2, why: 'The yo ending for -ar verbs is -o: hablo.' },
    { q: 'What is the nosotros form of “cocinar”?', options: ['cocino', 'cocinamos', 'cocinan', 'cocinas'], a: 1, why: 'The nosotros ending for -ar verbs is -amos: cocinamos.' },
    { q: 'What does “hablan” mean?', options: ['I speak', 'you speak', 'he speaks', 'they speak'], a: 3, why: 'The -an ending marks ellos/ellas/ustedes: they speak.' }
  ] },
  { id: 'present-2', title: 'Regular -er and -ir verbs', body: 'Regular -er and -ir verbs share most of their endings: -o, -es, -e, -emos/-imos, -éis/-ís, -en. The only difference is in the nosotros and vosotros forms. Comer becomes como, comes, come, comemos, coméis, comen; vivir becomes vivo, vives, vive, vivimos, vivís, viven.', examples: [
    { es: 'Yo como en el restaurante.', en: 'I eat in the restaurant.' },
    { es: 'Tú comes una manzana.', en: 'You eat an apple.' },
    { es: 'Nosotros vivimos en el apartamento.', en: 'We live in the apartment.' },
    { es: 'Ellas escriben un mensaje.', en: 'They (women) write a message.' }
  ], quiz: [
    { q: 'What is the tú form of “comer”?', options: ['como', 'comes', 'come', 'comen'], a: 1, why: 'The tú ending for -er verbs is -es: comes.' },
    { q: 'What is the nosotros form of “vivir”?', options: ['vivemos', 'vivo', 'vivimos', 'viven'], a: 2, why: 'The nosotros ending for -ir verbs is -imos: vivimos.' },
    { q: 'Which ending is shared by -er and -ir verbs for “ellos”?', options: ['-an', '-en', '-o', '-es'], a: 1, why: 'Both -er and -ir verbs use -en for ellos/ellas: comen, viven.' }
  ] },
  { id: 'present-3', title: 'Ser in the present', body: 'Ser is irregular: soy, eres, es, somos, sois, son. Use ser for identity, origin, traits and time — what something is. Soy de Kenia means I am from Kenya; son las tres means it is three o’clock.', examples: [
    { es: 'Yo soy estudiante.', en: 'I am a student.' },
    { es: 'Tú eres mi amigo.', en: 'You are my friend.' },
    { es: 'Ella es de Kenia.', en: 'She is from Kenya.' },
    { es: 'Son las tres de la tarde.', en: 'It is three in the afternoon.' }
  ], quiz: [
    { q: 'What is the yo form of “ser”?', options: ['eres', 'es', 'soy', 'son'], a: 2, why: 'The yo form of ser is soy.' },
    { q: 'How do you say “they are students”?', options: ['son estudiantes', 'somos estudiantes', 'eres estudiantes', 'es estudiantes'], a: 0, why: 'The ellos form of ser is son.' },
    { q: 'Which sentence uses “ser” correctly?', options: ['Estoy de Kenia', 'Soy de Kenia', 'Soy cansado', 'Soy en casa'], a: 1, why: 'Origin uses ser: soy de Kenia.' }
  ] },
  { id: 'present-4', title: 'Estar in the present', body: 'Estar is irregular: estoy, estás, está, estamos, estáis, están. Use estar for states, feelings and locations — how or where something is. Estoy cansado means I am tired; estoy en casa means I am at home.', examples: [
    { es: 'Yo estoy cansado.', en: 'I am tired.' },
    { es: 'Tú estás en el mercado.', en: 'You are at the market.' },
    { es: 'El teléfono está en la mesa.', en: 'The phone is on the table.' },
    { es: 'Nosotros estamos en el tren.', en: 'We are on the train.' }
  ], quiz: [
    { q: 'What is the yo form of “estar”?', options: ['estás', 'estoy', 'está', 'estamos'], a: 1, why: 'The yo form of estar is estoy.' },
    { q: 'Which sentence uses “estar” correctly?', options: ['Estoy estudiante', 'Estoy de Kenia', 'Estoy en casa', 'Estoy las tres'], a: 2, why: 'Location uses estar: estoy en casa.' },
    { q: 'How do you say “they are tired”?', options: ['son cansados', 'están cansados', 'estamos cansados', 'soy cansado'], a: 1, why: 'A temporary state uses estar: están cansados.' }
  ] },
  { id: 'present-5', title: 'Irregular verbs you will use daily', body: 'A small set of verbs breaks the patterns and appears everywhere: ir (voy, vas, va, vamos, vais, van), tener (tengo, tienes, tiene, tenemos, tenéis, tienen), saber (sé, sabes, sabe, sabemos, sabéis, saben), poder (puedo, puedes, puede, podemos, podéis, pueden) and querer (quiero, quieres, quiere, queremos, queréis, quieren). Learn these five by heart first.', examples: [
    { es: 'Yo voy al mercado.', en: 'I go to the market.' },
    { es: 'Tú tienes un teléfono nuevo.', en: 'You have a new phone.' },
    { es: 'Ella sabe cocinar.', en: 'She knows how to cook.' },
    { es: 'Nosotros queremos comer en el restaurante.', en: 'We want to eat in the restaurant.' }
  ], quiz: [
    { q: 'What is the yo form of “ir”?', options: ['vo', 'voy', 'vas', 'va'], a: 1, why: 'The yo form of ir is voy.' },
    { q: 'What is the yo form of “tener”?', options: ['teno', 'tienes', 'tengo', 'tiene'], a: 2, why: 'The yo form of tener is tengo.' },
    { q: 'How do you say “we want”?', options: ['queremos', 'quiero', 'quieren', 'queréis'], a: 0, why: 'The nosotros form of querer is queremos.' }
  ] },
  { id: 'present-6', title: 'Stem changes: e → ie and o → ue', body: 'Many common verbs change their stem vowel in the present — but only in the yo, tú, él and ellos forms. The nosotros and vosotros forms keep the normal stem. So pensar becomes pienso, piensas, piensa, pensamos, pensáis, piensan; poder becomes puedo, puedes, puede, podemos, podéis, pueden.', examples: [
    { es: 'Pienso que es verdad.', en: 'I think it is true.' },
    { es: '¿Puedes venir mañana?', en: 'Can you come tomorrow?' },
    { es: 'El niño duerme mucho.', en: 'The child sleeps a lot.' },
    { es: 'Ellos prefieren el café.', en: 'They prefer coffee.' }
  ], quiz: [
    { q: 'Which form of “pensar” changes e to ie?', options: ['pensamos', 'pensáis', 'pienso', 'pensar'], a: 2, why: 'The stem change happens in yo, tú, él and ellos — pienso, not pensamos.' },
    { q: 'How do you say “I sleep” with “dormir”?', options: ['dormo', 'duermo', 'durmo', 'dormio'], a: 1, why: 'Dormir changes o to ue in yo: duermo.' },
    { q: 'In which person does the stem change NOT happen?', options: ['yo', 'tú', 'nosotros', 'ellos'], a: 2, why: 'Nosotros and vosotros keep the normal stem: pensamos, podemos.' }
  ] },
  { id: 'present-7', title: 'Stem changes: e → i, and the -go verbs', body: 'A smaller group of -ir verbs changes e to i: pedir becomes pido, pides, pide, pedimos, pedís, piden; seguir and vestirse work the same way. Other verbs add a g in the yo form only: tengo, vengo, salgo, pongo, digo — but the rest of the forms are regular: tienes, vienes, sales, pones, dices.', examples: [
    { es: 'Pido un café, por favor.', en: 'I order a coffee, please.' },
    { es: 'Tengo dos hermanos.', en: 'I have two brothers.' },
    { es: 'Salgo de la casa a las ocho.', en: 'I leave the house at eight.' },
    { es: '¿Vienes a la fiesta?', en: 'Are you coming to the party?' }
  ], quiz: [
    { q: 'How do you say “I ask for” with “pedir”?', options: ['piedo', 'pido', 'pedio', 'pede'], a: 1, why: 'Pedir changes e to i in the yo form: pido.' },
    { q: 'Which verb has a -go in the yo form?', options: ['hablar', 'tener', 'comer', 'vivir'], a: 1, why: 'Tener becomes tengo in the yo form; the rest is regular.' },
    { q: 'What is the tú form of “venir”?', options: ['vengo', 'vienes', 'vengas', 'veno'], a: 1, why: 'Only the yo form takes the -go: vengo. Tú is vienes.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Present Progressive'] = [
  { id: 'present-progressive-1', title: 'Estar + gerund', body: 'The present progressive describes what is happening right now. It is built from estar plus the gerund: -ando for -ar verbs and -iendo for -er and -ir verbs. Estoy hablando means I am speaking; están comiendo means they are eating.', examples: [
    { es: 'Estoy hablando con la abuela.', en: 'I am speaking with grandmother.' },
    { es: 'Ella está cocinando en la casa.', en: 'She is cooking in the house.' },
    { es: 'Estamos comiendo en el restaurante.', en: 'We are eating in the restaurant.' },
    { es: 'Ellos están viviendo en la ciudad.', en: 'They are living in the city.' }
  ], quiz: [
    { q: 'How do you form the present progressive?', options: ['ser + infinitive', 'estar + gerund', 'ir + infinitive', 'tener + gerund'], a: 1, why: 'The progressive is estar plus the gerund (-ando / -iendo).' },
    { q: 'What is the gerund of “hablar”?', options: ['hablando', 'hablado', 'hablo', 'hablar'], a: 0, why: 'The -ar gerund ends in -ando: hablando.' },
    { q: 'What does “están comiendo” mean?', options: ['they eat', 'they ate', 'they are eating', 'they will eat'], a: 2, why: 'Estar + gerund describes an action in progress right now.' }
  ] },
  { id: 'present-progressive-2', title: 'The -ando gerund', body: 'For -ar verbs, drop the -ar and add -ando: hablar becomes hablando, cocinar becomes cocinando, trabajar becomes trabajando. The gerund never changes for person — only estar changes: estoy, estás, está, estamos, estáis, están.', examples: [
    { es: 'Yo estoy trabajando en el restaurante.', en: 'I am working in the restaurant.' },
    { es: 'Tú estás cocinando.', en: 'You are cooking.' },
    { es: 'Ella está mirando el teléfono.', en: 'She is looking at the phone.' },
    { es: 'Nosotros estamos comprando en el mercado.', en: 'We are shopping at the market.' }
  ], quiz: [
    { q: 'What is the gerund of “cocinar”?', options: ['cocinando', 'cocino', 'cocine', 'cocinar'], a: 0, why: 'Drop -ar and add -ando: cocinando.' },
    { q: 'In “estamos trabajando”, which word changes for the person?', options: ['trabajando', 'estamos', 'both', 'neither'], a: 1, why: 'Only estar conjugates; the gerund stays the same.' },
    { q: 'How do you say “I am working”?', options: ['Yo trabajo', 'Yo estoy trabajando', 'Yo trabajar', 'Yo estoy trabajo'], a: 1, why: 'Estoy + trabajando is the present progressive.' }
  ] },
  { id: 'present-progressive-3', title: 'The -iendo gerund', body: 'For -er and -ir verbs, drop the ending and add -iendo: comer becomes comiendo, vivir becomes viviendo, escribir becomes escribiendo. A few verbs change the stem vowel: dormir becomes durmiendo and pedir becomes pidiendo.', examples: [
    { es: 'Estoy comiendo una manzana.', en: 'I am eating an apple.' },
    { es: 'Ella está escribiendo un mensaje.', en: 'She is writing a message.' },
    { es: 'El niño está durmiendo en la casa.', en: 'The child is sleeping in the house.' },
    { es: 'Nosotros estamos viviendo en el apartamento.', en: 'We are living in the apartment.' }
  ], quiz: [
    { q: 'What is the gerund of “comer”?', options: ['comando', 'comiendo', 'comido', 'come'], a: 1, why: 'The -er gerund ends in -iendo: comiendo.' },
    { q: 'What is the gerund of “dormir”?', options: ['dormiendo', 'durmiendo', 'dormido', 'durmido'], a: 1, why: 'Dormir changes the stem vowel: durmiendo.' },
    { q: 'What is the gerund of “vivir”?', options: ['vivando', 'vivido', 'viviendo', 'vivo'], a: 2, why: 'The -ir gerund ends in -iendo: viviendo.' }
  ] },
  { id: 'present-progressive-4', title: 'Progressive or simple present?', body: 'Use the progressive for something happening at this very moment: estoy comiendo — I am eating (right now). Use the simple present for habits and routines: como en el restaurante todos los días — I eat in the restaurant every day. Spanish uses the progressive less often than English does.', examples: [
    { es: 'Estoy comiendo ahora.', en: 'I am eating now.' },
    { es: 'Como en el restaurante todos los días.', en: 'I eat in the restaurant every day.' },
    { es: 'Ella está hablando por teléfono.', en: 'She is talking on the phone.' },
    { es: 'Ella habla español todos los días.', en: 'She speaks Spanish every day.' }
  ], quiz: [
    { q: 'Which sentence describes something happening right now?', options: ['Como todos los días', 'Estoy comiendo ahora', 'Comí ayer', 'Voy a comer'], a: 1, why: 'Estoy comiendo describes an action in progress at this moment.' },
    { q: 'Which is the best translation of “I speak Spanish every day”?', options: ['Estoy hablando español', 'Hablo español todos los días', 'Estoy hablar español', 'Hablando español'], a: 1, why: 'A routine uses the simple present: hablo español todos los días.' },
    { q: 'Why is the progressive used less in Spanish than in English?', options: ['it does not exist', 'Spanish prefers the simple present for most actions', 'it is only for the past', 'it is rude'], a: 1, why: 'Spanish reserves the progressive for actions truly in progress right now.' }
  ] },
  { id: 'present-progressive-5', title: 'Progressive with seguir, llevar, and ir', body: 'Estar + gerund is not the only progressive. Seguir + gerund means “keep doing”: sigo estudiando — I keep studying. Llevar + time + gerund means “have been doing for…”: llevo dos horas esperando — I have been waiting for the train for two hours. Ir + gerund means “gradually”: voy aprendiendo poco a poco — I am learning little by little. The gerund stays the same; only the helper verb changes the meaning.', examples: [
    { es: 'Sigo estudiando español cada día.', en: 'I keep studying Spanish every day.' },
    { es: 'Llevo dos horas esperando el tren.', en: 'I have been waiting for the train for two hours.' },
    { es: 'Voy aprendiendo poco a poco.', en: 'I am learning little by little.' },
    { es: 'Siguen trabajando en el jardín.', en: 'They keep working in the garden.' }
  ], quiz: [
    { q: 'What does “sigo estudiando” mean?', options: ['I studied', 'I keep studying', 'I will study', 'I studied yesterday'], a: 1, why: 'Seguir + gerund means keep doing.' },
    { q: 'Fill in: “Llevo dos horas ___ el tren” (waiting).', options: ['espero', 'esperar', 'esperando', 'esperado'], a: 2, why: 'Llevar + time takes the gerund: esperando.' },
    { q: 'Which helper verb means “gradually” with the gerund?', options: ['estar', 'seguir', 'llevar', 'ir'], a: 3, why: 'Ir + gerund is gradual: voy aprendiendo poco a poco.' }
  ] },
  { id: 'present-progressive-6', title: 'Asking what someone is doing: ¿Qué estás haciendo?', body: 'Questions about right now use the progressive: ¿Qué estás haciendo? means What are you doing? The answer stays in the progressive: Estoy cocinando means I am cooking. The word order is the same as a statement — only the question marks and the voice change: ¿Estás trabajando ahora? Estar + gerund also pairs with time words that pin the moment: ahora mismo, en este momento — Estoy estudiando ahora mismo. Use the progressive in the question when you want to know what is happening at this exact moment, not what someone usually does.', examples: [
    { es: '¿Qué estás haciendo ahora?', en: 'What are you doing now?' },
    { es: 'Estoy cocinando la cena.', en: 'I am cooking dinner.' },
    { es: '¿Estás trabajando en este momento?', en: 'Are you working right now?' },
    { es: 'Estamos estudiando ahora mismo.', en: 'We are studying right now.' }
  ], quiz: [
    { q: '“¿Qué estás haciendo?” means…', options: ['What do you usually do?', 'What are you doing?', 'What did you do?', 'What will you do?'], a: 1, why: 'Estás haciendo is the present progressive — what you are doing right now, not usually or in the past.' },
    { q: 'Fill in: “Estoy ___ la cena.” (I am cooking dinner.)', options: ['cocino', 'cocinar', 'cocinando', 'cociné'], a: 2, why: 'After estar, the verb takes the gerund: cocinando.' },
    { q: 'Which question asks what is happening right now?', options: ['¿Qué haces todos los días?', '¿Qué hiciste ayer?', '¿Qué estás haciendo ahora?', '¿Qué vas a hacer mañana?'], a: 2, why: 'Only “estás haciendo ahora” is the present progressive with ahora — happening right now.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Direct Object Pronouns'] = [
  { id: 'direct-object-1', title: 'Me, te, lo, la', body: 'A direct object pronoun stands in for the thing or person receiving the action. Me means me, te means you, lo means him or it (masculine), and la means her or it (feminine). The pronoun usually goes before the conjugated verb.', examples: [
    { es: 'Lo veo todos los días.', en: 'I see him/it every day.' },
    { es: 'La compro en el mercado.', en: 'I buy it (feminine) at the market.' },
    { es: '¿Me ves?', en: 'Do you see me?' },
    { es: 'Te quiero.', en: 'I love you.' }
  ], quiz: [
    { q: 'What does “lo” replace?', options: ['a feminine noun', 'a masculine noun', 'a place', 'a time'], a: 1, why: 'Lo replaces a masculine singular direct object.' },
    { q: 'Where does the direct object pronoun usually go?', options: ['after the verb', 'before the conjugated verb', 'at the end of the sentence', 'before the subject'], a: 1, why: 'Object pronouns normally go before the conjugated verb.' },
    { q: 'How do you say “I see it” (about el libro)?', options: ['La veo', 'Lo veo', 'Me veo', 'Te veo'], a: 1, why: 'Libro is masculine, so the pronoun is lo.' }
  ] },
  { id: 'direct-object-2', title: 'Nos, os, los, las', body: 'The plural direct object pronouns are nos (us), os (you all, Spain), los (them, masculine or mixed) and las (them, feminine). Los libros becomes los veo — I see them. Las casas becomes las veo — I see them.', examples: [
    { es: 'Los veo en el restaurante.', en: 'I see them (masculine) in the restaurant.' },
    { es: 'Las compro en el mercado.', en: 'I buy them (feminine) at the market.' },
    { es: 'Nos ves en el tren.', en: 'You see us on the train.' },
    { es: '¿Los tienes?', en: 'Do you have them?' }
  ], quiz: [
    { q: 'What does “las” replace?', options: ['masculine plural nouns', 'feminine plural nouns', 'singular nouns', 'places'], a: 1, why: 'Las replaces feminine plural direct objects.' },
    { q: 'How do you say “I see them” (about los libros)?', options: ['La veo', 'Las veo', 'Los veo', 'Lo veo'], a: 2, why: 'Libros is masculine plural, so the pronoun is los.' },
    { q: 'What does “nos” mean as a direct object?', options: ['you', 'them', 'us', 'him'], a: 2, why: 'Nos is the first-person plural direct object pronoun: us.' }
  ] },
  { id: 'direct-object-3', title: 'Lo and la with things', body: 'When the direct object is a thing, lo and la must match its gender: el libro becomes lo, la casa becomes la. First decide the gender of the noun, then choose the pronoun. The pronoun replaces the whole noun phrase, including its article.', examples: [
    { es: '¿El teléfono? Lo tengo aquí.', en: 'The phone? I have it here.' },
    { es: '¿La manzana? La como ahora.', en: 'The apple? I eat it now.' },
    { es: '¿El tren? Lo veo en la estación.', en: 'The train? I see it at the station.' },
    { es: '¿La casa? La conozco bien.', en: 'The house? I know it well.' }
  ], quiz: [
    { q: 'How do you say “I have it” (about el teléfono)?', options: ['La tengo', 'Lo tengo', 'Me tengo', 'Te tengo'], a: 1, why: 'Teléfono is masculine, so the pronoun is lo.' },
    { q: 'How do you say “I eat it” (about la manzana)?', options: ['Lo como', 'La como', 'Me como', 'Te como'], a: 1, why: 'Manzana is feminine, so the pronoun is la.' },
    { q: 'What does the pronoun replace?', options: ['only the article', 'the whole noun phrase', 'only the adjective', 'the verb'], a: 1, why: 'The pronoun stands in for the entire noun phrase, article included.' }
  ] },
  { id: 'direct-object-4', title: 'Pronouns with infinitives and gerunds', body: 'With an infinitive or a gerund, the pronoun can attach to the end: quiero verlo (I want to see it) or estoy viéndolo (I am seeing it). It can also go before the conjugated verb: lo quiero ver, lo estoy viendo. Both are correct — pick one and stay consistent.', examples: [
    { es: 'Quiero verlo ahora.', en: 'I want to see it now.' },
    { es: 'Lo quiero ver ahora.', en: 'I want to see it now.' },
    { es: 'Estoy comprándola en el mercado.', en: 'I am buying it (feminine) at the market.' },
    { es: 'La estoy comprando en el mercado.', en: 'I am buying it (feminine) at the market.' }
  ], quiz: [
    { q: 'Which is a correct way to say “I want to see it”?', options: ['Quiero lo ver', 'Quiero verlo', 'Lo quiero verlo', 'Verlo quiero'], a: 1, why: 'The pronoun can attach to the infinitive: verlo.' },
    { q: 'Which is also correct for “I want to see it”?', options: ['Lo quiero ver', 'Quiero lo ver', 'Ver lo quiero', 'Quiero ver lo'], a: 0, why: 'The pronoun can also go before the conjugated verb: lo quiero ver.' },
    { q: 'In “estoy comprándola”, where is the pronoun?', options: ['before estar', 'attached to the gerund', 'after the subject', 'it is missing'], a: 1, why: 'With a gerund the pronoun attaches to the end: comprándola.' }
  ] },
  { id: 'direct-object-5', title: 'Lo for a whole idea', body: 'Lo can stand for a whole idea or a whole sentence, not just a thing. Lo sé means I know it — the whole thing you just said; lo creo means I believe it. It is always lo, never la, because an idea has no gender. You will hear lo siento (I’m sorry) and no lo entiendo (I don’t understand) all the time.', examples: [
    { es: 'Lo sé, es verdad.', en: 'I know (it), it is true.' },
    { es: 'Lo siento mucho.', en: 'I am very sorry.' },
    { es: 'No lo entiendo.', en: 'I don’t understand (it).' },
    { es: '¿Lo crees? Sí, lo creo.', en: 'Do you believe it? Yes, I believe it.' }
  ], quiz: [
    { q: 'What does “lo” refer to in “Lo sé”?', options: ['a masculine noun', 'a whole idea or statement', 'a feminine noun', 'a place'], a: 1, why: 'Lo stands for the whole idea just mentioned.' },
    { q: 'Why is it always “lo” for ideas, never “la”?', options: ['Ideas are masculine', 'Ideas have no gender, so the neutral lo is used', 'It is a mistake', 'La is for verbs'], a: 1, why: 'An idea has no gender, so Spanish uses the neutral lo.' },
    { q: 'What does “Lo siento” mean?', options: ['I am very sorry', 'I hear it', 'I sit down', 'I see it'], a: 0, why: 'Lo siento is the set phrase for “I’m sorry”.' }
  ] },
  { id: 'direct-object-6', title: 'Lo and la with people: lo conozco, la veo', body: 'Lo and la also stand for people, not just things. Lo veo means I see him; la veo means I see her. Lo conozco means I know him; la conozco means I know her. The pronoun goes before the verb, as always: lo llamo todos los días means I call him every day. In Spain you will also hear le for a man — le veo — but lo is the standard form, and la is always used for a woman.', examples: [
    { es: 'Lo conozco muy bien.', en: 'I know him very well.' },
    { es: 'La veo todos los días.', en: 'I see her every day.' },
    { es: 'Lo llamo por teléfono.', en: 'I call him on the phone.' },
    { es: 'La ayudo con la tarea.', en: 'I help her with the homework.' }
  ], quiz: [
    { q: '“Lo conozco muy bien” — lo is a man — means…', options: ['I know it very well.', 'I know him very well.', 'I know her very well.', 'I know them very well.'], a: 1, why: 'Lo is the masculine direct object pronoun: lo conozco — I know him. La would be her, los would be them.' },
    { q: 'Fill in: “___ veo todos los días.” (I see her every day.)', options: ['Lo', 'Le', 'La', 'Los'], a: 2, why: 'La stands for a feminine person: la veo — I see her. Lo would be him.' },
    { q: 'Which sentence means “I help her with the homework”?', options: ['La ayudo con la tarea.', 'Lo ayudo con la tarea.', 'Las ayudo con la tarea.', 'Los ayudo con la tarea.'], a: 0, why: 'La ayudo is the direct object for her; lo would be him, las and los would be them.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Indirect Object Pronouns'] = [
  { id: 'indirect-object-1', title: 'Me, te, le', body: 'An indirect object pronoun shows who something is done for or given to. Me means to/for me, te means to/for you, and le means to/for him, her, or you (formal). Le escribo means I write to him — or to her, or to you formally; context tells you which.', examples: [
    { es: 'Le escribo un mensaje.', en: 'I write him/her a message.' },
    { es: 'Me das el libro, por favor.', en: 'You give me the book, please.' },
    { es: 'Te digo la verdad.', en: 'I tell you the truth.' },
    { es: 'Le doy el teléfono a la abuela.', en: 'I give the phone to grandmother.' }
  ], quiz: [
    { q: 'What does “le” mean?', options: ['to me', 'to you (informal)', 'to him/her/you (formal)', 'to us'], a: 2, why: 'Le is the third-person singular indirect object pronoun.' },
    { q: 'In “me das el libro”, who receives the book?', options: ['you', 'him', 'me', 'her'], a: 2, why: 'Me marks the receiver: you give the book to me.' },
    { q: 'How do you say “I write to him”?', options: ['Lo escribo', 'Le escribo', 'Me escribo', 'Te escribo'], a: 1, why: 'Writing to someone uses the indirect object le.' }
  ] },
  { id: 'indirect-object-2', title: 'Nos, os, les', body: 'The plural indirect object pronouns are nos (to/for us), os (to/for you all, Spain) and les (to/for them, or to/for you all formally). Les doy el libro means I give the book to them. Like le, les needs context or a clarifying phrase to say exactly who.', examples: [
    { es: 'Les doy las manzanas a los niños.', en: 'I give the apples to the children.' },
    { es: 'Nos escriben todos los días.', en: 'They write to us every day.' },
    { es: 'Les digo la verdad a mis amigos.', en: 'I tell my friends the truth.' },
    { es: '¿Os doy el teléfono?', en: 'Shall I give you all the phone? (Spain)' }
  ], quiz: [
    { q: 'What does “les” mean?', options: ['to me', 'to us', 'to them', 'to you (informal singular)'], a: 2, why: 'Les is the third-person plural indirect object pronoun.' },
    { q: 'How do you say “they write to us”?', options: ['Les escriben', 'Nos escriben', 'Os escriben', 'Me escriben'], a: 1, why: 'Us as the receiver is nos: nos escriben.' },
    { q: 'In “les doy las manzanas”, who gets the apples?', options: ['me', 'you', 'them', 'us'], a: 2, why: 'Les marks the receivers: them.' }
  ] },
  { id: 'indirect-object-3', title: 'Giving and telling', body: 'Verbs of giving and telling almost always take an indirect object: dar (to give), decir (to tell), escribir (to write), dar and poner in phrases like poner la mesa. The pattern is: pronoun + verb + direct object. Te doy el libro — I give you the book.', examples: [
    { es: 'Te doy el libro.', en: 'I give you the book.' },
    { es: 'Le digo la verdad a mi amigo.', en: 'I tell my friend the truth.' },
    { es: 'Me escribe un mensaje todos los días.', en: 'He writes me a message every day.' },
    { es: 'Le pongo la mesa a la abuela.', en: 'I set the table for grandmother.' }
  ], quiz: [
    { q: 'Which verb of giving takes an indirect object?', options: ['ver', 'dar', 'comer', 'vivir'], a: 1, why: 'Dar (to give) gives something to someone, so it takes an indirect object.' },
    { q: 'In “te doy el libro”, what is “el libro”?', options: ['the indirect object', 'the direct object', 'the subject', 'the verb'], a: 1, why: 'El libro is the thing given, so it is the direct object; te is the receiver.' },
    { q: 'How do you say “I tell my friend the truth”?', options: ['Lo digo la verdad', 'Le digo la verdad', 'Me digo la verdad', 'Te digo la verdad'], a: 1, why: 'Telling someone uses the indirect object le.' }
  ] },
  { id: 'indirect-object-4', title: 'Clarifying with a + person', body: 'Le and les are ambiguous — le can mean to him, to her, or to you formally. When it matters, add a + the person after the verb: le doy el libro a María. The pronoun stays, and the phrase a María makes it clear.', examples: [
    { es: 'Le doy el libro a María.', en: 'I give the book to María.' },
    { es: 'Les escribo a mis amigos.', en: 'I write to my friends.' },
    { es: 'Le digo la verdad a usted.', en: 'I tell you (formal) the truth.' },
    { es: 'Le doy el teléfono a la abuela.', en: 'I give the phone to grandmother.' }
  ], quiz: [
    { q: 'Why add “a María” in “le doy el libro a María”?', options: ['to make it plural', 'to clarify who “le” refers to', 'to change the tense', 'to make it a question'], a: 1, why: 'Le alone is ambiguous, so a María names the receiver.' },
    { q: 'Which sentence is clear about the receiver?', options: ['Le doy el libro', 'Le doy el libro a María', 'Doy el libro', 'Lo doy'], a: 1, why: 'The phrase a María names exactly who receives the book.' },
    { q: 'In “les escribo a mis amigos”, what does “a mis amigos” do?', options: ['it is the direct object', 'it clarifies who “les” is', 'it changes the verb', 'it is the subject'], a: 1, why: 'The a-phrase spells out who les refers to.' }
  ] },
  { id: 'indirect-object-5', title: 'Attached to commands: dime, cuéntame', body: 'With an affirmative command, the pronoun attaches to the end of the verb: dime (tell me), cuéntame (tell me), dale (give him/her), háblame (talk to me). If the command is long, you may need a written accent to keep the stress in the right place: cuéntame, not cuentame. Negative commands keep the pronoun in front: no me digas.', examples: [
    { es: 'Dime la verdad.', en: 'Tell me the truth.' },
    { es: 'Cuéntame todo.', en: 'Tell me everything.' },
    { es: 'Dale el libro a María.', en: 'Give the book to María.' },
    { es: 'Háblame más despacio, por favor.', en: 'Talk to me more slowly, please.' }
  ], quiz: [
    { q: 'How do you say “tell me” as a command?', options: ['me dice', 'dime', 'me digo', 'di me'], a: 1, why: 'The pronoun attaches to the affirmative command: dime.' },
    { q: 'Why does “cuéntame” have a written accent?', options: ['It is a question', 'To keep the stress on the same syllable after adding the pronoun', 'It is plural', 'It is the past tense'], a: 1, why: 'Adding the pronoun moves the stress, so the accent keeps it in place.' },
    { q: 'Where does the pronoun go in a negative command?', options: ['attached to the end', 'in front of the verb', 'after the verb', 'at the start of the sentence'], a: 1, why: 'Negative commands keep the pronoun before the verb: no me digas.' }
  ] },
  { id: 'indirect-object-6', title: 'Me, te, le with gustar-type verbs: me gusta, me duele', body: 'With verbs like gustar, the person is the indirect object, not the subject. Me gusta el libro means the book pleases me — el libro is the subject, and me is the indirect object. So the pronoun changes with the person, not the thing: me gusta, te gusta, le gusta, nos gusta, les gusta. The same pattern works for doler (me duele la cabeza — my head hurts), encantar (me encanta la música) and interesar (me interesa el arte). The verb agrees with the thing, singular or plural: me gusta el libro, me gustan los libros.', examples: [
    { es: 'Me gusta el café.', en: 'I like coffee.' },
    { es: 'Me gustan los libros.', en: 'I like books.' },
    { es: 'Te duele la cabeza.', en: 'Your head hurts.' },
    { es: 'Nos encanta la música.', en: 'We love the music.' }
  ], quiz: [
    { q: 'In “Me gusta el libro”, who is the subject?', options: ['yo (me)', 'el libro', 'gusta', 'nadie'], a: 1, why: 'El libro is the subject — the book pleases me. Me is the indirect object, not the subject.' },
    { q: 'Fill in: “Me ___ los libros.” (I like books.)', options: ['gusta', 'gustan', 'gusto', 'gustas'], a: 1, why: 'The verb agrees with the thing: los libros is plural, so gustan. Gusta would go with a singular thing.' },
    { q: 'Which sentence uses an indirect object pronoun with doler?', options: ['Me duele la cabeza.', 'Yo duelo la cabeza.', 'La cabeza duele a mí.', 'Duele mi cabeza.'], a: 0, why: 'Me duele la cabeza is the pattern: the indirect object me plus duele. Doler never takes a subject yo.' }
  ] }
];

ANF_GRAMMAR_LESSONS['Asking Questions'] = [
  { id: 'asking-questions-1', title: 'Qué, quién, cuál', body: 'Qué means what, quién means who, and cuál means which or what (when choosing). Quién changes to quiénes in the plural. Use cuál when you are picking from options, and qué when you are asking for a definition or explanation.', examples: [
    { es: '¿Qué es esto?', en: 'What is this?' },
    { es: '¿Quién es ella?', en: 'Who is she?' },
    { es: '¿Cuál es tu teléfono?', en: 'Which is your phone?' },
    { es: '¿Quiénes son ellos?', en: 'Who are they?' }
  ], quiz: [
    { q: 'What does “qué” mean?', options: ['who', 'where', 'what', 'when'], a: 2, why: 'Qué asks what something is.' },
    { q: 'How do you ask “who are they?”', options: ['¿Qué son ellos?', '¿Quiénes son ellos?', '¿Cuál son ellos?', '¿Dónde son ellos?'], a: 1, why: 'Quién becomes quiénes in the plural.' },
    { q: 'When do you use “cuál” instead of “qué”?', options: ['to ask for a definition', 'to pick from options', 'to ask about a person', 'to ask about time'], a: 1, why: 'Cuál asks which one, choosing from options.' }
  ] },
  { id: 'asking-questions-2', title: 'Dónde, cuándo, cómo', body: 'Dónde means where, cuándo means when, and cómo means how. All question words carry a written accent. You can also ask dónde with a preposition: ¿de dónde eres? means where are you from.', examples: [
    { es: '¿Dónde está el restaurante?', en: 'Where is the restaurant?' },
    { es: '¿Cuándo sale el tren?', en: 'When does the train leave?' },
    { es: '¿Cómo estás?', en: 'How are you?' },
    { es: '¿De dónde eres?', en: 'Where are you from?' }
  ], quiz: [
    { q: 'What does “dónde” mean?', options: ['when', 'how', 'where', 'why'], a: 2, why: 'Dónde asks about place.' },
    { q: 'How do you ask “when does the train leave?”', options: ['¿Dónde sale el tren?', '¿Cuándo sale el tren?', '¿Cómo sale el tren?', '¿Por qué sale el tren?'], a: 1, why: 'Cuándo asks about time.' },
    { q: 'What does “¿de dónde eres?” mean?', options: ['where do you live?', 'where are you from?', 'where are you going?', 'where is it?'], a: 1, why: 'De dónde asks about origin.' }
  ] },
  { id: 'asking-questions-3', title: 'Por qué, cuánto, cuántos', body: 'Por qué means why, and the answer usually starts with porque (because). Cuánto means how much and cuántos/cuántas means how many — cuánto agrees in gender and number with the noun it asks about.', examples: [
    { es: '¿Por qué vas al mercado?', en: 'Why are you going to the market?' },
    { es: 'Porque quiero comprar manzanas.', en: 'Because I want to buy apples.' },
    { es: '¿Cuánto cuesta el libro?', en: 'How much does the book cost?' },
    { es: '¿Cuántas manzanas quieres?', en: 'How many apples do you want?' }
  ], quiz: [
    { q: 'What does “por qué” mean?', options: ['because', 'why', 'how', 'when'], a: 1, why: 'Por qué asks why; porque answers because.' },
    { q: 'How do you ask “how many apples” (manzanas)?', options: ['¿Cuánto manzanas?', '¿Cuántas manzanas?', '¿Cuántos manzanas?', '¿Cuánta manzanas?'], a: 1, why: 'Manzanas is feminine plural, so it takes cuántas.' },
    { q: 'What is the usual answer word to “¿por qué?”', options: ['por qué', 'porque', 'cuánto', 'cómo'], a: 1, why: 'Porque (one word) means because.' }
  ] },
  { id: 'asking-questions-4', title: 'Yes/no questions', body: 'A statement becomes a yes/no question just by raising your voice at the end and adding question marks: ¿Vienes tú? You can also swap the order, putting the verb before the subject: ¿Vienes al restaurante? For a softer question, add ¿verdad? or ¿no? at the end.', examples: [
    { es: '¿Vienes al restaurante?', en: 'Are you coming to the restaurant?' },
    { es: '¿Tienes el teléfono?', en: 'Do you have the phone?' },
    { es: 'Vives en la ciudad, ¿verdad?', en: 'You live in the city, right?' },
    { es: '¿Quieres comer ahora, o no?', en: 'Do you want to eat now, or not?' }
  ], quiz: [
    { q: 'How do you turn “tienes el teléfono” into a question?', options: ['add “no” at the start', 'raise your voice and add question marks', 'change the verb ending', 'add “por qué”'], a: 1, why: 'Intonation and question marks turn a statement into a yes/no question.' },
    { q: 'What does “¿verdad?” at the end of a sentence mean?', options: ['really?', 'right?', 'why?', 'when?'], a: 1, why: '¿Verdad? asks for confirmation: right?' },
    { q: 'Which is a correct yes/no question?', options: ['¿Vienes al restaurante?', '¿Por qué vienes?', '¿Dónde vienes?', '¿Cuándo vienes?'], a: 0, why: '¿Vienes al restaurante? can be answered yes or no.' }
  ] },
  { id: 'asking-questions-5', title: 'Cuál or qué: choosing the right word', body: 'Cuál and qué both translate as “what” or “which”, but they do different jobs. Use cuál when you choose from a set: ¿cuál es tu color favorito? — which one is your favourite? Use qué before a noun: ¿qué libro quieres leer? — which book do you want to read? And use qué before ser to ask what something is: ¿qué es una paella? — what is a paella? If you can point at the options, use cuál; if you name the thing, use qué.', examples: [
    { es: '¿Cuál es tu color favorito?', en: 'What is your favourite colour?' },
    { es: '¿Qué libro quieres leer?', en: 'Which book do you want to read?' },
    { es: '¿Qué es una paella?', en: 'What is a paella?' },
    { es: '¿Cuál de los dos prefieres?', en: 'Which of the two do you prefer?' }
  ], quiz: [
    { q: 'Which asks “What is your favourite colour?”?', options: ['¿Qué es tu color favorito?', '¿Cuál es tu color favorito?', '¿Cuándo es tu color favorito?', '¿Dónde es tu color favorito?'], a: 1, why: 'Cuál chooses from a set: cuál es tu color favorito.' },
    { q: 'Fill in: “¿___ libro quieres leer?” (which book).', options: ['Cuál', 'Qué', 'Quién', 'Cuánto'], a: 1, why: 'Qué goes before the noun: qué libro.' },
    { q: 'How do you ask what something is?', options: ['¿Cuál es una paella?', '¿Qué es una paella?', '¿Quién es una paella?', '¿Cuándo es una paella?'], a: 1, why: 'Qué before ser asks for a definition: qué es una paella.' }
  ] },
  { id: 'asking-questions-6', title: 'Questions with prepositions: ¿Con quién? ¿De dónde?', body: 'In Spanish, the preposition comes before the question word — never at the end. ¿Con quién vas? means who are you going with; ¿De dónde eres? means where are you from; ¿Para qué es esto? means what is this for. The preposition and the question word travel together: a dónde (to where), en qué (in what / on which), por qué (why). English puts the preposition at the end — who are you going with — but Spanish keeps it in front: ¿Con quién vas?', examples: [
    { es: '¿Con quién vas al cine?', en: 'Who are you going to the cinema with?' },
    { es: '¿De dónde eres?', en: 'Where are you from?' },
    { es: '¿Para qué es esto?', en: 'What is this for?' },
    { es: '¿En qué mes es tu cumpleaños?', en: 'In which month is your birthday?' }
  ], quiz: [
    { q: '“¿Con quién vas al cine?” means…', options: ['Who goes to the cinema?', 'Who are you going to the cinema with?', 'When do you go to the cinema?', 'Where is the cinema?'], a: 1, why: 'Con quién means with whom: who are you going with. Quién alone would be who.' },
    { q: 'Fill in: “¿___ dónde eres?” (Where are you from?)', options: ['Con', 'A', 'De', 'En'], a: 2, why: 'De dónde means from where: where are you from. Con would be with, a would be to, en would be in.' },
    { q: 'Which question is correct in Spanish?', options: ['¿Quién vas con?', '¿Con quién vas?', '¿Quién con vas?', '¿Con vas quién?'], a: 1, why: 'The preposition comes before the question word: con quién. The other orders are wrong.' }
  ] }
];
