.. _handleiding_analytics:

Analytics
=========

Met een analytics-tool ziet de organisatie hoe het Burgerportaal wordt gebruikt: welke pagina's worden bekeken, waarop wordt gezocht en welke documenten worden gedownload of bekeken. Hoe de beheerder een tool kiest, instelt en weer ontkoppelt, staat bij het onderdeel :ref:`Analytics van het beheerscherm <handleiding_index_analytics>`.

Deze pagina beschrijft wat het Burgerportaal naar de tool stuurt, welke beperkingen er gelden en waarvoor de organisatie zelf verantwoordelijk is. Per tool staat beschreven wat de organisatie in de tool moet inrichten, met een voorbeeldtekst voor de privacyverklaring:

.. toctree::
   :maxdepth: 1

   matomo
   plausible

Ondersteunde tools
------------------

Het Burgerportaal ondersteunt Matomo, Plausible CE en Siteimprove. Het installeren en beheren van de tool zelf, bijvoorbeeld een eigen Matomo- of Plausible-instantie, is de verantwoordelijkheid van de organisatie. Raadpleeg daarvoor de documentatie van de leverancier. Deze handleiding beschrijft alleen wat nodig is om de tool op het Burgerportaal aan te sluiten.

Siteimprove is een basisimplementatie: wat daarvoor geldt, staat bij het onderdeel :ref:`Analytics van het beheerscherm <handleiding_index_analytics>`. Wat op deze pagina staat over zoekopdrachten, documenten en het maskeren van zoektermen, geldt alleen voor Matomo en Plausible CE.

Is er behoefte aan een tool die (nog) niet wordt ondersteund? Dien dan een verzoek in via de `issues van het GPP-burgerportaal op GitHub <https://github.com/GPP-Woo/GPP-burgerportaal/issues>`_.

.. _handleiding_analytics_gegevens:

Welke gegevens gaan naar de tool?
---------------------------------

Het Burgerportaal stuurt de volgende gegevens naar de tool:

- Paginaweergaven
   Alle pagina's die een burger bekijkt, met het adres en de titel van de pagina en de pagina waarvandaan de burger kwam. Van het adres wordt alleen het pad doorgegeven, zonder zoektermen of andere gegevens achter het vraagteken of het hekje (``#``). Bij Siteimprove geldt dit niet voor de eerste paginaweergave van het script.

   Bij publicaties, documenten en onderwerpen staat in de tool de titel van het onderwerp zelf. Kan de publicatie, het document of het onderwerp niet geladen worden (bijvoorbeeld omdat het is verwijderd), dan staat er "Niet (meer) beschikbaar". Een adres dat bij geen enkele pagina van het portaal hoort, heet "Pagina niet gevonden". Een andere zoekterm, filter, sortering of pagina binnen de zoekresultaten telt niet als nieuwe paginaweergave.

- Zoekopdrachten (Matomo en Plausible CE)
   De zoekterm, de gekozen filters en het aantal resultaten. De zoekterm wordt eerst gemaskeerd, zie :ref:`handleiding_analytics_maskeren`. Een zoekopdracht telt bij elke wijziging van de zoekterm of de filters. Sorteren en bladeren tellen niet mee. Een lege zoekpagina (geen zoekterm en geen filters) telt alleen als paginaweergave. Verversen, een gedeelde link of teruggaan naar de zoekresultaten telt opnieuw als zoekopdracht.

- Downloads en weergaven van documenten (Matomo en Plausible CE)
   Een klik op een downloadknop (op de pagina van een publicatie of een document) en het openen van een PDF in de viewer van het portaal, met de titel, de bestandsnaam en het adres van het document en de publicatie.

De beheerschermen worden niet meegeteld. Klikken op links worden door het Burgerportaal niet apart bijgehouden; bij Siteimprove houdt het script van Siteimprove zelf klikken op links en downloads bij.

Matomo en Plausible CE worden altijd zonder cookies gebruikt. Bij Siteimprove geldt dit alleen als "Cookieless Tracking" in het Siteimprove-account is ingeschakeld.

