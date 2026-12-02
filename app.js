
'use strict';

// ==========================================
// BANCO DE PREGUNTAS
// ==========================================

const QUESTION_BANK = {
    programacion: [
        { q: '¿Qué lenguaje se ejecuta directamente en el navegador?', a: ['Java', 'JavaScript', 'C++', 'Python'], correct: 1 },
        { q: '¿Qué etiqueta crea un enlace en HTML?', a: ['<p>', '<img>', '<a>', '<link>'], correct: 2 },
        { q: '¿Qué propiedad CSS cambia el color del texto?', a: ['background', 'font-style', 'color', 'text-align'], correct: 2 },
        { q: '¿Qué operador compara valor y tipo en JavaScript?', a: ['=', '==', '===', '!='], correct: 2 },
        { q: '¿Qué estructura repite instrucciones mientras se cumple una condición?', a: ['if', 'switch', 'while', 'class'], correct: 2 },
        { q: '¿Qué método añade un elemento al final de un array?', a: ['push()', 'pop()', 'shift()', 'slice()'], correct: 0 },
        { q: '¿Qué palabra declara una constante en JavaScript?', a: ['var', 'const', 'static', 'final'], correct: 1 },
        { q: '¿Cuál es la extensión habitual de una hoja de estilos?', a: ['.html', '.java', '.css', '.sql'], correct: 2 },
        { q: '¿Qué significa DOM?', a: ['Data Object Mode', 'Document Object Model', 'Digital Order Map', 'Display Object Method'], correct: 1 },
        { q: '¿Qué valor booleano representa lo contrario de true?', a: ['null', '0', 'undefined', 'false'], correct: 3 }
    ],

    videojuegos: [
        { q: '¿Qué compañía creó la consola Game Boy?', a: ['Sega', 'Nintendo', 'Sony', 'Atari'], correct: 1 },
        { q: '¿Cómo se llama el protagonista de The Legend of Zelda?', a: ['Zelda', 'Link', 'Ganon', 'Epona'], correct: 1 },
        { q: '¿Qué objeto se usa para capturar criaturas en Pokémon?', a: ['Anillo', 'Poké Ball', 'Cubo', 'Gema'], correct: 1 },
        { q: '¿En qué juego aparecen los Creepers?', a: ['Minecraft', 'Terraria', 'Roblox', 'Fortnite'], correct: 0 },
        { q: '¿Qué personaje es conocido por recoger anillos dorados?', a: ['Mario', 'Kirby', 'Sonic', 'Pac-Man'], correct: 2 },
        { q: '¿Qué género se centra en mejorar recursos automáticamente?', a: ['Ritmo', 'Incremental', 'Carreras', 'Lucha'], correct: 1 },
        { q: '¿Cuál de estos es un motor de videojuegos?', a: ['Unity', 'Excel', 'Chrome', 'Git'], correct: 0 },
        { q: '¿Qué significa NPC?', a: ['New Player Control', 'Non-Player Character', 'Network Play Code', 'Next Power Card'], correct: 1 },
        { q: '¿Qué consola pertenece a Sony?', a: ['Xbox', 'Switch', 'PlayStation', 'Dreamcast'], correct: 2 },
        { q: '¿Qué personaje protagoniza la saga God of War?', a: ['Kratos', 'Cloud', 'Doomguy', 'Master Chief'], correct: 0 }
    ],

    cultura: [
        { q: '¿Cuál es la capital de Francia?', a: ['Madrid', 'París', 'Roma', 'Lisboa'], correct: 1 },
        { q: '¿Cuál es el planeta más grande del sistema solar?', a: ['Marte', 'Tierra', 'Júpiter', 'Venus'], correct: 2 },
        { q: '¿Cuántos continentes se suelen considerar en el modelo de siete continentes?', a: ['5', '6', '7', '8'], correct: 2 },
        { q: '¿Qué océano es el más grande?', a: ['Atlántico', 'Índico', 'Ártico', 'Pacífico'], correct: 3 },
        { q: '¿Qué animal es el mamífero terrestre más grande?', a: ['Jirafa', 'Elefante africano', 'Rinoceronte', 'Hipopótamo'], correct: 1 },
        { q: '¿Quién pintó la Mona Lisa?', a: ['Velázquez', 'Picasso', 'Leonardo da Vinci', 'Goya'], correct: 2 },
        { q: '¿Cuál es la fórmula química del agua?', a: ['CO2', 'H2O', 'O2', 'NaCl'], correct: 1 },
        { q: '¿Cuántos lados tiene un hexágono?', a: ['5', '6', '7', '8'], correct: 1 },
        { q: '¿En qué país se encuentra la ciudad de Tokio?', a: ['China', 'Corea del Sur', 'Japón', 'Tailandia'], correct: 2 },
        { q: '¿Qué instrumento mide la temperatura?', a: ['Barómetro', 'Termómetro', 'Anemómetro', 'Cronómetro'], correct: 1 }
    ]
};

