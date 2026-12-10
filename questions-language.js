
'use strict';

// QUIZ MASTER - Traducciones de preguntas y respuestas.
// No modifica app.js, los puntos ni las respuestas correctas.

(() => {
  const QUESTIONS = {
    ca: {
      "¿Qué lenguaje se ejecuta directamente en el navegador?": "Quin llenguatge s'executa directament al navegador?",
      "¿Qué etiqueta crea un enlace en HTML?": "Quina etiqueta crea un enllaç en HTML?",
      "¿Qué propiedad CSS cambia el color del texto?": "Quina propietat CSS canvia el color del text?",
      "¿Qué operador compara valor y tipo en JavaScript?": "Quin operador compara el valor i el tipus en JavaScript?",
      "¿Qué estructura repite instrucciones mientras se cumple una condición?": "Quina estructura repeteix instruccions mentre es compleix una condició?",
      "¿Qué método añade un elemento al final de un array?": "Quin mètode afegeix un element al final d'un array?",
      "¿Qué palabra declara una constante en JavaScript?": "Quina paraula declara una constant en JavaScript?",
      "¿Cuál es la extensión habitual de una hoja de estilos?": "Quina és l'extensió habitual d'un full d'estils?",
      "¿Qué significa DOM?": "Què significa DOM?",
      "¿Qué valor booleano representa lo contrario de true?": "Quin valor booleà representa el contrari de true?",
      "¿Qué significa HTML?": "Què significa HTML?",
      "¿Qué tipo de lenguaje es Python?": "Quin tipus de llenguatge és Python?",
      "¿Qué símbolo se utiliza para comentarios de una línea en Python?": "Quin símbol s'utilitza per als comentaris d'una línia en Python?",
      "¿Qué significa CSS?": "Què significa CSS?",
      "¿Qué es una variable?": "Què és una variable?",
      "¿Qué función se utiliza para mostrar texto en Python?": "Quina funció s'utilitza per mostrar text en Python?",
      "¿Qué significa CPU?": "Què significa CPU?",
      "¿Qué es un bucle?": "Què és un bucle?",
      "¿Qué lenguaje se utiliza principalmente para añadir interactividad a páginas web?": "Quin llenguatge s'utilitza principalment per afegir interactivitat a pàgines web?",
      "¿Qué significa IDE?": "Què significa IDE?",
      "¿Qué operador se utiliza para comparar igualdad en Python?": "Quin operador s'utilitza per comparar la igualtat en Python?",
      "¿Qué es un algoritmo?": "Què és un algorisme?",
      "¿Qué lenguaje se utiliza habitualmente para gestionar bases de datos?": "Quin llenguatge s'utilitza habitualment per gestionar bases de dades?",
      "¿Qué significa bug en programación?": "Què significa bug en programació?",
      "¿Qué extensión suelen tener los archivos de Python?": "Quina extensió solen tenir els fitxers de Python?",
      "¿Qué es una función?": "Què és una funció?",
      "¿Qué es JavaScript?": "Què és JavaScript?",
      "¿Qué hace una sentencia IF?": "Què fa una sentència IF?",
      "¿Qué es Git?": "Què és Git?",
      "¿Qué significa RAM?": "Què significa RAM?",
      "¿Qué es un array?": "Què és un array?",
      "¿Qué lenguaje creó Microsoft para desarrollo de aplicaciones y otros proyectos?": "Quin llenguatge va crear Microsoft per desenvolupar aplicacions i altres projectes?",
      "¿Qué hace el operador % en Python?": "Què fa l'operador % en Python?",
      "¿Qué es el código fuente?": "Què és el codi font?",
      "¿Qué significa API?": "Què significa API?",
      "¿Qué es un lenguaje de programación compilado?": "Què és un llenguatge de programació compilat?",
      "¿Qué devuelve normalmente len() en Python?": "Què retorna normalment len() en Python?",
      "¿Qué es un booleano?": "Què és un booleà?",
      "¿Qué significa JSON?": "Què significa JSON?",
      "¿Qué es el backend de una aplicación?": "Què és el backend d'una aplicació?",
      "¿Qué compañía creó la consola Game Boy?": "Quina empresa va crear la consola Game Boy?",
      "¿Cómo se llama el protagonista de The Legend of Zelda?": "Com es diu el protagonista de The Legend of Zelda?",
      "¿Qué objeto se usa para capturar criaturas en Pokémon?": "Quin objecte s'utilitza per capturar criatures a Pokémon?",
      "¿En qué juego aparecen los Creepers?": "En quin joc apareixen els Creepers?",
      "¿Qué personaje es conocido por recoger anillos dorados?": "Quin personatge és conegut per recollir anells daurats?",
      "¿Qué género se centra en mejorar recursos automáticamente?": "Quin gènere se centra a millorar recursos automàticament?",
      "¿Cuál de estos es un motor de videojuegos?": "Quin d'aquests és un motor de videojocs?",
      "¿Qué significa NPC?": "Què significa NPC?",
      "¿Qué consola pertenece a Sony?": "Quina consola pertany a Sony?",
      "¿Qué personaje protagoniza la saga God of War?": "Quin personatge protagonitza la saga God of War?",
      "¿En qué año salió Minecraft oficialmente?": "En quin any va sortir Minecraft oficialment?",
      "¿Qué empresa creó PlayStation?": "Quina empresa va crear PlayStation?",
      "¿Cómo se llama el hermano de Mario?": "Com es diu el germà de Mario?",
      "¿En qué juego aparece el personaje Kratos?": "En quin joc apareix el personatge Kratos?",
      "¿Cuál es el objetivo principal de Fortnite Battle Royale?": "Quin és l'objectiu principal de Fortnite Battle Royale?",
      "¿Qué compañía desarrolló Pokémon?": "Quina empresa va desenvolupar Pokémon?",
      "¿Cómo se llama la ciudad principal de Grand Theft Auto V?": "Com es diu la ciutat principal de Grand Theft Auto V?",
      "¿Qué personaje es conocido por decir «It's-a me!»?": "Quin personatge és conegut per dir «It's-a me!»?",
      "¿Qué género es Counter-Strike 2?": "De quin gènere és Counter-Strike 2?",
      "¿Cómo se llama el protagonista de Red Dead Redemption 2?": "Com es diu el protagonista de Red Dead Redemption 2?",
      "¿Qué compañía desarrolló League of Legends?": "Quina empresa va desenvolupar League of Legends?",
      "¿Cuál es la moneda de Fortnite?": "Quina és la moneda de Fortnite?",
      "¿Qué personaje de videojuegos es un erizo azul?": "Quin personatge de videojocs és un eriçó blau?",
      "¿En qué saga aparece el personaje Master Chief?": "En quina saga apareix el personatge Master Chief?",
      "¿Qué estudio creó The Witcher 3?": "Quin estudi va crear The Witcher 3?",
      "¿Qué juego tiene como protagonista a Steve por defecto?": "Quin joc té Steve com a protagonista per defecte?",
      "¿Qué significa FPS cuando hablamos de un género de videojuegos?": "Què significa FPS quan parlem d'un gènere de videojocs?",
      "¿En qué videojuego aparece la isla de Tsushima?": "En quin videojoc apareix l'illa de Tsushima?",
      "¿Qué empresa creó la saga Halo originalmente?": "Quina empresa va crear originalment la saga Halo?",
      "¿Cómo se llama el protagonista jugable de Hollow Knight?": "Com es diu el protagonista jugable de Hollow Knight?",
      "¿Qué juego está ambientado en el mundo de Teyvat?": "Quin joc està ambientat al món de Teyvat?",
      "¿Qué tipo de juego es Rocket League?": "Quin tipus de joc és Rocket League?",
      "¿En qué saga aparece el personaje Lara Croft?": "En quina saga apareix el personatge Lara Croft?",
      "¿Qué juego desarrolló FromSoftware y ganó mucha popularidad en 2022?": "Quin joc va desenvolupar FromSoftware i va guanyar molta popularitat el 2022?",
      "¿Cómo se llama el villano principal de la saga Super Mario?": "Com es diu el vilà principal de la saga Super Mario?",
      "¿Qué juego tiene personajes llamados Crewmates e Impostors?": "Quin joc té personatges anomenats Crewmates i Impostors?",
      "¿Qué compañía desarrolló The Last of Us?": "Quina empresa va desenvolupar The Last of Us?",
      "¿Cuál de estos juegos es un battle royale?": "Quin d'aquests jocs és un battle royale?",
      "¿Cuál es la capital de Francia?": "Quina és la capital de França?",
      "¿Cuál es el planeta más grande del sistema solar?": "Quin és el planeta més gran del sistema solar?",
      "¿Cuántos continentes se suelen considerar en el modelo de siete continentes?": "Quants continents se solen considerar en el model de set continents?",
      "¿Qué océano es el más grande?": "Quin oceà és el més gran?",
      "¿Qué animal es el mamífero terrestre más grande?": "Quin animal és el mamífer terrestre més gran?",
      "¿Quién pintó la Mona Lisa?": "Qui va pintar la Mona Lisa?",
      "¿Cuál es la fórmula química del agua?": "Quina és la fórmula química de l'aigua?",
      "¿Cuántos lados tiene un hexágono?": "Quants costats té un hexàgon?",
      "¿En qué país se encuentra la ciudad de Tokio?": "En quin país es troba la ciutat de Tòquio?",
      "¿Qué instrumento mide la temperatura?": "Quin instrument mesura la temperatura?",
      "¿Cuál es la capital de Australia?": "Quina és la capital d'Austràlia?",
      "¿Cuántos planetas hay en el sistema solar?": "Quants planetes hi ha al sistema solar?",
      "¿Cuál es el océano más grande del mundo?": "Quin és l'oceà més gran del món?",
      "¿En qué continente está Egipto?": "En quin continent es troba Egipte?",
      "¿Cuál es el animal terrestre más rápido?": "Quin és l'animal terrestre més ràpid?",
      "¿Quién escribió Don Quijote de la Mancha?": "Qui va escriure El Quixot?",
      "¿Cuál es el símbolo químico del oro?": "Quin és el símbol químic de l'or?",
      "¿Cuál es el país más grande del mundo por superficie?": "Quin és el país més gran del món per superfície?",
      "¿Qué planeta es conocido como el planeta rojo?": "Quin planeta és conegut com el planeta vermell?",
      "¿En qué año llegó el ser humano a la Luna por primera vez?": "En quin any va arribar l'ésser humà a la Lluna per primera vegada?",
      "¿Cuál es el idioma más hablado del mundo si contamos hablantes nativos?": "Quina és la llengua més parlada del món si comptem els parlants nadius?",
      "¿Qué órgano bombea la sangre por el cuerpo?": "Quin òrgan bombeja la sang pel cos?",
      "¿Cuál es la montaña más alta del mundo sobre el nivel del mar?": "Quina és la muntanya més alta del món sobre el nivell del mar?",
      "¿Quién fue el primer presidente de Estados Unidos?": "Qui va ser el primer president dels Estats Units?",
      "¿Cuántos colores tiene tradicionalmente el arcoíris?": "Quants colors té tradicionalment l'arc de Sant Martí?",
      "¿Qué gas absorben las plantas principalmente durante la fotosíntesis?": "Quin gas absorbeixen principalment les plantes durant la fotosíntesi?",
      "¿Cuál es la capital de Japón?": "Quina és la capital del Japó?",
      "¿Quién descubrió la penicilina?": "Qui va descobrir la penicil·lina?",
      "¿Cuántos minutos tiene una hora?": "Quants minuts té una hora?",
      "¿Cuál es el metal líquido a temperatura ambiente?": "Quin és el metall líquid a temperatura ambient?",
      "¿En qué país se encuentra la Torre Eiffel?": "En quin país es troba la Torre Eiffel?",
      "¿Cuál es el río más largo de África?": "Quin és el riu més llarg d'Àfrica?",
      "¿Qué deporte se juega en Wimbledon?": "Quin esport es juga a Wimbledon?",
      "¿Cuántos huesos tiene aproximadamente un adulto?": "Quants ossos té aproximadament un adult?",
      "¿Cuál es el país de origen del sushi?": "Quin és el país d'origen del sushi?",
      "¿Qué científico formuló la teoría de la relatividad?": "Quin científic va formular la teoria de la relativitat?",
      "¿Cuál es el continente más pequeño por superficie en el modelo de siete continentes?": "Quin és el continent més petit per superfície en el model de set continents?"
    },

    en: {
      "¿Qué lenguaje se ejecuta directamente en el navegador?": "Which language runs directly in the browser?",
      "¿Qué etiqueta crea un enlace en HTML?": "Which HTML tag creates a link?",
      "¿Qué propiedad CSS cambia el color del texto?": "Which CSS property changes the text color?",
      "¿Qué operador compara valor y tipo en JavaScript?": "Which operator compares both value and type in JavaScript?",
      "¿Qué estructura repite instrucciones mientras se cumple una condición?": "Which structure repeats instructions while a condition is true?",
      "¿Qué método añade un elemento al final de un array?": "Which method adds an element to the end of an array?",
      "¿Qué palabra declara una constante en JavaScript?": "Which keyword declares a constant in JavaScript?",
      "¿Cuál es la extensión habitual de una hoja de estilos?": "What is the usual file extension for a style sheet?",
      "¿Qué significa DOM?": "What does DOM stand for?",
      "¿Qué valor booleano representa lo contrario de true?": "Which Boolean value is the opposite of true?",
      "¿Qué significa HTML?": "What does HTML stand for?",
      "¿Qué tipo de lenguaje es Python?": "What type of language is Python?",
      "¿Qué símbolo se utiliza para comentarios de una línea en Python?": "Which symbol is used for single-line comments in Python?",
      "¿Qué significa CSS?": "What does CSS stand for?",
      "¿Qué es una variable?": "What is a variable?",
      "¿Qué función se utiliza para mostrar texto en Python?": "Which function displays text in Python?",
      "¿Qué significa CPU?": "What does CPU stand for?",
      "¿Qué es un bucle?": "What is a loop?",
      "¿Qué lenguaje se utiliza principalmente para añadir interactividad a páginas web?": "Which language is mainly used to add interactivity to web pages?",
      "¿Qué significa IDE?": "What does IDE stand for?",
      "¿Qué operador se utiliza para comparar igualdad en Python?": "Which operator checks equality in Python?",
      "¿Qué es un algoritmo?": "What is an algorithm?",
      "¿Qué lenguaje se utiliza habitualmente para gestionar bases de datos?": "Which language is commonly used to manage databases?",
      "¿Qué significa bug en programación?": "What does bug mean in programming?",
      "¿Qué extensión suelen tener los archivos de Python?": "What file extension do Python files usually have?",
      "¿Qué es una función?": "What is a function?",
      "¿Qué es JavaScript?": "What is JavaScript?",
      "¿Qué hace una sentencia IF?": "What does an IF statement do?",
      "¿Qué es Git?": "What is Git?",
      "¿Qué significa RAM?": "What does RAM stand for?",
      "¿Qué es un array?": "What is an array?",
      "¿Qué lenguaje creó Microsoft para desarrollo de aplicaciones y otros proyectos?": "Which language did Microsoft create for application development and other projects?",
      "¿Qué hace el operador % en Python?": "What does the % operator do in Python?",
      "¿Qué es el código fuente?": "What is source code?",
      "¿Qué significa API?": "What does API stand for?",
      "¿Qué es un lenguaje de programación compilado?": "What is a compiled programming language?",
      "¿Qué devuelve normalmente len() en Python?": "What does len() usually return in Python?",
      "¿Qué es un booleano?": "What is a Boolean?",
      "¿Qué significa JSON?": "What does JSON stand for?",
      "¿Qué es el backend de una aplicación?": "What is the backend of an application?",
      "¿Qué compañía creó la consola Game Boy?": "Which company created the Game Boy console?",
      "¿Cómo se llama el protagonista de The Legend of Zelda?": "What is the name of the protagonist of The Legend of Zelda?",
      "¿Qué objeto se usa para capturar criaturas en Pokémon?": "Which item is used to capture creatures in Pokémon?",
      "¿En qué juego aparecen los Creepers?": "Which game features Creepers?",
      "¿Qué personaje es conocido por recoger anillos dorados?": "Which character is known for collecting golden rings?",
      "¿Qué género se centra en mejorar recursos automáticamente?": "Which genre focuses on automatically improving resources?",
      "¿Cuál de estos es un motor de videojuegos?": "Which of these is a video game engine?",
      "¿Qué significa NPC?": "What does NPC stand for?",
      "¿Qué consola pertenece a Sony?": "Which console belongs to Sony?",
      "¿Qué personaje protagoniza la saga God of War?": "Which character stars in the God of War series?",
      "¿En qué año salió Minecraft oficialmente?": "In which year was Minecraft officially released?",
      "¿Qué empresa creó PlayStation?": "Which company created PlayStation?",
      "¿Cómo se llama el hermano de Mario?": "What is Mario's brother called?",
      "¿En qué juego aparece el personaje Kratos?": "Which game features the character Kratos?",
      "¿Cuál es el objetivo principal de Fortnite Battle Royale?": "What is the main objective of Fortnite Battle Royale?",
      "¿Qué compañía desarrolló Pokémon?": "Which company developed Pokémon?",
      "¿Cómo se llama la ciudad principal de Grand Theft Auto V?": "What is the main city in Grand Theft Auto V called?",
      "¿Qué personaje es conocido por decir «It's-a me!»?": "Which character is known for saying \"It's-a me!\"?",
      "¿Qué género es Counter-Strike 2?": "What genre is Counter-Strike 2?",
      "¿Cómo se llama el protagonista de Red Dead Redemption 2?": "What is the name of the protagonist of Red Dead Redemption 2?",
      "¿Qué compañía desarrolló League of Legends?": "Which company developed League of Legends?",
      "¿Cuál es la moneda de Fortnite?": "What is Fortnite's currency called?",
      "¿Qué personaje de videojuegos es un erizo azul?": "Which video game character is a blue hedgehog?",
      "¿En qué saga aparece el personaje Master Chief?": "Which series features Master Chief?",
      "¿Qué estudio creó The Witcher 3?": "Which studio created The Witcher 3?",
      "¿Qué juego tiene como protagonista a Steve por defecto?": "Which game features Steve as its default character?",
      "¿Qué significa FPS cuando hablamos de un género de videojuegos?": "What does FPS stand for when referring to a video game genre?",
      "¿En qué videojuego aparece la isla de Tsushima?": "Which video game features the island of Tsushima?",
      "¿Qué empresa creó la saga Halo originalmente?": "Which company originally created the Halo series?",
      "¿Cómo se llama el protagonista jugable de Hollow Knight?": "What is the playable protagonist of Hollow Knight called?",
      "¿Qué juego está ambientado en el mundo de Teyvat?": "Which game is set in the world of Teyvat?",
      "¿Qué tipo de juego es Rocket League?": "What kind of game is Rocket League?",
      "¿En qué saga aparece el personaje Lara Croft?": "Which series features Lara Croft?",
      "¿Qué juego desarrolló FromSoftware y ganó mucha popularidad en 2022?": "Which game developed by FromSoftware became very popular in 2022?",
      "¿Cómo se llama el villano principal de la saga Super Mario?": "What is the main villain of the Super Mario series called?",
      "¿Qué juego tiene personajes llamados Crewmates e Impostors?": "Which game has characters called Crewmates and Impostors?",
      "¿Qué compañía desarrolló The Last of Us?": "Which company developed The Last of Us?",
      "¿Cuál de estos juegos es un battle royale?": "Which of these games is a battle royale?",
      "¿Cuál es la capital de Francia?": "What is the capital of France?",
      "¿Cuál es el planeta más grande del sistema solar?": "Which is the largest planet in the solar system?",
      "¿Cuántos continentes se suelen considerar en el modelo de siete continentes?": "How many continents are usually counted in the seven-continent model?",
      "¿Qué océano es el más grande?": "Which ocean is the largest?",
      "¿Qué animal es el mamífero terrestre más grande?": "Which animal is the largest land mammal?",
      "¿Quién pintó la Mona Lisa?": "Who painted the Mona Lisa?",
      "¿Cuál es la fórmula química del agua?": "What is the chemical formula for water?",
      "¿Cuántos lados tiene un hexágono?": "How many sides does a hexagon have?",
      "¿En qué país se encuentra la ciudad de Tokio?": "In which country is the city of Tokyo located?",
      "¿Qué instrumento mide la temperatura?": "Which instrument measures temperature?",
      "¿Cuál es la capital de Australia?": "What is the capital of Australia?",
      "¿Cuántos planetas hay en el sistema solar?": "How many planets are in the solar system?",
      "¿Cuál es el océano más grande del mundo?": "Which is the largest ocean in the world?",
      "¿En qué continente está Egipto?": "Which continent is Egypt in?",
      "¿Cuál es el animal terrestre más rápido?": "Which is the fastest land animal?",
      "¿Quién escribió Don Quijote de la Mancha?": "Who wrote Don Quixote?",
      "¿Cuál es el símbolo químico del oro?": "What is the chemical symbol for gold?",
      "¿Cuál es el país más grande del mundo por superficie?": "Which country is the largest by area?",
      "¿Qué planeta es conocido como el planeta rojo?": "Which planet is known as the Red Planet?",
      "¿En qué año llegó el ser humano a la Luna por primera vez?": "In which year did humans first reach the Moon?",
      "¿Cuál es el idioma más hablado del mundo si contamos hablantes nativos?": "Which language has the most native speakers in the world?",
      "¿Qué órgano bombea la sangre por el cuerpo?": "Which organ pumps blood through the body?",
      "¿Cuál es la montaña más alta del mundo sobre el nivel del mar?": "Which is the highest mountain above sea level?",
      "¿Quién fue el primer presidente de Estados Unidos?": "Who was the first president of the United States?",
      "¿Cuántos colores tiene tradicionalmente el arcoíris?": "How many colors are traditionally in a rainbow?",
      "¿Qué gas absorben las plantas principalmente durante la fotosíntesis?": "Which gas do plants mainly absorb during photosynthesis?",
      "¿Cuál es la capital de Japón?": "What is the capital of Japan?",
      "¿Quién descubrió la penicilina?": "Who discovered penicillin?",
      "¿Cuántos minutos tiene una hora?": "How many minutes are in an hour?",
      "¿Cuál es el metal líquido a temperatura ambiente?": "Which metal is liquid at room temperature?",
      "¿En qué país se encuentra la Torre Eiffel?": "Which country is the Eiffel Tower in?",
      "¿Cuál es el río más largo de África?": "Which is the longest river in Africa?",
      "¿Qué deporte se juega en Wimbledon?": "Which sport is played at Wimbledon?",
      "¿Cuántos huesos tiene aproximadamente un adulto?": "Approximately how many bones does an adult have?",
      "¿Cuál es el país de origen del sushi?": "Which country did sushi originate in?",
      "¿Qué científico formuló la teoría de la relatividad?": "Which scientist formulated the theory of relativity?",
      "¿Cuál es el continente más pequeño por superficie en el modelo de siete continentes?": "Which is the smallest continent by area in the seven-continent model?"
    }
  };

  const ANSWERS = {
    ca: {
      "Lenguaje de bajo nivel": "Llenguatge de baix nivell",
      "Lenguaje de alto nivel": "Llenguatge d'alt nivell",
      "Lenguaje máquina": "Llenguatge màquina",
      "Lenguaje ensamblador": "Llenguatge assemblador",
      "Un tipo de ordenador": "Un tipus d'ordinador",
      "Un espacio donde almacenar datos": "Un espai on emmagatzemar dades",
      "Un error del programa": "Un error del programa",
      "Un lenguaje de programación": "Un llenguatge de programació",
      "Un error de sintaxis": "Un error de sintaxi",
      "Una repetición de instrucciones": "Una repetició d'instruccions",
      "Una variable": "Una variable",
      "Un archivo": "Un fitxer",
      "Un ordenador": "Un ordinador",
      "Una secuencia de pasos para resolver un problema": "Una seqüència de passos per resoldre un problema",
      "Un programa antivirus": "Un programa antivirus",
      "Una base de datos": "Una base de dades",
      "Una función": "Una funció",
      "Un error en el programa": "Un error al programa",
      "Una actualización": "Una actualització",
      "Un bloque de código reutilizable": "Un bloc de codi reutilitzable",
      "Un tipo de teclado": "Un tipus de teclat",
      "Un error": "Un error",
      "Un archivo de imagen": "Un fitxer d'imatge",
      "Un sistema operativo": "Un sistema operatiu",
      "Un navegador": "Un navegador",
      "Repite siempre el código": "Repeteix sempre el codi",
      "Comprueba una condición": "Comprova una condició",
      "Borra archivos": "Esborra fitxers",
      "Cierra el programa": "Tanca el programa",
      "Un sistema de control de versiones": "Un sistema de control de versions",
      "Un antivirus": "Un antivirus",
      "Una colección de elementos": "Una col·lecció d'elements",
      "Un procesador": "Un processador",
      "Un tipo de virus": "Un tipus de virus",
      "Multiplica": "Multiplica",
      "Divide y devuelve el resto": "Divideix i retorna el residu",
      "Suma": "Suma",
      "Resta": "Resta",
      "El código escrito por los programadores": "El codi escrit pels programadors",
      "El hardware del ordenador": "El maquinari de l'ordinador",
      "Un archivo de música": "Un fitxer de música",
      "Uno que se traduce a otro formato antes de ejecutarse": "Un que es tradueix a un altre format abans d'executar-se",
      "Uno que no utiliza código": "Un que no utilitza codi",
      "Uno que solo funciona en internet": "Un que només funciona a Internet",
      "Uno que no necesita instrucciones": "Un que no necessita instruccions",
      "El último elemento": "L'últim element",
      "La longitud de un objeto": "La longitud d'un objecte",
      "El primer elemento": "El primer element",
      "El tipo de variable": "El tipus de variable",
      "Un número decimal": "Un nombre decimal",
      "Un texto": "Un text",
      "Un valor verdadero o falso": "Un valor cert o fals",
      "Una lista": "Una llista",
      "La parte visual que ve el usuario": "La part visual que veu l'usuari",
      "La parte interna que gestiona la lógica y los datos": "La part interna que gestiona la lògica i les dades",
      "El diseño del logotipo": "El disseny del logotip",
      "El menú principal": "El menú principal",
      "Anillo": "Anell",
      "Cubo": "Cub",
      "Gema": "Gemma",
      "Ritmo": "Ritme",
      "Carreras": "Curses",
      "Lucha": "Lluita",
      "Construir ciudades": "Construir ciutats",
      "Ser el último jugador o equipo en pie": "Ser l'últim jugador o equip que queda dret",
      "Resolver operaciones matemáticas": "Resoldre operacions matemàtiques",
      "Conducir coches": "Conduir cotxes",
      "Shooter táctico": "Joc de trets tàctic",
      "Simulador": "Simulador",
      "Plataformas": "Plataformes",
      "Fútbol con coches": "Futbol amb cotxes",
      "Carreras de motos": "Curses de motos",
      "Simulador de vuelo": "Simulador de vol",
      "Juego de cartas": "Joc de cartes",
      "París": "París",
      "Roma": "Roma",
      "Lisboa": "Lisboa",
      "Marte": "Mart",
      "Tierra": "Terra",
      "Júpiter": "Júpiter",
      "Atlántico": "Atlàntic",
      "Índico": "Índic",
      "Ártico": "Àrtic",
      "Pacífico": "Pacífic",
      "Jirafa": "Girafa",
      "Elefante africano": "Elefant africà",
      "Rinoceronte": "Rinoceront",
      "Hipopótamo": "Hipopòtam",
      "Corea del Sur": "Corea del Sud",
      "Japón": "Japó",
      "Tailandia": "Tailàndia",
      "Barómetro": "Baròmetre",
      "Termómetro": "Termòmetre",
      "Anemómetro": "Anemòmetre",
      "Cronómetro": "Cronòmetre",
      "Sídney": "Sydney",
      "África": "Àfrica",
      "América": "Amèrica",
      "León": "Lleó",
      "Guepardo": "Guepard",
      "Tigre": "Tigre",
      "Caballo": "Cavall",
      "Canadá": "Canadà",
      "Rusia": "Rússia",
      "Estados Unidos": "Estats Units",
      "Inglés": "Anglès",
      "Español": "Castellà",
      "Chino mandarín": "Xinès mandarí",
      "Francés": "Francès",
      "Pulmón": "Pulmó",
      "Cerebro": "Cervell",
      "Corazón": "Cor",
      "Hígado": "Fetge",
      "Oxígeno": "Oxigen",
      "Nitrógeno": "Nitrogen",
      "Dióxido de carbono": "Diòxid de carboni",
      "Hidrógeno": "Hidrogen",
      "Kioto": "Kyoto",
      "Tokio": "Tòquio",
      "Hierro": "Ferro",
      "Mercurio": "Mercuri",
      "Cobre": "Coure",
      "Aluminio": "Alumini",
      "Italia": "Itàlia",
      "Francia": "França",
      "Alemania": "Alemanya",
      "Bélgica": "Bèlgica",
      "Nilo": "Nil",
      "Fútbol": "Futbol",
      "Tenis": "Tennis",
      "Antártida": "Antàrtida",
      "América del Sur": "Amèrica del Sud"
    },

    en: {
      "Lenguaje de bajo nivel": "Low-level language",
      "Lenguaje de alto nivel": "High-level language",
      "Lenguaje máquina": "Machine language",
      "Lenguaje ensamblador": "Assembly language",
      "Un tipo de ordenador": "A type of computer",
      "Un espacio donde almacenar datos": "A space to store data",
      "Un error del programa": "A program error",
      "Un lenguaje de programación": "A programming language",
      "Un error de sintaxis": "A syntax error",
      "Una repetición de instrucciones": "A repetition of instructions",
      "Una variable": "A variable",
      "Un archivo": "A file",
      "Un ordenador": "A computer",
      "Una secuencia de pasos para resolver un problema": "A sequence of steps to solve a problem",
      "Un programa antivirus": "An antivirus program",
      "Una base de datos": "A database",
      "Una función": "A function",
      "Un error en el programa": "An error in the program",
      "Una actualización": "An update",
      "Un bloque de código reutilizable": "A reusable block of code",
      "Un tipo de teclado": "A type of keyboard",
      "Un error": "An error",
      "Un archivo de imagen": "An image file",
      "Un sistema operativo": "An operating system",
      "Un navegador": "A web browser",
      "Repite siempre el código": "Always repeats the code",
      "Comprueba una condición": "Checks a condition",
      "Borra archivos": "Deletes files",
      "Cierra el programa": "Closes the program",
      "Un sistema de control de versiones": "A version control system",
      "Un antivirus": "Antivirus software",
      "Una colección de elementos": "A collection of elements",
      "Un procesador": "A processor",
      "Un tipo de virus": "A type of virus",
      "Multiplica": "Multiplies",
      "Divide y devuelve el resto": "Divides and returns the remainder",
      "Suma": "Adds",
      "Resta": "Subtracts",
      "El código escrito por los programadores": "The code written by programmers",
      "El hardware del ordenador": "The computer hardware",
      "Un archivo de música": "A music file",
      "Uno que se traduce a otro formato antes de ejecutarse": "One that is translated into another format before execution",
      "Uno que no utiliza código": "One that uses no code",
      "Uno que solo funciona en internet": "One that only works on the internet",
      "Uno que no necesita instrucciones": "One that needs no instructions",
      "El último elemento": "The last element",
      "La longitud de un objeto": "The length of an object",
      "El primer elemento": "The first element",
      "El tipo de variable": "The variable type",
      "Un número decimal": "A decimal number",
      "Un texto": "Text",
      "Un valor verdadero o falso": "A true or false value",
      "Una lista": "A list",
      "La parte visual que ve el usuario": "The visual part the user sees",
      "La parte interna que gestiona la lógica y los datos": "The internal part that manages logic and data",
      "El diseño del logotipo": "The logo design",
      "El menú principal": "The main menu",
      "Anillo": "Ring",
      "Cubo": "Cube",
      "Gema": "Gem",
      "Ritmo": "Rhythm",
      "Carreras": "Racing",
      "Lucha": "Fighting",
      "Construir ciudades": "Build cities",
      "Ser el último jugador o equipo en pie": "Be the last player or team standing",
      "Resolver operaciones matemáticas": "Solve math problems",
      "Conducir coches": "Drive cars",
      "Shooter táctico": "Tactical shooter",
      "Simulador": "Simulator",
      "Plataformas": "Platformer",
      "Fútbol con coches": "Soccer with cars",
      "Carreras de motos": "Motorcycle racing",
      "Simulador de vuelo": "Flight simulator",
      "Juego de cartas": "Card game",
      "París": "Paris",
      "Roma": "Rome",
      "Lisboa": "Lisbon",
      "Marte": "Mars",
      "Tierra": "Earth",
      "Júpiter": "Jupiter",
      "Atlántico": "Atlantic",
      "Índico": "Indian",
      "Ártico": "Arctic",
      "Pacífico": "Pacific",
      "Jirafa": "Giraffe",
      "Elefante africano": "African elephant",
      "Rinoceronte": "Rhinoceros",
      "Hipopótamo": "Hippopotamus",
      "Corea del Sur": "South Korea",
      "Japón": "Japan",
      "Tailandia": "Thailand",
      "Barómetro": "Barometer",
      "Termómetro": "Thermometer",
      "Anemómetro": "Anemometer",
      "Cronómetro": "Stopwatch",
      "Sídney": "Sydney",
      "África": "Africa",
      "América": "America",
      "León": "Lion",
      "Guepardo": "Cheetah",
      "Tigre": "Tiger",
      "Caballo": "Horse",
      "Canadá": "Canada",
      "Rusia": "Russia",
      "Estados Unidos": "United States",
      "Inglés": "English",
      "Español": "Spanish",
      "Chino mandarín": "Mandarin Chinese",
      "Francés": "French",
      "Pulmón": "Lung",
      "Cerebro": "Brain",
      "Corazón": "Heart",
      "Hígado": "Liver",
      "Oxígeno": "Oxygen",
      "Nitrógeno": "Nitrogen",
      "Dióxido de carbono": "Carbon dioxide",
      "Hidrógeno": "Hydrogen",
      "Kioto": "Kyoto",
      "Tokio": "Tokyo",
      "Hierro": "Iron",
      "Mercurio": "Mercury",
      "Cobre": "Copper",
      "Aluminio": "Aluminum",
      "Italia": "Italy",
      "Francia": "France",
      "Alemania": "Germany",
      "Bélgica": "Belgium",
      "Nilo": "Nile",
      "Fútbol": "Football",
      "Tenis": "Tennis",
      "Antártida": "Antarctica",
      "América del Sur": "South America"
    }
  };

  // ==========================================
  // TRADUCIR LA PREGUNTA ACTUAL
  // ==========================================

  function translateCurrentQuestion() {
    // state y gameQuestions pertenecen al app.js existente.
    if (
      typeof state === 'undefined' ||
      !Array.isArray(state.gameQuestions)
    ) {
      return;
    }

    const question = state.gameQuestions[state.questionIndex];

    if (!question) return;

    const language =
      document.getElementById('languageSelect')?.value ||
      localStorage.getItem('quizMasterLanguage') ||
      'es';

    const heading = document.getElementById('questionText');
    const answers = document.querySelectorAll(
      '#answersGrid .answer-btn[data-index]'
    );

    if (heading) {
      const translated = language === 'es'
        ? question.q
        : QUESTIONS[language]?.[question.q] || question.q;

      if (heading.textContent !== translated) {
        heading.textContent = translated;
      }
    }

    answers.forEach(button => {
      const index = Number(button.dataset.index);

      if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= question.a.length
      ) {
        return;
      }

      const original = question.a[index];

      const translated = language === 'es'
        ? original
        : ANSWERS[language]?.[original] || original;

      const label =
        `${String.fromCharCode(65 + index)}. ${translated}`;

      if (button.textContent !== label) {
        button.textContent = label;
      }
    });
  }

  // ==========================================
  // DETECTAR CAMBIOS DE PREGUNTA E IDIOMA
  // ==========================================

  function initializeQuestionLanguages() {
    const selector = document.getElementById('languageSelect');
    const screen = document.getElementById('questionsScreen');

    if (!selector || !screen) {
      console.warn('No se encontró el selector o la pantalla de preguntas');
      return;
    }

    selector.addEventListener('change', translateCurrentQuestion);

    const observer = new MutationObserver(() => {
      // Evita observar las modificaciones hechas por este mismo archivo.
      observer.disconnect();

      translateCurrentQuestion();

      observer.observe(screen, {
        subtree: true,
        childList: true,
        characterData: true
      });
    });

    observer.observe(screen, {
      subtree: true,
      childList: true,
      characterData: true
    });

    translateCurrentQuestion();
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initializeQuestionLanguages
    );
  } else {
    initializeQuestionLanguages();
  }
})();
