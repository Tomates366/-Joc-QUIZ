
'use strict';

// ==========================================
// QUIZ MASTER - SISTEMA DE IDIOMAS
// ==========================================

// Este archivo traduce la interfaz sin modificar
// las funciones principales de app.js.

(() => {
  const KEY = 'quizMasterLanguage';

  const OPTIONS = ['es', 'ca', 'en'];

  let lang = OPTIONS.includes(localStorage.getItem(KEY))
    ? localStorage.getItem(KEY)
    : 'es';

  const originalByNode = new WeakMap();
  const lastWrittenByNode = new WeakMap();

  // ==========================================
  // TRADUCCIONES
  // ==========================================

  const TRANSLATIONS = {
    ca: {
      'Responde, consigue puntos y mejora': 'Respon, aconsegueix punts i millora',
      'puntos': 'punts',
      'JUGAR': 'JUGAR',
      'Responde preguntas y consigue puntos': 'Respon preguntes i aconsegueix punts',
      'Progreso actual': 'Progrés actual',
      'Elige una categoría': 'Tria una categoria',

      '💻 PROGRAMACIÓN': '💻 PROGRAMACIÓ',
      '🎮 VIDEOJUEGOS': '🎮 VIDEOJOCS',
      '🌍 CULTURA GENERAL': '🌍 CULTURA GENERAL',

      'Programación': 'Programació',
      'Videojuegos': 'Videojocs',
      'Cultura general': 'Cultura general',

      'Menú principal': 'Menú principal',
      'Preguntas': 'Preguntes',
      'Cargando pregunta...': 'Carregant pregunta...',
      'SIGUIENTE PREGUNTA': 'PREGUNTA SEGÜENT',

      'LOGROS': 'ASSOLIMENTS',
      'TIENDA': 'BOTIGA',
      'MENÚ': 'MENÚ',

      'Completa retos para conseguir mejoras permanentes':
        'Completa reptes per aconseguir millores permanents',

      'Gasta tus puntos en mejoras temporales':
        'Gasta els punts en millores temporals',

      'Configuración': 'Configuració',
      '🔊 Sonido': '🔊 So',
      '🎵 Música': '🎵 Música',
      '🌐 Idioma': '🌐 Idioma',

      'REINICIAR PARTIDA': 'REINICIAR PARTIDA',
      'CERRAR': 'TANCAR',

      '¿Reiniciar la partida?': 'Vols reiniciar la partida?',

      'Se borrarán los puntos, el progreso, los logros y las mejoras.':
        'S’esborraran els punts, el progrés, els assoliments i les millores.',

      'SÍ, REINICIAR': 'SÍ, REINICIA',
      'CANCELAR': 'CANCEL·LAR',

      'RESULTADOS FINALES': 'RESULTATS FINALS',
      'VOLVER A JUGAR': 'TORNAR A JUGAR',
      'VOLVER AL MENÚ': 'TORNAR AL MENÚ',

      '¡Partida completada! Puedes volver a jugar.':
        'Partida completada! Pots tornar a jugar.',

      'Principiante': 'Principiant',
      'Racha perfecta': 'Ratxa perfecta',
      'Experto': 'Expert',

      'Responde correctamente 10 preguntas':
        'Respon correctament 10 preguntes',

      'Responde correctamente 5 preguntas seguidas':
        'Respon correctament 5 preguntes seguides',

      'Responde correctamente 100 preguntas':
        'Respon correctament 100 preguntes',

      'Una ayuda adicional': 'Una ajuda addicional',
      'Puntos dobles': 'Punts dobles',
      'Eliminar respuesta': 'Eliminar resposta',
      'Segunda oportunidad': 'Segona oportunitat',

      'Consigue el doble de puntos durante las siguientes 5 preguntas.':
        'Aconsegueix el doble de punts durant les 5 preguntes següents.',

      'Elimina una respuesta incorrecta en la siguiente pregunta.':
        'Elimina una resposta incorrecta a la pregunta següent.',

      'Permite volver a responder después de fallar una pregunta.':
        'Permet tornar a respondre després de fallar una pregunta.',

      'COMPRAR': 'COMPRAR',
      'Compra realizada correctamente': 'Compra feta correctament',
      'No tienes suficientes puntos': 'No tens prou punts',

      '¡Respuesta correcta!': 'Resposta correcta!',
      'Respuesta incorrecta': 'Resposta incorrecta',
      '¡Se acabó el tiempo!': 'S’ha acabat el temps!',

      'Tienes una segunda oportunidad. Inténtalo otra vez.':
        'Tens una segona oportunitat. Torna-ho a provar.',

      'Respuesta incorrecta. Tienes una segunda oportunidad.':
        'Resposta incorrecta. Tens una segona oportunitat.',

      'Progreso reiniciado correctamente':
        'Progrés reiniciat correctament'
    },

    en: {
      'Responde, consigue puntos y mejora': 'Answer, earn points and improve',
      'puntos': 'points',
      'JUGAR': 'PLAY',
      'Responde preguntas y consigue puntos': 'Answer questions and earn points',
      'Progreso actual': 'Current progress',
      'Elige una categoría': 'Choose a category',

      '💻 PROGRAMACIÓN': '💻 PROGRAMMING',
      '🎮 VIDEOJUEGOS': '🎮 VIDEO GAMES',
      '🌍 CULTURA GENERAL': '🌍 GENERAL KNOWLEDGE',

      'Programación': 'Programming',
      'Videojuegos': 'Video games',
      'Cultura general': 'General knowledge',

      'Menú principal': 'Main menu',
      'Preguntas': 'Questions',
      'Cargando pregunta...': 'Loading question...',
      'SIGUIENTE PREGUNTA': 'NEXT QUESTION',

      'LOGROS': 'ACHIEVEMENTS',
      'TIENDA': 'SHOP',
      'MENÚ': 'MENU',

      'Completa retos para conseguir mejoras permanentes':
        'Complete challenges to earn permanent upgrades',

      'Gasta tus puntos en mejoras temporales':
        'Spend your points on temporary upgrades',

      'Configuración': 'Settings',
      '🔊 Sonido': '🔊 Sound',
      '🎵 Música': '🎵 Music',
      '🌐 Idioma': '🌐 Language',

      'REINICIAR PARTIDA': 'RESET GAME',
      'CERRAR': 'CLOSE',

      '¿Reiniciar la partida?': 'Reset the game?',

      'Se borrarán los puntos, el progreso, los logros y las mejoras.':
        'Points, progress, achievements and upgrades will be deleted.',

      'SÍ, REINICIAR': 'YES, RESET',
      'CANCELAR': 'CANCEL',

      'RESULTADOS FINALES': 'FINAL RESULTS',
      'VOLVER A JUGAR': 'PLAY AGAIN',
      'VOLVER AL MENÚ': 'BACK TO MENU',

      '¡Partida completada! Puedes volver a jugar.':
        'Game complete! You can play again.',

      'Principiante': 'Beginner',
      'Racha perfecta': 'Perfect streak',
      'Experto': 'Expert',

      'Responde correctamente 10 preguntas':
        'Answer 10 questions correctly',

      'Responde correctamente 5 preguntas seguidas':
        'Answer 5 questions in a row correctly',

      'Responde correctamente 100 preguntas':
        'Answer 100 questions correctly',

      'Una ayuda adicional': 'An extra hint',
      'Puntos dobles': 'Double points',
      'Eliminar respuesta': 'Remove an answer',
      'Segunda oportunidad': 'Second chance',

      'Consigue el doble de puntos durante las siguientes 5 preguntas.':
        'Earn double points for the next 5 questions.',

      'Elimina una respuesta incorrecta en la siguiente pregunta.':
        'Remove one incorrect answer from the next question.',

      'Permite volver a responder después de fallar una pregunta.':
        'Try again after an incorrect answer.',

      'COMPRAR': 'BUY',
      'Compra realizada correctamente': 'Purchase successful',
      'No tienes suficientes puntos': 'You do not have enough points',

      '¡Respuesta correcta!': 'Correct answer!',
      'Respuesta incorrecta': 'Incorrect answer',
      '¡Se acabó el tiempo!': 'Time is up!',

      'Tienes una segunda oportunidad. Inténtalo otra vez.':
        'You have a second chance. Try again.',

      'Respuesta incorrecta. Tienes una segunda oportunidad.':
        'Incorrect answer. You have a second chance.',

      'Progreso reiniciado correctamente':
        'Progress reset successfully'
    }
  };

  // ==========================================
  // TRADUCIR TEXTOS
  // ==========================================

  function translateText(text, language) {
    if (language === 'es') return text;

    const translations = TRANSLATIONS[language];
    const exact = translations[text];

    if (exact) return exact;

    let match;

    // Progreso de la partida
    if ((match = text.match(/^(\d+) de (\d+) preguntas respondidas$/))) {
      return language === 'ca'
        ? `${match[1]} de ${match[2]} preguntes respostes`
        : `${match[1]} of ${match[2]} questions answered`;
    }

    // Número de pregunta
    if ((match = text.match(/^Pregunta (\d+) de (\d+)$/))) {
      return language === 'ca'
        ? `Pregunta ${match[1]} de ${match[2]}`
        : `Question ${match[1]} of ${match[2]}`;
    }

    // Temporizador
    if ((match = text.match(/^⏱️ Tiempo: (\d+) s$/))) {
      return language === 'ca'
        ? `⏱️ Temps: ${match[1]} s`
        : `⏱️ Time: ${match[1]} s`;
    }

    // Resultados
    if ((match = text.match(/^Has acertado (\d+) de (\d+) preguntas\.$/))) {
      return language === 'ca'
        ? `Has encertat ${match[1]} de ${match[2]} preguntes.`
        : `You answered ${match[1]} out of ${match[2]} correctly.`;
    }

    // Progreso de logros
    if ((match = text.match(/^Progreso: (\d+)\/(\d+)$/))) {
      return language === 'ca'
        ? `Progrés: ${match[1]}/${match[2]}`
        : `Progress: ${match[1]}/${match[2]}`;
    }

    // Recompensas
    if ((match = text.match(/^Recompensa: (.+)$/))) {
      return language === 'ca'
        ? `Recompensa: ${translateText(match[1], language)}`
        : `Reward: ${translateText(match[1], language)}`;
    }

    if ((match = text.match(/^\+(\d+) % de puntos$/))) {
      return language === 'ca'
        ? `+${match[1]} % de punts`
        : `+${match[1]}% points`;
    }

    // Precio de tienda
    if ((match = text.match(/^🪙 ([\d.,]+) puntos$/))) {
      return language === 'ca'
        ? `🪙 ${match[1]} punts`
        : `🪙 ${match[1]} points`;
    }

    // Mejoras disponibles
    if ((match = text.match(/^(\d+) preguntas restantes$/))) {
      return language === 'ca'
        ? `${match[1]} preguntes restants`
        : `${match[1]} questions left`;
    }

    if ((match = text.match(/^(\d+) disponible\(s\)$/))) {
      return language === 'ca'
        ? `${match[1]} disponibles`
        : `${match[1]} available`;
    }

    if (text.startsWith('Activa: ')) {
      return (
        language === 'ca' ? 'Activa: ' : 'Active: '
      ) + translateText(text.slice(8), language);
    }

    // Puntos por respuesta correcta
    if ((match = text.match(/^¡Respuesta correcta! \+([\d.,]+) puntos$/))) {
      return (
        language === 'ca' ? 'Resposta correcta!' : 'Correct answer!'
      ) + ` +${match[1]} ` + (language === 'ca' ? 'punts' : 'points');
    }

    return text;
  }

  // ==========================================
  // NO TRADUCIR PREGUNTAS NI CÓDIGO
  // ==========================================

  function shouldSkip(node) {
    const parent = node.parentElement;

    return !parent || Boolean(
      parent.closest(
        'script, style, #questionText, #answersGrid, select, option'
      )
    );
  }

  // ==========================================
  // APLICAR EL IDIOMA
  // ==========================================

  function applyLanguage() {
    document.documentElement.lang = lang;

    const selected = document.getElementById('languageSelect');

    if (selected && selected.value !== lang) {
      selected.value = lang;
    }

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT
    );

    let node;

    while ((node = walker.nextNode())) {
      if (shouldSkip(node)) continue;

      const current = node.nodeValue;
      const previousWritten = lastWrittenByNode.get(node);

      // Guardar el texto original en castellano
      if (
        !originalByNode.has(node) ||
        (
          current !== previousWritten &&
          current !== originalByNode.get(node)
        )
      ) {
        originalByNode.set(node, current);
      }

      const source = originalByNode.get(node);

      const parts = source.match(/^(\s*)([\s\S]*?)(\s*)$/);

      const translated = parts
        ? parts[1] + translateText(parts[2], lang) + parts[3]
        : source;

      if (current !== translated) {
        node.nodeValue = translated;
      }

      lastWrittenByNode.set(node, translated);
    }
  }

  // ==========================================
  // INICIALIZAR SELECTOR
  // ==========================================

  function initializeLanguage() {
    const select = document.getElementById('languageSelect');

    if (!select) return;

    select.value = lang;

    select.addEventListener('change', () => {
      lang = OPTIONS.includes(select.value)
        ? select.value
        : 'es';

      // Guardar idioma elegido
      localStorage.setItem(KEY, lang);

      // Actualizar los textos
      applyLanguage();
    });

    // Traducir contenido que app.js crea dinámicamente,
    // por ejemplo logros, tienda y resultados.
    const observer = new MutationObserver(() => {
  observer.disconnect();

  applyLanguage();

  observer.observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true
  });
});

observer.observe(document.body, {
  childList: true,
  characterData: true,
  subtree: true
});

    applyLanguage();
  }

  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      initializeLanguage
    );
  } else {
    initializeLanguage();
  }
})();