const CATEGORY_NAMES = {
    programacion: 'Programación',
    videojuegos: 'Videojuegos',
    cultura: 'Cultura general'
};

// ==========================================
// ESTADO DEL JUEGO
// ==========================================

const STORAGE_KEY = 'quizMasterStateV1';

const DEFAULT_STATE = {
    points: 100,
    category: 'programacion',
    questionIndex: 0,
    answeredInCycle: [],
    correctInCycle: 0,
    totalCorrect: 0,
    currentStreak: 0,
    bestStreak: 0,
    sound: true,
    music: true,

    upgrades: {
        double: 0,
        eliminate: 0,
        secondChance: 0
    },

    achievements: {
        beginner: false,
        streak: false,
        expert: false
    },

    currentAttempt: null
};

const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

function newDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function loadState() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (!saved) {
            return newDefaultState();
        }

        return {
            ...newDefaultState(),
            ...saved,
            upgrades: {
                ...DEFAULT_STATE.upgrades,
                ...(saved.upgrades || {})
            },
            achievements: {
                ...DEFAULT_STATE.achievements,
                ...(saved.achievements || {})
            }
        };
    } catch (error) {
        console.warn('No se pudo recuperar el progreso:', error);
        return newDefaultState();
    }
}

let state = loadState();
let questionLocked = false;
let toastTimer;

// TEMPORIZADOR
const QUESTION_TIME = 20;
let timeLeft = QUESTION_TIME;
let timerInterval = null;

function stopQuestionTimer() {
    if (timerInterval !== null) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerDisplay() {
    const display = $('#timerDisplay');
    if (!display) return;

    display.textContent = `⏱️ Tiempo: ${timeLeft} s`;
    display.classList.toggle('low-time', timeLeft <= 5);
}

function startQuestionTimer() {
    stopQuestionTimer();

    const attempt = getCurrentAttempt();

    if (attempt.answered) return;

    updateTimerDisplay();

    timerInterval = setInterval(() => {
        if (!screens.questions.classList.contains('active')) {
            stopQuestionTimer();
            return;
        }

        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            stopQuestionTimer();
            timeExpired();
        }
    }, 1000);
}

function timeExpired() {
    if (questionLocked) return;

    const attempt = getCurrentAttempt();
    if (attempt.answered) return;

    const question =
        QUESTION_BANK[state.category][state.questionIndex];

    attempt.answered = true;
    attempt.selected = null;
    questionLocked = true;

    state.currentStreak = 0;

    const correctButton =
        $(`.answer-btn[data-index="${question.correct}"]`);

    if (correctButton) {
        correctButton.classList.add('correct');
    }

    const result = $('#resultMessage');
    result.textContent = '¡Se acabó el tiempo!';
    result.className = 'result-message wrong';

    finishQuestionAttempt();
}

const screens = {
    home: $('#homeScreen'),
    questions: $('#questionsScreen'),
    achievements: $('#achievementsScreen'),
    shop: $('#shopScreen'),
    results: $('#resultsScreen')
};

// ==========================================
// ALMACENAMIENTO Y PUNTOS
// ==========================================

function saveState() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
        console.warn('No se pudo guardar el progreso:', error);
    }
}