Daarnaast ontvangt de tool bij elk verzoek altijd een aantal technische gegevens, omdat de browser van de burger rechtstreeks verbinding maakt met de server van de tool: het IP-adres van de burger en gegevens over de browser, zoals het type en de versie van de browser, het besturingssysteem en de taalinstelling. Het trackingscript van de tool kan daar gegevens aan toevoegen, zoals de schermresolutie. De tool leidt uit deze gegevens onder meer af uit welk land of welke plaats een bezoek komt en welk soort apparaat is gebruikt. Wat dit per tool betekent, staat op de pagina van de tool.

.. _handleiding_analytics_ip:

Het IP-adres van de burger
--------------------------

Bij elk trackingverzoek gaat het IP-adres van de burger rechtstreeks van de browser naar de server van de analytics-tool. Het Burgerportaal kan dat niet voorkomen, en kan ook niet controleren wat de tool met het IP-adres doet.

De organisatie moet daarom zelf in de tool instellen of controleren dat het IP-adres niet in herleidbare vorm wordt bewaard:

- Matomo: schakel IP-anonimisering in en kies het aantal bytes dat wordt gemaskeerd. Zie :ref:`handleiding_analytics_matomo_ip`.
- Plausible CE: controleer wat de eigen instantie met het IP-adres doet. Zie :ref:`handleiding_analytics_plausible_ip`.

Denk ook aan de logbestanden van de webserver of reverse proxy waarop de tool draait. Die bewaren vaak het volledige IP-adres van elk verzoek. Dit valt buiten de instellingen van de tool en buiten het Burgerportaal.

Schakelt de organisatie IP-anonimisering niet in, of biedt de tool dat niet, dan is dat de verantwoordelijkheid van de organisatie. De voorbeeldtekst voor de privacyverklaring klopt dan niet meer en moet worden aangepast. Het Burgerportaal kan dit niet controleren of afdwingen.

.. _handleiding_analytics_maskeren:

Maskeren van zoektermen
-----------------------

Een zoekterm kan persoonsgegevens bevatten, bijvoorbeeld als een burger op een naam of een BSN zoekt. Bij Matomo en Plausible CE maskeert het Burgerportaal de zoekterm daarom voordat die naar de tool gaat. Alleen het herkende deel wordt vervangen:

.. list-table::
   :header-rows: 1

   * - Herkend wordt
     - Vervangen door
   * - een e-mailadres
     - ``[e-mail]``
   * - een postcode met huisnummer, bijvoorbeeld ``1234 AB 5``
     - ``[adres]``
   * - een Nederlands telefoonnummer, ook met ``+31`` of ``0031``
     - ``[telefoon]``
   * - een reeks van precies 9 cijfers, ook in groepjes van 3 met een spatie, punt of streepje ertussen (zoals een BSN)
     - ``[nummer]``

Een zoekterm wordt daarnaast afgekapt op 200 tekens.

Het maskeren is best-effort: het werkt alleen op deze patronen. Namen en andere vrije tekst worden niet herkend, net als bijvoorbeeld adressen zonder postcode, geboortedatums, buitenlandse telefoonnummers en reeksen van meer dan 9 cijfers. Die komen dus ongemaskeerd in de tool terecht.

De organisatie beoordeelt als verwerkingsverantwoordelijke zelf of dit voldoende is, bijvoorbeeld in de verwerkersovereenkomst met de leverancier of hostingpartij van de tool en in een gegevensbeschermingseffectbeoordeling (DPIA). Dat weegt zwaarder als de tool niet door de organisatie zelf wordt gehost, maar als clouddienst wordt afgenomen.

Bij Siteimprove worden zoekopdrachten niet apart geregistreerd en dus ook niet gemaskeerd. Komt een burger binnen via een link met zoektermen (bijvoorbeeld een gedeelde zoekopdracht), dan kunnen die ongemaskeerd bij Siteimprove terechtkomen.

.. _handleiding_analytics_beperkingen:

Bekende beperkingen
-------------------

Houd bij het interpreteren van de statistieken rekening met het volgende:

