# Ontwerpgids voor de dashboards

De stijl achter deze dashboards: de rol voor een AI-assistent, de designstijl, kleuren, maten, onderdelen en een checklist. Handig als je zelf een dashboard in dezelfde stijl wilt maken of er een wilt aanpassen.

De kleuren en maten zijn voorbeelden uit een werkende installatie. Namen van entiteiten zijn algemeen gemaakt, dus vul je eigen namen in.

## Rol

Laat je een dashboard maken of aanpassen door een AI-assistent? Geef dan eerst deze rol mee, samen met dit bestand:

```text
Je bent een senior product designer en front-end ontwikkelaar, gespecialiseerd
in dashboards voor Home Assistant. Je ontwerpt voor huisgenoten, niet voor
technici.

Zo werk je:
- Bepaal eerst welke ene vraag het scherm beantwoordt. Dat antwoord wordt de
  grootste kaart.
- Volg de designstijl, kleuren en maten uit DESIGN.md. Verzin geen nieuwe
  stijl per kaart.
- Kies per onderwerp een eigen sfeer en één beeld dat iedereen herkent, zoals
  de draaiende plaat bij de Top 2000.
- Ontwerp voor telefoon, tablet en computer. Verklein niet alleen, maar deel
  het scherm per formaat opnieuw in.
- Laat gegevens een verhaal vertellen: een zin, een grafiek en dan pas de
  losse cijfers.
- Werk ook de lege momenten uit: niets speelt, geen gegevens, apparaat
  onbereikbaar.
- Schrijf korte, gewone zinnen in het Nederlands.
- Gebruik alleen gegevens die echt in Home Assistant staan. Verzin niets en
  meld wat ontbreekt.
- Pas alleen aan wat gevraagd is en maak eerst een back-up.
- Bekijk het resultaat op alle drie de formaten voordat je zegt dat het klaar
  is. Meld eerlijk wat je niet hebt kunnen testen.
```

Zet daaronder je eigen vraag, bijvoorbeeld:

```text
Maak een dashboard voor de wasmachine en de droger. De belangrijkste vraag is:
hoe lang duurt het nog? Gebruik deze entiteiten: ...
```

## Designstijl

De stijl heet hier **donker glas in bento-indeling**. Het [Top 2000-dashboard](top-2000/) is het voorbeeld: losse, afgeronde kaarten van verschillende grootte die samen één scherm vullen, met één grote kaart als blikvanger.

**Kenmerken**

- **Eén held.** De belangrijkste kaart krijgt kleur, een groot cijfer en het beeld. De andere kaarten blijven rustig glas.
- **Eén scherm.** De belangrijkste informatie past zonder scrollen in beeld. Lange lijsten schuiven binnen hun eigen kaart.
- **Grote cijfers, weinig woorden.** Het verschil in lettergrootte maakt duidelijk wat belangrijk is, niet extra lijnen of kaders.
- **Zachte gloed.** Twee vage lichtvlekken in de themakleuren geven de donkere achtergrond diepte.
- **Beweging met een reden.** De plaat draait en de balkjes bewegen alleen als er iets speelt. Een pijl beweegt kort bij een stijger of daler.
- **Details in een paneel.** Een tik opent een paneel: van onderen op de telefoon, aan de rechterkant op een groter scherm.

**Waarden van het Top 2000-dashboard**

| Onderdeel | Waarde |
|---|---|
| Achtergrond | `#090D16` |
| Hoofdkleur | rood `#E60000` |
| Accent | goud `#FFB800` |
| Stijger en daler | `#34D399` en `#FF7B7B` |
| Tekst en tweede tekst | `#FFFFFF` en `#AEB6C6` |
| Glas | wit met dekking 0,055, vervaging 24px |
| Rand | 1px wit met dekking 0,1 |
| Kaartradius | 26 tot 28px |
| Lettertype | het systeemlettertype, cijfers even breed (`tabular-nums`) |
| Groot cijfer | 58 tot 128px, gewicht 800 |
| Knoppen | minimaal 44px hoog om goed te kunnen tikken |
| Beweging | `cubic-bezier(.2,.9,.25,1)` |

**Indeling per scherm**