function formatPoints(value) {
    return Number(value).toLocaleString('es-ES', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function updatePoints() {
    const element = $('#pointsValue');

    if (element) {
        element.textContent = formatPoints(state.points);
    }
}

// ==========================================
// NAVEGACIÓN
// ==========================================


function showScreen(name) {
    // Comprobar si existe la pantalla
    if (name !== 'questions') {
    stopQuestionTimer();
}
    const screen = screens[name];

    if (!screen) {
        console.error(`Pantalla no encontrada: ${name}`);
        return;
    }

    // Ocultar todas las pantallas
    Object.values(screens).forEach(item => {
        if (item) {
            item.classList.remove('active');
        }
    });

    // Mostrar la pantalla seleccionada
    screen.classList.add('active');

    // Actualizar los botones de navegación
    $$('.nav-btn').forEach(button => {
        const isActive = button.dataset.screen === name;

        button.classList.toggle('active', isActive);
        button.setAttribute('aria-pressed', String(isActive));
    });

    // Actualizar contenido de cada pantalla
    switch (name) {
        case 'home':
            updateHomeProgress();
            break;

        case 'questions':
            renderQuestion();
            break;

        case 'achievements':
            renderAchievements();
            break;

        case 'shop':
            renderShop();
            break;

        case 'results':
            renderResults();
            break;
    }

    // Desplazar hacia arriba
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}


// ==========================================
// PROGRESO PRINCIPAL
// ==========================================

function updateHomeProgress() {
    const total = QUESTION_BANK[state.category].length;
    const completed = state.answeredInCycle.length;
    const percent = Math.round((completed / total) * 100);

    if ($('#homeProgressText')) {
        $('#homeProgressText').textContent =
            `${completed} de ${total} preguntas respondidas`;
    }

    if ($('#homeProgressPercent')) {
        $('#homeProgressPercent').textContent = `${percent}%`;
    }

    if ($('#homeProgressBar')) {
        const bar = $('#homeProgressBar');
        bar.style.width = `${percent}%`;

        if (bar.parentElement) {
            bar.parentElement.setAttribute(
                'aria-valuenow',
                String(percent)
            );
        }
    }
}

// ==========================================
// GESTIÓN DE PREGUNTAS
// ==========================================

function getCurrentAttempt() {
    if (
        !state.currentAttempt ||
        state.currentAttempt.category !== state.category ||
        state.currentAttempt.index !== state.questionIndex
    ) {
        state.currentAttempt = {
            category: state.category,
            index: state.questionIndex,
            answered: false,
            selected: null,
            wrongIndices: [],
            eliminatedIndex: null,
            eliminationApplied: false,
            secondChanceUsed: false,
            earned: 0
        };
    }

    return state.currentAttempt;
}

function renderQuestion() {
    const questions = QUESTION_BANK[state.category];

    if (!questions) return;

    if (state.questionIndex >= questions.length) {
        showScreen('results');
        return;
    }

    const question = questions[state.questionIndex];
    const attempt = getCurrentAttempt();

    const alreadyAnswered =
        state.answeredInCycle.includes(state.questionIndex);

    if (alreadyAnswered) {
        attempt.answered = true;
    }

    questionLocked = attempt.answered;

    $('#questionCounter').textContent =
        `Pregunta ${state.questionIndex + 1} de ${questions.length}`;

    $('#categoryBadge').textContent =
        CATEGORY_NAMES[state.category];

    $('#questionText').textContent = question.q;

    const result = $('#resultMessage');
    result.className = 'result-message';
    result.textContent = '';

    $('#nextBtn').disabled = !attempt.answered;

    const grid = $('#answersGrid');
    grid.innerHTML = '';

    // Crear los botones de respuesta
    question.a.forEach((answer, index) => {
        const button = document.createElement('button');

        button.type = 'button';
        button.className = 'answer-btn';
        button.dataset.index = String(index);

        button.textContent =
            `${String.fromCharCode(65 + index)}. ${answer}`;

        button.addEventListener('click', () => {
            answerQuestion(index);
        });

        grid.appendChild(button);
    });

    // Consumir "eliminar respuesta" una sola vez
    if (
        !attempt.eliminationApplied &&
        !attempt.answered &&
        state.upgrades.eliminate > 0
    ) {
        const incorrect = question.a
            .map((_, index) => index)
            .filter(index => index !== question.correct);

        const removed =
            incorrect[Math.floor(Math.random() * incorrect.length)];

        attempt.eliminatedIndex = removed;
        attempt.eliminationApplied = true;

        state.upgrades.eliminate--;
        saveState();
        

        showToast('Se ha eliminado una respuesta incorrecta');
    }

    // Restaurar las respuestas bloqueadas
    $$('.answer-btn').forEach(button => {
        const index = Number(button.dataset.index);

        if (index === attempt.eliminatedIndex) {
            button.disabled = true;
            button.classList.add('eliminated');
        }

        if (attempt.wrongIndices.includes(index)) {
            button.disabled = true;
            button.classList.add('wrong');
        }
    });

    // Restaurar pregunta respondida
    if (attempt.answered) {
        $$('.answer-btn').forEach(button => {
            button.disabled = true;
        });

        const correctButton =
            $(`.answer-btn[data-index="${question.correct}"]`);

        correctButton.classList.add('correct');

        if (attempt.selected === question.correct) {
            result.textContent =
                `¡Respuesta correcta! +${formatPoints(attempt.earned)} puntos`;
            result.classList.add('correct');
        } else {
            result.textContent = 'Respuesta incorrecta';
            result.classList.add('wrong');
        }
    } else if (attempt.secondChanceUsed) {
        result.textContent =
            'Tienes una segunda oportunidad. Inténtalo otra vez.';
    }

    saveState();
    startQuestionTimer();
}

// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

function answerQuestion(selectedIndex) {
    const attempt = getCurrentAttempt();

    if (questionLocked || attempt.answered) return;

    const question =
        QUESTION_BANK[state.category][state.questionIndex];

    const selectedButton =
        $(`.answer-btn[data-index="${selectedIndex}"]`);

    if (!selectedButton || selectedButton.disabled) return;

    const result = $('#resultMessage');

    result.className = 'result-message';

    if (selectedIndex === question.correct) {
        // Respuesta correcta
        attempt.answered = true;
        attempt.selected = selectedIndex;
        questionLocked = true;

        state.currentStreak++;
        state.bestStreak = Math.max(
            state.bestStreak,
            state.currentStreak
        );

        state.totalCorrect++;
        state.correctInCycle++;

        let earned = state.upgrades.double > 0 ? 2 : 1;

        if (state.achievements.beginner) {
            earned *= 1.05;
        }

        if (state.achievements.expert) {
            earned *= 1.10;
        }

        earned = Math.round(earned * 100) / 100;
        attempt.earned = earned;

        state.points = Math.round(
            (state.points + earned) * 100
        ) / 100;

        selectedButton.classList.add('correct');

        result.textContent =
            `¡Respuesta correcta! +${formatPoints(earned)} puntos`;

        result.classList.add('correct');

        finishQuestionAttempt();
    } else {
        // Respuesta incorrecta
        selectedButton.classList.add('wrong');
        selectedButton.disabled = true;

        attempt.wrongIndices.push(selectedIndex);

        if (
            state.upgrades.secondChance > 0 &&
            !attempt.secondChanceUsed
        ) {
            attempt.secondChanceUsed = true;
            state.upgrades.secondChance--;

            result.textContent =
                'Respuesta incorrecta. Tienes una segunda oportunidad.';

            result.classList.add('wrong');

            saveState();
            return;
        }

        attempt.answered = true;
        attempt.selected = selectedIndex;
        questionLocked = true;

        state.currentStreak = 0;

        const correctButton =
            $(`.answer-btn[data-index="${question.correct}"]`);

        correctButton.classList.add('correct');

        result.textContent = 'Respuesta incorrecta';
        result.classList.add('wrong');

        finishQuestionAttempt();
    }
}

// ==========================================
// FINALIZAR RESPUESTA
// ==========================================

function finishQuestionAttempt() {
    stopQuestionTimer();
    $$('.answer-btn').forEach(button => {
        button.disabled = true;
    });

    $('#nextBtn').disabled = false;

    if (!state.answeredInCycle.includes(state.questionIndex)) {
        state.answeredInCycle.push(state.questionIndex);
    }

    if (state.upgrades.double > 0) {
        state.upgrades.double--;
    }

    unlockAchievements();
    updatePoints();
    updateHomeProgress();
    saveState();
}

// ==========================================
// SIGUIENTE PREGUNTA
// ==========================================

function nextQuestion() {
    const total = QUESTION_BANK[state.category].length;
    const attempt = getCurrentAttempt();

    // No avanzar hasta contestar
    if (!attempt.answered) return;

    if (state.questionIndex + 1 >= total) {
        showScreen('results');
        return;
    }

    state.questionIndex++;
    state.currentAttempt = null;
    timeLeft = QUESTION_TIME;

    saveState();
    renderQuestion();
}

// ==========================================
// RESULTADOS Y VOLVER A JUGAR
// ==========================================

function createResultsScreen() {
    let screen = $('#resultsScreen');

    if (!screen) {
        screen = document.createElement('section');
        screen.id = 'resultsScreen';
        screen.className = 'screen';

        screen.innerHTML = `
            <div class="card info-card" style="
                max-width: 600px;
                margin: 60px auto;
                padding: 32px;
                text-align: center;
            ">
                <h2>RESULTADOS FINALES</h2>

                <p id="finalScore"></p>
                <p id="finalMessage"></p>

                <button id="replayBtn" type="button"
                    class="buy-button">
                    VOLVER A JUGAR
                </button>

                <button id="menuBtn" type="button"
                    class="buy-button">
                    VOLVER AL MENÚ
                </button>
            </div>
        `;

        document.querySelector('main')?.appendChild(screen);
    }

    screens.results = screen;

    $('#replayBtn')?.addEventListener('click', replayGame);

    $('#menuBtn')?.addEventListener('click', () => {
        stopQuestionTimer();
        $('#bottomNav')?.classList.add('hidden');
        showScreen('home');
    });
}

function renderResults() {
    const total = QUESTION_BANK[state.category].length;

    $('#finalScore').textContent =
        `Has acertado ${state.correctInCycle} de ${total} preguntas.`;

    $('#finalMessage').textContent =
        '¡Partida completada! Puedes volver a jugar.';
}

function replayGame() {
    state.questionIndex = 0;
    state.answeredInCycle = [];
    state.correctInCycle = 0;
    state.currentAttempt = null;

    questionLocked = false;

    saveState();
    updateHomeProgress();

    showScreen('questions');
}

// ==========================================
// LOGROS
// ==========================================

function unlockAchievements() {
    const newlyUnlocked = [];

    if (
        !state.achievements.beginner &&
        state.totalCorrect >= 10
    ) {
        state.achievements.beginner = true;

        newlyUnlocked.push(
            'Principiante: +5% de puntos permanente'
        );
    }

    if (
        !state.achievements.streak &&
        state.bestStreak >= 5
    ) {
        state.achievements.streak = true;
        state.upgrades.secondChance++;

        newlyUnlocked.push(
            'Racha perfecta: una segunda oportunidad'
        );
    }

    if (
        !state.achievements.expert &&
        state.totalCorrect >= 100
    ) {
        state.achievements.expert = true;

        newlyUnlocked.push(
            'Experto: +10% de puntos permanente'
        );
    }

    if (newlyUnlocked.length > 0) {
        showToast(newlyUnlocked.join(' · '));
    }
}

function renderAchievements() {
    const achievements = [
        {
            key: 'beginner',
            icon: '🏆',
            title: 'Principiante',
            description: 'Responde correctamente 10 preguntas',
            value: Math.min(state.totalCorrect, 10),
            target: 10,
            reward: '+5 % de puntos'
        },
        {
            key: 'streak',
            icon: '🔥',
            title: 'Racha perfecta',
            description: 'Responde correctamente 5 preguntas seguidas',
            value: Math.min(state.bestStreak, 5),
            target: 5,
            reward: 'Una ayuda adicional'
        },
        {
            key: 'expert',
            icon: '⭐',
            title: 'Experto',
            description: 'Responde correctamente 100 preguntas',
            value: Math.min(state.totalCorrect, 100),
            target: 100,
            reward: '+10 % de puntos'
        }
    ];

    $('#achievementsGrid').innerHTML = achievements.map(item => {
        const percent = Math.round(
            (item.value / item.target) * 100
        );

        const completed = state.achievements[item.key];

        return `
            <article class="card info-card ${completed ? 'completed-card' : ''}">
                <span class="card-icon">${item.icon}</span>
                <h3>${item.title}${completed ? ' ✓' : ''}</h3>
                <p>${item.description}</p>

                <p class="progress-label">
                    Progreso: ${item.value}/${item.target}
                </p>

                <div class="progress-track"
                    role="progressbar"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow="${percent}">
                    <span style="width: ${percent}%"></span>
                </div>

                <p class="reward">
                    Recompensa: ${item.reward}
                </p>
            </article>
        `;
    }).join('');
}

// ==========================================
// TIENDA
// ==========================================

function renderShop() {
    const products = [
        {
            key: 'double',
            icon: '⚡',
            title: 'Puntos dobles',
            description: 'Consigue el doble de puntos durante las siguientes 5 preguntas.',
            price: 25,
            status: state.upgrades.double > 0
                ? `${state.upgrades.double} preguntas restantes`
                : ''
        },
        {
            key: 'eliminate',
            icon: '❌',
            title: 'Eliminar respuesta',
            description: 'Elimina una respuesta incorrecta en la siguiente pregunta.',
            price: 10,
            status: state.upgrades.eliminate > 0
                ? `${state.upgrades.eliminate} disponible(s)`
                : ''
        },
        {
            key: 'secondChance',
            icon: '🛡️',
            title: 'Segunda oportunidad',
            description: 'Permite volver a responder después de fallar una pregunta.',
            price: 20,
            status: state.upgrades.secondChance > 0
                ? `${state.upgrades.secondChance} disponible(s)`
                : ''
        }
    ];

    $('#shopGrid').innerHTML = products.map(item => `
        <article class="card info-card shop-card">
            <span class="card-icon">${item.icon}</span>

            <h3>${item.title}</h3>
            <p>${item.description}</p>

            <p class="price">
                🪙 ${formatPoints(item.price)} puntos
            </p>

            ${item.status
                ? `<p class="active-upgrade">Activa: ${item.status}</p>`
                : ''
            }

            <button
                class="buy-button"
                type="button"
                data-product="${item.key}"
                data-price="${item.price}">
                COMPRAR
            </button>
        </article>
    `).join('');

    $$('.buy-button[data-product]').forEach(button => {
        button.addEventListener('click', () => {
            buyProduct(
                button.dataset.product,
                Number(button.dataset.price)
            );
        });
    });
}

function buyProduct(product, price) {
    const message = $('#shopMessage');

    if (state.points < price) {
        if (message) {
            message.textContent = 'No tienes suficientes puntos';
            message.className = 'shop-message error';
        }
        return;
    }

    state.points = Math.round(
        (state.points - price) * 100
    ) / 100;

    if (product === 'double') {
        state.upgrades.double += 5;
    }

    if (product === 'eliminate') {
        state.upgrades.eliminate++;
    }

    if (product === 'secondChance') {
        state.upgrades.secondChance++;
    }

    if (message) {
        message.textContent = 'Compra realizada correctamente';
        message.className = 'shop-message success';
    }

    updatePoints();
    saveState();
    renderShop();
}

// ==========================================
// CAMBIAR CATEGORÍA
// ==========================================

function setCategory(category) {
    if (!QUESTION_BANK[category]) return;

    state.category = category;
    state.questionIndex = 0;
    state.answeredInCycle = [];
    state.correctInCycle = 0;
    state.currentAttempt = null;
    timeLeft = QUESTION_TIME;

    questionLocked = false;

    $$('.category-btn').forEach(button => {
        button.classList.toggle(
            'active',
            button.dataset.category === category
        );
    });

    updateHomeProgress();
    saveState();
}

// ==========================================
// CONFIGURACIÓN
// ==========================================

function openSettings() {
    const modal = $('#settingsModal');
    if (!modal) return;

    modal.classList.remove('hidden');

    if ($('#soundToggle')) {
        $('#soundToggle').checked = state.sound;
    }

    if ($('#musicToggle')) {
        $('#musicToggle').checked = state.music;
    }

    $('#closeSettingsBtn')?.focus();
}

function closeSettings() {
    $('#settingsModal')?.classList.add('hidden');
}

function openResetConfirmation() {
    $('#confirmModal')?.classList.remove('hidden');
}

function closeResetConfirmation() {
    $('#confirmModal')?.classList.add('hidden');
}

function resetGame() {
    state = newDefaultState();

    saveState();

    closeResetConfirmation();
    closeSettings();

    $('#bottomNav')?.classList.add('hidden');

    $$('.category-btn').forEach(button => {
        button.classList.toggle(
            'active',
            button.dataset.category === state.category
        );
    });

    updatePoints();
    updateHomeProgress();
    showScreen('home');

    showToast('Progreso reiniciado correctamente');
}

// ==========================================
// NOTIFICACIONES
// ==========================================

function showToast(message) {
    const toast = $('#toast');

    if (!toast) {
        console.info(message);
        return;
    }

    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
    }, 3200);
}

