# Top 2000-dashboard

Luister je naar de Top 2000 op NPO Radio 2, dan laat dit dashboard zien welk nummer er speelt, op welke plaats het staat en hoeveel plekken het steeg of zakte.

![Het nummer van nu op een breed scherm](images/breed-nu.jpg)

- **Nu:** het nummer op de radio, de plaats, het verschil met vorig jaar, het verloop sinds 1999, het verhaal achter het nummer, weetjes over de artiest, en het volgende nummer. Alles past op één scherm; op de telefoon veeg je door de kaarten onderaan.
- **Lijst:** alle 2000 nummers, met zoeken en filters voor stijgers, dalers, nieuw, terug en decennium. Een tik op **Lijst** springt naar het nummer dat nu speelt.
- **Cijfers:** kerncijfers van de lijst, uit welk jaar de nummers komen, hoe ver ze verschoven, de top 10, de grootste stijgers en dalers en de artiesten met de meeste nummers.

Tik op een nummer of artiest voor alle details. De indeling past zich aan telefoon, tablet en computer aan.

<img src="images/tablet-nu.jpg" width="50%" alt="Tablet: nu">

Een tik op een weetje opent het hele verhaal:

![Het verhaal achter een nummer](images/breed-verhaal.jpg)

| | |
|---|---|
| ![De lijst](images/breed-lijst.jpg) | ![De cijfers](images/breed-cijfers.jpg) |

<p>
<img src="images/telefoon-nu.jpg" width="32%" alt="Telefoon: nu">
<img src="images/telefoon-lijst.jpg" width="32%" alt="Telefoon: lijst">
<img src="images/telefoon-cijfers.jpg" width="32%" alt="Telefoon: cijfers">
</p>

De nummers, artiesten en hoezen op deze beelden zijn verzonnen.

## Wat je nodig hebt

- Home Assistant OS of Container. Er hoeft niets extra's op: Python zit er al in.
- Een mediaspeler in Home Assistant waarop je naar NPO Radio 2 luistert en die de titel van het nummer doorgeeft. Dat laatste controleer je in stap 1.

