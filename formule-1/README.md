# Formule 1-dashboard

De volgende race, live sessies, uitslagen en het hele kampioenschap op één pagina.

![Formule 1 op een breed scherm](images/breed.jpg)

- **Kalender:** alle races van het seizoen met de winnaar. Tik op een race voor de volledige uitslag.
- **Volgende race:** aftellen, sessietijden in je eigen tijdzone, het weer en de geschiedenis van het circuit.
- **Live sessie:** vlag, safety car, ronde, resterende tijd en de top 3.
- **Kampioenschap:** podium, titelstrijd per ronde en de standen van coureurs en constructeurs.
- **Seizoen in cijfers:** zeges, podiums, poles, uitvalbeurten en duels tussen teamgenoten.

<p>
<img src="images/telefoon.jpg" width="32%" alt="Telefoon: de volgende race">
<img src="images/telefoon-uitslag.jpg" width="32%" alt="Telefoon: de uitslag van een race">
</p>

De standen en uitslagen zijn echt. Het weer, een paar circuitcijfers en de tekening van het circuit zijn voorbeelden, en de foto's van de coureurs zijn weggelaten. In je eigen dashboard zie je die wel.

## Wat je nodig hebt

- Een recente Home Assistant. Het dashboard is getest met 2026.12.
- De integratie [F1 Sensor](https://github.com/Nicxe/f1_sensor) van Nicxe, voor alle gegevens.
- De kaart [button-card](https://github.com/custom-cards/button-card).

## Installeren

Doe eerst de vier stappen onder [Voordat je begint](../README.md#voordat-je-begint).

### 1. Installeer F1 Sensor en button-card

1. Installeer **F1 Sensor** volgens de [uitleg van de maker](https://nicxe.github.io/f1_sensor/getting-started/installation). Zet bij het instellen alle sensoren aan en houd de naam op `F1`, want het dashboard zoekt sensoren die met `sensor.f1_` beginnen.
2. Installeer **button-card**. Met [HACS](https://hacs.xyz) zoek je op `button-card` en klik je op **Download**.

### 2. Kopieer de bestanden

| Bestand uit deze map | Zet het hier neer |
|---|---|
| `package.yaml` | `config/packages/f1.yaml` (let op de nieuwe naam) |
| `theme.yaml` | `config/themes/formule1.yaml` (let op de nieuwe naam) |
| `www/f1_bg.svg` | `config/www/f1_bg.svg` |

### 3. Controleer en herstart

1. Ga naar **Instellingen > Hulpmiddelen > YAML** en klik op **Configuratie controleren**.
2. Is alles goed, klik dan op **Opnieuw starten** en herstart Home Assistant.

### 4. Maak het dashboard

1. Ga naar **Instellingen > Dashboards**, klik op **Dashboard toevoegen** en kies **Leeg nieuw dashboard**.
2. Noem het `Formule 1`, met als URL `formule-1`.
3. Open het dashboard en klik rechtsboven op het potlood. Klik daarna op de drie puntjes en kies **Ruwe configuratie-editor**.
4. Haal alles weg wat er staat, plak de inhoud van `dashboard.yaml` erin en klik op **Opslaan**.

Klaar. Het donkere thema geldt alleen voor deze pagina, de rest van je Home Assistant verandert niet.

## Aanpassen

- **Andere favoriete coureur:** Verstappen heeft een vlaggetje en een dikkere lijn. Zoek in `dashboard.yaml` op `VER` en vervang de code en het vlaggetje.
- **De knop Thuis:** zoek op `navigation_path` en vul het adres van je eigen dashboard in.
- **Teamkleuren:** zoek op `TEAM`. Nieuwe teams krijgen grijs tot je ze een kleur geeft.
- **Geen spoilers:** met de schakelaar op het dashboard zet je de spoilervrije modus van F1 Sensor aan.

## Als het niet werkt

- **"Custom element doesn't exist: button-card":** button-card is nog niet geïnstalleerd, of je browser moet verversen met Ctrl+F5.
- **Lege vakken of streepjes:** kijk bij **Instellingen > Hulpmiddelen > Statussen** of de sensoren met `f1_` bestaan. Buiten een raceweekend zijn het weer en de live gegevens leeg.
- **De live sessie blijft leeg tijdens een race:** zet in de instellingen van F1 Sensor de live gegevens aan.
- **Tikken op een race doet niets:** dan ontbreekt `input_number.f1_gekozen_ronde`. Controleer of `config/packages/f1.yaml` er staat en herstart.

## Waar de gegevens vandaan komen

Alles komt binnen via F1 Sensor. Vlaggetjes, circuittekeningen en foto's van coureurs laadt je browser rechtstreeks bij de bron, ze staan niet in deze repository.

Dit is een onofficieel hobbyproject en is niet verbonden aan de Formula 1-bedrijven. F1, FORMULA ONE, FORMULA 1, FIA FORMULA ONE WORLD CHAMPIONSHIP, GRAND PRIX en verwante merken zijn van Formula One Licensing B.V.
