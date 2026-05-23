"""Локальный сервер: всегда отдаёт файлы из папки этого скрипта."""
import http.server
import os
import socketserver
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))
INDEX = os.path.join(ROOT, "index.html")

if not os.path.isfile(INDEX):
    print("Не найден index.html в папке:")
    print(ROOT)
    sys.exit(1)


class SiteHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        if self.path in ("/", ""):
            self.path = "/index.html"
        return super().do_GET()


def start(port):
    with socketserver.TCPServer(("127.0.0.1", port), SiteHandler) as httpd:
        print(f"Папка сайта: {ROOT}")
        print(f"Откройте в браузере: http://127.0.0.1:{port}/")
        print("Остановка: Ctrl+C")
        httpd.serve_forever()


def main():
    for port in (8765, 8766, 8770):
        try:
            start(port)
            return
        except OSError as err:
            if getattr(err, "winerror", None) == 10048 or err.errno in (98, 48):
                print(f"Порт {port} занят, пробую следующий…")
                continue
            print(f"Ошибка запуска: {err}")
            sys.exit(1)

    print("Все порты заняты. Закройте другие окна с python (Ctrl+C) и запустите снова.")
    sys.exit(1)


if __name__ == "__main__":
    main()
