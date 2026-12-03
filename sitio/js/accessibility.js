/* Derivado del sitio de CECATI 106. Atribución en AVISOS.md. */
(function () {
    const KEY = "catalogo_demo_a11y";
    const FONT_LEVELS = [100, 110, 122]; // %
    const state = { font: 0, dark: false, contrast: false };

    function load() {
        try {
            const saved = JSON.parse(localStorage.getItem(KEY));
            if (saved && typeof saved === "object") Object.assign(state, saved);
        } catch (e) { /* ignore */ }
    }

    function save() {
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    }

    function apply() {
        document.documentElement.style.fontSize = FONT_LEVELS[state.font] + "%";
        if (document.body) {
            document.body.classList.toggle("a11y-dark", state.dark);
            document.body.classList.toggle("a11y-contrast", state.contrast);
        }
        const dark = document.querySelector('[data-a11y="dark"]');
        const contrast = document.querySelector('[data-a11y="contrast"]');
        if (dark) dark.setAttribute("aria-pressed", state.dark ? "true" : "false");
        if (contrast) contrast.setAttribute("aria-pressed", state.contrast ? "true" : "false");
    }

    function inject() {
        if (document.getElementById("a11y-widget")) return;
        const w = document.createElement("div");
        w.id = "a11y-widget";
        w.innerHTML = `
            <button class="a11y-fab" aria-label="Opciones de accesibilidad" aria-expanded="false" title="Accesibilidad">Aa
                
            </button>
            <div class="a11y-panel" role="dialog" aria-label="Opciones de accesibilidad" hidden>
                <div class="a11y-panel-head"> Accesibilidad</div>
                <div class="a11y-row">
                    <span>Tamaño de texto</span>
                    <div class="a11y-font-btns">
                        <button type="button" data-a11y="font-dec" aria-label="Reducir texto">A−</button>
                        <button type="button" data-a11y="font-reset" aria-label="Texto normal">A</button>
                        <button type="button" data-a11y="font-inc" aria-label="Aumentar texto">A+</button>
                    </div>
                </div>
                <button type="button" class="a11y-toggle" data-a11y="contrast" aria-pressed="false">
                     Alto contraste
                </button>
                <button type="button" class="a11y-toggle" data-a11y="dark" aria-pressed="false">
                     Modo oscuro
                </button>
                <button type="button" class="a11y-reset" data-a11y="reset">
                     Restablecer
                </button>
            </div>`;
        document.body.appendChild(w);

        const fab = w.querySelector(".a11y-fab");
        const panel = w.querySelector(".a11y-panel");

        const openPanel = () => { panel.removeAttribute("hidden"); fab.setAttribute("aria-expanded", "true"); };
        const closePanel = () => { panel.setAttribute("hidden", ""); fab.setAttribute("aria-expanded", "false"); };

        fab.addEventListener("click", (e) => {
            e.stopPropagation();
            panel.hasAttribute("hidden") ? openPanel() : closePanel();
        });

        w.addEventListener("click", (e) => {
            const b = e.target.closest("[data-a11y]");
            if (!b) return;
            const a = b.getAttribute("data-a11y");
            if (a === "font-inc") state.font = Math.min(state.font + 1, FONT_LEVELS.length - 1);
            else if (a === "font-dec") state.font = Math.max(state.font - 1, 0);
            else if (a === "font-reset") state.font = 0;
            else if (a === "contrast") state.contrast = !state.contrast;
            else if (a === "dark") state.dark = !state.dark;
            else if (a === "reset") { state.font = 0; state.dark = false; state.contrast = false; }
            apply();
            save();
        });

        // Cerrar al hacer clic fuera o con Escape
        document.addEventListener("click", (e) => {
            if (!w.contains(e.target) && !panel.hasAttribute("hidden")) closePanel();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape" && !panel.hasAttribute("hidden")) { closePanel(); fab.focus(); }
        });
    }

    load();
    // Aplica el tamaño de texto cuanto antes para reducir el parpadeo
    document.documentElement.style.fontSize = FONT_LEVELS[state.font] + "%";
    document.addEventListener("DOMContentLoaded", () => {
        inject();
        apply();
    });
})();
