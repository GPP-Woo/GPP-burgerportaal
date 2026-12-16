.. _handleiding_analytics_matomo:

Matomo
======

Deze pagina beschrijft wat de organisatie in Matomo moet inrichten om Matomo op het Burgerportaal aan te sluiten. Het installeren en beheren van Matomo zelf staat in de `documentatie van Matomo <https://matomo.org/docs/>`_. De namen van menu's en instellingen hieronder zijn die van de Nederlandstalige interface van Matomo 5. In een andere taal of versie kunnen ze afwijken. Zie ook :ref:`handleiding_analytics` voor wat er voor alle tools geldt.

Inrichten in Matomo
-------------------

#. Voeg het Burgerportaal toe als website via Administratie → Websites → Beheren → Nieuwe website toevoegen. Gebruik voor elke omgeving van het Burgerportaal (bijvoorbeeld test, acceptatie en productie) een aparte website.
#. Noteer het ID dat onder de naam van de website staat. Dit is het site-ID voor het beheerscherm.
#. Schakel het bijhouden van zoekopdrachten in via Administratie → Websites → Beheren: klik bij de website op bewerken en kies bij "Lokale zoekopdracht" voor "Zoekopdrachten op de website worden bijgehouden". De zoekopdrachten staan dan onder Gedrag → Lokale zoekopdracht.
#. Stel de IP-anonimisering in, zie :ref:`handleiding_analytics_matomo_ip`.
#. Stel een bewaartermijn in, zie :ref:`handleiding_analytics_matomo_bewaren`.

Koppelen in het beheerscherm
----------------------------

Kies in het beheerscherm onder het menu-item "Analytics" de tool "Matomo" en vul in:

- URL van de Matomo-instantie: het adres van de Matomo-omgeving, bijvoorbeeld ``https://statistiek.organisatie.nl``.
- Site-ID: het ID uit stap 2 hierboven.

Zie :ref:`Analytics van het beheerscherm <handleiding_index_analytics>` voor de eisen aan deze velden en voor het ontkoppelen.

Technische voorwaarden
----------------------

- Het Burgerportaal laadt het script vanaf ``<URL>/matomo.js`` en stuurt de gegevens naar ``<URL>/matomo.php``, waarbij ``<URL>`` de URL uit het beheerscherm is. Beide moeten daar bereikbaar zijn.
- Het script en ``matomo.php`` moeten op hetzelfde domein staan als de URL uit het beheerscherm. Een script op een ander domein, bijvoorbeeld via een CDN, wordt door de Content Security Policy van het Burgerportaal geblokkeerd.
- De server van Matomo hoeft geen extra headers voor de Cross-Origin-Embedder-Policy te sturen, zie :ref:`handleiding_analytics_technisch`.

.. _handleiding_analytics_matomo_cookies:

Meten zonder cookies
--------------------

Het Burgerportaal gebruikt Matomo altijd zonder cookies (``disableCookies``). Daarvoor hoeft de organisatie in Matomo niets in te stellen.

De instelling "Forceer tracking zonder cookies" (Administratie → Privacy → Data anonimiseren) is daarvoor niet nodig. Let op: deze instelling geldt voor alle websites in de Matomo-instantie, dus ook voor andere websites van de organisatie.

Zonder cookies voegt Matomo de verzoeken van één bezoek samen met een tijdelijke code. Matomo maakt die code op basis van onder meer het besturingssysteem, de browser, de taalinstelling en het IP-adres van de burger, en een waarde die elke dag verandert. Matomo kijkt daarbij standaard maar 30 minuten terug. Daardoor zijn het aantal unieke bezoekers en het aantal terugkerende bezoekers minder nauwkeurig dan met cookies. Zie ook de `uitleg van Matomo over de nauwkeurigheid zonder cookies <https://matomo.org/faq/general/faq_156/>`_.

Gebruikt de organisatie Matomo al met cookies voor andere websites? Die websites blijven werken zoals ze zijn ingesteld. Het Burgerportaal wordt altijd zonder cookies gemeten. Het aantal paginaweergaven, zoekopdrachten en downloads is goed te vergelijken met die andere websites. Het aantal bezoeken, unieke bezoekers en terugkerende bezoekers is dat niet, omdat dat met cookies anders wordt bepaald.

.. _handleiding_analytics_matomo_ip:

IP-adres
--------

Matomo ontvangt bij elk verzoek het IP-adres van de burger, zie :ref:`handleiding_analytics_ip`. Stel daarom het volgende in onder Administratie → Privacy → Data anonimiseren:

- "Anonimiseer IP-adressen van bezoekers": schakel dit in en kies hoeveel bytes van het IP-adres worden gemaskeerd. Matomo maskeert standaard 2 bytes; controleer dit in de eigen installatie. Hoe meer bytes worden gemaskeerd, hoe minder herleidbaar het IP-adres is en hoe minder nauwkeurig de locatie van een bezoek wordt. Bepaal het aantal bytes samen met de functionaris gegevensbescherming.
- "Gebruik de geanonimiseerde IP-adressen ook bij het verrijken van bezoeken": kies "Ja". Anders gebruikt Matomo het volledige IP-adres om de locatie en de tijdelijke code voor een bezoek te bepalen.

