# Orientador de talleres

Vitrina derivada del sitio educativo original. Conserva el menú desplegable, los controles de accesibilidad y el recorrido del cuestionario. Cuatro talleres ficticios permiten explorar el catálogo y obtener una recomendación con tres preferencias.

**Versión de portafolio. El código completo es privado; disponible para revisión en entrevista.** La revisión se limita a materiales autorizados.

## Vista previa

Catálogo · `[CAPTURA_1]`  
Resultado explicado · `[CAPTURA_2]`

## Arquitectura

HTML semántico, CSS y JavaScript del navegador. Python sirve archivos estáticos solo en loopback. El navegador guarda las preferencias de accesibilidad en localStorage.

```mermaid
flowchart LR
    HTML[Catálogo HTML] --> Menu[Menú y navegación]
    HTML --> Acc[Ajustes de accesibilidad]
    Acc --> Local[Preferencias locales]
    HTML --> Quiz[Cuestionario]
    Quiz --> Datos[Cuatro talleres ficticios]
    Datos --> Fin[Resultado explicado]
```

## Ejecutar

Cuando el titular haya autorizado la publicación y el repositorio esté disponible en la cuenta prevista:

```powershell
git clone https://github.com/juanjosealvaradolagunes/cecati_accounting_site-showcase.git
cd cecati_accounting_site-showcase
```

Desde la copia, con Python 3.10 o posterior:

```powershell
Copy-Item .env.example .env
python -B servir.py
```

Abre `http://127.0.0.1:8080`. La variable `PORT` del archivo local cambia el puerto. El sitio no requiere compilación ni dependencias remotas.

## Pruebas y decisiones técnicas

```powershell
python -B pruebas/verificar.py
```

La prueba abre Chrome, Edge o Chromium en modo sin interfaz. Se puede indicar su ejecutable con `BROWSER_EXE`. Comprueba catálogo, apertura y cierre de menú, foco de teclado, mayoría y desempate, reinicio, escala del texto, contraste, tema y persistencia al recargar.

Separar la navegación «pregunta → respuesta → resultado» de las reglas permite revisar el recorrido original con datos inventados. La regla de demostración escoge la opción mayoritaria y, en caso de empate, prioriza la preferencia final. Devolver el foco a la pregunta tras cada cambio mantiene el recorrido accesible al usar el teclado.

## English

A reduced version of an educational website, retaining its original menu, accessibility controls, and quiz rendering flow. All workshop data and recommendation rules are fictional. Run the Python server locally and use the browser-based checks above.

## Autor y licencia

Juan Jose Alvarado Lagunes · [Portafolio](https://universotjsx.com) · [GitHub](https://github.com/juanjosealvaradolagunes) · [LinkedIn](https://www.linkedin.com/in/juan-jose-alvarado-lagunes-16b56729b).

Todos los derechos reservados. Los componentes derivados conservan la atribución institucional. [Licencia](LICENSE) · [Avisos](AVISOS.md).
