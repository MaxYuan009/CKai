"""Serve the Planion frontend and its starter API for local development."""

import argparse
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
from urllib.parse import urlsplit


FRONTEND_DIR = Path(__file__).resolve().parents[1] / "frontend"
FRONTEND_ROUTES = {
    "/": ("index.html", "text/html"),
    "/styles.css": ("styles.css", "text/css"),
    "/app.js": ("app.js", "text/javascript"),
}
API_ROUTES = {
    "/api/health": {"status": "ok"},
    "/api/events": {"events": []},
}


class PlanionHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.serve_route()

    def do_HEAD(self):
        self.serve_route()

    def serve_route(self):
        try:
            route = urlsplit(self.path).path
        except ValueError:
            self.send_error(HTTPStatus.BAD_REQUEST)
            return

        if route in API_ROUTES:
            body = json.dumps(API_ROUTES[route]).encode("utf-8")
            self.send_content(body, "application/json")
            return

        if route not in FRONTEND_ROUTES:
            self.send_error(HTTPStatus.NOT_FOUND)
            return

        filename, content_type = FRONTEND_ROUTES[route]
        try:
            body = (FRONTEND_DIR / filename).read_bytes()
        except FileNotFoundError:
            self.send_error(HTTPStatus.NOT_FOUND)
            return

        self.send_content(body, content_type)

    def send_content(self, body, content_type):
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", f"{content_type}; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000, help="Local port (default: 8000)")
    args = parser.parse_args()

    with ThreadingHTTPServer(("127.0.0.1", args.port), PlanionHandler) as server:
        print(f"Planion is running at http://127.0.0.1:{server.server_port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