Deze instellingen gelden alleen voor nieuwe gegevens. Gegevens die al eerder zijn verzameld, kunnen achteraf worden geanonimiseerd via Administratie → Privacy → Data anonimiseren → Eerder getraceerde ruwe gegevens anonimiseren. Zie de `uitleg van Matomo over de privacy-instellingen <https://matomo.org/faq/general/configure-privacy-settings-in-matomo/>`_.

Bewaart de webserver of reverse proxy van Matomo het volledige IP-adres in de logbestanden, dan staat het daar nog steeds. Dat regelt de organisatie buiten Matomo.

.. _handleiding_analytics_matomo_bewaren:

Bewaartermijn
-------------

Stel in hoe lang de ruwe gegevens van bezoeken worden bewaard via Administratie → Privacy → Data anonimiseren → Verwijder regelmatig oude onbewerkte gegevens.

Stel daarnaast in hetzelfde scherm de bewaartermijn voor geaggregeerde rapporten in: die worden niet verwijderd door het verwijderen van ruwe gegevens en kunnen nog zoektermen en gebeurtenisnamen bevatten. Controleer ook welke rapporten van verwijdering worden uitgezonderd. Vermeld de bewaartermijnen voor beide soorten gegevens in de privacyverklaring en pas de voorbeeldtekst aan als die verschillen. Zie de `uitleg van Matomo over het verwijderen van oude gegevens <https://matomo.org/faq/general/configure-data-retention/>`_.

Wat staat waar in Matomo?
-------------------------

- Paginaweergaven staan onder Gedrag → Paginatitels.
- Zoekopdrachten staan onder Gedrag → Lokale zoekopdracht. De gekozen filters staan als categorie bij de zoekopdracht. Zoeken met alleen filters staat onder het zoekwoord "(geen zoekterm)". Een zoekopdracht telt in Matomo niet als paginaweergave. De zoekpagina telt één weergave als de burger die opent; zoekt de burger daarna opnieuw op dezelfde pagina, dan telt alleen de zoekopdracht.
- Downloads en weergaven van documenten staan onder Gedrag → Gebeurtenissen, met de categorie "Document" en de actie "Gedownload" of "Bekeken". De naam van de gebeurtenis bevat de titel, de bestandsnaam en het adres van het document en de publicatie, gescheiden door ``|``.

Is in Matomo de instelling "Ondersteun volg-me-niet-voorkeur" ingeschakeld (Administratie → Privacy → Gebruikers opt-out), dan worden burgers die in hun browser "Do Not Track" (volg-me-niet) hebben aangezet niet meegeteld.

Voorbeeldtekst voor de privacyverklaring
----------------------------------------

Lees eerst de :ref:`aanwijzingen bij de voorbeeldteksten <handleiding_analytics_privacy>`. Gebruik de alinea over het IP-adres alleen als beide instellingen uit :ref:`handleiding_analytics_matomo_ip` zijn gecontroleerd.

.. admonition:: Voorbeeldtekst privacyverklaring (Matomo)

   **Bezoekersstatistieken**

   Wij willen dat [naam van het Burgerportaal] goed werkt. Daarom houden wij bij hoe de website wordt gebruikt. Wij gebruiken daarvoor Matomo. Matomo draait op [servers van [naam organisatie] / servers van [naam hostingpartij] in [land]].

   Wij plaatsen hiervoor geen cookies. Wij houden bij:

   - welke pagina's worden bekeken en vanaf welke pagina een bezoeker komt. Wij geven daarbij alleen het adres van de pagina door, zonder zoektermen of andere gegevens achter het vraagteken in het webadres;
   - waarop wordt gezocht, welke filters worden gekozen en hoeveel resultaten er zijn;
   - welke documenten worden gedownload of bekeken.

   Voordat een zoekterm naar Matomo gaat, vervangen wij herkenbare e-mailadressen, Nederlandse telefoonnummers, postcodes met huisnummer en reeksen van 9 cijfers (zoals een BSN). Andere persoonsgegevens in een zoekterm, zoals een naam, kunnen wij niet herkennen. Die komen dus wel in Matomo terecht.

   Uw browser stuurt bij elk bezoek uw IP-adres en technische gegevens naar Matomo, zoals het type browser, het besturingssysteem, de taalinstelling en de schermresolutie. Matomo leidt daaruit onder meer af uit welk land of welke plaats het bezoek komt. Wij hebben Matomo zo ingesteld dat de laatste [aantal] bytes van uw IP-adres worden gemaskeerd voordat het wordt gebruikt en opgeslagen. Uw volledige IP-adres wordt dus niet in Matomo bewaard. [Bewaart de server het volledige IP-adres in logbestanden: vermeld dat hier, met de bewaartermijn.]

   Om bezoeken te kunnen tellen, maakt Matomo een tijdelijke code op basis van onder meer uw gemaskeerde IP-adres en gegevens over uw browser. Deze code verandert elke dag. Wij kunnen u daardoor niet over meerdere dagen volgen.

   Wij gebruiken deze gegevens alleen om statistieken te maken en de website te verbeteren. Wij delen de gegevens niet met anderen[, behalve met [naam hostingpartij], die Matomo voor ons beheert. Met [naam hostingpartij] hebben wij een verwerkersovereenkomst]. Wij bewaren de gegevens [bewaartermijn].

   Wij verwerken deze gegevens op grond van [grondslag]. [Hoe een bezoeker bezwaar kan maken of zijn rechten kan uitoefenen, met een verwijzing naar de algemene privacyverklaring en de contactgegevens van de functionaris gegevensbescherming.]
