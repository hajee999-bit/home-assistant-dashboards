"""Top 2000 van NPO Radio 2: plaats bij een radionummer.
python3 top2000.py lijst          haalt een keer per jaar de lijst op en bewaart die in top2000.json
                                  en daarna de plaatsen door de jaren heen (NPO) en weetjes (Wikipedia) in top2000_extra.json
python3 top2000.py zoek <titel>   titel is "Artiest - Nummer" (url-gecodeerd); geeft JSON {"tekst": "#1836 +12", ...}
Tekst: +n gestegen, -n gezakt, = gelijk, - voor het eerst in de lijst, terug = stond er vorig jaar niet in maar eerder wel."""
import json, os, re, socket, sys, time, unicodedata, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from difflib import SequenceMatcher
from urllib.parse import quote, unquote, urlencode

HIER = os.path.dirname(os.path.abspath(__file__))
BESTAND = os.path.join(HIER, "top2000.json")
EXTRA = os.path.join(HIER, "top2000_extra.json")
NPO = "https://www.nporadio2.nl"


def haal(pad, wacht=30):
    r = urllib.request.Request(NPO + pad, headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(r, timeout=wacht).read().decode("utf-8", "replace")


def kaal(s):
    s = unicodedata.normalize("NFKD", s.casefold().replace("&", " and ").replace("ø", "o"))
    s = "".join(c for c in s if not unicodedata.combining(c))
    s = re.sub(r"['’`´.]", "", s)
    s = re.sub(r"\b(the|and|en|feat|ft|featuring|with|met)\b", " ", re.sub(r"[^a-z0-9]+", " ", s))
    return " ".join(s.split())


def zonder_haakjes(s):
    return kaal(re.sub(r"\(.*?\)|\[.*?\]", " ", s)) or kaal(s)


def lijkt(a, b):
    return 1.0 if a == b else SequenceMatcher(None, a, b).ratio()


def artiest_lijkt(a, b):
    x, y = set(a.split()), set(b.split())
    if x and y and (x <= y or y <= x):
        return 1.0
    return max(lijkt(a, b), lijkt(" ".join(sorted(x)), " ".join(sorted(y))))


def schrijf(pad, d):
    with open(pad + ".tmp", "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False)
    os.replace(pad + ".tmp", pad)


def lees(pad):
    with open(pad, encoding="utf-8") as f:
        return json.load(f)


def lijst(jaar):
    return json.loads(haal("/api/charts/npo-radio-2-top-2000-van-%d-12-25" % jaar))["positions"]


def nummers_nieuw(posities):
    """Volgnummer van NPO per nieuw of teruggekeerd nummer; een hoger volgnummer is later toegevoegd."""
    def een(x):
        for _ in range(3):
            try:
                m = re.search(r'"initialTrack":\{.*?"id":(\d+)', haal(x["track"]["historyUrl"]))
                return x["position"]["current"], int(m.group(1)) if m else None
            except Exception:
                time.sleep(2)
        return x["position"]["current"], None
    with ThreadPoolExecutor(4) as p:
        return dict(p.map(een, [x for x in posities if x["position"]["type"] == "new"]))


def maak():
    jaar = time.localtime().tm_year
    try:
        if json.load(open(BESTAND, encoding="utf-8"))["jaar"] == jaar:
            print("lijst", jaar, "is er al"); return
    except Exception:
        pass
    nu = lijst(jaar)
    if len(nu) < 2000:
        sys.exit("lijst niet compleet: %d" % len(nu))
    ids = nummers_nieuw(nu)
    grens = max(v for v in nummers_nieuw(lijst(jaar - 1)).values() if v)
    uit = []
    for x in nu:
        p = x["position"]; n = p["current"]
        if p["type"] == "new":
            stand = "terug" if ids.get(n) and ids[n] <= grens else "-"
        else:
            d = p["previous"] - n
            stand = "=" if d == 0 else "%+d" % d
        uit.append([n, stand, x["track"]["artist"], x["track"]["title"], x["broadcastUnixTime"] // 1000, x["track"].get("coverUrl") or "", x["track"]["historyUrl"]])
    schrijf(BESTAND, {"jaar": jaar, "lijst": uit})
    print("lijst", jaar, len(uit), "eerste keer", sum(x[1] == "-" for x in uit), "terug", sum(x[1] == "terug" for x in uit), "grens", grens)


def klopt(rij, x):
    """Past de geschiedenis bij de plek van vorig jaar uit de lijst? Zo niet, dan mist NPO jaren onder dit volgnummer."""
    j = dict(map(tuple, x.get("jaren") or []))
    if x.get("deels"):
        return True
    if rij[1] in ("-", "terug"):
        return rij[1] == "-" or any(k < time.localtime().tm_year for k in j)
    return j.get(time.localtime().tm_year - 1) == rij[0] + (0 if rij[1] == "=" else int(rij[1]))


def aanvullen(rij, x):
    """Zoekt de ontbrekende jaren onder een andere versie van hetzelfde nummer, herkend aan precies dezelfde plek dit of vorig jaar."""
    nu = time.localtime().tm_year; j = dict(map(tuple, x.get("jaren") or []))
    vorig = rij[0] + (0 if rij[1] == "=" else int(rij[1])) if rij[1] not in ("-", "terug") else None
    for y in json.loads(haal("/api/statistics/search/track/" + quote(re.sub(r"\s*\(.*?\)", "", rij[3]), safe=""))):
        if artiest_lijkt(kaal(y["artist_slug"].replace("-", " ")), kaal(rij[2])) < 0.6:
            continue
        p = [(int(z["name"]), z["position"]) for z in json.loads(haal("/api/statistics/positions/track/%s" % y["id"])) if z.get("position")]
        if (nu, rij[0]) in p or (vorig and (nu - 1, vorig) in p):
            for k, v in p:
                j.setdefault(k, v)
    heel = not vorig and any(k < nu for k in j) or vorig and j.get(nu - 1) == vorig
    j[nu] = rij[0]
    if vorig:
        j[nu - 1] = vorig
    return {**x, "jaren": [list(z) for z in sorted(j.items())], **({} if heel else {"deels": True})}


def door_de_jaren(rij):
    """Plaats per editie en het jaar van uitgave, uit de statistieken van NPO Radio 2."""
    a, t = rij[6].rstrip("/").split("/")[-2:]
    ids = [x["id"] for x in json.loads(haal("/api/statistics/search/track/" + quote(rij[3], safe="")))
           if x["artist_slug"] == a and x["title_slug"] == t]
    if not ids:
        ids = re.findall(r'"initialTrack":\{.*?"id":(\d+)', haal(rij[6]))
    if not ids:
        return {}
    p = json.loads(haal("/api/statistics/positions/track/%s" % ids[0]))
    j = [[int(x["name"]), x["position"]] for x in p if x.get("position")]
    uit = {"jaren": j, "uit": next((x["release_year"] for x in p if x.get("release_year")), None)}
    return uit if klopt(rij, uit) else aanvullen(rij, uit)


def wiki(taal="nl", **q):
    u = "https://" + taal + ".wikipedia.org/w/api.php?" + urlencode({"action": "query", "format": "json", "prop": "extracts", "explaintext": 1, **q})
    for w in (5, 30, 60, 0):
        time.sleep(7)  # rustig aan: Wikipedia weigert wie te snel vraagt
        try:
            r = urllib.request.Request(u, headers={"User-Agent": "top2000-weetjes/1.0"})
            return list(json.load(urllib.request.urlopen(r, timeout=20)).get("query", {}).get("pages", {}).values())
        except urllib.error.HTTPError as e:
            if e.code not in (429, 503) or not w:
                raise
            w = max(w, int(e.headers.get("Retry-After") or 0))
            print("Wikipedia vraagt te wachten:", e.code, w, "s", flush=True)
            time.sleep(min(w, 900))


SAAI = re.compile(r"(geschreven|geproduceerd|gecomponeerd) (en \w+ )?door|producent|uitgebracht|verscheen|albumversie|hitlijst|Top 40|positie|Billboard|UK Singles|thuisland|afkomstig van|Top 50|Top 100", re.I)
GOED = re.compile(r"schreef|gaat over|ge[iï]nspireerd|inspiratie|opgenomen|oorspronkelijk|origine|cover|film|serie|reclame|sample|eerbetoon|opgedragen|overle|tekst|nummer 1|nummer één|eerste plaats|eerste plek|bekend|grootste|enige|nooit|verkocht|videoclip|titel|begrafenis|protest|Grammy|Songfestival|afkomstig|demo|minuten", re.I)
LOS = re.compile(r"^(Dit|Deze|Die|Hij|Zij|Ze|Hun|Zijn|Haar|Daar|Dat|Ook|Hier|Toen|Echter|Maar|Wel|Verder|Daarnaast|Hierdoor|Volgens hem|Volgens haar|In dat|In die)\b")
KORT = re.compile(r"\b(?:[A-Z]|dr|mr|jr|sr|st|nr|vol|feat|ft|o\.a|m\.n|bijv|ca|resp)\.$", re.I)


def zinnen(t):
    uit = []
    for d in re.split(r"(?<=[.!?])\s+(?=[A-ZÀ-Ý\"'‘“])", re.sub(r"\s+", " ", t).strip()):
        if uit and KORT.search(uit[-1]):
            uit[-1] += " " + d
        else:
            uit.append(d)
    return uit


KOPPEN = r"Achtergrond|Geschiedenis|Ontstaan|Betekenis|Inhoud|Tekst|Trivia|Weetjes|Opname|Compositie|Thema|Over het|Totstandkoming"
MUZIEK = re.compile(r"\b(\w*(band|groep|zanger|zangeres|muzikant|duo|trio|rapper|songwriter|artieste?|componist|dj|producer|cabaretier|kleinkunstenaar|orkest|koor|gitarist|pianist))\b", re.I)
HAAK = re.compile(r"\b(echter|daarom|daardoor|hierdoor|vervolgens|eveneens|daarna|daarmee|hiermee|laatstgenoemde)\b", re.I)


def stuk(z, i, maximum=430, aantal=3):
    """Aaneengesloten zinnen vanaf zin i, zodat het verhaal klopt zoals het er staat."""
    uit = z[i]
    for x in z[i + 1:i + 1 + aantal]:
        if len(uit) + len(x) + 1 > maximum:
            break
        uit += " " + x
    return uit


KOPPEN_EN = r"Background|Writing|Composition|Inspiration|Lyrics|Meaning|Recording|Origin|History|Content|Theme|Overview|Development|Conception|Production|Song"
GOED_EN = re.compile(r"\babout\b|inspired|inspiration|wrote|written (?:after|when|while|in)|recorded in|originally|cover|\bfilm\b|\bdemo\b|meaning|story|dedicated|tribute|refus|reject|girlfriend|wife|husband|mother|father|daughter|\bson\b|friend|death|died|suicide|\bwar\b|protest|love|heroin|drug|dream|minutes|first|last|never|title|phrase|lyrics|explained|recalled|said|according to|based on|refers", re.I)
SAAI_EN = re.compile(r"was released|chart|peaked|number one|certified|Billboard|copies|\bkey of\b|beats per minute|\btempo\b|time signature|vocal range|chord|track listing|personnel|remix|sheet music|co-produced|in the key|covered by|cover version|performed (?:it|the song) (?:at|on|during)|nominated|music video was directed|was featured (?:in|on)", re.I)
LOS_EN = re.compile(r"^(It|He|She|They|This|These|That|Those|His|Her|Their|However|Also|But|Then|There|Its|Additionally|Furthermore|Both|Another|Later|As such|Moreover)\b")
KERN = re.compile(r"gaat over|handelt over|tot stand (?:kwam|gekomen)|kwam tot stand|ontstond|ontstaan|came about|came up with|ge[iï]nspireerd|inspiratie|schreef .{0,60}(?:over|voor|toen|nadat|naar aanleiding)|beschrijft|verwijst|opgedragen|eerbetoon|is about|was about|inspired by|inspiration|wrote .{0,60}(?:about|after|for|when|while)|tells the story|describes|refers to|tribute to|dedicated to|based on|meaning", re.I)
OVER = re.compile(r"\b(nummer|single|lied|liedje|song|videoclip|clip|plaat|versie|compositie|track|tune|lyrics|tekst)\b", re.I)  # zin gaat herkenbaar over het nummer


def kandidaten(vol, maximum, taal="nl", aantal=3):
    """Stukken uit een artikel over een nummer, met een score: (score, volgorde, tekst, eerste zin). Het verhaal erachter weegt het zwaarst."""
    en = taal == "en"; koppen, goed, saai, los = (KOPPEN_EN, GOED_EN, SAAI_EN, LOS_EN) if en else (KOPPEN, GOED, SAAI, LOS)
    delen = [(zinnen(re.split(r"^==", vol, maxsplit=1, flags=re.M)[0]), 0)]
    for m in re.finditer(r"^==+ *(?:[^=\n]*\b)?(?:%s)[^=\n]*==+\n(.*?)(?=^==|\Z)" % koppen, vol, re.S | re.M | re.I):
        delen += [(zinnen(x), 1) for x in m.group(1).split("\n") if len(x) > 60]
    uit = []
    for d, (z, bonus) in enumerate(delen):
        for i, x in enumerate(z):
            if not 35 < len(x) <= min(360, maximum) or x[-1] not in '.!?"\u201d' or (d == 0 and i == 0):
                continue
            t = stuk(z, i, maximum, aantal); kop = " ".join(zinnen(t)[:2])
            w = min(4, len(set(g.lower() for g in goed.findall(t) if isinstance(g, str)))) + bonus + 3 * bool(KERN.search(kop)) + bool(OVER.search(x))
            w -= 3 * bool(los.match(x)) + 2 * bool(HAAK.search(x[:60])) + 1.5 * len(set(g if isinstance(g, str) else g[0] for g in saai.findall(kop))) + (len(t) < 90)
            heel = t  # de alinea uitlezen, zodat de clou erbij staat; stoppen bij hitlijstcijfers
            for y in z[i + len(zinnen(t)):]:
                if len(heel) + len(y) > 1400 or (len(heel) > 300 and saai.search(y)) or y[-1] not in '.!?"\u201d':
                    break
                heel += " " + y
            uit.append((w, (-d, -i), heel, x))
    return uit


SOORT = r"(?:nummer|single|lied|liedje|song|hit|ballad|compositie|kerstlied|rocknummer|popnummer|hitsingle|debuutsingle|titelnummer|titelsong|volkslied|chanson|soulnummer|track|composition|instrumental|rock opera|suite)"


def gaat_over(titel, intro, rij):
    """Echt een artikel over dit nummer van deze artiest, en niet over iets anders met dezelfde naam."""
    tussen = re.search(r"\(([^)]*)\)\s*$", titel)
    naam = [w for w in kaal(rij[2]).split() if len(w) > 2] or kaal(rij[2]).split()
    if lijkt(zonder_haakjes(titel), zonder_haakjes(rij[3])) < 0.9:
        return False
    if tussen and kaal(tussen.group(1)) not in kaal(rij[3]) and not re.search(r"\b(nummer|single|lied|song|hit|composition)", tussen.group(1), re.I) and not any(w in kaal(tussen.group(1)).split() for w in naam):
        return False
    if not re.search(r"\b(is|was|are|zijn|betreft|werd)\b[^.]{0,140}?\b%s\b" % SOORT, " ".join(zinnen(intro)[:2]), re.I):
        return False
    return sum(w in kaal(intro + " " + titel).split() for w in naam) >= max(1, len(naam) * 0.6)


def artikel(rij, taal):
    """Titel en volledige tekst van het Wikipedia-artikel over dit nummer, of niets."""
    kort = re.sub(r"\s*\((?:[^)]*(?:versi|live|edit|mix|remaster|radio)[^)]*)\)", "", rij[3], flags=re.I)
    zoek = "%s %s" % (kort, rij[2]) + (" song" if taal == "en" else "")
    ps = sorted(wiki(taal, generator="search", gsrsearch=zoek, gsrlimit=6, exintro=1, exlimit=6), key=lambda p: p["index"])
    for p in ps:
        if gaat_over(p["title"], p.get("extract", ""), rij):
            return p["title"], (wiki(taal, pageids=p["pageid"]) or [{}])[0].get("extract", ""), ps
    return None, "", ps


def beste_stuk(vol, titel, taal, al="", maximum=500, aantal=4, grens=2):
    k = [x for x in kandidaten(vol, maximum, taal, aantal) if not re.search(r"\bander(e)? (lied|nummer|single)|\b(also|another) .{0,20}song (by|called)", x[3]) and x[3] not in al and not (len(al) > 60 and al[:60] in x[2])]
    if al:  # tweede weetje: moet op zichzelf herkenbaar over het nummer gaan
        k = [x for x in k if not (LOS_EN if taal == "en" else LOS).match(x[3]) and (OVER.search(x[3]) or zonder_haakjes(titel) in kaal(x[3]))]
    return max(k)[2] if k and max(k)[0] >= grens else None


def audiodb(rij):
    """TheAudioDB: beschrijving, clip en bladzijde van dit nummer (gratis sleutel, hooguit 30 vragen per minuut)."""
    time.sleep(2.2); a = re.split(r"\s+(?:ft\.?|feat\.?)\s+", rij[2])[0]; t = re.sub(r"\s*\([^)]*\)", "", rij[3]) or rij[3]
    u = "https://www.theaudiodb.com/api/v1/json/123/searchtrack.php?" + urlencode({"s": a, "t": t})
    d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "top2000-weetjes/1.0"}), timeout=20))
    for x in d.get("track") or []:
        if lijkt(zonder_haakjes(x.get("strTrack") or ""), zonder_haakjes(t)) > 0.9 and artiest_lijkt(kaal(x.get("strArtist") or ""), kaal(a)) > 0.8:
            return x
    return {}


