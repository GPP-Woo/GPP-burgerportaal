.. _handleiding_analytics_plausible:

Plausible CE
============

Plausible Community Edition (CE) is de versie van Plausible die de organisatie zelf installeert en beheert. Deze pagina beschrijft wat de organisatie in Plausible CE moet inrichten om de tool op het Burgerportaal aan te sluiten. Het installeren en beheren van Plausible CE zelf staat in de `documentatie van Plausible CE <https://github.com/plausible/community-edition>`_. De menupaden hieronder zijn die van de Engelstalige interface. Zie ook :ref:`handleiding_analytics` voor wat er voor alle tools geldt.

Het Burgerportaal werkt met Plausible CE 3.1.0 of hoger: vanaf die versie levert Plausible per website een eigen script (``pa-...js``). Plausible raadt aan altijd de nieuwste versie te gebruiken, vanwege beveiligingsupdates.

Inrichten in Plausible CE
-------------------------

#. Voeg het Burgerportaal toe als website, met de domeinnaam van het Burgerportaal. Gebruik voor elke omgeving van het Burgerportaal (bijvoorbeeld test, acceptatie en productie) een aparte website.
#. Noteer het script-ID uit het snippet dat Plausible bij de website toont: de bestandsnaam van het script zonder ``.js``, bijvoorbeeld ``pa-AbC123`` uit ``.../js/pa-AbC123.js``.
#. Voeg onder Site Settings → Goals → Add goal → Custom event de volgende goals toe: ``search``, ``document_gedownload`` en ``document_bekeken``.
#. Voeg onder Site Settings → Custom Properties de volgende eigenschappen toe:

   - voor paginaweergaven: ``title``;
   - voor zoekopdrachten: ``query``, ``term``, ``results``, ``filter_resultTypes``, ``filter_publishers``, ``filter_informatieCategorieen``, ``filter_onderwerpen``, ``filter_gepubliceerdOpVanaf``, ``filter_gepubliceerdOpTot``, ``filter_laatstGewijzigdDatumVanaf`` en ``filter_laatstGewijzigdDatumTot``;
   - voor documenten: ``titel``, ``bestandsnaam``, ``bestandstype``, ``document`` en ``publicatie``.

Plausible slaat deze gegevens ook op voordat de goals en eigenschappen zijn toegevoegd. Na het toevoegen zijn ze ook voor de periode daarvoor zichtbaar.

De goals en eigenschappen hoeven niet een voor een te worden ingetypt. Heeft Plausible de gegevens al ontvangen, dan stelt Plausible bij Add goal de namen van de ontvangen gebeurtenissen voor (uit de afgelopen 6 maanden) en bij Add property de ontvangen eigenschappen (uit de afgelopen 30 dagen). Zolang er nog geen eigenschappen zijn toegevoegd, kunnen ook alle ontvangen eigenschappen in één keer worden toegevoegd. Koppel daarvoor eerst het Burgerportaal (zie `Koppelen in het beheerscherm`_), zoek een keer en bekijk en download een document. Plausible stelt alleen voor wat al is verstuurd: ``term`` alleen na een zoekopdracht met een zoekterm, en een eigenschap ``filter_...`` alleen na een zoekopdracht met dat filter. Controleer daarom of alle goals en eigenschappen uit de lijst hierboven zijn toegevoegd.

Koppelen in het beheerscherm
----------------------------

Kies in het beheerscherm onder het menu-item "Analytics" de tool "Plausible CE" en vul in:

- URL van de Plausible-instantie: het adres van de Plausible-omgeving, bijvoorbeeld ``https://statistiek.organisatie.nl``.
- Script-ID: het script-ID uit stap 2 hierboven.

Zie :ref:`Analytics van het beheerscherm <handleiding_index_analytics>` voor de eisen aan deze velden en voor het ontkoppelen.

Technische voorwaarden
----------------------

- Het Burgerportaal laadt het script vanaf ``<URL>/js/<script-ID>.js``, waarbij ``<URL>`` de URL uit het beheerscherm is.
- Het script stuurt de gegevens naar ``/api/event`` op het adres dat in de configuratie van Plausible CE als ``BASE_URL`` is ingesteld. Dat adres moet op hetzelfde domein staan als de URL uit het beheerscherm. Staat het script of ``/api/event`` op een ander domein, bijvoorbeeld via een proxy of CDN, dan blokkeert de Content Security Policy van het Burgerportaal het verzoek.
- Draait Plausible CE achter een reverse proxy, dan moet die het echte IP-adres van de burger (``X-Forwarded-For``) en de user-agent doorgeven. Anders kloppen het aantal unieke bezoekers en de locatie niet. Zie de `uitleg van Plausible CE over een reverse proxy <https://github.com/plausible/community-edition/wiki/reverse-proxy>`_.
- De server van Plausible CE hoeft geen extra headers voor de Cross-Origin-Embedder-Policy te sturen, zie :ref:`handleiding_analytics_technisch`.

Meten zonder cookies
--------------------

Plausible CE gebruikt geen cookies. Daarvoor hoeft de organisatie niets in te stellen. Het Burgerportaal schakelt bovendien de automatische metingen van het script uit (navigaties, klikken op links, downloads en formulieren) en stuurt de metingen zelf.

Plausible houdt geen rekening met de instelling "Do Not Track" in de browser van de burger.

.. _handleiding_analytics_plausible_ip:

IP-adres
--------

Plausible CE ontvangt bij elk verzoek het IP-adres van de burger, zie :ref:`handleiding_analytics_ip`. Volgens de documentatie van Plausible gebeurt daarmee het volgende:

