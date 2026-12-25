# Dashboards voor Home Assistant

Onze mooiste dashboards voor [Home Assistant](https://www.home-assistant.io), om zelf te gebruiken en aan te passen. Elk dashboard heeft een eigen map met de bestanden en een uitleg in stappen.

*Home Assistant dashboards with a Dutch interface. Each folder has its own files and step-by-step install guide (in Dutch). MIT licensed, translations are welcome.*

| Dashboard | Wat je ziet |
|---|---|
| [**Top 2000**](top-2000/) | Wat er nu op NPO Radio 2 speelt met de plaats in de lijst, het verloop door de jaren, de hele lijst en de cijfers |
| [**Formule 1**](formule-1/) | De volgende race, live sessies, uitslagen, WK-standen en seizoenscijfers |

## Top 2000

[![Top 2000 op een breed scherm](top-2000/images/breed-nu.jpg)](top-2000/)

<p>
<img src="top-2000/images/telefoon-nu.jpg" width="32%" alt="Top 2000 op de telefoon: het nummer van nu">
<img src="top-2000/images/telefoon-lijst.jpg" width="32%" alt="Top 2000 op de telefoon: de lijst">
<img src="top-2000/images/telefoon-cijfers.jpg" width="32%" alt="Top 2000 op de telefoon: de cijfers">
</p>

**[Zo voeg je het Top 2000-dashboard toe](top-2000/README.md#installeren)**

## Formule 1

[![Formule 1 op een breed scherm](formule-1/images/breed.jpg)](formule-1/)

<p>
<img src="formule-1/images/telefoon.jpg" width="32%" alt="Formule 1 op de telefoon: de volgende race">
<img src="formule-1/images/telefoon-uitslag.jpg" width="32%" alt="Formule 1 op de telefoon: de uitslag van een race">
</p>

**[Zo voeg je het Formule 1-dashboard toe](formule-1/README.md#installeren)**

## Voordat je begint

Dit geldt voor alle dashboards hier.

1. **Download de bestanden.** Klik bovenaan deze pagina op de groene knop **Code** en dan op **Download ZIP**. Pak het zipbestand uit.
2. **Zorg dat je bij de map `config` van Home Assistant kunt.** Dat gaat het makkelijkst met de app **File editor** of **Samba share**, die je in Home Assistant installeert. In die map staat het bestand `configuration.yaml`.
3. **Zet packages en thema's aan.** Een package is een los bestand met instellingen, zodat je `configuration.yaml` netjes blijft. Zet dit in `configuration.yaml`:

   ```yaml
   homeassistant:
     packages: !include_dir_named packages

   frontend:
     themes: !include_dir_merge_named themes
   ```

   Staat er al een regel `homeassistant:` of `frontend:`, zet dan alleen de regel eronder erbij. Elke kop mag maar één keer voorkomen.
4. **Maak in de map `config` drie mappen**, als ze er nog niet zijn: `packages`, `themes` en `www`.

Maak eerst een back-up van Home Assistant, via **Instellingen > Systeem > Back-ups**.

## Zelf een dashboard in deze stijl maken

In de [**ontwerpgids**](DESIGN.md) staan de designstijl, kleuren, maten en onderdelen van deze dashboards. Je vindt er ook een rol die je aan een AI-assistent kunt meegeven, en een checklist voor als je iets wijzigt.

## Goed om te weten

- De schermafbeeldingen zijn gemaakt met voorbeeldgegevens. De nummers, artiesten en hoezen in de Top 2000-beelden zijn verzonnen, en het circuit in de Formule 1-beelden is getekend.
- In deze repository staan geen gegevens van anderen: geen Top 2000-lijst, Wikipedia-teksten, hoezen, foto's of logo's. Je eigen Home Assistant haalt die op.
- De dashboards zijn getest met Home Assistant 2026.12.

## Meedoen

Werkt er iets niet, of heb je een verbetering? Open een [issue](../../issues) of stuur een pull request.

## Licentie

De code valt onder de [MIT-licentie](LICENSE). Dit is een hobbyproject dat niet verbonden is aan NPO, NPO Radio 2, de Wikimedia Foundation, Formula 1 of de FIA. Hun namen en merken zijn van henzelf.
