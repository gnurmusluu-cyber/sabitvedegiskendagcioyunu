#!/usr/bin/env python3
"""
Kod Zirvesi – Kalıcı SQLite Veritabanlı Yerel / Okul Ağı (LAN) Sunucusu
Hiçbir harici Python paketi gerektirmez (Python 3 standart kütüphanesi).
Bulut (Firebase) yapılandırması yapılmadan önce tüm çok oyunculu özellikleri
ve kalıcı veritabanını anında test etmek için çalıştırabilirsiniz:

    python3 server.py
"""

import json
import os
import queue
import sqlite3
import threading
import time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, unquote, urlparse

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(BASE_DIR, "kod_zirvesi.db")
PORT = int(os.environ.get("PORT", "8080"))

db_lock = threading.Lock()
sse_clients = set()
sse_lock = threading.Lock()


def init_db():
    with db_lock:
        conn = sqlite3.connect(DB_PATH)
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS players (
                id TEXT PRIMARY KEY,
                branch TEXT NOT NULL,
                data_json TEXT NOT NULL,
                updated_at INTEGER NOT NULL
            )
            """
        )
        conn.commit()
        conn.close()


def get_all_players():
    with db_lock:
        conn = sqlite3.connect(DB_PATH)
        rows = conn.execute("SELECT data_json FROM players ORDER BY updated_at DESC").fetchall()
        conn.close()
    players = []
    for (raw,) in rows:
        try:
            players.append(json.loads(raw))
        except json.JSONDecodeError:
            continue
    return players


def upsert_player(player_id, payload):
    branch = str(payload.get("branch", "9-A"))
    updated_at = int(payload.get("updatedAt") or int(time.time() * 1000))
    payload["id"] = player_id
    payload["updatedAt"] = updated_at
    raw = json.dumps(payload, ensure_ascii=False)
    with db_lock:
        conn = sqlite3.connect(DB_PATH)
        conn.execute(
            """
            INSERT INTO players (id, branch, data_json, updated_at)
            VALUES (?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                branch = excluded.branch,
                data_json = excluded.data_json,
                updated_at = excluded.updated_at
            """,
            (player_id, branch, raw, updated_at),
        )
        conn.commit()
        conn.close()
    broadcast_players()


def delete_players(branch=None):
    with db_lock:
        conn = sqlite3.connect(DB_PATH)
        if branch and branch != "ALL":
            conn.execute("DELETE FROM players WHERE branch = ?", (branch,))
        else:
            conn.execute("DELETE FROM players")
        conn.commit()
        conn.close()
    broadcast_players()


def broadcast_players():
    payload = json.dumps({"players": get_all_players()}, ensure_ascii=False)
    msg = f"data: {payload}\n\n".encode("utf-8")
    with sse_lock:
        dead = []
        for q in sse_clients:
            try:
                q.put_nowait(msg)
            except Exception:
                dead.append(q)
        for q in dead:
            sse_clients.discard(q)


class KodZirvesiHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def log_message(self, format, *args):
        # Konsolu temiz tut
        pass

    def _send_json(self, obj, status=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json({"ok": True, "engine": "sqlite", "db": os.path.basename(DB_PATH)})
            return

        if parsed.path == "/api/players":
            self._send_json({"players": get_all_players()})
            return

        if parsed.path == "/api/stream":
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream; charset=utf-8")
            self.send_header("Cache-Control", "no-cache")
            self.send_header("Connection", "keep-alive")
            self.end_headers()

            client_q = queue.Queue(maxsize=30)
            with sse_lock:
                sse_clients.add(client_q)

            try:
                initial = json.dumps({"players": get_all_players()}, ensure_ascii=False)
                self.wfile.write(f"data: {initial}\n\n".encode("utf-8"))
                self.wfile.flush()

                while True:
                    try:
                        chunk = client_q.get(timeout=20)
                        self.wfile.write(chunk)
                        self.wfile.flush()
                    except queue.Empty:
                        self.wfile.write(b": keepalive\n\n")
                        self.wfile.flush()
            except (BrokenPipeError, ConnectionResetError, OSError):
                pass
            finally:
                with sse_lock:
                    sse_clients.discard(client_q)
            return

        super().do_GET()

    def do_PUT(self):
        parsed = urlparse(self.path)
        if parsed.path.startswith("/api/players/"):
            player_id = unquote(parsed.path[len("/api/players/"):]).strip()
            if not player_id:
                self._send_json({"error": "Missing player id"}, status=400)
                return
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(length)
            try:
                payload = json.loads(raw.decode("utf-8"))
            except Exception:
                self._send_json({"error": "Invalid JSON"}, status=400)
                return
            upsert_player(player_id, payload)
            self._send_json({"ok": True, "id": player_id})
            return

        self._send_json({"error": "Not found"}, status=404)

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/players":
            qs = parse_qs(parsed.query)
            branch = qs.get("branch", [None])[0]
            delete_players(branch)
            self._send_json({"ok": True})
            return
        self._send_json({"error": "Not found"}, status=404)


if __name__ == "__main__":
    init_db()
    server = ThreadingHTTPServer(("0.0.0.0", PORT), KodZirvesiHandler)
    print(f"🏔️  Kod Zirvesi sunucusu çalışıyor: http://localhost:{PORT}")
    print(f"💾  Kalıcı SQLite veritabanı: {DB_PATH}")
    print("🎓  Öğretmen Paneli PIN: 1234")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nSunucu kapatılıyor...")
        server.server_close()