def verhaal(rij):
    """Het verhaal achter dit nummer: Nederlandse Wikipedia, anders Engelse, anders TheAudioDB. Anders kort over de artiest, anders niets."""
    uit = {}
    titel, vol, ps = artikel(rij, "nl")
    if titel:
        v = beste_stuk(vol, titel, "nl")
        if v:
            uit = {"verhaal": v, "over": "nummer", "wiki": titel}
        begin = stuk(zinnen(vol.split("\n==")[0]), 0, 260)
        f = beste_stuk(vol, titel, "nl", v or "-", 240, 3, 1)
        if not f and 40 < len(begin) <= 330 and begin[:60] not in (v or ""):
            f = begin
        if f:
            uit.update(feit=f, feitwiki=titel)
    if "verhaal" not in uit:
        en, vol, _ = artikel(rij, "en")
        if en:
            v = beste_stuk(vol, en, "en", grens=4) or stuk(zinnen(vol.split("\n==")[0]), 0, 500, 4)
            uit.update(verhaal=v, over="nummer", wiki=en, taal="en")
    try:
        x = audiodb(rij)
    except Exception as e:
        x = {}; print("audiodb", rij[0], str(e)[:60], flush=True)
    if re.match(r"https?://(www\.)?youtu", x.get("strMusicVid") or ""):
        uit["clip"] = re.sub(r"^http:", "https:", x["strMusicVid"])
    if "verhaal" not in uit:
        for veld, taal in (("strDescriptionNL", "nl"), ("strDescription", "en"), ("strDescriptionEN", "en")):
            z = zinnen(x.get(veld) or "")
            if z and len(" ".join(z)) > 80:
                uit.update(verhaal=stuk(z, 0, 700, 6), over="nummer", bron="https://www.theaudiodb.com/track/%s" % x["idTrack"], **({"taal": "en"} if taal == "en" else {})); break
    if "verhaal" not in uit:
        for p in ps:
            z = zinnen(p.get("extract", ""))
            if z and lijkt(zonder_haakjes(p["title"]), kaal(rij[2])) > 0.92 and MUZIEK.search(" ".join(z[:2])):
                return {**uit, "verhaal": stuk(z, 0, 330), "over": "artiest", "wiki": p["title"]}
    return {"verhaal": None, **uit}