// ==========================================
// EVENTOS E INICIALIZACIÓN
// ==========================================

function initializeGame() {
    createResultsScreen();
    // Comprobar estructura principal del HTML
    const requiredIds = [
        'homeScreen',
        'questionsScreen',
        'achievementsScreen',
        'shopScreen',
        'playBtn',
        'nextBtn',
        'pointsValue',
        'questionCounter',
        'categoryBadge',
        'questionText',
        'resultMessage',
        'answersGrid',
        'achievementsGrid',
        'shopGrid'
    ];

    const missing = requiredIds.filter(id => {
        return !document.getElementById(id);
    });

    if (missing.length > 0) {
        console.error(
            'Faltan elementos en index.html:',
            missing.join(', ')
        );
        return;
    }

    $('#playBtn').addEventListener('click', () => {
        $('#bottomNav')?.classList.remove('hidden');
        showScreen('questions');
    });

    $('#nextBtn').addEventListener('click', nextQuestion);

    $$('.category-btn').forEach(button => {
        button.addEventListener('click', () => {
            setCategory(button.dataset.category);
        });
    });

    $$('.nav-btn').forEach(button => {
        button.addEventListener('click', () => {
            showScreen(button.dataset.screen);
        });
    });

    $('#settingsBtn')?.addEventListener(
        'click',
        openSettings
    );

    $('#closeSettingsBtn')?.addEventListener(
        'click',
        closeSettings
    );

    $('#closeSettingsSecondaryBtn')?.addEventListener(
        'click',
        closeSettings
    );

    $('#resetBtn')?.addEventListener(
        'click',
        openResetConfirmation
    );

    $('#cancelResetBtn')?.addEventListener(
        'click',
        closeResetConfirmation
    );

    $('#confirmResetBtn')?.addEventListener(
        'click',
        resetGame
    );

    $('#soundToggle')?.addEventListener('change', event => {
        state.sound = event.target.checked;
        saveState();
    });

    $('#musicToggle')?.addEventListener('change', event => {
        state.music = event.target.checked;
        saveState();
    });

    $('#settingsModal')?.addEventListener('click', event => {
        if (event.target === $('#settingsModal')) {
            closeSettings();
        }
    });

    $('#confirmModal')?.addEventListener('click', event => {
        if (event.target === $('#confirmModal')) {
            closeResetConfirmation();
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            closeSettings();
            closeResetConfirmation();
        }
    });

    updatePoints();
    updateHomeProgress();

    $$('.category-btn').forEach(button => {
        button.classList.toggle(
            'active',
            button.dataset.category === state.category
        );
    });

    showScreen('home');
}

document.addEventListener('DOMContentLoaded', initializeGame);
