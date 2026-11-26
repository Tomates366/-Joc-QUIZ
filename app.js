const preguntas = [
    {
        pregunta: "¿Cuál es la capital de Francia?",
        respuestas: ["Madrid", "París", "Roma", "Lisboa"],
        correcta: 1
    },
    {
        pregunta: "¿Cuál de estos lenguajes se utiliza para dar estilo a una web?",
        respuestas: ["HTML", "CSS", "Java", "SQL"],
        correcta: 1
    },
    {
        pregunta: "¿Qué etiqueta se utiliza para crear un enlace en HTML?",
        respuestas: ["<p>", "<img>", "<a>", "<h1>"],
        correcta: 2
    },
    {
        pregunta: "¿JavaScript permite añadir interactividad a una página web?",
        respuestas: ["Verdadero", "Falso"],
        correcta: 0
    },
    {
        pregunta: "¿Cuál de estos elementos se utiliza para guardar datos en SQL?",
        respuestas: ["Una tabla", "Un color", "Un botón", "Una imagen"],
        correcta: 0
    }
];

let puntos = 125.50;
let preguntaActual = 0;
let respuestasCorrectas = 0;
let respuestasContestadas = 0;
let rachaActual = 0;
let respuestaSeleccionada = false;

let puntosDoblesRestantes = 0;
let eliminarRespuestaDisponible = 0;
let segundaOportunidadDisponible = 0;

const pantallas = document.querySelectorAll(".pantalla");
const botonesMenu = document.querySelectorAll(".boton-menu");

const elementoPuntos = document.getElementById("puntos");
const numeroPregunta = document.getElementById("numero-pregunta");
const textoPregunta = document.getElementById("texto-pregunta");
const contenedorRespuestas = document.getElementById("contenedor-respuestas");
const resultado = document.getElementById("resultado");
const botonSiguiente = document.getElementById("boton-siguiente");

const mensajeTienda = document.getElementById("mensaje-tienda");

const modalConfiguracion = document.getElementById("modal-configuracion");
const botonConfiguracion = document.getElementById("boton-configuracion");
const cerrarConfiguracion = document.getElementById("cerrar-configuracion");
const botonReiniciar = document.getElementById("boton-reiniciar");

function actualizarPuntos() {
    elementoPuntos.textContent = puntos.toFixed(2).replace(".", ",");
}

function mostrarPantalla(idPantalla) {
    pantallas.forEach(function (pantalla) {
        pantalla.classList.remove("activa");
    });

    const pantallaSeleccionada = document.getElementById(idPantalla);

    if (pantallaSeleccionada) {
        pantallaSeleccionada.classList.add("activa");
    }

    actualizarMenuActivo(idPantalla);
}

function actualizarMenuActivo(idPantalla) {
    botonesMenu.forEach(function (boton) {
        boton.classList.remove(
            "activo-preguntas",
            "activo-logros",
            "activo-tienda"
        );
    });

    if (idPantalla === "pantalla-preguntas") {
        document
            .getElementById("menu-preguntas")
            .classList.add("activo-preguntas");
    }

    if (idPantalla === "pantalla-logros") {
        document
            .getElementById("menu-logros")
            .classList.add("activo-logros");
    }

    if (idPantalla === "pantalla-tienda") {
        document
            .getElementById("menu-tienda")
            .classList.add("activo-tienda");
    }
}

function mostrarPregunta() {
    respuestaSeleccionada = false;
    botonSiguiente.disabled = true;

    resultado.textContent = "";
    resultado.className = "resultado";

    const pregunta = preguntas[preguntaActual];

    numeroPregunta.textContent =
        "Pregunta " +
        (preguntaActual + 1) +
        " de " +
        preguntas.length;

    textoPregunta.textContent = pregunta.pregunta;
    contenedorRespuestas.innerHTML = "";

    pregunta.respuestas.forEach(function (respuesta, indice) {
        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "boton-respuesta";

        const letra = String.fromCharCode(65 + indice);
        boton.textContent = letra + ". " + respuesta;

        boton.addEventListener("click", function () {
            comprobarRespuesta(indice, boton);
        });

        contenedorRespuestas.appendChild(boton);
    });

    aplicarEliminarRespuesta();
}

function aplicarEliminarRespuesta() {
    if (eliminarRespuestaDisponible <= 0) {
        return;
    }

    const pregunta = preguntas[preguntaActual];
    const botones = Array.from(
        contenedorRespuestas.querySelectorAll(".boton-respuesta")
    );

    const indicesIncorrectos = pregunta.respuestas
        .map(function (_, indice) {
            return indice;
        })
        .filter(function (indice) {
            return indice !== pregunta.correcta;
        });

    const indiceAleatorio =
        indicesIncorrectos[
            Math.floor(Math.random() * indicesIncorrectos.length)
        ];

    botones[indiceAleatorio].style.visibility = "hidden";
    eliminarRespuestaDisponible--;
}