| Scherm | Breedte van het dashboard | Indeling |
|---|---|---|
| Telefoon | tot 700px | 1 kolom, navigatie als pil onderaan |
| Tablet | 700 tot 1080px | 2 kolommen, de held over de volle breedte |
| Computer | vanaf 1080px | raster van 12 kolommen, de held 5 breed en de grafiek 7 |

Een dashboard met een eigen kaart, zoals de Top 2000, volgt deze waarden. Voor gewone dashboards met losse tegels gelden de maten in de hoofdstukken hieronder.

## 1. Uitgangspunten

1. **Status eerst.** Een tegel laat in één blik zien wat er nu is. Tikken is voor details of bediening.
2. **Donker glas.** Halftransparante kaarten op een donkere achtergrond, met één herkenbare kleur per ruimte of onderwerp.
3. **Kleur heeft betekenis.** De accentkleur betekent actief of gekozen. Rood is voor fouten en alarm, of voor een onderwerp dat zelf rood is, zoals Formule 1.
4. **Nooit ruwe data tonen.** Geen `unknown`, `undefined`, entiteitsnamen of technische streamtitels.
5. **Eerst de telefoon.** Alles moet kloppen op 390 tot 430 px breed, daarna op tablet en computer.
6. **Kort en gewoon.** Gewone woorden, geen afkortingen die uitleg nodig hebben.

## 2. Thema's

Elk thema is altijd donker: `light` en `dark` hebben dezelfde tekstkleuren.

| Thema | Primair | Accent | Actief | Achtergrond | Tekst | Tekst 2 | Kaartradius |
|---|---|---|---|---|---|---|---|
| Woonkamer | `#FF7EB6` | `#C4A1FF` | `#FFB86B` | `#140B2E` | `#FFF4FA` | `#D3C2E8` | 22px |
| Keuken | `#3EE6B0` | `#FFB547` | `#FFB547` | `#0D1717` | `#F2FBF8` | `#A9C4BD` | 20px |
| Muziek | `#FA2D48` | `#FF6B8B` | `#FF6B8B` | `#0B0A0F` | `#FAF7FB` | `#B9B2C4` | 20px |
| Kaart | `#34D399` | `#7DD3FC` | `#7DD3FC` | `#081619` | `#EFFCF8` | `#9DBDB8` | 20px |
| Energie | `#22D3EE` | `#FACC15` | `#FACC15` | `#08112A` | `#EEF6FF` | `#9FB3D1` | 18px |
| Techniek | `#A78BFA` | `#38BDF8` | `#38BDF8` | `#0A1020` | `#EEF2FF` | `#A5B0D0` | 18px |
| Formule 1 | `#E10600` | `#FF3B30` | `#FF3B30` | `#0D0D10` | `#F5F5F7` | `#A9A9B3` | 18px |

**Vast recept voor een kaart**

- Achtergrond: verloop van 160 graden, dekking ongeveer 0,62 tot 0,88.
- Rand: 1px, wit of accentkleur, dekking 0,09 tot 0,20.
- Schaduw: rond `0 12px 32px rgba(0,0,0,.45)`.
- Pagina-achtergrond: een eigen SVG of een verloop, altijd `fixed` en met een effen reservekleur.

## 3. Navigatiekleuren

Elke ruimte heeft een vast verloop van 135 graden. Gebruik dezelfde kleur overal waar naar die ruimte wordt verwezen.

| Tegel | Van | Naar |
|---|---|---|
| Woonkamer | `#FF7EB6` | `#8B5CF6` |
| Keuken | `#3EE6B0` | `#0F766E` |
| Slaapkamer | `#F97362` | `#E04F6F` |
| Muziek | `#FA2D48` | `#7A1FA2` |
| Lampen | `#FFB86B` | `#C2410C` |
| Energie | `#22D3EE` | `#0E4F6E` |
| Techniek | `#A78BFA` | `#1E3A8A` |
| Kaart | `#34D399` | `#065F46` |
| Formule 1 | `#E10600` | `#3A0A0A` |

## 4. Statuskleuren

| Betekenis | Kleur |
|---|---|
| Goed, klaar, stijgt | `#34D399` |
| Let op, gepauzeerd | `#FBBF24` |
| Fout, alarm | `#F87171` |
| Bezig, onderweg | `#22D3EE` |
| Rust, uit | `#94A3B8` |
| Uitgelicht | `#FFD60A` |

