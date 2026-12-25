"""Vult het Top 2000-dashboard met verzonnen nummers, om het buiten de Top 2000-week te bekijken.
python3 demo.py /config    schrijft /config/www/top2000/lijst.json en /config/top2000/top2000(_extra).json
De echte lijst komt vanzelf terug: gooi /config/top2000/top2000.json en top2000_extra.json weg en wacht tot 25 december."""
import json, os, random, sys, time

random.seed(2000)
A = "Blauwe Gouden Stille Wilde Laatste Zilveren Verre Nieuwe Dansende Vrije".split()
B = "Vuurtorens Fietsers Meeuwen Kasseien Lantaarns Polders Kometen Wolven Seinen Dijken".split()
C = "Nacht Regen Zomer Haven Brief Trein Spiegel Maan Straat Horizon Kamer Rivier".split()
D = "aan Zee|zonder Jou|in September|van Glas|om Middernacht|voor Later|zonder Einde|in de Verte|van Gisteren|op Zondag".split("|")
ART = ["De %s %s" % (a, b) for a in A for b in B]
VERHAAL = ("Dit is een voorbeeldtekst. In het echte dashboard staat hier het verhaal achter het nummer: hoe het ontstond, waar de tekst over gaat en wat de makers er later over vertelden. "
           "De eerste zinnen staan op het scherm. De rest lees je na een tik op Lees verder. De tekst komt van Wikipedia of TheAudioDB, en de bron staat er altijd bij.")
FEIT = "Dit is een voorbeeldtekst. In het echte dashboard staat hier een weetje over het nummer."
ARTFEIT = "Dit is een voorbeeldtekst. In het echte dashboard staat hier een weetje over de artiest."


def maak(hoes=""):
    jaar = time.localtime().tm_year
    rijen, extra, gebruikt = [], {}, set()
    start = int(time.mktime((jaar, 12, 25, 0, 0, 0, 0, 0, -1)))
    for nr in range(1, 2001):
        while True:
            t = "%s %s" % (random.choice(C), random.choice(D)); a = ART[min(int(random.expovariate(1 / 28)), 99)]
            if (t, a) not in gebruikt:
                gebruikt.add((t, a)); break
        uit = min(jaar - 1, max(1955, int(random.gauss(1983, 14))))
        x = random.random()
        stand = "-" if x < .04 else "terug" if x < .065 else "=" if x < .09 else "%+d" % (random.choice((-1, 1)) * random.randint(1, max(2, min(nr - 1, 2000 - nr, 260) + 1)))
        eerste = jaar if stand == "-" else max(1999, uit + 1, random.choice((1999, 1999, 2004, 2011)))
        p, jaren = nr, [[jaar, nr]]
        for j in range(jaar - 1, eerste - 1, -1):
            if j == jaar - 1:
                if stand == "terug":
                    continue
                p = nr if stand == "=" else nr + int(stand)
            else:
                p = max(1, min(2000, p + random.randint(-1, 1) * random.randint(0, 20 + p // 9)))
            jaren.insert(0, [j, p])
        rijen.append([nr, stand, a, t, start + (2000 - nr) * 295, hoes % nr if hoes else "", "/"])
        extra[str(nr)] = {"jaren": jaren, "uit": uit, "verhaal": VERHAAL, "over": "nummer", "wiki": "Top 2000", "feit": FEIT, "artfeit": ARTFEIT, "v": 4}
    return {"jaar": jaar, "lijst": rijen}, {"jaar": jaar, "nrs": extra}


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    c = sys.argv[1]; sys.path.insert(0, os.path.join(c, "top2000"))
    import top2000 as T
    if os.path.exists(T.BESTAND):
        sys.exit("Er staat al een lijst in %s. Verplaats die eerst." % T.BESTAND)
    d, e = maak(*sys.argv[2:3])
    T.schrijf(T.BESTAND, d); T.schrijf(T.EXTRA, e); T.publiek(d, e)
    print("Klaar: 2000 verzonnen nummers voor", d["jaar"])
