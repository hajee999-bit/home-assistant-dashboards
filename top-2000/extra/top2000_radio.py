"""Top 2000-plaats op het display van je versterker of luidspreker.
Geeft NPO Radio 2 ongewijzigd door, maar zet de plaats voor de titel en de artiest erachter:
"Nirvana - #1836 -3 Something In The Way - Nirvana".
Music Assistant stuurt die titel door naar de speler. Alleen bereikbaar op Home Assistant zelf.
python3 top2000_radio.py        doorgeefluik starten (stopt meteen als het al draait)
python3 top2000_radio.py uri    geeft het adres om af te spelen: het doorgeefluik, of de gewone zender als dat niet antwoordt"""
import json, os, re, socket, subprocess, sys, threading, time, urllib.request
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
import top2000 as T

BRON = "https://icecast.omroep.nl/radio2-bb-mp3"
POORT = 8127
STAP = 16000
UITSTEL = 5  # seconden: het geluid loopt achter op de titel (buffers van Music Assistant, AirPlay en versterker)
luisteraars = 0
slot = threading.Lock()
VERSIE = str(os.path.getmtime(__file__))


def met_plaats(titel):
    try:
        d = T.lees(T.BESTAND)
        r = T.zoek(titel, d["lijst"]) if d["jaar"] == time.localtime().tm_year else None
        if r:
            a, t = re.split(r"\s+[-–]\s+", titel, maxsplit=1)
            return "%s - #%d %s %s - %s" % (a, r[0], "(-)" if r[1] == "-" else r[1], t, a)
    except Exception as e:
        print("plaats", e, flush=True)
    return titel


def bron():
    return urllib.request.urlopen(urllib.request.Request(BRON, headers={"Icy-MetaData": "1", "User-Agent": "top2000-doorgeefluik"}), timeout=15)


class Luik(BaseHTTPRequestHandler):
    def log_message(self, *a):
        pass

    def do_HEAD(self):
        self.kop(False)

    def kop(self, icy):
        self.send_response(200)
        for k, v in (("Content-Type", "audio/mpeg"), ("icy-name", "NPO Radio2"), ("icy-br", "192"), ("icy-genre", "Mixed"), ("Cache-Control", "no-store"), ("Connection", "close")):
            self.send_header(k, v)
        if icy:
            self.send_header("icy-metaint", str(STAP))
        self.end_headers()

    def do_GET(self):
        global luisteraars
        if self.path == "/gezond":
            self.send_response(200); self.end_headers(); self.wfile.write(VERSIE.encode()); return
        icy = self.headers.get("Icy-MetaData") == "1"
        with slot:
            luisteraars += 1
        try:
            self.stroom(icy)
        except (ConnectionError, socket.timeout, OSError) as e:
            print(time.strftime("%H:%M:%S"), "klaar", e, flush=True)
        finally:
            with slot:
                luisteraars -= 1

    def stroom(self, icy):
        r = bron(); self.kop(icy); self.connection.settimeout(60)
        titel, gestuurd, buf = "", "", b""
        gelezen, verstuurd, wacht = 0, 0, []  # bytes van de zender, bytes doorgegeven, titels die nog wachten
        tempo = int(r.headers.get("icy-br", "192").split(",")[0]) * 125
        fouten = 0
        while True:
            try:
                mi = int(r.headers["icy-metaint"]); blok = b""
                while len(blok) < mi:
                    d = r.read(min(4000, mi - len(blok)))
                    if not d:
                        raise OSError("bron stopt")
                    blok += d; buf += d; gelezen += len(d)
                    while len(buf) >= STAP:
                        self.wfile.write(buf[:STAP]); buf = buf[STAP:]; verstuurd += STAP
                        while wacht and verstuurd >= wacht[0][0]:
                            titel = wacht.pop(0)[1]; print(time.strftime("%H:%M:%S"), titel, flush=True)
                        if icy:
                            if titel != gestuurd:
                                m = ("StreamTitle='%s';" % titel).encode("utf-8")[:4000]
                                m += b"\0" * (-len(m) % 16)
                                self.wfile.write(bytes([len(m) // 16]) + m); gestuurd = titel
                            else:
                                self.wfile.write(b"\0")
                n = r.read(1)[0] * 16
                if n:
                    m = re.search(r"StreamTitle='(.*?)';", r.read(n).rstrip(b"\0").decode("utf-8", "replace"))
                    if m:
                        nieuw = met_plaats(m.group(1))
                        # de eerste titel direct, elke volgende pas UITSTEL seconden verder in de stroom
                        wacht.append((gelezen + (UITSTEL * tempo if titel or wacht else 0), nieuw))
                fouten = 0
            except (IndexError, TypeError, urllib.error.URLError, socket.timeout, OSError) as e:
                if isinstance(e, (BrokenPipeError, ConnectionResetError)) and self.weg():
                    raise
                fouten += 1; print(time.strftime("%H:%M:%S"), "opnieuw", e, flush=True)
                if fouten > 5 or self.weg():
                    return
                time.sleep(min(fouten, 3)); r = bron()

    def weg(self):
        try:
            self.connection.setblocking(False); d = self.connection.recv(1, socket.MSG_PEEK); return d == b""
        except BlockingIOError:
            return False
        except OSError:
            return True
        finally:
            try:
                self.connection.settimeout(60)
            except OSError:
                pass


def opruimen(srv, m0):
    """Stopt zonder luisteraars na een nieuwe versie van dit bestand of buiten de Top 2000-tijd."""
    while True:
        time.sleep(30); t = time.localtime()
        if luisteraars == 0 and (os.path.getmtime(__file__) != m0 or not (t.tm_mon == 12 and t.tm_mday >= 25)):
            srv.shutdown(); return


if __name__ == "__main__":
    if sys.argv[1:] == ["uri"]:
        u = "http://127.0.0.1:%d/top2000.mp3" % POORT

        def draait():
            try:
                return urllib.request.urlopen("http://127.0.0.1:%d/gezond" % POORT, timeout=3).read().decode()
            except Exception:
                return ""
        if draait() != VERSIE:  # draait niet of is een oude versie: nu vervangen, het afspelen begint toch opnieuw
            subprocess.run(["pkill", "-f", r"top2000_radio\.py$"])
            time.sleep(0.5)
            with open(os.path.join(HIER, "top2000_radio.log"), "a") as log:
                subprocess.Popen([sys.executable, os.path.abspath(__file__)], stdin=subprocess.DEVNULL, stdout=log, stderr=log, start_new_session=True)
            for _ in range(20):
                time.sleep(0.25)
                if draait():
                    break
        goed = bool(draait())
        print(json.dumps({"uri": u if goed else BRON}))
        sys.exit()
    try:
        srv = ThreadingHTTPServer(("127.0.0.1", POORT), Luik)
    except OSError:
        sys.exit()
    srv.daemon_threads = True
    print(time.strftime("%Y-%m-%d %H:%M:%S"), "gestart", flush=True)
    threading.Thread(target=opruimen, args=(srv, os.path.getmtime(__file__)), daemon=True).start()
    srv.serve_forever()