function comprobarRespuesta(indiceElegido, botonElegido) {
    if (respuestaSeleccionada) {
        return;
    }

    const pregunta = preguntas[preguntaActual];
    const botones = contenedorRespuestas.querySelectorAll(".boton-respuesta");

    if (
        indiceElegido !== pregunta.correcta &&
        segundaOportunidadDisponible > 0
    ) {
        botonElegido.classList.add("incorrecta");
        botonElegido.disabled = true;

        segundaOportunidadDisponible--;

        resultado.textContent =
            "Respuesta incorrecta. Tienes una segunda oportunidad.";
        resultado.className = "resultado incorrecto";

        return;
    }

    respuestaSeleccionada = true;
    respuestasContestadas++;

    botones.forEach(function (boton, indice) {
        boton.disabled = true;

        if (indice === pregunta.correcta) {
            boton.classList.add("correcta");
        }
    });

    if (indiceElegido === pregunta.correcta) {
        botonElegido.classList.add("correcta");

        let puntosGanados = 1;

        if (puntosDoblesRestantes > 0) {
            puntosGanados = 2;
            puntosDoblesRestantes--;
        }

        puntos += puntosGanados;
        respuestasCorrectas++;
        rachaActual++;

        resultado.textContent =
            "¡Respuesta correcta! +" +
            puntosGanados.toFixed(2).replace(".", ",") +
            " puntos";

        resultado.className = "resultado correcto";
    } else {
        botonElegido.classList.add("incorrecta");

        rachaActual = 0;

        if (puntosDoblesRestantes > 0) {
            puntosDoblesRestantes--;
        }

        resultado.textContent = "Respuesta incorrecta";
        resultado.className = "resultado incorrecto";
    }

    actualizarPuntos();
    actualizarProgresos();

    botonSiguiente.disabled = false;
}

function siguientePregunta() {
    preguntaActual++;

    if (preguntaActual >= preguntas.length) {
        preguntaActual = 0;

        resultado.textContent =
            "Has terminado el cuestionario. Vuelves a empezar.";
    }

    mostrarPregunta();
}

function actualizarProgresos() {
    const porcentajePrincipal = Math.min(
        (respuestasContestadas / preguntas.length) * 100,
        100
    );

    document.getElementById("barra-principal").style.width =
        porcentajePrincipal + "%";

    document.getElementById("porcentaje-principal").textContent =
        Math.round(porcentajePrincipal) + " %";

    document.getElementById("texto-progreso-principal").textContent =
        Math.min(respuestasContestadas, preguntas.length) +
        " de " +
        preguntas.length +
        " preguntas respondidas";

    actualizarLogro(
        "progreso-principiante",
        "barra-principiante",
        respuestasCorrectas,
        10
    );

    actualizarLogro(
        "progreso-racha",
        "barra-racha",
        rachaActual,
        5
    );

    actualizarLogro(
        "progreso-experto",
        "barra-experto",
        respuestasCorrectas,
        100
    );
}

function actualizarLogro(idTexto, idBarra, progreso, objetivo) {
    const progresoVisible = Math.min(progreso, objetivo);
    const porcentaje = (progresoVisible / objetivo) * 100;

    document.getElementById(idTexto).textContent =
        "Progreso: " + progresoVisible + "/" + objetivo;

    document.getElementById(idBarra).style.width =
        porcentaje + "%";
}

function comprarProducto(producto, precio) {
    if (puntos < precio) {
        mensajeTienda.textContent =
            "No tienes suficientes puntos para comprar esta mejora.";

        mensajeTienda.style.color = "#ff5c70";
        return;
    }

    puntos -= precio;

    if (producto === "Puntos dobles") {
        puntosDoblesRestantes += 5;
    }

    if (producto === "Eliminar respuesta") {
        eliminarRespuestaDisponible++;
    }

    if (producto === "Segunda oportunidad") {
        segundaOportunidadDisponible++;
    }

    actualizarPuntos();

    mensajeTienda.textContent =
        "Has comprado: " + producto + ".";

    mensajeTienda.style.color = "#35d07f";
}

function reiniciarPartida() {
    puntos = 125.50;
    preguntaActual = 0;
    respuestasCorrectas = 0;
    respuestasContestadas = 0;
    rachaActual = 0;

    puntosDoblesRestantes = 0;
    eliminarRespuestaDisponible = 0;
    segundaOportunidadDisponible = 0;

    actualizarPuntos();
    actualizarProgresos();
    mostrarPregunta();

    modalConfiguracion.classList.add("oculto");
    mostrarPantalla("menu-principal");
}

document.getElementById("boton-jugar").addEventListener("click", function () {
    mostrarPantalla("pantalla-preguntas");
});

botonesMenu.forEach(function (boton) {
    boton.addEventListener("click", function () {
        const pantallaDestino = boton.dataset.pantalla;
        mostrarPantalla(pantallaDestino);
    });
});

botonSiguiente.addEventListener("click", siguientePregunta);

document.querySelectorAll(".boton-comprar").forEach(function (boton) {
    boton.addEventListener("click", function () {
        const producto = boton.dataset.producto;
        const precio = Number(boton.dataset.precio);

        comprarProducto(producto, precio);
    });
});

botonConfiguracion.addEventListener("click", function () {
    modalConfiguracion.classList.remove("oculto");
});

cerrarConfiguracion.addEventListener("click", function () {
    modalConfiguracion.classList.add("oculto");
});

modalConfiguracion.addEventListener("click", function (evento) {
    if (evento.target === modalConfiguracion) {
        modalConfiguracion.classList.add("oculto");
    }
});

botonReiniciar.addEventListener("click", reiniciarPartida);

actualizarPuntos();
actualizarProgresos();
mostrarPregunta();