- Gemeten wordt de klik op een downloadknop, niet de voltooide download. Een mislukte download is niet zichtbaar. Elke klik telt, ook bij meerdere klikken achter elkaar.
- Een download via een rechtstreeks adres, buiten het portaal om (bijvoorbeeld een gedeelde link of een zoekmachine), wordt niet geregistreerd.
- Een weergave van een document telt pas als het PDF in de viewer is geladen, dus niet bij een laadfout.
- Er wordt zonder cookies gemeten. De tool kan een burger daardoor niet betrouwbaar herkennen over meerdere bezoeken of dagen: het aantal terugkerende bezoekers zegt weinig. Ook het aantal unieke bezoekers is een schatting, op basis van onder meer het IP-adres en de browser. Burgers die via hetzelfde netwerk en met dezelfde browser het portaal bezoeken, kunnen als één bezoeker worden geteld. Hoe dit per tool werkt, staat bij :ref:`Matomo <handleiding_analytics_matomo_cookies>` en :ref:`Plausible CE <handleiding_analytics_plausible_ip>`.
- Adblockers en de trackingbescherming van sommige browsers blokkeren analytics-tools. Die bezoeken worden niet geregistreerd, dus de werkelijke aantallen zijn hoger dan de tool laat zien.
- Is de tool niet bereikbaar of wordt die geblokkeerd, dan blijft het Burgerportaal gewoon werken, maar wordt er niets geregistreerd.
- Een wijziging in het beheerscherm werkt niet direct overal door: dat kan enkele minuten duren als het Burgerportaal op meerdere servers (instanties) draait. Een burger die het portaal al open heeft, behoudt de oude instelling tot de volgende volledige paginalading.
- Het ontkoppelen van een tool of het overstappen naar een andere tool verwijdert of verplaatst geen statistieken. De gegevens die al in de oude tool staan, blijven daar staan en moeten zo nodig in die tool zelf worden verwijderd.

.. _handleiding_analytics_technisch:

Technische voorwaarden
----------------------

- De tool moet bereikbaar zijn via ``https://`` met een domeinnaam (dus geen IP-adres).
- Het script en het adres waarnaar de gegevens worden gestuurd, moeten op hetzelfde adres staan als de URL die in het beheerscherm is ingesteld. Het Burgerportaal staat in de Content Security Policy alleen dat adres toe (alleen het protocol, de domeinnaam en eventueel de poort). Een script of trackingadres op een ander domein, bijvoorbeeld via een CDN, wordt door de browser geblokkeerd. Er wordt dan niets geregistreerd en er verschijnt geen foutmelding in het Burgerportaal.
- Zolang er een analytics-tool is ingesteld, wordt de Cross-Origin-Embedder-Policy (COEP) uitgeschakeld. De server van de tool hoeft daardoor geen extra headers voor COEP, zoals ``Cross-Origin-Resource-Policy`` of CORS-headers, te sturen.

Test- en acceptatieomgevingen
-----------------------------

Gebruik voor elke omgeving van het Burgerportaal (bijvoorbeeld test, acceptatie en productie) een aparte website in de tool. Anders lopen de statistieken van de omgevingen door elkaar.

.. _handleiding_analytics_privacy:

Voorbeeldtekst voor de privacyverklaring
----------------------------------------

Per tool staat een voorbeeldtekst die de organisatie kan gebruiken in de privacyverklaring. De link naar de privacyverklaring wordt ingesteld onder het menu-item "Externe links" in het beheerscherm. Voor het gebruik van deze teksten geldt:

- De teksten gaan uit van meten zonder cookies, zoals het Burgerportaal dat bij Matomo en Plausible CE altijd doet, en van de instellingen die op de pagina van de tool staan beschreven.
- Gebruik de zin over het IP-adres pas als de bijbehorende instelling in de tool is gecontroleerd. Klopt de instelling niet, pas de tekst dan aan.
- Tekst tussen vierkante haken, bijvoorbeeld ``[bewaartermijn]``, vult de organisatie zelf in. Dat geldt ook voor de grondslag van de verwerking: die hangt af van de organisatie en is daarom niet ingevuld.
- De teksten zijn een voorbeeld en geen juridisch advies. De organisatie moet de tekst zelf toetsen, bijvoorbeeld door de functionaris gegevensbescherming (FG), en aanpassen aan de eigen situatie.