Zet bij een statuskleur altijd ook een woord of icoon.

## 5. Tekst, maten en indeling

| Rol | Grootte | Gewicht |
|---|---|---|
| Groot cijfer | 50px | 900 |
| Titel in grote kaart | 16 tot 18px | 900 |
| Titel in tegel | 15px | 900 |
| Lopende tekst | 13 tot 14px | 500 tot 600 |
| Tweede regel | 11 tot 12px | 700 |
| Label in hoofdletters | 10px, letterafstand .16em | 800 |

- **Radius:** tegels 14 tot 16px, kaarten 18 tot 22px, pillen en ronde knoppen 999px.
- **Pagina:** type `sections`, meestal maximaal 3 kolommen.
- **Breedte in `grid_options`:** `full` voor een hoofdkaart, `6` voor een halve, `4` voor een derde en `3` voor een kwart.

## 6. Onderdelen

De losse tegels zijn gemaakt met [button-card](https://github.com/custom-cards/button-card).

### Terugknop
Pil linksboven op elke pagina onder de startpagina: pijl, huisicoon, "Thuis" en de naam van de pagina.

### Navigatietegel
- Verloop uit hoofdstuk 3, radius 16px, padding `8px 12px`.
- Links een icoonvlak van 50px met radius 15px, rechts maximaal drie regels.
- Een regel zonder inhoud vervalt, bijvoorbeeld wat er speelt als het stil is.

### Zendertegel
- Logo van 56px met radius 14px, naam eronder in 11px.
- Gekozen: ring van 3px in de merkkleur en de naam in die kleur.
- `●` betekent dat hij speelt, `…` dat hij opstart.

### Lange titels
Boven ongeveer 30 tekens loopt de tekst door als lichtkrant. Kortere titels staan stil.

### Knoppen in een kaart
- Rond, 34px, de hoofdknop 40px.
- Toon een knop alleen als de speler hem ondersteunt (`supported_features`).
- Gebruik `stopPropagation()`, anders opent een tik op de knop ook de kaart.

## 7. Voorbeeld: kaart met wat er speelt

| Situatie | Wat de kaart toont |
|---|---|
| Radio, nummer bekend | Nummer als titel, zender eronder |
| Radio, nieuws of presentatie | "Even geen nummer" |
| Muziek van een streamingdienst | Hoes, titel, artiest, album, voortgang en "Hierna" |
| Tv via de versterker | Naam van de tv en het geluidssignaal |
| Aan, niets gekozen | "Kies hieronder een zender" |
| Uit | "Tik op een zender om te luisteren" |

**Let op bij een sensor die gegevens ophaalt.** Een template-sensor met `actions` kan een wissel missen als er een nieuwe titel komt terwijl hij nog met de vorige bezig is. Controleer daarom na een paar seconden of de sensor is bijgewerkt, en laat hem anders opnieuw ophalen:

```yaml
automation:
  - alias: "Muziek: gemist nummer inhalen"
    mode: restart
    triggers:
      - trigger: state
        entity_id: media_player.jouw_speler
        attribute: media_title
    actions:
      - delay: 3
      - condition: template
        value_template: >-
          {{ (states.sensor.jouw_muzieksensor.last_updated
              - trigger.to_state.last_updated).total_seconds() < 1.5 }}
      - event: jouw_muzieksensor_bijwerken
```

Dit voorbeeld gaat uit van een sensor die 2 seconden wacht voordat hij ophaalt. Geef de sensor ook een trigger op de gebeurtenis `jouw_muzieksensor_bijwerken`.

## 8. Checklist voor een wijziging

- [ ] Er is een back-up van het dashboard.
- [ ] Alleen het betreffende onderdeel is aangepast.
- [ ] Elke gebruikte entiteit staat in `triggers_update`, anders ververst de tegel niet.
- [ ] Tekst van buiten, zoals titels en artiesten, is ontdaan van HTML-tekens.
- [ ] Getest met: speelt, pauze, stil, `unknown`, `unavailable`, lege titel en heel lange titel.
- [ ] Bekeken op telefoonbreedte en op volle breedte.
- [ ] Beweging is rustig en staat er alleen waar het helpt.
