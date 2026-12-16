# Burgerportaal

## Omgevingsvariabelen

| Variabele                      | Uitleg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ODRC_BASE_URL`                | De base url van de Publicatiebank waarmee gekoppeld moet worden. <details> <summary>Meer informatie </summary>Bijvoorbeeld: `https://publicatiebank.mijn-organisatie.nl` </details>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `ODRC_API_KEY`                 | De geheime sleutel voor de Publicatiebank waarmee gekoppeld moet worden. <details> <summary>Meer informatie </summary>Bijvoorbeeld: `VM2B!ccnebNe.M*gxH63*NXc8iTiAGhp`</details>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| `SEARCH_BASE_URL`              | De base url van de Zoekcomponent waarmee gekoppeld moet worden. <details> <summary>Meer informatie </summary>Bijvoorbeeld: `https://zoekcomponent.mijn-organisatie.nl` </details>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `SEARCH_API_KEY`               | De geheime sleutel voor de Zoekcomponent waarmee gekoppeld moet worden. <details> <summary>Meer informatie </summary>Bijvoorbeeld: `VM2B!ccnebNe.M*gxH63*NXc8iTiAGhp`</details>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `RESOURCES:PORTAAL_TITEL`      | De titel van het Burgerportaal. <details><summary>Meer informatie</summary> Bijvoorbeeld: Open Mijn Organisatie</details>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `RESOURCES:ORGANISATIE_NAAM`   | De naam van de organisatie die wordt gebruikt binnen het Burgerportaal. <details><summary>Meer informatie</summary> Bijvoorbeeld: Mijn Organisatie. **Let op:** vermeld hier alleen de naam, niet het type (dus "Demodam" in plaats van "Gemeente Demodam").</details>                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `RESOURCES:ORGANISATIE_TYPE`   | Het type waarmee de organisatie aangeduid kan worden. <details><summary>Meer informatie</summary> Mogelijke waarden: `gemeente`, `provincie`, `waterschap`, `stichting`, `vereniging`, `organisatie`. Dit bepaalt hoe de organisatie wordt aangeduid in het Burgerportaal (bijv. "Naar de gemeente" of "Naar het waterschap"). Default: `organisatie`.</details>                                                                                                                                                                                                                                                                                                                                                   |
| `RESOURCES:DESIGN_TOKENS_URL`  | Publiek URL waar het css-bestand met NL Design System tokens beschikbaar is, om het Burgerportaal te stylen in huisstijl van de organisatie. <details><summary>Meer informatie </summary>Bijvoorbeeld: `https://unpkg.com/@organisatie/design-tokens/dist/index.css`</details>                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `RESOURCES:WEB_FONT_SOURCES`   | Publiek URL - of meerdere door spaties gescheiden publieke URL's - als verwijzing naar web-font-bestand(en) horend bij de huisstijl van de organisatie. <details><summary>Meer informatie </summary>Bijvoorbeeld: `https://fonts.mijn-organisatie.nl/custom-regular-font.woff2 https://fonts.mijn-organisatie.nl/custom-bold-font.woff2`. Een enkele verwijzing naar de locatie waar alle font-style-bestanden staan kan ook: `https://fonts.mijn-organisatie.nl/custom-font/`. **Let op:** deze configuratie is alleen bedoeld om de font-bestanden onder CORS te kunnen inladen. Verwijzingen naar bestanden zullen ook in de theme styling onder een @font-face ruleset gespecificeerd moeten worden.</details> |
| `RESOURCES:THEME_NAAM`         | De naam van de selector uit het css-bestand die wordt gebruikt om de NLDS-tokens te scopen. <details><summary>Meer informatie</summary> Bijvoorbeeld: `organisatie-theme` </details>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `DOWNLOAD_TIMEOUT_MINUTES`     | Het aantal minuten dat het downloaden van bestanden maximaal mag duren. <br/> (default waarde is `10`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `ANALYTICS_CACHE_DURATION_MINUTES` | Het aantal minuten dat de geconfigureerde analytics-locatie in het geheugen bewaard wordt. <details><summary>Meer informatie</summary>Een wijziging in het beheerscherm werkt direct door op de instantie die de wijziging opslaat; andere instanties (pods) volgen na maximaal dit aantal minuten. Minimum is `1`. Default: `5`.</details> |
| `SITEMAP_CACHE_DURATION_HOURS` | Het aantal uur dat de sitemap in de cache bewaard wordt. <br/> (default waarde is `23`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `BLOCK_ROBOTS`                 | Waarde (boolean) die aangeeft of zoekmachines/robots geblokkeerd moeten worden zodat site niet geïndexeerd wordt. <br/> (default waarde is `false`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |

**Backwards compatibility:** de voormalige variabele `RESOURCES:GEMEENTE_NAAM` wordt nog ondersteund als fallback. Als `ORGANISATIE_NAAM` niet is ingevuld maar `GEMEENTE_NAAM` wel, wordt het prefix "Gemeente " automatisch verwijderd en wordt het organisatietype op "gemeente" gezet.

## Beheer

Het Burgerportaal heeft een beheeromgeving die toegankelijk is via `/beheer`.

### Welkomsttekst

De welkomsttekst op de homepage kan worden beheerd via de beheeromgeving. De tekst kan worden opgemaakt, het gebruik van alinea's, titels en sub-titels, opsommingen (genummerd en ongenummerd) en linkjes wordt ondersteund.

Als er geen welkomsttekst is ingesteld in de beheeromgeving, wordt een standaard welkomstbericht getoond op basis van de organisatienaam (`RESOURCES:ORGANISATIE_NAAM`).

### Video

Een promotie- of instructievideo kan worden ingesteld via de beheeromgeving. De URL moet een geldige YouTube of Vimeo **embed URL** zijn:

- YouTube: `https://www.youtube.com/embed/VIDEO_ID`
- Vimeo: `https://player.vimeo.com/video/VIDEO_ID`

Bij het opslaan wordt gevalideerd of de video beschikbaar is. De video wordt getoond op de homepage van het Burgerportaal.

**Let op:** De embedder is verantwoordelijk voor juiste toegankelijkheid van video content, inclusief ondertiteling en toetsenbordnavigatie.

### Afbeeldingen

Het logo, favicon en de sfeerfoto kunnen worden beheerd via de beheeromgeving. Per afbeelding gelden de volgende beperkingen:

| Afbeelding | Toegestane formaten      | Maximale grootte |
| :--------- | :----------------------- | :--------------- |
| Logo       | SVG, PNG, JPG, GIF, WebP | 2 MB             |
| Favicon    | ICO, SVG, PNG            | 512 KB           |
| Sfeerfoto  | SVG, PNG, JPG, GIF, WebP | 5 MB             |

Als er geen afbeelding is geüpload, wordt een standaard afbeelding getoond.

### Externe links

De links naar externe pagina's kunnen worden beheerd via de beheeromgeving:

| Link                        | Gebruik                    |
| :-------------------------- | :------------------------- |
| Website organisatie         | Wordt getoond in het menu  |
| Toegankelijkheidsverklaring | Wordt getoond in de footer |
| Privacyverklaring           | Wordt getoond in de footer |
| Contactpagina               | Wordt getoond in de footer |

Alle URL's moeten beginnen met `https://`. Als een link niet is ingesteld, wordt de betreffende link niet getoond in het portaal.

### Analytics

De analytics-tool kan worden ingesteld via de beheeromgeving. Er kan gekozen worden uit:

| Keuze        | Gebruik                                    |
| :----------- | :----------------------------------------- |
| Geen         | Er wordt geen analytics-tool gebruikt      |
| Matomo       | Gegevens worden naar Matomo gestuurd       |
| Plausible CE | Gegevens worden naar Plausible CE gestuurd |
| Siteimprove  | Gegevens worden naar Siteimprove gestuurd  |

Bij Matomo zijn de volgende gegevens verplicht:

| Veld                        | Eisen                                                                                                   |
| :-------------------------- | :------------------------------------------------------------------------------------------------------ |
| URL van de Matomo-instantie | Moet beginnen met `https://`, een domeinnaam bevatten (geen IP-adres) en zonder gebruikersgegevens zijn |
| Site-ID                     | Een getal                                                                                               |

Bij Plausible CE zijn de volgende gegevens verplicht:

| Veld                           | Eisen                                                                                                                              |
| :----------------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| URL van de Plausible-instantie | Moet beginnen met `https://`, een domeinnaam bevatten (geen IP-adres) en zonder gebruikersgegevens zijn                            |
| Script-ID                      | De bestandsnaam van het Plausible-script zonder `.js`: begint met `pa-`, gevolgd door letters, cijfers, `_` of `-` (`pa-AbC123`)   |

Het script-ID staat in het snippet dat Plausible geeft (`.../js/pa-AbC123.js`) en is gekoppeld aan de website in Plausible. Dit vereist een Plausible CE-versie met deze scripts.

Bij Siteimprove is alleen het account-ID verplicht (een getal). Er is geen URL-veld: Siteimprove is een vaste online dienst en het scriptadres (`https://siteimproveanalytics.com`) staat vast in de code. Het beheerscherm toont dit adres alleen ter informatie.

Er wordt alleen gevalideerd of de gegevens een geldig formaat hebben, niet of de instantie bereikbaar is. Wordt "Geen" gekozen, dan worden de eerder opgeslagen gegevens verwijderd. Wijzigingen kunnen tot enkele minuten duren voordat ze overal doorwerken. Een bezoeker die het portaal al open heeft, behoudt de oude instelling en een reeds geladen trackingscript blijft actief tot de volgende volledige paginalading (verversen of opnieuw openen van het portaal). Houd hier rekening mee als de analytics-tool om privacyredenen wordt ontkoppeld.

#### Paginaweergaven (Matomo en Plausible CE)

Is een tool ingesteld, dan laadt het portaal het trackingscript asynchroon en registreert het elke paginaweergave:

- Alleen het **pad** wordt doorgegeven, zonder query en hash. Een navigatie waarbij alleen query of hash wijzigt telt niet.
- Matomo: altijd **zonder cookies** (`disableCookies`) en zonder `enableLinkTracking`, en ook de referrer bevat alleen het pad.
- Plausible CE: het script `js/<script-ID>.js` van de instantie, met automatisch tracken van navigaties, links, downloads en formulieren uitgeschakeld (`plausible.init`-opties). De referrer wordt met `transformRequest` beperkt tot het pad en de paginatitel gaat mee als custom property `title`, die in Plausible eerst onder Site Settings → Custom Properties moet worden toegevoegd. Het script gebruikt standaard geen cookies.
- Niet voor de beheerschermen (route-metadata `noAnalytics`, geërfd door child routes).
- Detailpagina's (publicatie, document, onderwerp) worden geregistreerd zodra de titel bekend is (`usePageTitle`). Bij een fout bij het laden, ook als het item niet bestaat, geldt de titel "Niet (meer) beschikbaar". Bij navigatie tussen detailpagina's wordt de view opnieuw opgebouwd (`router-view` met `key` op het pad), zodat elke pagina een eigen titel en paginaweergave krijgt, ook bij gelijke titels.

#### Zoekopdrachten (Matomo en Plausible CE)

Naast de paginaweergave wordt een zoekopdracht op `/zoeken` als aparte meting verstuurd (`trackSearch`):

- Een zoekopdracht telt bij elke wijziging van de zoekterm of de filters. Sorteren en bladeren tellen niet. Een lege zoekpagina (geen term en geen filters) is alleen een paginaweergave. Een reload, gedeelde link of terug-navigatie bouwt de view opnieuw op en telt opnieuw. Op de onderwerppagina, bij een fout en bij een afgebroken zoekopdracht wordt niets verstuurd.
- De zoekterm wordt vóór verzending gemaskeerd (`maskSearchTerm`): 9 cijfers (met of zonder scheidingstekens), e-mailadressen, telefoonnummers en postcodes met huisnummer worden vervangen door een placeholder. Alleen het herkende deel wordt vervangen, de term wordt op 200 tekens afgekapt. De herkenning werkt op patronen en is dus niet waterdicht.
- Plausible CE: custom event `search` met de properties `query` (volledige zoekopdracht, bijvoorbeeld `jansen | publishers: Gemeente`), `term`, `results` en `filter_<filter>`. Het goal `search` (custom event) en deze properties moeten in Plausible eerst onder Site Settings worden toegevoegd.
- Matomo: `trackSiteSearch` met de gemaskeerde term, de filters als categorie (`publishers: Gemeente | resultTypes: Document`) en het aantal resultaten. Zoeken met alleen filters krijgt het keyword `(geen zoekterm)`. De pageview van `/zoeken` blijft bestaan, maar Matomo telt een site search zelf ook als weergave. Site search moet mogelijk in Matomo voor de site zijn ingeschakeld.

#### Documentdownloads en -weergaven (Matomo en Plausible CE)

Een klik op een downloadknop (op de detailpagina van een publicatie of een document) en het succesvol openen van een PDF in de viewer worden als aparte meting verstuurd (`trackDocument`):

- Gemeten wordt de klik, niet de voltooide download: een mislukte download (bijvoorbeeld 404 of netwerkfout) is niet zichtbaar. Een rechtstreeks geopende download-URL (gedeelde link, zoekmachine) loopt niet via het portaal en wordt niet geregistreerd. Elke klik telt, ook bij meerdere klikken achter elkaar.
- Een weergave wordt pas geregistreerd als het PDF is geladen, dus niet bij een laadfout. Opnieuw openen levert opnieuw een event op.
- De link-tracking van de tool blijft uit, zodat één klik precies één verzoek is. Alleen het pad van het document en de publicatie wordt verstuurd, zonder queryparameters of hash.
- Plausible CE: custom events `document_gedownload` en `document_bekeken` met de properties `titel`, `bestandsnaam`, `bestandstype`, `document` en `publicatie`. Deze goals en properties moeten in Plausible eerst onder Site Settings worden toegevoegd.
- Matomo: `trackEvent` met categorie `Document` en actie `Gedownload` of `Bekeken`. De event name bevat `titel | bestandsnaam | document-URL | publicatie-URL`.

#### Siteimprove (basisimplementatie)

> [!WARNING]
> **Schakel "Cookieless Tracking" eerst in het Siteimprove-account in** (Analytics → Analytics Settings → Cookieless Tracking → Enable). Het portaal kan dit niet afdwingen: zonder deze instelling plaatst Siteimprove cookies, en is mogelijk een cookiebanner nodig.

Siteimprove is bewust een basisimplementatie, zonder de maatregelen die voor Matomo en Plausible CE gelden:

- Het portaal laadt het standaardscript van het account (`js/siteanalyze_<account-ID>.js`). Het script registreert de eerste paginaweergave zelf, **inclusief queryparameters en hash**: komt een bezoeker binnen via een link met parameters (bijvoorbeeld een gedeelde zoekopdracht), dan gaan die ongemaskeerd naar Siteimprove. Voor volgende navigaties binnen het portaal stuurt het portaal een `trackdynamic` met alleen het pad (ook voor de referrer), omdat het script een single-page-applicatie anders niet volgt.
- Er is **geen masking** van zoektermen en geen aparte zoek- of documentmeting (`trackSearch` en `trackDocument` doen niets; downloads worden door het script zelf bijgehouden, zie hieronder). Siteimprove meet daardoor alleen paginaweergaven: alleen het openen van de zoekpagina is zichtbaar, niet wat er daar wordt gezocht of gefilterd (termen, filters, aantallen), omdat wijzigingen van alleen de zoekopdracht geen nieuwe paginaweergave zijn. Zoektermen in de URL waarmee een bezoeker binnenkomt (deeplink) kunnen dus wel bij Siteimprove terechtkomen.
- Er wordt niet gecontroleerd op dubbele registratie.
- Het standaardscript van Siteimprove houdt zelf klikken op links en downloads bij. Het portaal schakelt dit niet uit en kan dat ook niet: dit is alleen aan te passen in het Siteimprove-account.
- Het script wordt pas geladen bij de eerste meetbare pagina, dus niet als de bezoeker via een beheerscherm binnenkomt. Navigeert een bezoeker van een publieke pagina naar een beheerscherm terwijl het script nog laadt, dan kan het script dat beheerscherm als eerste paginaweergave registreren; dat kan het portaal niet voorkomen.
- Het scriptadres en de dataverzending (`*.siteimproveanalytics.io`) worden automatisch aan de Content Security Policy toegevoegd.

Zie de [handleiding](docs/handleiding/index.rst) voor het instellen van analytics via de beheeromgeving.

## Cross-Origin Resource Sharing (CORS) en Cross-Origin-Embedder-Policy (COEP)

Deze applicatie maakt gebruik van Cross-Origin-Embedder-Policy (COEP: require-corp), maar de externe resources worden geladen onder CORS (met cross-origin-attributen). Dat betekent dat die externe resources de juiste Access-Control-Allow-Origin-header moeten bevatten.

**Video embedding:** COEP wordt uitgeschakeld wanneer een video is ingesteld via de beheeromgeving, omdat YouTube en Vimeo geen COEP-headers ondersteunen. Zie dit [decision record](./coep_video.md) voor de volledige afweging.

**Analytics:** COEP wordt ook uitgeschakeld wanneer een analytics-tool is ingesteld via de beheeromgeving, omdat we niet weten of de server van de gekozen tool voldoet aan `require-corp`. Zie dit [decision record](./coep_analytics.md) voor de volledige afweging.

### Headers:

Voor alle externe resources moet `Access-Control-Allow-Origin: *` of bijvoorbeeld `Access-Control-Allow-Origin: *.mijn-organisatie.nl` ingesteld worden.

Als een resource niet correct is geconfigureerd, zal deze niet geladen worden door de browser. **Let op:** met uitzondering van de geconfigureerde Web fonts kunnen geconfigureerde externe resources geen verwijzingen bevatten naar andere externe resources of data URIs.

## NLDS – NL Design System

De interface van het Burgerportaal is opgebouwd met componenten uit het **NL Design System (NLDS)**. Dit is een verzameling ontwerp- en ontwikkelrichtlijnen voor digitale overheidsdiensten in Nederland. Door gebruik te maken van NLDS-componenten blijft de gebruikerservaring consistent en toegankelijk, in lijn met de standaarden van de overheid.

🔗 Meer informatie: [Introductie NLDS](https://nldesignsystem.nl/handboek/introductie)

### Aanpasbaarheid voor organisaties

Dankzij NLDS kunnen verschillende installaties van het Burgerportaal eenvoudig worden aangepast aan de huisstijl van diverse organisaties. Dit wordt mogelijk gemaakt door het gebruik van design tokens, die de stijlkenmerken zoals kleuren, typografie en componenten bepalen.

### Implementatie op basis van Utrecht Design System

Op dit moment is de implementatie gebaseerd op alleen het Utrecht Design System, een specifieke variant van NLDS: `@utrecht/component-library-css` 9 en `@utrecht/design-tokens` 8. Voor een correcte weergave en de beste resultaten moeten ten minste de Brand en Common tokens correct ingevuld zijn. Wijzigingen in tokens bij een upgrade van deze packages staan in de release notes.

### Gebruikte CSS-componenten

| Component                                           | Storybook                                                                                                                      |
| :-------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| **Document** (`utrecht-document`)                   | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-document--design-tokens)          |
| **Surface** (`utrecht-surface`)                     | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-surface--design-tokens)           |
| **Page** (`utrecht-page`)                           | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-page--design-tokens)              |
| **Page header** (`utrecht-page-header`)             | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-page-header--design-tokens)       |
| **Page content** (`utrecht-page-content`)           | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-page-content--design-tokens)      |
| **Page footer** (`utrecht-page-footer`)             | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-page-footer--design-tokens)       |
| **Navigation bar** (`utrecht-nav-bar`)              | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-nav-bar--design-tokens)           |
| **Link** (`utrecht-link`)                           | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-link--design-tokens)              |
| **Skip link** (`utrecht-skip-link`)                 | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-skip-link--design-tokens)         |
| **Article** (`utrecht-article`)                     | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-article--design-tokens)           |
| **Heading** (`utrecht-heading`)                     | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-heading-1--design-tokens)         |
| **Paragraph** (`utrecht-paragraph`)                 | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-paragraph--design-tokens)         |
| **Unordered list** (`utrecht-unordered-list`)       | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-unordered-list--design-tokens)    |
| **Button** (`utrecht-button`)                       | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-button--design-tokens)            |
| **Form field** (`utrecht-form-field`)               | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-form-field--design-tokens)        |
| **Form label** (`utrecht-form-label`)               | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-form-label--design-tokens)        |
| **Textbox** (`utrecht-textbox`)                     | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-textbox--design-tokens)           |
| **Table** (`utrecht-table`)                         | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-table--design-tokens)             |
| **Logo** (`utrecht-logo`)                           | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-logo--design-tokens)              |
| **Spotlight section** (`utrecht-spotlight-section`) | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-spotlight-section--design-tokens) |
| **Data list** (`utrecht-data-list`)                 | [🔗 Design Tokens](https://nl-design-system.github.io/utrecht/storybook/?path=/story/css_css-data-list--design-tokens)         |

### GPP Woo Theme

Naast de bovenstaande componenten bestaat de interface van het Burgerportaal ook uit verschillende custom componenten en elementen. Deze (gpp-woo) componenten en elementen kunnen via een aantal voorgedefinieerde css-variabelen worden aangepast voor een uniforme uitstraling binnen de huisstijl van de organisatie.

Ter referentie [`gpp-woo-theme`](./odbp.client/src/assets/_mixin-theme.scss).