- Om unieke bezoekers te tellen, berekent Plausible een code uit het IP-adres en de user-agent, samen met de domeinnaam van de website en een geheime waarde die elke dag verandert. Plausible CE bewaart de geheime waarde van de vorige dag nog even, zodat een bezoek dat over middernacht heen loopt als één bezoek telt, en verwijdert de geheime waarden na maximaal 48 uur. Volgens Plausible is de code daarna niet meer aan een bezoeker te koppelen.
- Het IP-adres wordt ook gebruikt om de locatie van het bezoek te bepalen. De standaard meegeleverde database bevat alleen landen. Met een andere geolocatiedatabase, bijvoorbeeld MaxMind GeoLite2-City, kunnen ook regio en plaats worden bepaald. Welke gegevens beschikbaar zijn, hangt af van de gebruikte database en editie.
- Het IP-adres en de user-agent zelf worden niet in de statistieken opgeslagen.

Zie het `gegevensbeleid van Plausible <https://plausible.io/data-policy>`_ en de `uitleg over de configuratie van Plausible CE <https://github.com/plausible/community-edition/wiki/configuration#ip-geolocation>`_.

In Plausible CE is hiervoor geen instelling nodig. Controleer wel:

- dat een officiële versie van Plausible CE wordt gebruikt, zonder eigen aanpassingen in de verwerking van het IP-adres;
- welke geolocatiedatabase de instantie gebruikt: controleer ``IP_GEOLOCATION_DB`` en, bij gebruik van de MaxMind-downloadfunctie, ``MAXMIND_LICENSE_KEY`` en ``MAXMIND_EDITION``. Vermeld de daadwerkelijk verzamelde locatiegegevens in de privacyverklaring;
- of de webserver of reverse proxy van Plausible CE het volledige IP-adres in logbestanden bewaart. Dat regelt de organisatie buiten Plausible CE.

Bewaartermijn
-------------

Voor zover bekend verwijdert Plausible CE statistieken niet automatisch. Bepaal zelf een bewaartermijn en hoe die wordt uitgevoerd, en vermeld de bewaartermijn in de privacyverklaring.

Wat staat waar in Plausible CE?
-------------------------------

- Paginaweergaven staan onder Top Pages. De titel van een pagina staat in de eigenschap ``title``.
- Zoekopdrachten staan onder het goal ``search``. De eigenschap ``query`` bevat de hele zoekopdracht, bijvoorbeeld ``jansen | publishers: Gemeente``. De eigenschappen ``term``, ``results`` en ``filter_...`` bevatten de zoekterm, het aantal resultaten en de filters apart.
- Downloads en weergaven van documenten staan onder de goals ``document_gedownload`` en ``document_bekeken``, met de eigenschappen ``titel``, ``bestandsnaam``, ``bestandstype``, ``document`` en ``publicatie``.
- De bron van een bezoek toont alleen de externe bron (waar de burger vandaan kwam). Navigaties binnen het portaal hebben daar geen eigen bron.

Voorbeeldtekst voor de privacyverklaring
----------------------------------------

Lees eerst de :ref:`aanwijzingen bij de voorbeeldteksten <handleiding_analytics_privacy>`. Gebruik de alinea over het IP-adres alleen als de punten uit :ref:`handleiding_analytics_plausible_ip` zijn gecontroleerd.

.. admonition:: Voorbeeldtekst privacyverklaring (Plausible CE)

   **Bezoekersstatistieken**

   Wij willen dat [naam van het Burgerportaal] goed werkt. Daarom houden wij bij hoe de website wordt gebruikt. Wij gebruiken daarvoor Plausible. Plausible draait op [servers van [naam organisatie] / servers van [naam hostingpartij] in [land]].

   Wij plaatsen hiervoor geen cookies. Wij houden bij:

   - welke pagina's worden bekeken en vanaf welke website een bezoeker komt. Wij geven daarbij alleen het adres van de pagina door, zonder zoektermen of andere gegevens achter het vraagteken in het webadres;
   - waarop wordt gezocht, welke filters worden gekozen en hoeveel resultaten er zijn;
   - welke documenten worden gedownload of bekeken.

   Voordat een zoekterm naar Plausible gaat, vervangen wij herkenbare e-mailadressen, Nederlandse telefoonnummers, postcodes met huisnummer en reeksen van 9 cijfers (zoals een BSN). Andere persoonsgegevens in een zoekterm, zoals een naam, kunnen wij niet herkennen. Die komen dus wel in Plausible terecht.

   Uw browser stuurt bij elk bezoek uw IP-adres en technische gegevens naar Plausible, zoals het type browser, het besturingssysteem en de schermgrootte. Plausible leidt uit uw IP-adres af uit welk [land / land, regio en plaats] het bezoek komt. Om bezoekers te kunnen tellen, maakt Plausible uit uw IP-adres en browsergegevens een code met een geheime waarde die elke dag verandert. Uw IP-adres en browsergegevens zelf worden niet in de statistieken bewaard. Wij kunnen u daardoor niet over meerdere dagen volgen. [Bewaart de server het volledige IP-adres in logbestanden: vermeld dat hier, met de bewaartermijn.]

   Wij gebruiken deze gegevens alleen om statistieken te maken en de website te verbeteren. Wij delen de gegevens niet met anderen[, behalve met [naam hostingpartij], die Plausible voor ons beheert. Met [naam hostingpartij] hebben wij een verwerkersovereenkomst]. Wij bewaren de gegevens [bewaartermijn].

   Wij verwerken deze gegevens op grond van [grondslag]. [Hoe een bezoeker bezwaar kan maken of zijn rechten kan uitoefenen, met een verwijzing naar de algemene privacyverklaring en de contactgegevens van de functionaris gegevensbescherming.]