def over_artiest(naam, al):
    """Weetje uit de inleiding van het artikel over de artiest: een zin die op zichzelf staat, anders het begin."""
    for n in dict.fromkeys((naam, re.split(r"\s+(?:&|ft\.?|feat\.?|met|and|en)\s+|,\s+", naam)[0])):
        for p in sorted(wiki(generator="search", gsrsearch=n, gsrlimit=6, exintro=1, exlimit=6), key=lambda p: p["index"]):
            z = zinnen(p.get("extract", ""))
            if not z or lijkt(zonder_haakjes(p["title"]), kaal(n)) <= 0.92 or not MUZIEK.search(" ".join(z[:2])):
                continue
            k = []
            for i, x in enumerate(z[1:], 1):
                if 50 < len(x) <= 240 and x[-1] in '.!?"' and x not in al and not LOS.match(x) and not HAAK.search(x[:60]):
                    t = x if len(z) < i + 2 or len(x) + len(z[i + 1]) > 239 or z[i + 1] in al else x + " " + z[i + 1]
                    k.append((len(set(str(g).lower() for g in GOED.findall(t))), -i, t))
            if k and max(k)[0] > 0:
                return {"artfeit": max(k)[2], "artwiki": p["title"]}
            t = stuk(z, 0, 260)
            return {"artfeit": None if t[:80] in al or len(t) > 330 else t, "artwiki": p["title"]}
    return {"artfeit": None}


