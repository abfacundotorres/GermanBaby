// El camino corto («tronco») y los temas opcionales. Solo datos: lo usa lib/curriculum.ts para armar el orden.
//
// Tronco = lo que nadie debería saltearse de cada nivel: toda la gramática, la pronunciación, lo básico para
// arreglarse y la preparación del examen. El resto son temas: se eligen según el interés y no bloquean nada.

import type { Level } from "./level.ts";

const ids = (s: string) => s.trim().split(/\s+/);

export const TRUNK: Record<Level, string[]> = {
  A1: ids("hallo zahlen cafe familie verben zeit markt alltag aussprache wohnung stadt essen modal perfekt verben2 woerter verstehen-a1 pruefung"),
  A2: ids("vergangenheit gesundheit kleidung gruende geschenke ort reise arbeit charakter kommunikation adverbien pruefung-a2 aussprache-2"),
  B1: ids("erzaehlen wuensche relativ passiv ziele genitiv meinung praeposition-verben konjunktiv-vergangenheit konnektoren argumente genus falsche-freunde email-b1 planen-b1 vortrag-b1 erlebnis-b1 aussprache-3 pruefung-b1"),
  B2: ids("indirekte-rede partizipien nominalstil passiv-plus konnektoren-b2 meinungstext satzbau-b2 infinitiv-futur register kollokationen verben-praep2 umgangssprache zweiteilig zustandspassiv konj2-vergangenheit lassen-plus diskussion-b2 grafik-b2 pruefung-b2"),
  C1: ids("bruecke-c1 akademisch konzessiv irrealis relativ-plus wortbildung funktionsverben vermutung verantwortung-c1 prognosen-c1 umfahren-c1 betonung-c1 redewendungen-c1 diskussion-c1 textanalyse medien-c1 technik-c1 pruefung-c1"),
};
export const TRUNK_IDS = new Set(Object.values(TRUNK).flat());

/** Unidad del tronco que, al terminarse, abre todos los temas de ese nivel: con esa base ya se entienden. */
export const TOPIC_GATE: Record<Level, string> = { A1: "modal", A2: "gruende", B1: "relativ", B2: "nominalstil", C1: "bruecke-c1" };

