# Copyright (c) 2026 Juan Jose Alvarado Lagunes.
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
import re
import shutil
import subprocess
import tempfile

raiz = Path(__file__).resolve().parents[1]
class Archivos(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path != "/prueba":
            return super().do_GET()
        datos = (raiz / "pruebas/recorrido.html").read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.end_headers()
        self.wfile.write(datos)

    def log_message(self, *_):
        pass

browser = os.getenv("BROWSER_EXE") or shutil.which("chromium") or shutil.which("google-chrome")
if not browser:
    for posible in [r"C:\Program Files\Google\Chrome\Application\chrome.exe",
                    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"]:
        if Path(posible).is_file():
            browser = posible
            break
if not browser:
    raise SystemExit("Indica el ejecutable de Chromium, Chrome o Edge en BROWSER_EXE.")
with ThreadingHTTPServer(("127.0.0.1", 0), partial(Archivos, directory=str(raiz / "sitio"))) as servidor:
    Thread(target=servidor.serve_forever, daemon=True).start()
    try:
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as perfil:
            args = [browser, "--headless", "--disable-gpu", "--disable-background-networking",
                    "--disable-extensions", "--no-first-run", "--disable-sync", "--no-proxy-server",
                    "--user-data-dir=" + perfil, "--virtual-time-budget=4500", "--dump-dom",
                    f"http://127.0.0.1:{servidor.server_port}/prueba"]
            proceso = subprocess.run(args, capture_output=True, timeout=40)
            resultado = re.search(r'<output id="resultado">([^<]*)</output>', proceso.stdout.decode("utf-8", "replace"))
            mensaje = resultado.group(1) if resultado else "Sin resultado del navegador"
            print(mensaje)
            if proceso.returncode or not mensaje.startswith("OK 11 "):
                raise SystemExit(1)
    finally:
        servidor.shutdown()