De lijst komt pas op **25 december** binnen. Wil je het dashboard eerder bekijken, gebruik dan de [voorbeeldgegevens](#eerst-bekijken-met-voorbeeldgegevens).

## Installeren

Doe eerst de vier stappen onder [Voordat je begint](../README.md#voordat-je-begint).

### 1. Zoek de naam van je speler op

1. Zet NPO Radio 2 aan op je speler.
2. Ga naar **Instellingen > Hulpmiddelen > Statussen** (in oudere versies **Ontwikkelhulpmiddelen > Staten**) en zoek je speler. De naam begint met `media_player.`, bijvoorbeeld `media_player.woonkamer`.
3. Kijk bij de attributen of er een `media_title` staat met het nummer dat je hoort. Staat daar alleen de naam van de zender, dan geeft deze speler geen titels door. Probeer het dan via een andere speler, of speel de zender af met Music Assistant.

### 2. Kopieer de bestanden

| Bestand uit deze map | Zet het hier neer |
|---|---|
| `top2000/top2000.py` | `config/top2000/top2000.py` |
| `www/top2000-card.js` | `config/www/top2000/top2000-card.js` |
| `package.yaml` | `config/packages/top2000.yaml` (let op de nieuwe naam) |

De mappen `config/top2000` en `config/www/top2000` maak je zelf aan.

### 3. Vul je speler in

Open `config/packages/top2000.yaml`. Vervang overal `media_player.mijn_radio` door de naam uit stap 1. Dat staat er vier keer.

### 4. Controleer en herstart

1. Ga naar **Instellingen > Hulpmiddelen > YAML** en klik op **Configuratie controleren**.
2. Is alles goed, klik dan op **Opnieuw starten** en herstart Home Assistant.

### 5. Registreer de kaart

1. Ga naar **Instellingen > Dashboards**.
2. Klik rechtsboven op de drie puntjes en kies **Bronnen**.
3. Klik op **Bron toevoegen**. Vul als URL `/local/top2000/top2000-card.js` in en kies **JavaScript-module**.
4. Ververs de pagina in je browser.

### 6. Maak het dashboard

1. Ga terug naar **Instellingen > Dashboards**, klik op **Dashboard toevoegen** en kies **Leeg nieuw dashboard**.
2. Noem het `Top 2000`, met als URL `top-2000`.
3. Open het dashboard en klik rechtsboven op het potlood. Klik daarna op de drie puntjes en kies **Ruwe configuratie-editor**.
4. Haal alles weg wat er staat, plak de inhoud van `dashboard.yaml` erin en klik op **Opslaan**.

Klaar. Vanaf 25 december haalt Home Assistant de lijst zelf op, elk jaar opnieuw. De plaatsen door de jaren heen komen daarna binnen. De verhalen en weetjes worden rustig op de achtergrond opgehaald, te beginnen met wat er het eerst op de radio komt. Dat duurt ongeveer een dag, omdat Wikipedia en TheAudioDB niet te veel vragen achter elkaar toestaan.

### Bijwerken naar een nieuwere versie

1. Vervang `top2000.py` en `top2000-card.js` door de nieuwe bestanden. Gebruik je het display, vervang dan ook `top2000_radio.py`.
2. Vervang `config/packages/top2000.yaml` door de nieuwe `package.yaml`, vul je speler weer in (stap 3) en herstart Home Assistant.
3. Verander bij **Bronnen** de URL in `/local/top2000/top2000-card.js?v=2`, en verhoog dat getal bij elke volgende versie. Anders blijft je browser de oude kaart tonen.

De lijst die al binnen is blijft staan. Van 25 tot en met 31 december worden de verhalen en weetjes daarna vanzelf op de achtergrond ververst.

## Eerst bekijken met voorbeeldgegevens

`extra/demo.py` vult het dashboard met 2000 verzonnen nummers. Zet het bestand in `config/top2000` en voer dit uit, bijvoorbeeld in de app **Terminal & SSH**. Heeft die geen Python, draai het dan op je computer met een kopie van de map `top2000` en kopieer de gemaakte bestanden terug.

```bash
python3 /config/top2000/demo.py /config
```

Gooi daarna `top2000.json` en `top2000_extra.json` uit `config/top2000` weg, anders haalt Home Assistant de echte lijst van dat jaar niet op.

## Extra's

- **Tegel op een ander dashboard:** [`extra/tegel.yaml`](extra/tegel.yaml) is alleen te zien als de Top 2000 speelt en opent bij een tik dit dashboard. Voeg een kaart toe, kies onderaan **Handmatig** en plak de inhoud.
- **De plaats op het display van je versterker:** [`extra/top2000_radio.py`](extra/top2000_radio.py) geeft NPO Radio 2 door en zet de plaats voor de titel en de artiest erachter, bijvoorbeeld `#834 +203 Haven zonder Jou - De Blauwe Vuurtorens`. Loopt de titel voor of achter op het geluid, pas dan `UITSTEL` (in seconden) bovenin het bestand aan. Dit werkt met Music Assistant op hetzelfde apparaat als Home Assistant. De uitleg staat bovenin [`extra/display.yaml`](extra/display.yaml).

## Aanpassen

In het dashboard kun je twee dingen instellen:

| Instelling | Wat het doet |
|---|---|
| `terug` | Waar de knop Thuis naartoe gaat, standaard `/lovelace` |
| `speel_script` | Het script achter de knop **Speel de Top 2000**. Laat de regel weg als je die knop niet wilt |

Zo lees je het verschil: `+12` is gestegen, `-12` is gezakt, `=` is dezelfde plek, `-` is voor het eerst in de lijst en `terug` betekent dat het nummer er vorig jaar niet in stond, maar eerder wel.

## Als het niet werkt

- **"Custom element doesn't exist: top2000-card":** controleer de URL bij stap 5 en ververs de browser zonder cache (Ctrl+F5). Bestond de map `www` nog niet, herstart Home Assistant dan een keer.
- **De lijst is niet te laden:** kijk of `config/www/top2000/lijst.json` bestaat. Zo niet, kijk dan in `config/top2000/top2000.log`. De lijst wordt elk uur opnieuw geprobeerd, op 7 minuten over.
- **Er staat steeds "Nu volgens het schema":** Home Assistant ziet niet dat NPO Radio 2 speelt. Kijk bij Statussen naar `binary_sensor.top2000_speelt` en `sensor.top2000_nu`.

## Waar de gegevens vandaan komen

- De lijst, de plaatsen per jaar en de hoezen komen van de website van [NPO Radio 2](https://www.nporadio2.nl/top2000). Dat is geen officiële koppeling, dus die kan zonder aankondiging veranderen.
- De verhalen en weetjes komen van de Nederlandstalige [Wikipedia](https://nl.wikipedia.org). Staat het nummer daar niet in, dan wordt het de Engelstalige [Wikipedia](https://en.wikipedia.org), en anders [TheAudioDB](https://www.theaudiodb.com). Een Engelse tekst blijft in het Engels. Teksten van Wikipedia vallen onder CC BY-SA. Het dashboard noemt de bron en linkt ernaar.
- TheAudioDB geeft bij veel nummers ook de link naar de clip op YouTube. Je hebt er geen account voor nodig: in `top2000.py` staat de gratis sleutel `123` die TheAudioDB voor iedereen beschikbaar stelt.

Deze gegevens zijn voor eigen gebruik. Zet ze niet online, en laat ze dus ook weg uit een pull request.