export const TOPIC_CATEGORIES = [
  { id: "comida", label: "Comida", emoji: "🍽️", units: ids(`essen-a1 cafe-a1 kochen-a1 baeckerei-a1 restaurant-a1 fruehstueck-a1 eis-a1 pizza-a1
    kueche3 restaurant-phrasen tisch-a2 rezept-a2 picknick-a2 backen-a2 grillen-a2 lieferdienst-a2
    ernaehrung-b1 kochkurs-b1 vegan-b1 kueche-sport-b2 lebensmittel-b2`) },
  { id: "casa", label: "Casa", emoji: "🏠", units: ids(`haus2 wohnung-a1 zimmer-a1 garten-a1 suche-a1 besuch-a1
    haushalt wohnung-phrasen haushalt-a2 wohnungssuche-a2 umzug-a2 schluessel-a2 waschsalon-a2 baumarkt-a2 muelltrennung-a2 stromausfall-a2
    wohnen-de mieten-b1 handwerker-b1 wg-b1 garten-b1 renovieren-b1 haustausch-b1 technik-b2 wohnungsmarkt-b2`) },
  { id: "viajes", label: "Viajes y transporte", emoji: "✈️", units: ids(`weg-a1 zug-a1 bus-a1 hotel-a1 taxi-a1 strand-a1 flughafen-a1 fahrrad-a1 see-a1 stadt-a1 koffer-a1 insel-a1 burg-a1 schiff-a1
    verkehr bahn-phrasen hotel-phrasen urlaub-a2 fahrrad-a2 ausfall-a2 flughafen-a2 camping-a2 mietwagen-a2 nachtzug-a2 stadtfuehrung-a2 stau-a2
    reisen2 verkehr-de reise-b1 fahrgast-b1 ausflug-b1 mobilitaet-b1 fuehrerschein-b1 panne-b1 wandern-b1
    verkehr-b2 tourismus-b2 verkehrswende-b2`) },
  { id: "trabajo", label: "Trabajo y estudio", emoji: "💼", units: ids(`beruf-a1 deutschkurs-a1 buero-a1 schule-a1
    schule2 arbeit-phrasen kurs-a2 vorstellung-a2 krankmeldung-a2
    beruf2 bildung2 wirtschaft2 kita-schule bewerbung-b1 weiterbildung-b1 praktikum-b1 elternabend-b1 tandem-b1 pruefungsangst-b1 nebenjob-b1
    arbeit-b2 arbeit-de feedback-b2 gehalt-b2 verhandlung-b2 projektkrise-b2 kuendigung-b2 konzept-b2 homeoffice-b2 bildung-b2 arbeitsmarkt-b2 viertagewoche-b2 ehrgeiz-b2 bericht-b2 studie-b2 arbeit-c1 rede-c1 erklaeren-c1`) },
  { id: "salud", label: "Salud", emoji: "🩺", units: ids(`koerper arzt-a1 apotheke-a1
    koerper3 arzt-phrasen apotheke-a2 zahnarzt-a2 optiker-a2 wellness-a2
    wohlbefinden gesundheit3 gesundheit-de wohlbefinden-b1 notfall-b1 krankenhaus-b1 schlaf-b1 allergie-b1
    wissen-b2 gesundheitswesen-b2 pflege-b2 psychologie-c1 entschleunigung-c1`) },
  { id: "compras", label: "Compras y dinero", emoji: "🛍️", units: ids(`einkauf2 preis-a1 markt-a1 kleidung-a1 supermarkt-a1 geschenk-a1 schuhe-a1
    einkaufen-phrasen kleidung-phrasen bestellung-a2 flohmarkt-a2 blumen-a2 markt-a2 bankkarte-a2
    einkauf3 umtausch-b1 sparen-b1 secondhand-b1 schnaeppchen-b1 lotto-b1
    wirtschaft-b2 markt-b2 ressource-b2 konsum-b2 bargeld-b2 werbung-b2 mode-b2 luxus-b2 finanzen-c1 welthandel-c1`) },
  { id: "gente", label: "Gente y emociones", emoji: "👥", units: ids(`leute familie-a1 anruf-a1 nachbar-a1 tagesablauf-a1
    telefon-phrasen verabredung-phrasen smalltalk-a2 einladung-a2 babysitter-a2 spielplatz-a2 fotos-a2
    beziehung2 nachbarschaft nachbarn-b1 freundschaft-b1 streit-b1 heimweh-b1 kindheit-b1 baby-b1 klassentreffen-b1 geheimnis-b1 fernbeziehung-b1 trennung-b1 erste-liebe-b1 grosseltern-b1 gewohnheiten-b1 vergesslich-b1 leihen-b1 hochzeit-b1 erbe-b1
    gefuehle-b2 charakter-b2 umgang-b2 haltung-b2 einsamkeit-b2 generationen-b2 luegen-b2 schoenheit-b2 glueck-b2 aufschieben-b2 mut-b2 geruechte-b2 zufall-b2 perfektion-b2 vertrauen-b2 abschied-b2 stille-b2 zeit-b2 vermitteln-b2 absage-b2 zwischentoene-c1 diplomatie-c1 trost-c1 rechthaben-c1 klatsch-c1 gewissen-c1 gruppe-c1 lebensweg-c1 denkfallen-c1 fettnapf-c1 erzaehlkunst-c1 marotten-c1`) },
  { id: "ocio", label: "Tiempo libre y fiestas", emoji: "🎬", units: ids(`hobby-a1 geburtstag-a1 sport-a1 buecherei-a1 park-a1 wochenende-a1 zoo-a1 filmabend-a1 musik-a1 weihnachten-a1 schwimmbad-a1 zirkus-a1 party-a1
    freizeit2 feste-phrasen freizeit-a2 fitness-a2 friseur-a2 kino-a2 schwimmbad-a2 museum-a2 tanzen-a2 konzert-a2 spieleabend-a2 bibliothek-a2 joggen-a2 silvester-a2 angeln-a2 geburtstag-a2 ostern-a2
    freizeit3 film-b1 fest-b1 chor-b1 theater-b1 fussball-b1 hobby-b1 podcast-b1
    profisport-b2 kunst-b2 humor-b2 aberglaube-b2 sammeln-b2 musik-b2 spielen-b2 kunst-c1 literatur-c1`) },
  { id: "tramites", label: "Trámites y servicios", emoji: "📋", units: ids(`post-a1
    amt-phrasen post-a2 fundbuero-a2 computer-a2 paket-a2 handy-a2
    behoerden bank-post verwaltung telefon-b1 defekt-b1 versicherung-b1 servicemangel-b1 internet-b1 polizei-b1
    vertrag-b2 leserbrief-b2 nachfrage-b2 einspruch-c1`) },
  { id: "naturaleza", label: "Naturaleza y ambiente", emoji: "🌿", units: ids(`haustier-a1 wetter-a1 fruehling-a1
    natur2 wetter-a2 tierarzt-a2 winter-a2 bauernhof-a2
    umwelt2 umwelt-b1 tierheim-b1 klima-b2 nachhaltig-de energie-b2 tierschutz-b2 wasser-b2 klima-c1`) },
  { id: "sociedad", label: "Sociedad y cultura", emoji: "🏛️", units: ids(`gesellschaft2 medienwelt meinung-b1 ehrenamt-b1 handyzeit-b1
    staat-b2 kultur-b2 sozial-b2 recht-b2 daten-b2 reform-b2 gesellschaft-b2 regionen geschichte-de desinformation politik-de medien-kritik-b2 stadt-b2 ki-ethik-b2 kulturschock-b2 landleben-b2 wissenschaft-b2 weltraum-b2 sprache-b2 ueberwachung-b2 erinnerung-b2 namen-b2 duzen-b2 architektur-b2 heimat-b2 mehrsprachig-b2 roboter-b2
    forschung-c1 ethik-c1 recht-c1 sprache-c1 gesellschaft-c1`) },
  { id: "palabras", label: "Más vocabulario", emoji: "🧱", units: ids(`sachen adjektive2 farben-a1
    bewegung2 alltag2 eigenschaften2
    regeln2 urteil2 wandel wahrheit2 adjektive3 adjektive4
    rede-b2 bewerten-b2 zeitlich-b2 ausmass-b2 risiko-b2 entscheiden-b2 wandel-b2 ordnung-b2 spannung-b2 mitteilen-b2 werte-b2 krise-b2 argument-b2 ziel-b2 info-b2 prozess-b2 urteil-b2 grad-b2 zukunft-b2 wirkung-b2 regel-b2 gruppe-b2 sicht-b2 zustand-b2 handeln-b2 geschehen-b2 wahren-b2 einwand-b2`) },
];