def publiek(d, e):
    """Gegevens voor het Top 2000-dashboard (/local/ vraagt geen inlog: alleen muziekgegevens)."""
    www = os.path.join(os.path.dirname(HIER), "www", "top2000")
    os.makedirs(www, exist_ok=True)
    schrijf(os.path.join(www, "lijst.json"), {"jaar": d["jaar"], "lijst": [
        {"nr": r[0], "stand": r[1], "artiest": r[2], "titel": r[3], "tijd": r[4], "hoes": r[5], "npo": NPO + r[6],
         **{k: v for k, v in e["nrs"].get(str(r[0]), {}).items() if k in ("jaren", "deels", "uit", "verhaal", "over", "wiki", "taal", "bron", "clip", "feit", "feitwiki", "artfeit", "artwiki") and v}} for r in d["lijst"]]})


def maak_extra():
    d = lees(BESTAND)
    try:
        e = lees(EXTRA)
        e = e if e["jaar"] == d["jaar"] else None
    except Exception:
        e = None
    e = e or {"jaar": d["jaar"], "nrs": {}}
    nu = time.time()
    rijen = sorted(d["lijst"], key=lambda r: (r[4] < nu - 3600, r[4]))  # wat het eerst komt eerst

    def jaren(r):
        try:
            return r[0], door_de_jaren(r)
        except Exception:
            return r[0], None
    with ThreadPoolExecutor(3) as p:
        for i, (n, x) in enumerate(p.map(jaren, [r for r in rijen if "jaren" not in e["nrs"].get(str(r[0]), {}) or not klopt(r, e["nrs"][str(r[0])])]), 1):
            if x:
                e["nrs"].setdefault(str(n), {}).update(x)
            if i % 100 == 0:
                schrijf(EXTRA, e)
    schrijf(EXTRA, e)
    publiek(d, e)
    print("jaren", sum("jaren" in x for x in e["nrs"].values()), flush=True)
    art = {}
    for r in rijen:
        x = e["nrs"].get(str(r[0]), {})
        if "artfeit" in x:
            art[r[2]] = {k: x[k] for k in ("artfeit", "artwiki") if k in x}
    for i, r in enumerate([r for r in rijen if e["nrs"].get(str(r[0]), {}).get("v") != 4], 1):
        x = e["nrs"].setdefault(str(r[0]), {})
        try:
            v = verhaal(r)
            for k in ("verhaal", "over", "wiki", "taal", "bron", "clip", "feit", "feitwiki"):
                x.pop(k, None)
            x.update(v)
            if r[2] not in art:
                art[r[2]] = over_artiest(r[2], x["verhaal"] if x.get("over") == "artiest" else "")
            x.update(art[r[2]]); x["v"] = 4
        except Exception as fout:
            print("verhaal", r[0], str(fout)[:80], flush=True)
        if i % 3 == 0:
            schrijf(EXTRA, e)
        if i % 10 == 0:
            publiek(d, e)
    schrijf(EXTRA, e)
    publiek(d, e)
    print("verhalen", sum(bool(x.get("verhaal")) for x in e["nrs"].values()), flush=True)


