/* Derivado del sitio de CECATI 106. Véase AVISOS.md. */
(function () {
    "use strict";
    const COURSES = {
        papel: { name: "Encuadernación manual", pitch: "Construye un cuaderno plegado y cosido." },
        sonido: { name: "Paisajes sonoros", pitch: "Organiza sonidos de muestra en una escena breve." },
        color: { name: "Estudio del color", pitch: "Prueba contrastes y crea una paleta ilustrada." },
        huerto: { name: "Huerto en maceta", pitch: "Diseña la distribución de una maceta de cultivo." }
    };
    const QUESTIONS = [
        { q: "¿Con qué material empezarías?", opts: ["Papel", "Sonido", "Pigmentos", "Semillas"] },
        { q: "¿Qué actividad te atrae más?", opts: ["Plegar y coser", "Mezclar pistas", "Probar contrastes", "Planificar una siembra"] },
        { q: "¿Qué te gustaría llevarte?", opts: ["Un cuaderno", "Una grabación", "Una paleta", "Un plan de cultivo"] }
    ];
    const claves = Object.keys(COURSES);
    let idx = -1;
    let elecciones = [];
    let mount;

    function start() {
        idx = 0;
        elecciones = [];
        render();
    }

    function answer(optIndex) {
        if (!QUESTIONS[idx] || !claves[optIndex]) return;
        elecciones.push(claves[optIndex]);
        idx++;
        render();
    }

    // Implementación de demostración; la versión completa es privada.
    function winner() {
        const mejor = elecciones.find(opcion => elecciones.filter(x => x === opcion).length >= 2);
        return mejor || elecciones[elecciones.length - 1];
    }

    function render() {
        if (!mount) return;
        if (idx === -1) renderIntro();
        else if (idx < QUESTIONS.length) renderQuestion();
        else renderResult();
        const heading = mount.querySelector("h3");
        if (idx >= 0 && heading) { heading.tabIndex = -1; heading.focus(); }
    }

    function renderIntro() {
        mount.innerHTML =
            '<div class="quiz-intro">' +
            '<div class="quiz-emoji">🧭</div>' +
            '<h3>¿Qué taller probarías?</h3>' +
            '<p>Elige tres preferencias para ver una recomendación de muestra.</p>' +
            '<button class="btn btn-primary btn-large" data-action="start">Comenzar</button>' +
            '</div>';
    }

    function renderQuestion() {
        const Q = QUESTIONS[idx];
        const pct = Math.round(((idx + 1) / QUESTIONS.length) * 100);
        const opts = Q.opts.map((o, i) =>
            '<button class="quiz-option" data-opt="' + i + '">' + o + '</button>'
        ).join("");
        mount.innerHTML =
            '<div class="quiz-progress"><div class="quiz-progress-bar" style="width:' + pct + '%"></div></div>' +
            '<div class="quiz-step">Pregunta ' + (idx + 1) + ' de ' + QUESTIONS.length + '</div>' +
            '<h3 class="quiz-question">' + Q.q + '</h3>' +
            '<div class="quiz-options">' + opts + '</div>';
    }

    function renderResult() {
        const clave = winner();
        const curso = COURSES[clave];
        const coincidencias = elecciones.filter(x => x === clave).length;
        const motivo = coincidencias > 1
            ? "Coincide con " + coincidencias + " de tus preferencias."
            : "Las tres preferencias son distintas. Se priorizó el resultado que quieres llevarte.";
        mount.innerHTML = '<h3>' + curso.name + '</h3><p>' + motivo + '</p>' +
            '<button class="btn" data-action="restart">Repetir recorrido</button>';
    }
    document.addEventListener("DOMContentLoaded", () => {
        mount = document.getElementById("quiz-card");
        if (!mount) return;
        document.getElementById("catalogo").innerHTML = Object.values(COURSES).map(c =>
            "<article><h3>" + c.name + "</h3><p>" + c.pitch + "</p></article>"
        ).join("");
        render();

        mount.addEventListener("click", (e) => {
            const el = e.target.closest("[data-opt], [data-action]");
            if (!el) return;
            if (el.hasAttribute("data-opt")) {
                answer(parseInt(el.getAttribute("data-opt"), 10));
                mount.scrollIntoView({ block: "nearest" });
                return;
            }
            const action = el.getAttribute("data-action");
            if (action === "start" || action === "restart") start();
        });
    });
})();
