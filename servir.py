# Copyright (c) 2026 Juan Jose Alvarado Lagunes.
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os

raiz = Path(__file__).resolve().parent
config = raiz / ".env"
valores = dict(linea.split("=", 1) for linea in config.read_text().splitlines()
               if "=" in linea and not linea.lstrip().startswith("#")) if config.exists() else {}
puerto = int(os.environ.get("PORT", valores.get("PORT", "8080")))
sitio = partial(SimpleHTTPRequestHandler, directory=str(raiz / "sitio"))
with ThreadingHTTPServer(("127.0.0.1", puerto), sitio) as servidor:
    print(f"Catálogo disponible en http://127.0.0.1:{servidor.server_port}", flush=True)
    servidor.serve_forever()