def zoek(tekst, rijen, nu=None, live=True):
    nu = nu or time.time()
    delen = [d.strip() for d in re.split(r"\s+[-–]\s+", tekst) if d.strip()]
    if len(delen) < 2:
        return None
    best = None
    for i in range(1, len(delen)):
        a, t = kaal(" - ".join(delen[:i])), " - ".join(delen[i:])
        t1, t2 = kaal(t), zonder_haakjes(t)
        for r in rijen:
            s = max(lijkt(t1, kaal(r[3])), lijkt(t2, zonder_haakjes(r[3])) - 0.01)
            if s < 0.82:
                continue
            b = artiest_lijkt(a, kaal(r[2]))
            if b < 0.7:
                continue
            k = (round(s + b, 2), -abs(r[4] - nu))
            if best is None or k > best[0]:
                best = (k, r)
    if best:
        return best[1]
    if live:  # andere schrijfwijze: NPO zet de plaats zelf voor de titel van wat nu speelt
        try:
            for x in json.loads(haal("/api/tracks", 6))["data"][:3]:
                m = re.match(r"#(\d+):\s*(.+)", x["title"])
                if m and lijkt(zonder_haakjes(m.group(2)), zonder_haakjes(" - ".join(delen[1:]))) > 0.7:
                    return next((r for r in rijen if r[0] == int(m.group(1))), None)
        except Exception:
            pass
    return None


