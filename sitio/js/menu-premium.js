/* Derivado del sitio de CECATI 106. Atribución en AVISOS.md. */
(function () {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {
        const drops = Array.from(document.querySelectorAll(".nav-drop"));
        if (!drops.length) return;
        const mobileToggle = document.querySelector(".mobile-toggle");

        const close = (drop) => {
            drop.classList.remove("open");
            const btn = drop.querySelector(".nav-drop-btn");
            if (btn) btn.setAttribute("aria-expanded", "false");
        };
        const closeAll = (except) => drops.forEach(d => { if (d !== except) close(d); });

        drops.forEach(drop => {
            const btn = drop.querySelector(".nav-drop-btn");
            if (!btn) return;
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const willOpen = !drop.classList.contains("open");
                closeAll(drop);
                drop.classList.toggle("open", willOpen);
                btn.setAttribute("aria-expanded", String(willOpen));
            });
        });

        // Elegir una sección cierra los grupos (main.js ya cierra el panel)
        document.querySelectorAll(".nav-drop-menu .nav-link").forEach(a => {
            a.addEventListener("click", () => closeAll());
        });

        // Clic fuera del menú y tecla Escape cierran los grupos
        document.addEventListener("click", (e) => {
            if (!e.target.closest(".nav-drop")) closeAll();
        });
        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                const active = document.activeElement?.closest(".nav-drop.open");
                closeAll();
                active?.querySelector(".nav-drop-btn")?.focus();
            }
        });

        // Al abrir/cerrar la hamburguesa, los grupos parten cerrados
        if (mobileToggle) mobileToggle.addEventListener("click", () => closeAll());
    });
})();
