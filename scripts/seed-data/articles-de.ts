/**
 * Deutsche Fassung der Leitfäden (gleicher Inhalt wie ES/EN, ohne Gesetze oder Behördengänge).
 * Schlüssel = translationKey des Artikels.
 */
import type { Body } from "./articles";

export const DE_ARTICLES: Record<string, Body> = {
  "start-self-sufficiency": {
    slug: "selbstversorgung-anfangen",
    title: "Wie du mit der Selbstversorgung anfängst: Lehren von Menschen, die es geschafft haben",
    seoTitle: "Selbstversorgung anfangen: Tipps aus der Praxis | Selfree",
    meta: "Was erfahrene Selbstversorger immer wieder sagen: ein Jahr beobachten, Verbrauch messen, beim Haus anfangen, großzügig planen und Schulden vermeiden.",
    excerpt: "Wir haben die Erfahrungen von Hunderten Menschen gesammelt, die schon selbstversorgend leben. Das sind die Tipps, die immer wieder auftauchen, und die Fehler, die am meisten kosten.",
    content: `Wer schon ein selbstversorgendes Zuhause aufgebaut hat, teilt fast immer dieselbe Lehre: Kaum jemand scheitert aus Mangel an Begeisterung. Man scheitert, weil man zu viel, zu früh und ohne zu messen anfängt. Dieser Leitfaden fasst die häufigsten Ratschläge zusammen.

## 1. Ein ganzes Jahr beobachten, bevor du große Projekte startest

Das ist der meistgenannte Tipp für alle, die auf einem neuen Grundstück beginnen. Notiere ein ganzes Jahr lang:

- **Sonne**: wohin sie fällt und wo im Winter Schatten liegt, wenn die Sonne am tiefsten steht. Ein Baum oder eine Mauer, die im Sommer nicht stört, kann deine Module von November bis Februar verschatten.
- **Wasser**: wo es bei Starkregen abläuft, wo es sich sammelt und welche Stellen zuerst austrocknen.
- **Frost und Wind**: erster und letzter Frost, Frostsenken und die vorherrschenden Winde.

Während du beobachtest, fang mit Dingen an, die man nicht falsch platzieren kann: Verbrauch messen, dämmen und ein kleiner Küchengarten am Haus.

## 2. Messen, bevor du etwas kaufst

Eigentümer, die ihre Solaranlage selbst ausgelegt haben, sagen alle dasselbe: **Ohne echte Verbrauchsdaten kann man nicht planen.**

- **Strom**: Lade deinen stündlichen Verbrauch aus dem Kundenbereich deines Stromanbieters oder der App deines Smart Meters herunter. Er zeigt nicht nur, wie viel du verbrauchst, sondern auch *wann*, und genau das entscheidet, ob sich ein Akku lohnt.
- **Einzelne Geräte**: Ein günstiges Zwischenstecker-Messgerät deckt Standby-Verbraucher (Router, Receiver, Ladegeräte) und die größten Stromfresser auf.
- **Wasser**: täglicher Verbrauch im Haushalt und, getrennt davon, was die Bewässerung im Sommer bräuchte.
- **Lebensmittel**: Schreib einen Monat lang auf, was du kaufst und was es kostet. So siehst du, was sich anzubauen lohnt.

Mit diesen Daten kann der [Selbstversorgungsrechner](/de/rechner) Investition, Einsparung und Amortisation schätzen.

## 3. Erst sparen, dann erzeugen

Die günstigste kWh ist die, die du nicht verbrauchst, und jede eingesparte kWh pro Tag verkleinert sowohl die Module **als auch** die Akkus. Viele Eigentümer berichten, dass eine Energieanalyse die nötige Anlage spürbar verkleinert, bevor überhaupt Geld in Technik fließt. Beim Wasser gilt dasselbe: Eine gut getimte Tropfbewässerung braucht viel weniger als ein Gartenschlauch.

## 4. Beim Haus anfangen und nach außen wachsen

Die am häufigsten wiederholte Regel: Fang mit dem an, was du jeden Tag siehst, also einem kleinen Garten an der Tür, ein paar Hühnern und dem Regenwasser vom Dach. Was weit weg ist, wird vernachlässigt. Erweitere erst, wenn das Vorhandene läuft, ohne dich zu versklaven.

## 5. Wasser vor Essen, Zäune vor Tieren

- Ohne verlässliches Wasser gibt es keinen Sommergarten. Richte zuerst die [Regenwassernutzung](/de/blog/regenwasser-sammeln-wie-viel) und die Bewässerung ein.
- Erfahrene Selbstversorger sind sich einig: **zuerst der Zaun**. Ausbrechende Tiere und eindringende Raubtiere sorgen für den meisten Kummer.
- Fang mit **Hühnern** an: Sie verzeihen beim Lernen am meisten. Halte im ersten Jahr nicht zu viele, das ist einer der häufigsten Fehler. Siehe [Hühner halten](/de/blog/huehner-halten-anfaenger).
- Wenn du einen Brunnen hast, [lass das Wasser untersuchen](/de/blog/brunnenwasser-pruefen-und-aufbereiten), bevor du es trinkst.
- Für den Garten siehe [wie viel du anbauen solltest](/de/blog/gemuesegarten-selbstversorgung-wie-viel-anbauen) und, sobald es Überschüsse gibt, wie du sie [sicher haltbar machst](/de/blog/lebensmittel-sicher-haltbar-machen).

## 6. Geduld mit dem Boden

Ein fruchtbarer Boden braucht mehrere Saisons, und die ersten Gärten bringen oft weniger als erhofft. Beginne mit dem, was du am meisten isst und was teuer oder schnell verderblich ist (Kräuter, Salat, Tomaten, Zucchini), statt alles auf einmal anzubauen.

## 7. Großzügig kalkulieren und Schulden vermeiden

Mehrere langjährige Selbstversorger sagen es so: Alles außer dem Grundstück kostet 20–40 % mehr als geplant und dauert bis zu doppelt so lange. Das ist gelebte Erfahrung, keine Statistik, aber es lohnt sich, damit zu planen:

- Halte eine Reserve für Unvorhergesehenes.
- Leih dir kein Geld für Projekte, deren Amortisation nur aufgeht, wenn alles klappt.
- Arbeite in Etappen, die sich einzeln bezahlen und nutzen lassen.

## 8. Ein realistisches Ziel wählen

25 % oder 50 % Selbstversorgung sind für viele Haushalte erreichbar. Der letzte Schritt zu 100 % ist mit Abstand der teuerste: Er braucht große Akkus, Reserve für den Winter und viel Fläche und Arbeit für die Ernährung.

Um die Kosten an die Haushaltsgröße anzupassen, verwenden wir die **modifizierte OECD-Äquivalenzskala**: Der erste Erwachsene zählt 1, jede weitere Person ab 14 Jahren 0,5 und jedes Kind 0,3.

## Die häufigsten Fehler

- Technik kaufen, bevor der Verbrauch gemessen ist.
- Module dort montieren, wo im Winter Schatten liegt.
- Zu viele Projekte gleichzeitig beginnen.
- Im ersten Jahr zu viele Tiere halten, ohne Zäune.
- Schulden machen in Erwartung von Einsparungen, die es noch nicht gibt.

Hol vor jeder Investition mehrere Angebote ein und vergleiche, was jedes enthält. Du kannst sie über das [Unternehmensverzeichnis](/de/unternehmen) anfragen.`,
  },
  "size-solar": {
    slug: "solaranlage-richtig-dimensionieren",
    title: "Solaranlage fürs Haus dimensionieren: was Rechner dir nicht sagen",
    seoTitle: "Solarmodule und Akkus richtig dimensionieren | Selfree",
    meta: "Mit Netz oder als Inselanlage: Module und Akkus nach Stundenverbrauch, dem schlechtesten Monat, dem Eigenverbrauch des Wechselrichters und der Kälte auslegen.",
    excerpt: "Netzgekoppelte Anlagen und Inselanlagen werden genau entgegengesetzt ausgelegt. So gehst du vor, mit den echten Erfahrungen von Eigentümern und Installateuren.",
    content: `„Wie viele Module brauche ich?“ hat zwei sehr verschiedene Antworten, je nachdem, ob du am Netz bleibst oder es verlässt. Dieser Leitfaden sammelt, was Eigentümer und Installateure am häufigsten berichten, wenn sie die echten Zahlen ihrer Anlagen teilen.

## Zuerst: dein Verbrauch Stunde für Stunde

Der Fehler Nummer eins ist laut den Eigentümern selbst, nach der Jahressumme auf der Rechnung zu planen. Entscheidend ist, **wann** du Strom brauchst:

- Lade deine Stunden- oder Viertelstundenwerte beim Stromanbieter oder in der App deines Smart Meters herunter. Ein paar Monate helfen, ein ganzes Jahr ist am besten.
- Sieh nach, wie viel deines Verbrauchs auf den Tag fällt und wie viel auf Abend und Nacht.
- Miss große Verbraucher getrennt: Warmwasserspeicher, Wärmepumpe, Backofen, Brunnenpumpe.

## Fall 1: Solaranlage mit Netzanschluss

### Module

**Anlagengröße (kW) ≈ zu deckender Jahresverbrauch (kWh) ÷ Jahresertrag pro kW an deinem Standort**

Kostenlose Werkzeuge wie [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/) der Europäischen Kommission, das den Großteil der Welt abdeckt, liefern den Ertrag pro kW für dein Dach, deine Ausrichtung und Neigung.

*Rechenbeispiel:* Um 2.000 kWh im Jahr zu decken, wo jedes kW 1.500 kWh erzeugt, bräuchtest du etwa 2.000 ÷ 1.500 ≈ 1,3 kW.

Mit Netz ist das Ziel nicht, 100 % des Verbrauchs zu decken, sondern **möglichst viel vom Erzeugten selbst zu nutzen**. Was du nicht nutzt, wird eingespeist und fast immer schlechter vergütet, als du für zugekauften Strom zahlst. Deshalb ist jede selbst verbrauchte kWh mehr wert als eine eingespeiste. Finde heraus, was dein Anbieter für Einspeisung zahlt: Das verändert die Rechnung mehr als alles andere.

### Akku oder nicht?

Eine Faustregel, die Solarbesitzer teilen:

**Nutzbarer Akku (kWh) ≈ der kleinere Wert aus täglichem Überschuss oder nächtlichem Verbrauch**

Ein Akku, der größer ist als dein Überschuss, wird nie voll; einer, der größer ist als dein Nachtverbrauch, wird nie leer. Rechne mit etwa 90 % der Nennkapazität eines Lithium-Akkus als nutzbar.

Was Eigentümer berichten:

- Ein Akku **amortisiert sich selten**, wenn die Einspeisung gut vergütet wird oder dein Anbieter eine „virtuelle Batterie“ anbietet.
- Er lohnt sich eher bei hohem Abendverbrauch (E-Auto, Wärmepumpe), großen Preisunterschieden nach Tageszeit oder wenn du Notstrom bei Ausfällen brauchst.
- Bau deine Amortisation nicht darauf auf, dass die heutige Einspeisevergütung bleibt. Viele Eigentümer warnen, dass sie die unsicherste Zahl ist.

Simuliere mit deinen eigenen Stundenwerten, bevor du dich entscheidest.

## Fall 2: Inselanlage

Hier dreht sich die Logik um. Du planst nicht für den Durchschnitt, sondern für **die schlechteste Zeit des Jahres**.

### Module: für Dezember planen, nicht fürs Jahr

Im Winter gibt es weniger Sonnenstunden und mehr Verbrauch (Licht, Heizung). Ein Beispiel eines Eigentümers mit PVWatts-Daten für Duluth, Minnesota: 1 kW Module lieferte im November etwa 69 kWh gegenüber 130 kWh im August, also rund die Hälfte.

**Module (kW) ≈ täglicher Winterverbrauch ÷ Tagesertrag pro kW im schlechtesten Monat**

Nimm den **Monats**ertrag für Dezember oder Januar, nicht den Jahreswert. Inselanlagen werden oft steiler aufgestellt, um die tiefe Wintersonne besser zu nutzen.

### Akkus: Tage der Autonomie

**Akku (kWh) ≈ Tagesverbrauch × Autonomietage ÷ nutzbare Entladetiefe**

- Die meistgenannte Faustregel unter Eigentümern sind **etwa 3 Tage Autonomie**.
- Mit einem zuverlässigen Generator reicht vielen **1 Tag**.
- Nutzbare Entladetiefe: rund 80–90 % bei Lithium (LiFePO4) und etwa **50 % bei Blei-Säure**, wenn du seine Lebensdauer nicht stark verkürzen willst.

### Das Nachladen nach trüben Tagen nicht vergessen

Ein Inselanlagen-Besitzer bringt es auf den Punkt: Nach zwei trüben Tagen müssen die Module den Verbrauch des Tages decken **und** den Akku wieder aufladen. Deckt die Anlage gerade so den Tagesverbrauch, erholt sich der Akku nie. Plane Reserve bei den Modulen ein.

### Ein Generator ist kein Scheitern

Fast jedes Einfamilienhaus mit Inselanlage, dessen Besitzer ihre Erfahrungen teilen, hat einen **Notstromgenerator** für die schlechten Winterwochen. Module und Akkus so auszulegen, dass man ihn nie braucht, treibt die Kosten meist in die Höhe.

## Die „Details“, an denen Inselanlagen scheitern

- **Eigenverbrauch des Wechselrichters.** Ein eingeschalteter Wechselrichter verbraucht auch ohne Last Strom: je nach Modell etwa 20–40 W oder rund 1 % seiner Nennleistung. Das sind 0,5–1 kWh pro Tag, ein großer Teil der Wintererzeugung. Miss ihn mit einem Shunt, wenn alles aus ist.
- **Anlaufströme.** Brunnenpumpen, Kompressoren und Motoren ziehen beim Start ein Vielfaches ihrer Nennleistung. Manche Eigentümer mit 3.000-W-Wechselrichtern bekommen eine 1-PS-Pumpe nicht gestartet.
- **Systemspannung.** Bei 3.000 W bedeuten 12 V 250 A; 48 V etwa 62,5 A. Außer bei kleinen Anlagen erlaubt 48 V dünnere Kabel und geringere Verluste.
- **Kälte und Lithium-Akkus.** LiFePO4 **darf unter 0 °C nicht geladen werden**. Das BMS sperrt das Laden meist und gibt es um 5 °C wieder frei. Entladen ist auch bei niedrigeren Temperaturen möglich. Steht der Akku in einem unbeheizten Schuppen, wähle ein Modell mit Eigenheizung oder dämme ihn.

## Bevor du kaufst

- Prüfe die Verschattung im Winter, nicht nur im Sommer.
- Fordere detaillierte Angebote mit Marken, Garantien, geschätztem Ertrag Monat für Monat und dem Eigenverbrauch des Wechselrichters an.

Eine vollständige Schätzung für deinen Fall bekommst du mit dem [Selbstversorgungsrechner](/de/rechner), Angebote kannst du über das [Unternehmensverzeichnis](/de/unternehmen) anfragen.`,
  },
  rainwater: {
    slug: "regenwasser-sammeln-wie-viel",
    title: "Regenwasser sammeln: Dimensionierung, Tanks und die Fehler, die sich wiederholen",
    seoTitle: "Regenwassernutzung: Dimensionierung und häufige Fehler | Selfree",
    meta: "Wie viel Regen dein Dach sammelt, wie du den Tank für die trockenen Monate auslegst, wie viel Erstspülung du ableitest und wie du Algen und Mücken fernhältst.",
    excerpt: "Ein Millimeter Regen auf einem Quadratmeter ist ein Liter. Ob das System funktioniert, entscheiden aber Tankgröße, Erstspülung und Dachmaterial.",
    content: `Regenwasser zu sammeln ist auf dem Papier einfach. Wer es seit Jahren macht, sagt: Die echten Probleme sind selten die Rechnung, sondern Algen, Mücken, aufgewirbelter Schlamm und Tanks, die genau im Sommer leer sind.

## Wie viel dein Dach sammelt

**1 mm Regen auf 1 m² = 1 Liter.**

**Nutzbares Wasser (Liter/Jahr) ≈ Dachgrundfläche (m²) × Jahresniederschlag (mm) × Beiwert**

- **Grundfläche**: Miss die waagerechte Projektion des Dachs, nicht die schräge Fläche.
- **Beiwert**: deckt Verluste durch Verdunstung, Spritzwasser und abgeleitetes Wasser ab. Für glatte Dächer wird meist etwa 0,8 angesetzt.

*Rechenbeispiel:* 100 m² bei 600 mm im Jahr ergeben etwa 100 × 600 × 0,8 = 48.000 Liter (48 m³).

## Der Sommer bestimmt die Tankgröße, nicht das Jahr

Die Jahreszahl täuscht. In vielen Klimazonen fällt der wenigste Regen genau dann, wenn der Garten am meisten Wasser braucht. Erfahrene Nutzer legen den Tank deshalb für **die längste Trockenphase in deiner Gegend** aus:

1. Hol dir die **monatlichen** Niederschläge beim Wetterdienst deines Landes.
2. Rechne aus, was du über die trockenen Monate brauchst, vor allem für die Bewässerung.
3. Der Tank muss in den nassen Monaten genug speichern, um bis zum Ende der Trockenzeit zu reichen.

Wird der Tank riesig, senke zuerst den Bedarf: Tropfbewässerung, Mulch und Pflanzen, die zu deinem Klima passen.

## Erstspülung ableiten: wie viel

Der erste Regen wäscht Staub, Pollen, Laub und Vogelkot vom Dach. Gelangt das in den Tank, wird daraus Schlamm am Boden und Futter für Bakterien und Algen. Ein Erstspülabscheider leitet dieses erste Wasser ab.

Eine feste Zahl gibt es nicht; es hängt davon ab, wie schmutzig das Dach ist:

- **Sauberes Dach** (ohne Bäume oder Vögel): etwa **0,5 Liter pro m²** Dachfläche.
- **Dach mit Bäumen, Vögeln oder Staub**: etwa **2 Liter pro m²**.
- Manche US-Empfehlungen nennen 1–2 Gallonen pro 100 Quadratfuß (etwa 0,4–0,8 Liter pro m²).

Nutzer warnen, dass ein einzelnes senkrechtes Abscheiderrohr bei großen Dächern oft zu wenig fasst. Ein dickeres Rohr oder ein kleiner Ableittank erlauben, die Menge anzupassen. Etwas abzuleiten, auch weniger als ideal, ist besser als nichts.

## Algen, Schlamm und Mücken

- **Licht** verursacht Algen. Der Tank muss **lichtdicht** und abgedeckt sein. Durchscheinende Tanks werden grün.
- **Beruhigter Zulauf**: Leite das Wasser unten über einen nach oben gerichteten Bogen ein, damit es den Schlamm nicht aufwirbelt.
- **Schwimmende Entnahme**: Entnimm das Wasser ein paar Zentimeter unter der Oberfläche mit einem Schwimmer oder zumindest oberhalb der Schlammschicht. Dort ist das sauberste Wasser im Tank.
- **Mücken**: feines Gitter an jedem Zulauf, Überlauf und jeder Entlüftung. Ein offener Tank ist im Sommer eine Brutstätte.
- **Überlauf**: Leite ihn weit weg vom Hausfundament, am besten in eine Versickerungsfläche.

## Dein Dach entscheidet, wofür das Wasser taugt

- **Unbeschichtetes Metall, Tonziegel oder Schiefer**: mit Aufbereitung für jeden Zweck geeignet.
- **Bitumenschindeln**: zum Gießen ja, zum Trinken nein. Eine Studie des Texas Water Development Board fand bei diesen Dächern viel gelösten organischen Kohlenstoff im Wasser.
- **Behandeltes Holz oder ungeeignete Anstriche**: nur zum Gießen.
- **Bleibleche**: Trink kein Wasser, das unbeschichtetes Blei berührt hat.
- **Neues Dach**: Lass einen kräftigen Regen es abwaschen, bevor du das Fallrohr an den Tank anschließt.
- **Alte Asbestzementplatten**: nicht schleifen, bohren oder mit Hochdruck reinigen. Hol fachlichen Rat ein.

## Verwendung und Aufbereitung

- **Gießen und Putzen**: Laubsieb plus Erstspülabscheider.
- **Toilette und Waschmaschine**: zusätzlich Sedimentfilter.
- **Trinken**: Kein Dach liefert ohne Aufbereitung Trinkwasser. Du brauchst eine mehrstufige Filterung, Desinfektion (zum Beispiel UV) und **regelmäßige Laboranalysen**. Nimm die Trinkwasser-Leitlinien der WHO als Maßstab.

Wenn du Regenwasser im Haus nutzt, halte seine Leitungen **getrennt** vom Trinkwassernetz und baue einen Rückflussverhinderer ein, damit nie unbehandeltes Wasser in die Trinkwasserleitungen gelangt.

Wie viel Wasser du selbst bereitstellen könntest, rechnest du mit dem [Selbstversorgungsrechner](/de/rechner) aus.`,
  },
  "home-garden": {
    slug: "gemuesegarten-selbstversorgung-wie-viel-anbauen",
    title: "Gemüsegarten zur Selbstversorgung: wie viel anbauen und wie du anfängst, ohne auszubrennen",
    seoTitle: "Gemüsegarten: wie viel Fläche pro Person und wie du anfängst | Selfree",
    meta: "Wie viel Gartenfläche du pro Person brauchst, wo du sie anlegst, was du im ersten Jahr anbaust und welche Fehler Anfänger am häufigsten machen.",
    excerpt: "Rund 14–19 m² pro Person liefern fast das ganze Jahr Gemüse. Wie du den Garten bemisst, womit du anfängst und welche Fehler am häufigsten passieren.",
    content: `Neben dem Wasser ist der Gemüsegarten das Rückgrat fast jedes Selbstversorgungsplans. Er ist aber auch der Ort, an dem die meisten im ersten Jahr aufgeben, fast immer, weil sie zu groß anfangen. Dieser Leitfaden fasst zusammen, was Gartenratgeber empfehlen und was Gärtner mit mehreren Saisons Erfahrung sagen.

## 1. Wie viel Garten du brauchst

Die Zahlen, die Familien-Gartenratgeber am häufigsten nennen:

| Ziel | Ungefähre Fläche |
|---|---|
| Frisches Sommergemüse für eine vierköpfige Familie | 28–46 m² |
| Gemüse fast das ganze Jahr | 14–19 m² pro Person |
| Die gesamte Ernährung eines Vegetariers, mit Getreide und Hülsenfrüchten | ~370 m² |

Das sind Richtwerte, keine Versprechen: Der Ertrag hängt von Klima, Boden und Erfahrung ab. Wichtig ist der Größenunterschied: **Gemüse passt auf wenig Fläche; Grundnahrungsmittel (Kartoffeln, Getreide, Bohnen) vervielfachen Fläche und Arbeit.**

## 2. Wirklich klein anfangen

Der Fehler, den Gärtner am häufigsten wiederholen, ist ein riesiges Beet, das bis Juli vom Unkraut verschluckt wird. Ein Gärtner sagte es so: Schon wenige Pflanzen jeder Kultur ernähren eine Familie, und erweitert wird im nächsten Jahr.

- **Erstes Jahr: 10–20 m²**, in 2–4 Beeten, die du schnell gießen und jäten kannst.
- Erweitere erst, wenn das Vorhandene läuft, ohne dich zu versklaven.
- Führe ein **Gartenheft**: was du gesät hast, wann, wie viel du geerntet hast und was nicht geklappt hat. Im zweiten Jahr ist es das nützlichste Werkzeug.

## 3. Wo du ihn anlegst

- **Sonne**: mindestens 6–8 Stunden direkte Sonne in der Saison. Zu wenig Licht ist einer der häufigsten Gründe für Ausfälle.
- **Nah am Haus und am Wasser**: Was weit weg ist, wird vernachlässigt. Wenn du mit [gesammeltem Regenwasser](/de/blog/regenwasser-sammeln-wie-viel) gießt, stell den Tank in die Nähe.
- **Schutz**: Zaun, wenn es Kaninchen, Rehe oder deine eigenen Hühner gibt.

## 4. Boden baut man mit Geduld auf

Wer auf schlechtem Boden anfängt, sagt dasselbe: Beete anlegen und verbessern, verbessern, verbessern. Die ersten Jahre bringen weniger, als man hofft.

- Gib jede Saison **Kompost** dazu und bedecke den Boden mit **Mulch** (Stroh, Laub, Rasenschnitt), um Feuchtigkeit zu halten und Unkraut zu unterdrücken.
- Übertreib es nicht mit Dünger: Er kann die Wurzeln verbrennen.
- **Wechsle die Kulturen** nach Familien (Nachtschattengewächse, Kürbisgewächse, Hülsenfrüchte, Blatt- und Wurzelgemüse), damit der Boden nicht auslaugt und sich keine Schädlinge anhäufen.

## 5. Was du im ersten Jahr anbaust

Fang mit dem an, was du **am meisten isst** und was **teuer oder schnell verderblich** ist, und wähle verzeihende Kulturen:

- **Blattgemüse und Kräuter**: Salat, Mangold, Spinat, Petersilie, Basilikum.
- **Sommer**: Tomaten, Zucchini, Buschbohnen, Paprika.
- **Gut lagerfähig**: Zwiebeln, Knoblauch, Winterkürbis.

Langsame oder anspruchsvolle Kulturen (Spargel, Blumenkohl, Melonen in kühlen Gegenden) kommen später.

## 6. Den Kalender respektieren

Ein weiterer häufiger Fehler: wegen ein paar warmer Frühlingstage zu früh pflanzen und dann alles beim Spätfrost verlieren.

- Finde das **durchschnittliche Datum des letzten Frosts** in deiner Gegend heraus und pflanze Sommerkulturen danach.
- Nutze einen Pflanzkalender für deine Region (von einem Gartenverein, einer Gärtnerei vor Ort oder einer landwirtschaftlichen Beratungsstelle); er ist meist besser als ein allgemeiner.
- Um die Saison zu verlängern, lassen Vlies, ein Frühbeet oder ein kleines **Gewächshaus** den Frühling früher beginnen und den Herbst später enden.

## 7. Gießen: nicht zu viel, nicht zu wenig

Neben zu wenig Licht sind zu viel und zu wenig Wasser die häufigsten Ursachen für Ausfälle. **Tropfbewässerung** mit Zeitschaltuhr plus guter Mulch spart Arbeit und Wasser und hält die Feuchtigkeit gleichmäßig.

## Die häufigsten Fehler

- Mit zu viel Fläche anfangen.
- Vor dem letzten Frost pflanzen.
- Nicht aufschreiben, was funktioniert.
- Nach Gefühl und unregelmäßig gießen.
- Jeden „Schädling“ bekämpfen wollen: Ein ausgewogener Garten lebt mit einigen Insekten, und viele davon sind Verbündete.

Wenn der Garten mehr liefert, als du isst, ist der nächste Schritt, [die Ernte sicher haltbar zu machen](/de/blog/lebensmittel-sicher-haltbar-machen).`,
  },
  "backyard-chickens": {
    slug: "huehner-halten-anfaenger",
    title: "Hühner im Garten: wie viele halten, die besten Rassen und wie du anfängst",
    seoTitle: "Legehennen im Garten: beste Rassen und Anfängerleitfaden | Selfree",
    meta: "Wie viele Hennen pro Person, Junghennen oder Küken, Platz, Futter, Raubtiere und die besten Legerassen: das Wichtigste, bevor du anfängst.",
    excerpt: "Hühner sind das beste erste Tier für alle, die sich selbst versorgen wollen. Wie viele, welches Alter, Platz, Zaun, Futter und die besten Rassen.",
    content: `Wer schon selbstversorgend lebt, ist sich einig: Hühner sind das Tier, das beim Lernen am meisten verzeiht. Sie legen Eier, fressen Küchenreste, liefern Mist für den Kompost und brauchen wenig Platz. Sie sind aber auch das Tier, mit dem im ersten Jahr die meisten Fehler passieren. Dieser Leitfaden fasst zusammen, was landwirtschaftliche Beratungsstellen empfehlen und was Halter berichten.

## 1. Legereife Junghennen oder Küken

Landwirtschaftliche Beratungsstellen sind sich einig, dass der einfachste Einstieg der Kauf **legereifer Junghennen** (etwa 16 bis 22 Wochen alt) ist:

- **Früher Eier**: Ein Küken braucht etwa **6 Monate**, bis es legt.
- **Weniger Arbeit**: Küken brauchen wochenlang eine Wärmequelle und tägliche Pflege.
- **Geduld nach dem Umzug**: Nach dem Umsetzen können Junghennen bis zu **3 Wochen** brauchen, bis sie legen, und anfangs legen sie unregelmäßig.
- Wähle für den Anfang **Legerassen oder Hybride**, die als ruhig und leistungsfähig gelten (siehe die besten Rassen unten).
- Kauf bei einem **seriösen Züchter** mit gesunden, geimpften Tieren.

Küken aufzuziehen geht auch und macht vielen Spaß, aber heb es dir auf, bis dein Stall rund läuft.

## 2. Wie viele Hühner

- Eine verbreitete Faustregel: **2 Hennen pro Person, die Eier isst**.
- Fang mit **3 bis 6** an. Nie nur eine: Hühner sind soziale Tiere.
- **Für Eier brauchst du keinen Hahn.** Hähne sind laut und können aggressiv sein; wer züchten will, rechnet üblicherweise mit 1 Hahn auf etwa 10 Hennen.
- Halte im ersten Jahr nicht zu viele: Enge führt zu Stress, Federpicken, Krankheiten und weniger Eiern.

## 3. Wie viele Eier du erwarten kannst

- Auf ihrem Höhepunkt legen gute Legehennen **fast ein Ei pro Tag** (etwa eins alle 26 Stunden).
- Die Legeleistung **bricht im Winter deutlich ein**: Hennen brauchen etwa **14 Stunden Licht**, um weiterzulegen, und legen weniger, wenn die Tage kürzer als 12 Stunden werden.
- **Mauser**: Einmal im Jahr, meist im Herbst, wechseln sie das Gefieder und legen wochenlang nicht.
- **Alter**: Nach 2–3 Jahren sinkt die Leistung deutlich.

Rechne mit weniger Eiern, als der Frühling vermuten lässt, und überleg dir, was du mit älteren Hennen machst.

## 4. Platz

Beratungsstellen nennen Spannbreiten, weil es wenig Forschung zu kleinen Ställen gibt. Als Richtwert für normal große Hennen:

| Bereich | Platz pro Henne |
|---|---|
| Im Stall | 0,3–0,4 m² |
| Auslauf im Freien | ~1 m² oder mehr |
| Sitzstange | 20–25 cm pro Tier |
| Legenester | 1 pro 4–5 Hennen |

Mehr Platz ist immer besser, und plane Raum zum Erweitern ein.

## 5. Zaun und Raubtiere zuerst

Das ist der häufigste Fehler: Füchse, Marder, Wiesel, Ratten, Hunde und Greifvögel zu unterschätzen, die in Stadtnähe genauso häufig sind wie auf dem Land.

- Nimm stabiles **Volierengitter**, keinen dünnen Hühnerdraht.
- **Grab das Gitter ein** oder leg eine waagerechte Schürze aus, damit sich Raubtiere nicht durchgraben.
- **Schließ den Stall jede Nacht**; eine automatische Hühnerklappe mit Zeitschaltung hilft sehr.
- Kontrolliere Lücken: Ein Wiesel passt durch ein kleines Loch.

## 6. Futter und Wasser

- **Legehennenfutter** (16–18 % Protein) jederzeit verfügbar. Eine erwachsene Henne frisst etwa **100–120 g pro Tag**, bei Hitze etwas weniger.
- **Muschelkalk oder Calcium** in einem eigenen Futterspender für feste Schalen.
- Gib Legehennen kein Küken- oder Junghennenfutter.
- **Sauberes Wasser** immer; im Sommer trinken sie viel mehr.
- Garten- und Küchenreste sind eine Ergänzung, nicht die Grundlage.

## 7. Sauberkeit und Gesundheit

- Trockene Einstreu (Hobelspäne oder Stroh) und regelmäßiges Ausmisten. Kompostierter Mist ist ausgezeichnet für den [Gemüsegarten](/de/blog/gemuesegarten-selbstversorgung-wie-viel-anbauen).
- **Halte neue Tiere einige Wochen getrennt**, bevor du sie zur Gruppe lässt.
- Stell den Stall **weit weg von deinem Brunnen** und der Regenwassersammlung.

## 8. Die besten Hühnerrassen

Die Legeleistung schwankt stark je nach Linie, Futter und Klima; nimm die Zahlen als Richtwert. Diese Rassen empfehlen Züchter und Beratungsstellen Anfängern am häufigsten:

| Rasse | Eier pro Jahr (ca.) | Charakter und Nutzung |
|---|---|---|
| **Legehybride** (ISA Brown, Golden Comet…) | Die leistungsstärksten | Ruhig und unkompliziert; die beste Wahl, wenn du nur Eier willst |
| **Leghorn** | 250–300, weiß | Sehr gute Legerin, aber nervös und flugfreudig |
| **Rhodeländer** | 200–300, braun | Robust und anpassungsfähig; ein Klassiker für den Anfang |
| **Australorp** | ~250, braun | Ruhig; verträgt Kälte und Hitze gut |
| **Plymouth Rock** | 200–280, braun | Eine der zahmsten Rassen; ideal mit Kindern |
| **Sussex** | Bis ~260 | Gute Legerin und Zweinutzungsrasse (Eier und Fleisch) |

In sehr kalten Gegenden wähle schwere Rassen mit kleinem Kamm; in heißen Gegenden leichtere Rassen und viel Schatten im Auslauf.

## Die häufigsten Fehler

- Im ersten Jahr zu viele kaufen.
- Schwacher oder nicht eingegrabener Zaun.
- Im Winter die Legeleistung des Frühlings erwarten.
- Nur mit Küchenresten füttern.

Wenn deine Hühner rund laufen, kannst du an andere Tiere denken, etwa [Enten](/de/blog/enten-halten-anfaenger) oder [Bienen](/de/blog/imkern-fuer-anfaenger). Stell vorher sicher, dass du genug Wasser, Zäune und Weide für sie hast.`,
  },
  "backyard-ducks": {
    slug: "enten-halten-anfaenger",
    title: "Enten im Garten: Vergleich mit Hühnern, die besten Rassen und wie du anfängst",
    seoTitle: "Legeenten im Garten: Enten oder Hühner, beste Rassen und Leitfaden | Selfree",
    meta: "Enten oder Hühner: Vor- und Nachteile, wie viele Enten, die besten Legerassen, Wasser, Platz, Fütterung der Küken und Raubtiere.",
    excerpt: "Enten legen große Eier, macht Regen nichts aus und sie befreien den Garten von Schnecken. Aber sie brauchen viel Wasser. Wann sie sich lohnen und wie du anfängst.",
    content: `Immer mehr Selbstversorger halten Enten neben Hühnern oder statt Hühnern. Enten legen über mehr Jahre große Eier, vertragen Kälte und Regen und sind hervorragende Schneckenjäger. Dafür brauchen sie viel Wasser und machen mehr Dreck. Dieser Leitfaden bündelt, was Beratungsstellen und Tierärzte empfehlen und was langjährige Entenhalter berichten.

## 1. Enten oder Hühner?

Das berichten Halter, die beides haben:

| | Enten | Hühner |
|---|---|---|
| **Eier** | Größer und bei Legerassen genauso viele wie Hühner oder mehr; sie legen über mehr Jahre gut | Sehr gute Legeleistung in den ersten 2–3 Jahren |
| **Einsammeln** | Legen meist morgens | Legen über den Tag verteilt, in Nester |
| **Klima** | Vertragen Kälte und Regen besser | Leiden mehr unter Dauernässe |
| **Garten** | Fressen Nacktschnecken, Schnecken und Insekten und scharren kaum | Scharren, zerstören Sämlinge und verteilen Kompost |
| **Lärm** | Meist leiser, je nach Rasse | Hennen gackern beim Legen; Hähne krähen |
| **Wasser** | Brauchen **viel**: ein Gefäß, tief genug, um den ganzen Kopf einzutauchen | Nur eine Tränke |
| **Dreck** | Verwandeln den Boden in Schlamm; der Auslauf riecht stärker | Trockenerer Auslauf, leichter zu reinigen |
| **Raubtiere** | Verletzlicher: Sie können weder fliegen noch sich wehren | Können auf eine Stange flüchten |
| **Stall** | Schlafen auf trockener Einstreu am Boden; keine Sitzstangen | Sitzstange und Legenester |
| **Einzäunung** | Hausrassen fliegen kaum: Ein niedriger Zaun reicht | Manche Rassen springen über Zäune |

**Was Halter daraus schließen:**
- Wähle **Hühner**, wenn du wenig Platz oder Wasser hast oder die sauberste, einfachste Haltung willst. Siehe den Leitfaden [Hühner halten](/de/blog/huehner-halten-anfaenger).
- Wähle **Enten**, wenn du in feuchtem Klima lebst, ein Schneckenproblem hast oder einen großen Garten oder Waldgarten pflegen musst.
- Wer beides hat, nutzt oft Hühner, um neue Flächen vorzubereiten, und Enten, um bepflanzte Flächen zu pflegen.
- Nicht wenige probieren Enten aus und kehren nur wegen Wasser und Schlamm zu Hühnern zurück: Fang mit wenigen an.

## 2. Wie viele Enten

- **Nie nur eine**: Sie sind sehr sozial und leiden allein unter Stress. Fang mit **mindestens 3** an.
- **Für Eier brauchst du keinen Erpel.**
- Wenn du einen Erpel hältst, plane **4 bis 6 Enten pro Erpel**. Bei mehr Erpeln kämpfen sie und verletzen die Weibchen.
- Eine kleine Gruppe Weibchen oder 4–6 Weibchen mit einem Erpel ist im Garten am häufigsten.

## 3. Die besten Entenrassen

| Rasse | Eier pro Jahr (ca.) | Charakter und Nutzung |
|---|---|---|
| **Khaki Campbell** | 250–340 | Die beste Legerin; kann 10 Monate lang fast ein Ei pro Tag legen |
| **Welsh Harlequin** | 150–330, groß und weiß | Sehr gute Legerin, ruhig; seltener |
| **Indische Laufente** | 150–300 | Gute Legerin und hervorragende Schnecken- und Insektenjägerin; sehr aktiv |
| **Warzenente (Flugente)** | Wenige Eier | Für Fleisch; sehr leise und ausgezeichnete Mutter, die sogar Eier anderer Vögel ausbrütet |

Die Zahlen sind Richtwerte: Sie schwanken stark je nach Linie, Futter und Klima. Für Eier empfehlen Züchter vor allem Khaki Campbell und Laufenten; für Fleisch und als natürliche Brutmaschine die Warzenente.

## 4. Platz und Stall

| Bereich | Platz pro erwachsener Ente |
|---|---|
| Stall | 0,4–0,5 m² |
| Auslauf im Freien | Mindestens 1 m²; je mehr, desto besser |

- **Keine Sitzstangen oder erhöhten Nester**: Sie schlafen und legen am Boden. Nimm **tiefe, trockene Einstreu** aus Stroh oder Spänen und wechsle sie oft: Sie wird schnell nass.
- **Niedriger Eingang oder sanfte Rampe**, denn sie springen nicht.
- **Gute Belüftung**: Enten geben viel Feuchtigkeit ab.

## 5. Wasser: die meiste Arbeit

- Jede Ente trinkt etwa **1 Liter pro Tag**, bei Hitze mehr.
- **Einen Teich brauchen sie nicht**, aber ein Gefäß, tief genug, um **den ganzen Kopf einzutauchen**, damit sie Augen und Nasenlöcher reinigen können.
- Stell das Wasser auf **Kies oder gut durchlässigen Boden** und versetze es oft, damit kein Schlammloch entsteht.
- Schmutziges Entenwasser ist guter Dünger für den [Gemüsegarten](/de/blog/gemuesegarten-selbstversorgung-wie-viel-anbauen).

## 6. Fütterung

- **Erwachsene**: Lege- oder Wassergeflügelfutter, immer mit Wasser daneben: Sie schlucken besser, wenn sie das Futter anfeuchten.
- **Entenküken**: brauchen **mehr Niacin** (Vitamin B3) als Hühnerküken. Ohne genug davon können schwache oder krumme Beine entstehen. Nimm Entenkükenfutter oder, wenn du keins findest, **unmedikiertes** Kükenfutter mit Bierhefe.
- **Nie medikiertes Futter** für Entenküken: Sie fressen mehr als Hühnerküken und können sich überdosieren.
- Die Schnecken und Insekten, die sie finden, sind eine Ergänzung, nicht die Grundlage.

## 7. Raubtiere

Enten sind verletzlicher als Hühner: Sie können nicht fliegen, sind an Land langsam und können sich nicht wehren.

- **Sperr sie jede Nacht ein**, in einen soliden Stall mit Volierengitter und eingegrabenem Draht.
- Ein überdachter Auslauf schützt vor Greifvögeln, wo es welche gibt.

## 8. Enten im Garten

- Lass sie in Bereiche mit **eingewachsenen** Pflanzen, wo sie Schnecken und Insekten fressen, ohne Schaden anzurichten.
- Halte sie von Saatbeeten und frisch Gepflanztem fern: Sie zertrampeln alles.

## Die häufigsten Fehler

- Enten ohne genug Wasser und gut abtrocknenden Boden halten.
- Eine einzelne Ente oder zu viele Erpel halten.
- Entenküken medikiertes Futter oder Futter mit zu wenig Niacin geben.
- Sie nachts draußen lassen.
- Die Einstreu nicht wechseln: Sie wird schnell nass und riecht.`,
  },
  beekeeping: {
    slug: "imkern-fuer-anfaenger",
    title: "Imkern für Anfänger: Beuten, Bienen und ein erstes Jahr ohne Fehler",
    seoTitle: "Imkern für Anfänger: Beutentypen, Bienenrassen und Varroa | Selfree",
    meta: "Wie viele Völker, Ableger oder Kunstschwarm, welche Beute und welche Biene du wählst, wo du sie aufstellst und wie du die Varroamilbe, die Hauptursache für Verluste, kontrollierst.",
    excerpt: "Bienen bestäuben deinen Garten und liefern Honig, Wachs und Propolis. Wie du mit zwei Völkern anfängst, welche Biene du wählst und warum die Varroa entscheidet, ob sie den Frühling erleben.",
    content: `Bienen sind der ideale Partner für Gemüsegarten und Obstbäume: Sie bestäuben und liefern außerdem Honig, Wachs und Propolis. Sie sind aber auch das Tier, das im ersten Jahr am häufigsten verloren geht, fast immer aus demselben Grund: Die Varroamilbe wurde nicht kontrolliert. Dieser Leitfaden bündelt, was universitäre Bienenberatungen empfehlen und was Imker mit jahrelanger Erfahrung berichten.

## 1. Ist das etwas für dich?

- **Stiche**: Du wirst welche abbekommen. Wenn du oder jemand im Haushalt schon stark auf Stiche reagiert hat, **sprich zuerst mit einem Allergologen**.
- **Zeit**: Im Frühling und Sommer brauchen die Völker regelmäßige Durchsichten; im Winter werden sie kaum geöffnet.
- **Such dir einen Paten**: Fast alle Leitfäden sind sich einig, dass der nützlichste erste Schritt der Beitritt zu einem **örtlichen Imkerverein** ist. Viele bieten Kurse an und vermitteln dir einen erfahrenen Imker.

## 2. Mit zwei Völkern anfangen

Beratungsstellen empfehlen, mit **einem oder zwei Völkern, nicht mehr** anzufangen, am besten mit zwei:

- Der Vergleich hilft, früh zu erkennen, wenn mit einem etwas nicht stimmt.
- Verliert eines die Königin oder wird schwach, kannst du ihm eine Brutwabe aus dem anderen geben.

## 3. Ableger oder Kunstschwarm

| | Ableger | Kunstschwarm (Paketbienen) |
|---|---|---|
| **Was es ist** | Etwa 5 ausgebaute Waben mit legender Königin, Brut und Futter | Lose Bienen mit gekäfigter Königin, ohne Waben |
| **Risiko** | Geringer: Das Volk arbeitet schon | Höher: Es verbraucht Energie für den Wabenbau und kann im ersten Jahr verhungern |
| **Preis** | Teurer | Meist die Hälfte bis zwei Drittel eines Ablegers |
| **Am besten für** | Der beste Einstieg | Beuten ohne Standardrähmchen oder ein knappes Budget |

Kauf immer bei einem **seriösen Imker** mit gesunden Völkern und meide gebrauchtes Material unbekannter Herkunft: Es kann Krankheiten übertragen.

## 4. Welche Beute

| Typ | Vorteile | Nachteile |
|---|---|---|
| **Magazinbeute** (z. B. Langstroth, Dadant; senkrecht, mit Zargen) | Am verbreitetsten; Material und Hilfe leicht zu finden; mehr Honig | Volle Honigzargen sind sehr schwer |
| **Layens** (waagerecht, hohe Rähmchen) | Keine Zargen zu heben; gut in extremem Klima | Weniger Material und weniger Imker, die sie kennen |
| **Oberträgerbeute** (waagerecht, nur Leisten) | Günstig und leicht: Du hebst eine Wabe nach der anderen | Weniger Honig; die Wabe wird bei der Ernte zerstört; wenige Paten |

Für den Anfang ist die praktischste Wahl die Beute, die **die meisten Imker in deiner Gegend** verwenden: Dein Pate kennt sie, und du kannst Waben tauschen.

## 5. Welche Biene

| Biene | Charakter | Zu beachten |
|---|---|---|
| **Italienische Biene** | Sanft und sehr produktiv | Schwarmfreudig; verbraucht im Winter viel Futter |
| **Carnica** | Sehr sanft und ruhig | Entwickelt sich mit der Tracht; schwärmt ebenfalls |
| **Buckfast** | Wenig schwarmfreudig und etwas milbentolerant | Charakter je nach Linie unterschiedlich |
| **Russische Biene** | Winterhart und varroaresistent | Verteidigungsfreudiger und etwas weniger produktiv |
| **Örtliche Bienen** | An dein Klima und deine Tracht angepasst | Charakter hängt vom Züchter ab |

Die Leitfäden sind sich einig: Am besten beginnst du mit **sanften Bienen** (Italienische Biene oder Carnica) oder mit **örtlichen Bienen** von einem Züchter, der auf Sanftmut selektiert. Viele verkaufte Bienen sind Hybride: Der Züchter zählt mehr als das Etikett.

## 6. Wo du die Beuten aufstellst

- **Morgensonne**: Flugloch Richtung Sonnenaufgang, damit sie früh ausfliegen. In heißem Klima **Schatten am Nachmittag**.
- **Windgeschützt**: eine Hecke, Mauer oder Baumreihe dahinter.
- **Wasser in der Nähe**: ein flaches Gefäß mit Steinen oder Stöcken zum Landen, damit sie nicht ertrinken. Sonst nutzen sie den Pool oder den Hundenapf der Nachbarn.
- **Abseits von Laufwegen**: Flugloch weg von Wegen, Türen und Spielbereichen. Eine etwa 2 m hohe Hecke davor lässt sie über die Köpfe der Menschen fliegen.
- **Trockener Boden** mit gutem Zugang für dich: volle Zargen sind schwer.

## 7. Varroa: Sie entscheidet, ob sie überleben

Die Varroamilbe ist bei Anfängern mit Abstand die **häufigste Ursache für Völkerverluste**. Hinschauen reicht nicht: Du musst **zählen**.

**So misst du sie (Alkoholauswaschung):**
1. Nimm etwa **300 Bienen** (eine halbe Tasse) von einer Brutwabe und stell sicher, dass die Königin nicht dabei ist.
2. Schüttle sie in einem Glas mit Alkohol: Die Milben fallen ab.
3. Zähle die Milben und **teile durch 3**: Das sind Milben pro 100 Bienen.

**Wann du handeln solltest**, laut Beratungsstellen:

| Jahreszeit | Richtschwelle |
|---|---|
| Saisonbeginn | 1 Milbe pro 100 Bienen |
| Rest der Saison | 2–3 Milben pro 100 Bienen |

Manche Universitäten raten zu mehr Strenge und dazu, **das ganze Jahr unter 1 pro 100** zu bleiben. Miss in der Saison mindestens einmal im Monat und behandle bei Überschreitung mit einer wirksamen, für Bienenvölker zugelassenen Methode; wechsle die Mittel, um Resistenzen zu vermeiden.

## 8. Das erste Jahr

- **Erwarte keinen Honig**: Das Volk braucht seine Vorräte für den ersten Winter. Konzentrier dich darauf, es stark in den Frühling zu bringen.
- **Füttere, wenn nötig**: Neue Völker kommen oft ohne genug Vorräte in den Herbst.
- **Kontrolliere die Königin**: Viele Bienen heißt nicht, dass eine Königin da ist. Such nach Eiern und junger Brut.
- **Nicht bei Kälte öffnen**: Durchsichten nur an milden Tagen über etwa 13 °C und ohne Wind.
- **Führe ein Stockbuch**: Datum, Zustand der Königin, Brut, Futter, Varroa und Behandlungen. Es ist das Werkzeug, das die meisten Fehler verhindert.

## 9. Grundausstattung

- **Schleier**: das wichtigste Teil. Für den Anfang Jacke oder kompletter Anzug und Handschuhe; mit wachsender Sicherheit kannst du Schutz ablegen.
- **Smoker**: Rauch beruhigt die Bienen.
- **Stockmeißel**: um mit Propolis verklebte Zargen und Rähmchen zu lösen.
- **Bienenbesen** und ein **Glas für die Alkoholauswaschung**.

## Die häufigsten Fehler

- Die Varroa nicht oder zu spät messen.
- Im ersten Jahr Honig ernten.
- Allein loslegen, ohne Paten oder Verein.
- Durchsichten nicht aufschreiben.
- Beuten an einen schattigen, feuchten Ort oder mitten in einen Laufweg stellen.
- Bienen oder gebrauchtes Material unbekannter Herkunft kaufen.

Ein paar Völker in der Nähe von [Gemüsegarten](/de/blog/gemuesegarten-selbstversorgung-wie-viel-anbauen) und Obstbäumen verbessern die Bestäubung. Und Honig ist, gut gelagert, eines der am besten haltbaren Lebensmittel; siehe den Leitfaden zum [Haltbarmachen](/de/blog/lebensmittel-sicher-haltbar-machen).`,
  },
  "well-water": {
    slug: "brunnenwasser-pruefen-und-aufbereiten",
    title: "Trinkwasser aus dem eigenen Brunnen: Untersuchung, Schutz und Aufbereitung",
    seoTitle: "Brunnenwasser: wann untersuchen und in welcher Reihenfolge aufbereiten | Selfree",
    meta: "Was du jedes Jahr in deinem Brunnen untersuchen lassen solltest, was bei Bakterien zu tun ist und die richtige Reihenfolge von Sedimentfilter, Aktivkohle und UV.",
    excerpt: "Ein Brunnen heißt nicht, dass das Wasser sicher ist. Was du jährlich untersuchen lässt, wie du bei Bakterien reagierst und in welcher Reihenfolge du die Aufbereitung einbaust.",
    content: `Ein Brunnen gehört zu den wertvollsten Teilen eines selbstversorgenden Hauses, aber Wasser zu haben heißt nicht, dass es **sicher zum Trinken** ist. Die Gesundheitsempfehlungen mehrerer Länder sind sich im Wesentlichen einig: regelmäßig untersuchen, den Brunnen schützen und nur behandeln, was die Analyse zeigt.

## 1. Was und wann untersuchen

Gesundheitsbehörden (zum Beispiel die US-amerikanischen CDC und EPA) empfehlen, **mindestens einmal im Jahr** zu untersuchen auf:

- **Coliforme Bakterien und E. coli**: Anzeichen für eine Verunreinigung.
- **Nitrat**: aus Dünger, Mist und Kleinkläranlagen. Die WHO legt einen Leitwert von **50 mg/l Nitrat** fest, um Säuglinge mit Flaschennahrung zu schützen; darüber das Wasser nicht für Babynahrung verwenden.
- **pH-Wert** und **gelöste Feststoffe**.

Untersuche außerdem:

- Nach **Überschwemmungen**, Arbeiten am Brunnen oder Reparaturen.
- Wenn sich **Geschmack, Farbe oder Geruch** ändern.
- Häufiger, wenn im Haushalt jemand **schwanger ist oder ein Säugling** lebt.
- Einmalig ein erweitertes Paket (Arsen, Eisen, Mangan, Metalle), um deine Ausgangswerte zu kennen. Ein Wasserlabor kann dir sagen, was in deiner Gegend häufig vorkommt.

## 2. Den Brunnen schützen

Die meisten Bakterienprobleme kommen von außen:

- Ein **dichter Deckel**, das Brunnenrohr über dem Boden und Gelände, das vom Brunnen wegfällt.
- Weit weg von **Kleinkläranlagen, Misthaufen und Hühnerställen**. Als Richtwert empfehlen viele technische Leitfäden mindestens etwa **15 m** zur Klärgrube und **30 m** zu ihrem Versickerungsfeld, bei sandigem Boden mehr.
- Am besten **oberhalb** jeder Verschmutzungsquelle, nie in ihrer Fließrichtung.
- Keine Chemikalien in der Nähe lagern.

## 3. Wenn eine Analyse Bakterien zeigt

Die Gesundheitsempfehlungen folgen dieser Reihenfolge:

1. **Coliforme ohne E. coli**: kein Notfall, aber Ursache suchen.
2. **E. coli**: Fäkalien sind ins Wasser gelangt. **Nicht trinken und nicht damit kochen**, bis das Problem behoben ist.
3. **Ursache finden und beheben**: defekter Deckel oder Abdichtung, Risse, Kleinkläranlage, Tiere in der Nähe.
4. **Stoßchlorung**: eine einmalige starke Chlordosis durch Brunnen und Leitungen, nach einem offiziellen Verfahren. Filter und Enthärter vorher umgehen.
5. **Erneut untersuchen**, 2–3 Tage nachdem der Chlorgeruch verschwunden ist. Du brauchst **zwei saubere Ergebnisse hintereinander**.

Kommen die Bakterien zurück, installiere eine **dauerhafte Desinfektion**.

## 4. Dauerhafte Aufbereitung, in dieser Reihenfolge

1. **Sedimentfilter** (üblicherweise 5 Mikrometer oder feiner): Partikel schützen Bakterien vor dem UV-Licht.
2. **Aktivkohle**, wenn es Geschmack oder Geruch gibt.
3. **UV-Lampe**, zuletzt, direkt vor der Nutzung. Tausche die Lampe so oft, wie der Hersteller angibt.

UV **entfernt weder Nitrat noch Arsen oder Blei**. Dafür braucht es eine eigene Aufbereitung, etwa Umkehrosmose am Trinkwasserhahn, ausgewählt nach deinen Analyseergebnissen.

## Die häufigsten Fehler

- Annehmen, das Wasser sei gut, weil „wir es immer getrunken haben“.
- Geräte kaufen, ohne vorher zu analysieren.
- Stoßchloren, ohne die Ursache zu beheben.
- Die Wartung vergessen: Filter und Lampen werden nicht gewechselt.

Wenn du auch Regen sammelst, sieh dir den Leitfaden zur [Regenwassernutzung](/de/blog/regenwasser-sammeln-wie-viel) an.`,
  },
  "food-preservation": {
    slug: "lebensmittel-sicher-haltbar-machen",
    title: "Lebensmittel zu Hause sicher haltbar machen: Einfrieren, Trocknen, Fermentieren und Einkochen",
    seoTitle: "Lebensmittel sicher haltbar machen: ein praktischer Leitfaden | Selfree",
    meta: "Welche Methode zu welchem Lebensmittel passt, wann du einen Druck-Einkochtopf brauchst, wie du Botulismus vermeidest und warum nur geprüfte Rezepte taugen.",
    excerpt: "Die Ernte haltbar zu machen verwandelt einen guten Garten in Selbstversorgung. Welche Methode du wählst und die eine Regel, die du nicht brechen darfst: Botulismus.",
    content: `Ein produktiver Garten liefert in wenigen Wochen sehr viel. Diesen Überfluss haltbar zu machen verwandelt einen guten Garten in echte Selbstversorgung. Dieser Leitfaden ordnet die Methoden von der einfachsten zur anspruchsvollsten, nach den Empfehlungen universitärer Beratungsdienste und der Gesundheitsbehörden.

## 1. Mit dem Einfachsten anfangen: Einfrieren

Leitfäden zum Haltbarmachen beschreiben es als die **einfachste und schnellste** Methode.

- Die meisten **Gemüse** sollten vor dem Einfrieren **blanchiert** werden (kurz kochen, dann in Eiswasser abkühlen), damit Farbe, Konsistenz und Geschmack erhalten bleiben.
- Luftdicht verpacken und **mit Datum beschriften**.
- Nachteil: Es hängt vom Strom ab. Wenn du netzunabhängig lebst, rechne die Gefriertruhe ein, wenn du [deine Solaranlage dimensionierst](/de/blog/solaranlage-richtig-dimensionieren).

## 2. Trocknen

Ebenfalls einfach und mit wenig Ausrüstung: ein **Dörrautomat** oder, in trockenem, sonnigem Klima, die freie Luft.

- Viele Gemüse werden auch vor dem Trocknen blanchiert.
- Getrocknetes luftdicht in Gläsern, kühl und dunkel lagern.
- Ideal für Kräuter, Tomaten, Obst, Pilze und Bohnen.

## 3. Fermentieren

Sauerkraut, saure Gurken und Kimchi: sicher, günstig und ohne Strom, braucht aber etwas mehr Aufmerksamkeit.

- Salz ist entscheidend. Universitäten nennen Anteile je Produkt: zum Beispiel etwa **3 % bei geraspeltem Gemüse** wie Kohl und bis zu **5 % bei großen Stücken** wie Gurken oder Karotten. Zu viel Salz, und es fermentiert nicht; zu wenig, und es verdirbt.
- Nimm **Salz ohne Jod und ohne Rieselhilfen** (Einmach- oder Pökelsalz ohne Nitrit).
- Das Gemüse muss immer **unter der Lake** bleiben.
- Die Fermentation ist fertig, wenn der **pH-Wert bei 4,6 oder darunter** liegt und es nicht mehr blubbert. pH-Streifen sind günstig.
- Folge **geprüften Rezepten** und ändere die Mengen nicht.

## 4. Einkochen: die Regel, die du nicht brechen darfst

Es bringt die meiste Unabhängigkeit, und es ist die einzige Methode mit ernstem Risiko, wenn man es falsch macht: **Botulismus**. Das Gift ist nicht immer zu sehen, zu riechen oder zu schmecken.

**Der Säuregehalt bestimmt die Methode:**

| Art des Lebensmittels | Beispiele | Sichere Methode |
|---|---|---|
| **Sauer** (pH ≤ 4,6) | Obst, Marmeladen, Essiggemüse, **angesäuerte** Tomaten | Wasserbad (kochend) |
| **Säurearm** (pH > 4,6) | Alles frische Gemüse, Bohnen, Fleisch, Fisch | **Nur im Druck-Einkochtopf** |

- Ein Wasserbad **tötet die Botulismus-Sporen** in säurearmen Lebensmitteln **nicht ab**. Du brauchst etwa **116 °C**, die nur ein Druck-Einkochtopf erreicht (etwa 0,7 bar auf Meereshöhe, mehr in der Höhe).
- Ein Schnellkochtopf aus der Küche **ist kein Einkochtopf**: ohne Manometer und nicht für Gläser ausgelegt.
- Nutze **nur geprüfte Rezepte**, etwa den USDA Complete Guide (Ausgabe 2015) oder die Empfehlungen universitärer Beratungsdienste. Familienrezepte wurden nicht im Labor geprüft.
- Für **Milchprodukte** gibt es keine empfohlene Einkochmethode für zu Hause.
- Ist ein Glas gewölbt, undicht, spritzt beim Öffnen oder riecht seltsam, **wirf es weg, ohne zu probieren**.

## 5. Die Vorratskammer ordnen

- **Beschrifte** alles mit Inhalt und Datum.
- Lagere **kühl, trocken und dunkel**.
- Rotieren: Was zuerst kommt, wird zuerst verbraucht.
- Plane nach dem, was du wirklich isst, nicht nach dem, was übrig bleibt.

## Wo du anfängst

1. Im ersten Jahr einfrieren und trocknen.
2. Ein geprüftes Fermentationsrezept ausprobieren.
3. Mit sauren Lebensmitteln im Wasserbad mit dem Einkochen beginnen.
4. Erst dann, mit Druck-Einkochtopf und geprüften Rezepten, zu Gemüse und Bohnen übergehen.`,
  },
  "home-heating": {
    slug: "autark-heizen-daemmung-und-holz",
    title: "Autark heizen: erst dämmen, dann gut getrocknetes Holz verbrennen",
    seoTitle: "Autark heizen: Luftdichtheit, Dämmung und trockenes Brennholz | Selfree",
    meta: "Warum Abdichten und Dämmen vor dem Ofen kommen, wie trocken Brennholz sein muss, wie lange es lagern muss und wie viel du brauchst.",
    excerpt: "Die günstigste Wärme ist die, die du nicht brauchst. Erst abdichten und dämmen; dann Holz mit unter 20 % Feuchte verbrennen.",
    content: `In kaltem Klima ist das Heizen der größte Energiebedarf eines Hauses und im Winter allein mit Solarmodulen am schwersten zu decken. Die Empfehlungen zur Energieeffizienz sind sich bei der Reihenfolge einig: **erst den Bedarf senken, dann Wärme erzeugen**.

## 1. Vor dem Dämmen abdichten, und oben anfangen

- **Luftdicht machen, bevor du dämmst.** Das ist der meistwiederholte Rat von ENERGY STAR.
- Die wichtigsten Undichtigkeiten liegen **oben und unten** im Haus: Dachboden, Keller und Kriechkeller.
- Prüfe die **Belüftung**, bevor du abdichtest. Ein Dachboden ohne Belüftung kann nach dem Abdichten Feuchtigkeit stauen und Schimmel oder Fäulnis verursachen.
- Eine fachliche **Energieberatung** mit Blower-Door-Test misst die Undichtigkeiten vorher und nachher.
- Dann **den Dachboden dämmen**, wo die meiste Wärme entweicht, und danach Wände, Böden und Fenster.

## 2. Brennholz: Die Feuchte ist alles

Holz ist die autarkste Wärmequelle, wenn du Wald hast oder Zugang dazu. Nasses Holz zu verbrennen verschwendet aber viel Wärme fürs Verdampfen von Wasser, verschmutzt den Schornstein und verpestet die Luft.

- **Verbrenne Holz mit unter 20 % Feuchte**, am besten 15–20 %.
- Frisch geschlagene **Eiche** liegt bei etwa **40 %**, **Kiefer** bei etwa **50 %**.
- Nach einer Saison richtig gestapelt sinkt sie auf etwa 20 %. Dichte Harthölzer wie Eiche können **zwei Jahre** brauchen.
- Die Feuchte **sieht man von außen nicht**: Ein kommunaler Brennholzleitfaden warnt, dass Steineiche nach sechs Monaten Trocknung noch bei 40 % liegen kann.
- Nutze ein **Feuchtemessgerät**; sie sind günstig. Spalte ein Scheit und miss an der frischen Spaltfläche.

## 3. Wie du es trocknest und lagerst

- **Früh sägen und spalten**: Holz trocknet über die Spaltflächen, nicht durch die Rinde.
- **Vom Boden weg** stapeln, oben abgedeckt und an den Seiten offen für den Wind.
- **Im Frühling kaufen oder schlagen**, um es im nächsten Winter zu verbrennen, bei Eiche im übernächsten.

## 4. Wie viel du brauchst

Das hängt stark von Klima, Dämmung und Ofen ab. Als Anhaltspunkt schätzt die Beratung der West Virginia University etwa **4 Cords** (rund 14,5 Raummeter) in einer durchschnittlichen Saison für ein Haus mit etwa 140 m². Nach dem Dämmen sinkt diese Zahl deutlich.

Schreib im ersten Winter auf, was du verbrennst, und plane den nächsten mit deiner eigenen Zahl.

## 5. Den Ofen wählen und nutzen

- Ein **moderner geschlossener Kaminofen** nutzt die Wärme viel besser als ein offener Kamin.
- Leg ihn für das gedämmte Haus aus, nicht für das alte.
- **Lass den Schornstein vor jeder Saison prüfen und kehren** und installiere einen **Kohlenmonoxid-Melder**.

## 6. Weitere Möglichkeiten

- Mit Solarmodulen kann eine effiziente **Wärmepumpe** Frühling und Herbst abdecken; sieh dir an, wie du [deine Anlage dimensionierst](/de/blog/solaranlage-richtig-dimensionieren).
- Um Öfen und Kessel, Scheitholz, Pellets und Hackschnitzel zu vergleichen oder auszurechnen, wie viel Wald du für dein eigenes Brennholz brauchst, sieh dir den Leitfaden zur [Biomasseheizung](/de/blog/biomasseheizung-scheitholz-pellets-hackschnitzel) an.
- Beim Neubau senken Südverglasung und thermische Masse den Heizbedarf vom ersten Tag an.

## Die häufigsten Fehler

- Einen großen Ofen kaufen, bevor gedämmt ist.
- Holz vom selben Jahr verbrennen.
- Sich auf „es ist trocken“ verlassen, ohne zu messen.
- Den ganzen Holzstapel abdecken, sodass er nicht atmen kann.`,
  },
  "biomass-heating": {
    slug: "biomasseheizung-scheitholz-pellets-hackschnitzel",
    title: "Heizen mit Biomasse: Scheitholz, Pellets oder Hackschnitzel, und wie du deinen eigenen Brennstoff erzeugst",
    seoTitle: "Biomasseheizung: Scheitholz, Pellets oder Hackschnitzel | Selfree",
    meta: "Ofen oder Kessel; Scheitholz, Pellets oder Hackschnitzel: was zu welchem Haus passt, wie viel Wald du für dein eigenes Brennholz brauchst und die häufigsten Fehler.",
    excerpt: "Scheitholz ist die unabhängigste Option, Pellets die bequemste. Wie du Brennstoff und Gerät wählst und wie viel Wald du für dein eigenes Brennholz brauchst.",
    content: `Mit Biomasse ist gemeint, das Haus (und manchmal das Wasser) durch das Verbrennen pflanzlicher Stoffe zu heizen: **Scheitholz, Pellets, Hackschnitzel** oder landwirtschaftliche Reststoffe wie Olivenkerne oder Nussschalen. Es ist die autarkste Heizform überhaupt, wenn du Wald hast oder Zugang dazu, aber jeder Brennstoff verlangt sein eigenes Gerät, seinen Lagerplatz und seine Routine. Dieser Leitfaden hilft dir bei der Wahl. Wie du Brennholz trocknest und lagerst, steht im Leitfaden [Autark heizen](/de/blog/autark-heizen-daemmung-und-holz).

Das Wichtigste zuerst: **erst dämmen**. Je weniger Wärme das Haus verliert, desto kleiner (und günstiger) das Gerät und desto weniger Brennstoff musst du vorbereiten.

## 1. Welcher Brennstoff passt zu dir?

| | Scheitholz | Pellets | Hackschnitzel |
|---|---|---|---|
| Autarkie | Am höchsten, wenn du Wald hast | Hängt vom Zukauf ab | Hoch mit Wald und Maschinen |
| Arbeit | Sägen, spalten, trocknen und von Hand nachlegen | Fast keine: in Säcken oder lose gekauft | Hacken und trocknen; automatische Zufuhr |
| Feuchte beim Verbrennen | Unter 20 % (muss getrocknet sein) | Unter 10 % ab Werk | Muss vor der Nutzung getrocknet werden |
| Lagerplatz | Viel | Mittel (trocken und überdacht) | Viel |
| Am besten für | Menschen, die zu Hause sind und gern mit Holz arbeiten | Wer Bequemlichkeit will | Große Anwesen oder mehrere Häuser |

Was Fachleute und Eigentümer immer wieder sagen: **Scheitholz ist die unabhängigste Option, Pellets die bequemste, Hackschnitzel die günstigste pro kWh, lohnen sich aber nur in größerem Maßstab**, weil Hackschnitzelkessel meist erst bei etwa 50 kW anfangen.

## 2. Ofen oder Kessel?

- **Ofen**: heizt den Raum, in dem er steht, und bei guter Luftverteilung das ganze Haus, wenn es klein und gut gedämmt ist. Die einfachste und günstigste Lösung.
- **Kessel**: erwärmt das Wasser für Heizkörper oder Fußbodenheizung und oft auch das Warmwasser. Er kostet deutlich mehr und braucht einen Heizraum, verteilt die Wärme aber im ganzen Haus.

### Der Kaminofen

- **Braucht keinen Strom**: Er heizt auch bei Stromausfall weiter. Besitzer abgelegener Häuser schätzen das sehr.
- Er muss alle paar Stunden nachgelegt werden, und die Wärme ist weniger gleichmäßig als bei Pellets.
- Wähle einen **modernen geschlossenen Ofen**: Er holt viel mehr aus dem Holz heraus als ein offener Kamin.

### Der Pelletofen

- **Automatisch**: Vorratsbehälter, Thermostat und oft eine Zeitschaltung. Du füllst ihn einmal am Tag oder alle paar Tage.
- **Braucht Strom** für Gebläse und Förderschnecke: **Bei Stromausfall geht er aus.** Wenn du auf Solarstrom angewiesen bist, rechne seinen Verbrauch ein (vor allem beim Zünden) oder plane eine Reserve.
- Braucht **mindestens einmal im Jahr eine gründliche Reinigung**, zusätzlich zum Ascheleeren.

### Der Holzvergaserkessel

- Verbrennt das Holz in zwei Stufen und erreicht mit trockenem Holz sehr hohe Wirkungsgrade.
- Braucht einen **Pufferspeicher**: einen großen Wassertank, der die Wärme speichert, damit der Kessel immer unter Volllast läuft. Die Faustregel der Installateure lautet **etwa 50 Liter pro kW** Kesselleistung.
- Nutzer, die einen besitzen, sind sich einig: Ohne Pufferspeicher schwelt der Kessel, verrußt den Schornstein und verbraucht mehr Holz.

### Der Pelletkessel

- Der bequemste: Mit einem Lagerraum für lose Pellets wird er **ein- oder zweimal im Jahr befüllt**, und moderne Geräte müssen etwa genauso oft entascht werden.
- In der Anschaffung die teuerste Lösung und, wie der Pelletofen, **auf Strom angewiesen**.

## 3. Kannst du dein eigenes Brennholz erzeugen?

Das ist die Schlüsselfrage für die Autarkie mit Biomasse. Richtwerte von Forstdiensten und Bewirtschaftungshandbüchern:

- Gut bewirtschafteter **Niederwald (schlagen und wieder ausschlagen lassen)** liefert etwa **3 Tonnen luftgetrocknetes Holz pro Hektar und Jahr**.
- Bei dieser Menge bräuchte ein Einfamilienhaus, das nur mit Holz heizt, etwa **3 Hektar**; ein gut gedämmtes Haus viel weniger.
- Ein **unbewirtschafteter Wald** wächst viel langsamer: Manche Forstdienste schätzen ein Drittel dieses Werts.
- Unter **einem Hektar** liefert Niederwald weniger, weil die umstehenden Bäume den Neuaustrieb beschatten.

**Bevor du rechnest, miss einen Winter lang deinen echten Verbrauch**: Erfahrene Eigentümer empfehlen, jede Ladung oder jeden Sack aufzuschreiben. Mit dieser Zahl und dem Zuwachs deines Waldes weißt du, ob du dich selbst versorgen kannst oder zukaufen musst.

Baumarten, die nach dem Schlag gut wieder austreiben: **Eiche, Edelkastanie, Esche, Hasel und Weide**. Weide und Pappel wachsen sehr schnell, geben aber pro Volumen weniger Wärme.

## 4. Pellets: gut einkaufen

- Kauf Pellets mit **Qualitätszertifikat** (zum Beispiel Klasse **A1** des Siegels **ENplus**): Es garantiert wenig Asche und wenig Feuchte.
- Schlechte Pellets hinterlassen **viel Asche und Schlacke**, bedeuten mehr Reinigung und können den Ofen blockieren.
- Lagere sie **drinnen, trocken und vom Boden weg**. Ein feucht gewordener Sack zerfällt zu Sägemehl.
- **Den Vorrat für den ganzen Winter im Frühling oder Sommer** zu kaufen ist meist günstiger und verhindert, dass er ausgeht.

## 5. Asche, Schornstein und Sicherheit

- Ein **Kohlenmonoxid-Melder** neben jedem Ofen oder Kessel und ein weiterer in den Schlafzimmern.
- **Lass den Schornstein vor jeder Saison kehren**, öfter, wenn du nicht ganz trockenes Holz verbrennst.
- **Asche kann tagelang Glut enthalten**: Bewahre sie in einem **Metalleimer mit Deckel** auf, draußen und weit weg von Haus und Holzstapel.
- Asche von **unbehandeltem Holz** ist eine gute Kalium- und Calciumquelle für den Garten, **in kleinen Mengen**: Sie hebt den pH-Wert des Bodens. Nicht für Pflanzen verwenden, die sauren Boden mögen, und nicht auf schon kalkhaltigem Boden. **Nie Asche von lackiertem oder behandeltem Holz oder Spanplatten verwenden.**

## 6. Andere Biomasse: Biogas für zu Hause

**Kleine Biogasanlagen** verwandeln Küchenreste und Mist in Kochgas und flüssigen Dünger. Was ihre Nutzer berichten:

- Sie funktionieren gut in **warmem Klima**; in der Kälte sinkt die Leistung stark, wenn sie nicht an einem milden Ort stehen.
- Sie müssen **jeden Tag** mit organischen Resten gefüttert werden.
- Sie liefern Gas für **ein paar Stunden Kochen am Tag**, nicht zum Heizen.

Sie sind eine gute Ergänzung in einem Haus mit Garten und Tieren, kein Ersatz für den Ofen.

## Die häufigsten Fehler

- Ofen oder Kessel **vor dem Dämmen** kaufen und am Ende ein überdimensioniertes Gerät haben, das schwelt.
- **Pellets in einem Haus ohne zuverlässigen Strom** wählen und bei Stromausfall ohne Wärme dastehen.
- Einen Holzkessel **ohne Pufferspeicher** einbauen.
- **Nasses Holz** oder schlechte Pellets verbrennen.
- Ausrechnen, wie viel Wald du brauchst, **ohne vorher den echten Verbrauch zu messen**.
- **Heiße** Asche in einen Plastikeimer oder neben den Holzstapel kippen.`,
  },
};