if __name__ == "__main__":
    if sys.argv[1:2] == ["lijst"]:
        slot = socket.socket()
        try:
            slot.bind(("127.0.0.1", 8128))  # er draait er maar een tegelijk
        except OSError:
            sys.exit()
        maak()
        maak_extra()
    elif sys.argv[1:2] == ["zoek"]:
        uit = {"tekst": ""}
        try:
            d = lees(BESTAND)
            r = zoek(unquote(" ".join(sys.argv[2:])), d["lijst"]) if d["jaar"] == time.localtime().tm_year else None
            if r:
                uit = {"tekst": "#%d %s" % (r[0], r[1]), "nr": r[0], "stand": r[1], "artiest": r[2], "titel": r[3], "hoes": r[5], "npo": NPO + r[6]}
                nrs = lees(EXTRA)["nrs"] if os.path.exists(EXTRA) else {}
                h = next((x for x in d["lijst"] if x[0] == r[0] - 1), None)
                if h:
                    uit["hierna"] = {"tekst": "#%d %s" % (h[0], h[1]), "nr": h[0], "stand": h[1], "artiest": h[2], "titel": h[3], "hoes": h[5], "npo": NPO + h[6], **nrs.get(str(h[0]), {})}
                uit.update(nrs.get(str(r[0]), {}))
        except Exception as e:
            print(e, file=sys.stderr)
        print(json.dumps(uit))
    else:
        sys.exit(__doc__)
