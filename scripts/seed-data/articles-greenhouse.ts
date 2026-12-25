/**
 * Guía de invernaderos (ES, EN, DE, FR). Basada en servicios de extensión agraria, la RHS y
 * experiencias de propietarios en comunidades de usuarios. Sin leyes ni trámites: es la misma guía en todos los países.
 * Las cifras son orientativas y proceden de las fuentes citadas.
 */
import type { A, Body } from "./articles";

const s = (title: string, url: string) => ({ title, url });

const CLEMSON = s("Clemson Cooperative Extension (HGIC) — Hobby greenhouses", "https://hgic.clemson.edu/factsheet/hobby-greenhouses/");
const UGA_HOBBY = s("University of Georgia Extension — Hobby greenhouses (B 910)", "https://fieldreport.caes.uga.edu/publications/B910/hobby-greenhouses/");
const OKSTATE = s("Oklahoma State University Extension — The hobby greenhouse", "https://extension.okstate.edu/fact-sheets/the-hobby-greenhouse-2.html");
const UTK = s("University of Tennessee Extension — Hobby greenhouses (W935-B)", "https://uthort.tennessee.edu/wp-content/uploads/sites/228/2023/11/W935-B.pdf");
const WSU_STRUCT = s("Washington State University Extension — Greenhouse structures", "https://extension.wsu.edu/clark/agbusiness/garden-center-nursery-management/greenhouse-structures");
const ALABAMA_ENV = s("Alabama Cooperative Extension — Controlling the greenhouse environment for vegetable crops (ANR-2925)", "https://www.aces.edu/wp-content/uploads/2022/09/ANR-2925_ControllingtheGreenhouseEnvironmentforVegCrops_091522L-G.pdf");
const UGA_PSG = s("University of Georgia Extension — Constructing a passive solar greenhouse for season extension (B 1566)", "https://fieldreport.caes.uga.edu/publications/B1566/constructing-a-passive-solar-greenhouse-for-season-extension/");
const MEN_MASS = s("Mother Earth News — Thermal mass materials", "https://www.motherearthnews.com/diy/thermal-mass-materials-zm0z18fmzsor/");
const RHS_VENT = s("Royal Horticultural Society (RHS) — Greenhouse: ventilation and shading", "https://www.rhs.org.uk/garden-features/ventilation-and-shading-greenhouses");
const MISSOURI_IPM = s("University of Missouri Extension — Greenhouse pest management (IPM1026)", "https://extension.missouri.edu/publications/ipm1026");
const UCONN_IPM = s("UConn Extension — Greenhouse IPM fact sheet", "https://ipm.cahnr.uconn.edu/wp-content/uploads/sites/3216/2023/10/2023GreenhouseIPMfactsheetfinal.pdf");
const ALMANAC_ROT = s("The Old Farmer's Almanac — Crop rotation for greenhouse gardeners", "https://gardenplanner.almanac.com/guides/crop-rotation-for-greenhouse-gardeners/");
const UMASS_TOM = s("UMass Extension — Greenhouse tomato", "https://www.umass.edu/agriculture-food-environment/vegetable/fact-sheets/tomato-greenhouse");
const GROWVEG_WIND = s("GrowVeg — How to windproof your greenhouse", "https://www.growveg.co.uk/guides/how-to-windproof-your-greenhouse/");
const CHARLEYS = s("Charley's Greenhouse & Garden — Common first-time greenhouse regrets", "https://charleysgreenhouses.com/news/common-first-time-greenhouse-regrets-and-how-to-avoid-them/");
const GH_STORES = s("Greenhouse Stores — 10 common greenhouse growing mistakes", "https://www.greenhousestores.co.uk/blog/10-common-greenhouse-growing-mistakes-and-how-to-avoid-them");
const JOEGARDENER = s("Joe Gardener — Tips and tricks to get more from your greenhouse", "https://joegardener.com/podcast/tips-and-tricks-to-get-more-from-your-greenhouse/");
const PERMIES_VENT = s("Permies (comunidad de usuarios) — Passive solar greenhouse ventilation", "https://permies.com/t/120728/passive-solar-greenhouse-ventilation");
const PERMIES_OPENER = s("Permies (comunidad de usuarios) — Auto vent openers in an unheated greenhouse", "https://permies.com/t/170227/leave-auto-vent-openers-unheated");
const PERMIES_MASS = s("Permies (comunidad de usuarios) — Does thermal mass in a hoop house work?", "https://permies.com/t/72385/Thermal-Mass-hoop-house-work");
const GARDENORG = s("Garden.org (comunidad de usuarios) — Hobby greenhouse heat in summer", "https://garden.org/thread/go/77687/");
const MUMSNET = s("Mumsnet (comunidad de usuarios) — Greenhouse regrets and tips", "https://www.mumsnet.com/talk/gardening/5181045-greenhouse-regrets-tips");
const MSE_WIND = s("MoneySavingExpert Forum (comunidad de usuarios) — Polycarbonate greenhouse demolished in wind", "https://forums.moneysavingexpert.com/discussion/5424499/poly-carbonate-green-house-demolished-in-wind/p2");

const ES: Body = {
  slug: "invernadero-en-casa-como-elegirlo-y-cultivar",
  title: "Invernadero en casa: cómo elegirlo, dónde ponerlo y cómo evitar que se cueza todo",
  seoTitle: "Invernadero en casa: tamaño, material, ventilación y cultivos | Selfree",
  meta: "Cómo elegir y usar un invernadero para producir comida todo el año: tamaño, vidrio, policarbonato o plástico, ventilación, calor sin gastar, plagas y errores más comunes.",
  excerpt: "Un invernadero alarga la temporada varios meses, pero el problema número uno no es el frío, sino el calor. Qué tamaño, qué material y cómo manejarlo según técnicos y propietarios con años de experiencia.",
  content: `Un invernadero te permite sembrar antes, cosechar más tarde y cultivar lo que al aire libre no madura en tu clima. Para una casa autosuficiente es la herramienta que más alarga la temporada del [huerto](/es/guias/huerto-de-autoconsumo-cuanto-plantar). Pero los propietarios con experiencia repiten lo mismo: **el primer problema no es el frío, es el calor**. Esta guía junta lo que recomiendan los servicios de extensión agraria y lo que cuentan quienes llevan años usando el suyo.

## 1. ¿Qué tamaño? Más grande de lo que crees

- Los técnicos de extensión recomiendan hacerlo **tan grande como permitan el terreno y el presupuesto**.
- Los propietarios coinciden: casi nadie dice «ojalá lo hubiera comprado más pequeño», y muchos lo llenan en la primera temporada. Si dudas entre dos tamaños, elige el mayor.
- Un invernadero pequeño tiene poco aire para mucha superficie: **la temperatura sube y baja muy deprisa**, y cuesta más mantenerlo estable que uno mediano.
- Deja sitio para un **pasillo cómodo**, una mesa de semilleros y estanterías: es donde de verdad se aprovecha el invernadero en primavera.

## 2. Dónde ponerlo

- **El máximo sol posible**, sobre todo en invierno, cuando el sol está más bajo. Lo que en verano no da sombra puede taparlo de noviembre a febrero.
- **Orientación**: muchas guías recomiendan poner el lado largo mirando al sol (al sur en el hemisferio norte). En latitudes muy altas, donde la luz escasea, se prefiere el eje este-oeste; más cerca del ecuador, el eje norte-sur reduce sombras.
- **Protegido del viento**, pero sin quitarle sol: un seto o una valla a cierta distancia, no un muro pegado.
- **Cerca de casa y del agua**: lo visitarás varias veces al día en verano para regar, abrir y cerrar.
- **Adosado o exento**: el adosado a una pared de la casa aprovecha su calor y es más barato de calentar, pero tiene menos luz y peor ventilación. El exento recibe más luz, pero pierde más calor por la noche.

## 3. Vidrio, policarbonato o plástico

| | Vidrio | Policarbonato alveolar | Plástico (túnel) |
|---|---|---|---|
| Luz | La mayor (en torno al 90 %) | Algo menos (70–85 %), pero difusa | Alta de nuevo, baja con los años |
| Aislamiento | Bajo en vidrio simple | El mejor de los tres | Bajo; mejor con doble capa |
| Duración | Décadas | Unos 10–25 años | Cambiar el plástico cada pocos años |
| Precio | El más caro | Intermedio | El más barato por m² |
| Ideal para | Clima suave, máxima luz | Clima frío, invierno | Mucha superficie con poco dinero |

- Una **doble capa de plástico** inflada reduce la pérdida de calor en invierno un 30–40 % frente al vidrio simple, a cambio de algo menos de luz.
- El **túnel de plástico** es la forma más barata de cubrir mucha superficie; los propietarios lo usan para cultivo de suelo y dejan el invernadero rígido para semilleros.
- El **policarbonato** rompe menos y aísla mejor, pero amarillea y se raya con los años.

## 4. Ventilación: la parte más importante

En cuanto sale el sol, un invernadero cerrado se calienta mucho más rápido de lo que esperan los principiantes. Las guías especializadas sitúan en torno a **40 °C** la caída de flores del tomate y en torno a **45 °C** las quemaduras en hojas.

- **Ventanas en el techo**: el aire más caliente se acumula arriba, por eso son más eficaces que las laterales. Lo ideal es combinar **entradas bajas y salidas altas** para que el aire circule solo.
- **Abridores automáticos de cera**: abren la ventana sin electricidad cuando sube la temperatura. Los usuarios recomiendan comprobar **a qué temperatura abren de verdad** (a veces no coincide con la escala), elegir uno con **fuerza suficiente** para el peso de la ventana y no moverlos cuando están helados.
- **Puerta y ventanas como refuerzo**: en días de mucho calor, el abridor no basta; deja la puerta abierta.
- **Ventilador**: como regla orientativa, la ventilación forzada debe poder renovar **entre 1 y 1,5 veces el volumen del invernadero por minuto**. Un ventilador pequeño interior, aunque no saque aire, mueve el aire y reduce los hongos.
- **Mallas antiinsectos** en las ventanas: frenan la entrada de pulgón y mosca blanca.

## 5. Sombra y humedad en verano

- **Sombrear** desde mediados de primavera hasta principios de otoño: malla de sombreo, pintura de cal o específica para invernaderos, o estores. Se va quitando poco a poco en otoño.
- **Mojar el suelo y los pasillos** en los días más calurosos (varias veces al día) baja la temperatura y sube la humedad.
- **Riega por la mañana**, para que el invernadero esté seco al anochecer: la humedad nocturna favorece la podredumbre gris. El [riego por goteo](/es/productos/riego-por-goteo) con programador resuelve los días que no estás.
- Señales de alarma: **hojas que se quedan lacias** al mediodía, bordes quemados o brotes tiernos secos.

## 6. Calor en invierno sin gastar de más

- **Masa térmica**: bidones de agua pintados de oscuro, normalmente en el lado de sombra, acumulan calor de día y lo sueltan de noche. Las guías dan cifras muy distintas; un punto de partida orientativo es **entre 80 y 250 litros de agua por cada m² de cristal orientado al sol**, más cuanto más frío sea el clima. Ocupan espacio de cultivo: tenlo en cuenta.
- Los usuarios que lo han probado coinciden en que la masa térmica **suaviza las heladas ligeras**, pero no sustituye a la calefacción en climas muy fríos.
- **Mantas térmicas** sobre los cultivos por la noche, o una segunda capa de plástico de burbujas por dentro en invierno.
- **Calefacción**: si la usas, que sea con salida de humos o eléctrica con termostato. **No uses estufas de gas o queroseno sin salida de humos**: dañan las plantas y son peligrosas.
- Alternativa práctica: **no calentar todo el invernadero**, solo una mesa de semilleros con manta calefactora.

## 7. Qué cultivar y cómo organizar el año

- **Primavera**: semilleros para todo el huerto, varias semanas antes de lo que permitiría el exterior.
- **Verano**: tomates, pimientos, berenjenas, pepinos y melones, que maduran antes y mejor bajo cubierta.
- **Otoño e invierno**: lechugas, espinacas, acelgas, rúcula y otras hojas que aguantan el frío. Sin calefacción no se cultiva más deprisa, pero se cosecha durante más meses.
- **Rota los cultivos** aunque sea difícil: tomate, pimiento y berenjena son de la misma familia y comparten enfermedades. Lo ideal es no repetirlos en el mismo sitio en unos 3 años; cualquier rotación es mejor que ninguna.
- **Cuida el suelo**: añade materia orgánica cada temporada. Los **bancales elevados** facilitan cambiar la tierra si se enferma, y los tomates injertados sobre patrones resistentes ayudan en suelos con problemas.

## 8. Plagas: prevenir es más fácil que curar

El calor y la falta de lluvia que favorecen a tus cultivos también favorecen a pulgón, mosca blanca, araña roja y trips.

- **Trampas adhesivas amarillas**, revisadas cada semana: te avisan pronto de la mosca blanca y el pulgón alado.
- **Revisa el envés de las hojas** con una lupa: la araña roja y el pulgón son diminutos y se agrupan.
- **No te pases con el abono nitrogenado**: el crecimiento blando atrae plagas.
- **Limpieza entre temporadas**: retira restos, limpia mesas y cristales.
- **Fauna auxiliar**: avispas parasitoides (*Encarsia formosa*) contra la mosca blanca y ácaros depredadores contra araña roja y trips funcionan muy bien en espacios cerrados, siempre que no uses insecticidas que los maten.

## 9. Viento y tormentas

- La mayoría de los invernaderos que se rompen lo hacen porque **el viento entra por una puerta o ventana abierta** y empuja desde dentro. **Cierra todo antes de una tormenta**.
- **Anclaje profundo** de la base y **refuerzos en diagonal** en la estructura.
- En policarbonato, los propietarios refuerzan las placas con **alambre por fuera** o cinta y silicona para que no salten de sus clips.
- Revisa tornillos y anclajes después de cada temporal.

## Errores más comunes

- Comprar un invernadero **demasiado pequeño**.
- Pensar en el frío y **olvidarse del calor**: pocas ventanas, sin sombreo y sin abridores automáticos.
- **Regar por la tarde** y llenar el invernadero de hongos.
- Ponerlo donde **la sombra de invierno** lo tapa.
- Repetir **tomates en el mismo suelo** año tras año.
- Dejar **la puerta abierta en una tormenta**.

Para saber cuánta superficie de cultivo necesita tu familia, consulta la guía del [huerto de autoconsumo](/es/guias/huerto-de-autoconsumo-cuanto-plantar). Para regar con agua propia, la de [recogida de agua de lluvia](/es/guias/recogida-agua-de-lluvia-cuanta-puedes-captar): el tejado del invernadero también capta agua.`,
};

const EN: Body = {
  slug: "home-greenhouse-how-to-choose-and-grow",
  title: "A greenhouse at home: how to choose it, where to put it and how to stop everything cooking",
  seoTitle: "Home greenhouse: size, glazing, ventilation and crops | Selfree",
  meta: "How to choose and use a greenhouse to grow food all year: size, glass, polycarbonate or polythene, ventilation, low-cost winter heat, pests and the most common mistakes.",
  excerpt: "A greenhouse adds months to the growing season, but problem number one isn't the cold, it's the heat. What size, which glazing and how to run it, according to extension specialists and long-time owners.",
  content: `A greenhouse lets you sow earlier, harvest later and grow crops that won't ripen outdoors in your climate. For a self-sufficient home it's the tool that stretches the [vegetable garden](/en/guides/home-vegetable-garden-how-much-to-plant) season the most. But experienced owners all say the same thing: **the first problem isn't the cold, it's the heat**. This guide brings together what agricultural extension services recommend and what people who have used theirs for years report.

## 1. What size? Bigger than you think

- Extension specialists advise making it **as large as your site and budget allow**.
- Owners agree: hardly anyone says "I wish I'd bought a smaller one", and many fill it in the first season. If you're torn between two sizes, choose the larger.
- A small greenhouse has little air for a lot of surface: **temperature rises and falls very fast**, and it's harder to keep stable than a medium one.
- Leave room for a **comfortable path**, a seedling bench and shelves: that's where the greenhouse really earns its keep in spring.

## 2. Where to put it

- **As much sun as possible**, especially in winter, when the sun is lowest. Something that casts no shade in summer can block it from November to February.
- **Orientation**: many guides recommend the long side facing the sun (south in the northern hemisphere). At high latitudes, where light is scarce, an east-west axis is preferred; nearer the equator, a north-south axis reduces shadows.
- **Sheltered from wind** without losing sun: a hedge or fence some distance away, not a wall right next to it.
- **Close to the house and to water**: in summer you'll visit several times a day to water, open and close.
- **Lean-to or freestanding**: a lean-to against a house wall uses its warmth and is cheaper to heat, but gets less light and ventilates worse. A freestanding one gets more light but loses more heat at night.

## 3. Glass, polycarbonate or polythene

| | Glass | Twin-wall polycarbonate | Polythene (tunnel) |
|---|---|---|---|
| Light | The most (around 90%) | A bit less (70–85%), but diffused | High when new, drops with age |
| Insulation | Low with single glazing | The best of the three | Low; better with a double layer |
| Lifespan | Decades | About 10–25 years | Replace the film every few years |
| Price | The most expensive | Mid-range | The cheapest per m² |
| Best for | Mild climates, maximum light | Cold climates, winter | Lots of space on a small budget |

- An inflated **double layer of polythene** cuts winter heat loss by 30–40% compared with single glass, at the cost of some light.
- A **polytunnel** is the cheapest way to cover a large area; owners use it for in-ground crops and keep the rigid greenhouse for seedlings.
- **Polycarbonate** breaks less and insulates better, but yellows and scratches over the years.

## 4. Ventilation: the most important part

As soon as the sun comes out, a closed greenhouse heats up far faster than beginners expect. Specialist guides put tomato flower drop at around **40 °C** and leaf scorch at around **45 °C**.

- **Roof vents**: the hottest air collects at the top, so they work better than side vents. Ideally combine **low inlets and high outlets** so air moves on its own.
- **Wax-cylinder automatic openers**: they open the vent without electricity as the temperature rises. Users advise checking **what temperature they really open at** (it doesn't always match the scale), choosing one **strong enough** for the vent's weight, and not moving them while frozen.
- **Door and vents as backup**: on very hot days the opener isn't enough; leave the door open.
- **Fans**: as a rule of thumb, forced ventilation should be able to replace **1 to 1.5 times the greenhouse's air volume per minute**. A small fan inside, even one that doesn't exhaust air, keeps air moving and reduces fungal disease.
- **Insect mesh** on the vents slows the entry of aphids and whitefly.

## 5. Shade and humidity in summer

- **Shade** from mid-spring to early autumn: shade netting, shading paint or blinds. Remove it gradually in autumn.
- **Wetting the floor and paths** on the hottest days (several times a day) lowers the temperature and raises humidity.
- **Water in the morning**, so the greenhouse is dry by nightfall: damp nights encourage grey mould. [Drip irrigation](/en/products/riego-por-goteo) on a timer covers the days you're away.
- Warning signs: **leaves wilting** at midday, scorched edges or dried-out tender shoots.

## 6. Winter warmth without overspending

- **Thermal mass**: water barrels painted dark, usually on the shady side, store heat during the day and release it at night. Guides give very different figures; a rough starting point is **80 to 250 litres of water per m² of sun-facing glazing**, more in colder climates. They take up growing space: plan for it.
- Users who have tried it agree that thermal mass **softens light frosts** but doesn't replace heating in very cold climates.
- **Fleece** over crops at night, or a second layer of bubble insulation inside in winter.
- **Heating**: if you use it, choose a flued or thermostatic electric heater. **Don't use unvented gas or paraffin heaters**: they damage plants and are dangerous.
- A practical alternative: **don't heat the whole greenhouse**, just a seedling bench with a heat mat.

## 7. What to grow and how to plan the year

- **Spring**: seedlings for the whole garden, several weeks earlier than outdoors would allow.
- **Summer**: tomatoes, peppers, aubergines, cucumbers and melons, which ripen earlier and better under cover.
- **Autumn and winter**: lettuce, spinach, chard, rocket and other cold-tolerant greens. Without heating they don't grow faster, but you harvest for more months.
- **Rotate crops** even though it's hard: tomato, pepper and aubergine are the same family and share diseases. Ideally don't repeat them in the same spot for about 3 years; any rotation is better than none.
- **Look after the soil**: add organic matter every season. **Raised beds** make it easier to replace soil that gets diseased, and tomatoes grafted onto resistant rootstocks help in problem soils.

## 8. Pests: prevention is easier than cure

The warmth and lack of rain that suit your crops also suit aphids, whitefly, spider mites and thrips.

- **Yellow sticky traps**, checked weekly, give early warning of whitefly and winged aphids.
- **Check the undersides of leaves** with a hand lens: spider mites and aphids are tiny and cluster together.
- **Go easy on nitrogen**: soft growth attracts pests.
- **Clean between seasons**: remove debris, clean benches and glazing.
- **Beneficial insects**: parasitic wasps (*Encarsia formosa*) against whitefly and predatory mites against spider mites and thrips work very well in enclosed spaces, as long as you don't use insecticides that kill them.

## 9. Wind and storms

- Most greenhouses that break do so because **wind gets in through an open door or vent** and pushes from the inside. **Close everything before a storm**.
- **Deep anchoring** of the base and **diagonal bracing** in the frame.
- With polycarbonate, owners reinforce the panels with **wire on the outside** or tape and silicone so they don't pop out of their clips.
- Check bolts and anchors after every storm.

## Most common mistakes

- Buying a greenhouse that's **too small**.
- Thinking about the cold and **forgetting the heat**: too few vents, no shading and no automatic openers.
- **Watering in the evening** and filling the greenhouse with mould.
- Putting it where **winter shade** covers it.
- Growing **tomatoes in the same soil** year after year.
- Leaving **the door open in a storm**.

To work out how much growing space your family needs, see the [home vegetable garden](/en/guides/home-vegetable-garden-how-much-to-plant) guide. To water with your own supply, see [rainwater harvesting](/en/guides/rainwater-harvesting-how-much-can-you-collect): the greenhouse roof collects water too.`,
};

export const GREENHOUSE_DE: Body = {
  slug: "gewaechshaus-im-garten-auswahl-und-anbau",
  title: "Ein Gewächshaus im Garten: wie du es auswählst, wo es hinkommt und wie du verhinderst, dass alles verbrennt",
  seoTitle: "Gewächshaus im Garten: Größe, Material, Lüftung und Kulturen | Selfree",
  meta: "So wählst und nutzt du ein Gewächshaus, um das ganze Jahr Gemüse zu ernten: Größe, Glas, Polycarbonat oder Folie, Lüftung, günstige Winterwärme, Schädlinge und häufige Fehler.",
  excerpt: "Ein Gewächshaus verlängert die Saison um Monate, doch das größte Problem ist nicht die Kälte, sondern die Hitze. Welche Größe, welches Material und wie man es führt – nach Fachberatern und langjährigen Besitzern.",
  content: `Mit einem Gewächshaus säst du früher, erntest später und ziehst Kulturen, die draußen in deinem Klima nicht reif werden. Für einen selbstversorgenden Haushalt verlängert es die Saison des [Gemüsegartens](/de/ratgeber/gemuesegarten-selbstversorgung-wie-viel-anbauen) am stärksten. Erfahrene Besitzer sagen aber alle dasselbe: **Das erste Problem ist nicht die Kälte, sondern die Hitze.** Dieser Leitfaden bündelt, was landwirtschaftliche Beratungsdienste empfehlen und was Menschen berichten, die ihr Gewächshaus seit Jahren nutzen.

## 1. Welche Größe? Größer, als du denkst

- Fachberater empfehlen, es **so groß zu bauen, wie Grundstück und Budget es erlauben**.
- Besitzer sind sich einig: Kaum jemand sagt „Hätte ich nur ein kleineres gekauft“, und viele füllen es schon in der ersten Saison. Wenn du zwischen zwei Größen schwankst, nimm die größere.
- Ein kleines Gewächshaus hat wenig Luft für viel Fläche: **Die Temperatur steigt und fällt sehr schnell**, und es lässt sich schwerer stabil halten als ein mittelgroßes.
- Plane Platz für einen **bequemen Gang**, einen Anzuchttisch und Regale: Genau dort zahlt sich das Gewächshaus im Frühjahr aus.

## 2. Wohin damit?

- **So viel Sonne wie möglich**, vor allem im Winter, wenn die Sonne am tiefsten steht. Was im Sommer keinen Schatten wirft, kann es von November bis Februar verdecken.
- **Ausrichtung**: Viele Leitfäden empfehlen, die lange Seite zur Sonne zu drehen (auf der Nordhalbkugel nach Süden). In hohen Breiten, wo Licht knapp ist, wird eine Ost-West-Achse bevorzugt; näher am Äquator verringert eine Nord-Süd-Achse den Schatten.
- **Windgeschützt**, ohne Sonne zu verlieren: eine Hecke oder ein Zaun in etwas Abstand, keine Mauer direkt daneben.
- **Nah am Haus und am Wasser**: Im Sommer schaust du mehrmals am Tag zum Gießen, Öffnen und Schließen vorbei.
- **Anlehn- oder freistehendes Haus**: Ein Anlehngewächshaus an der Hauswand nutzt deren Wärme und ist billiger zu heizen, bekommt aber weniger Licht und lüftet schlechter. Ein freistehendes bekommt mehr Licht, verliert nachts aber mehr Wärme.

## 3. Glas, Polycarbonat oder Folie

| | Glas | Stegplatten aus Polycarbonat | Folie (Folientunnel) |
|---|---|---|---|
| Licht | Am meisten (rund 90 %) | Etwas weniger (70–85 %), aber gestreut | Neu hoch, nimmt mit dem Alter ab |
| Dämmung | Gering bei Einfachglas | Die beste der drei | Gering; besser doppellagig |
| Haltbarkeit | Jahrzehnte | Etwa 10–25 Jahre | Folie alle paar Jahre erneuern |
| Preis | Am teuersten | Mittel | Am günstigsten pro m² |
| Ideal für | Mildes Klima, maximales Licht | Kaltes Klima, Winter | Viel Fläche mit wenig Geld |

- Eine aufgeblasene **doppelte Folienlage** verringert den Wärmeverlust im Winter um 30–40 % gegenüber Einfachglas, kostet aber etwas Licht.
- Der **Folientunnel** ist die billigste Art, viel Fläche zu überdachen; Besitzer nutzen ihn für Bodenkulturen und das feste Gewächshaus für die Anzucht.
- **Polycarbonat** bricht seltener und dämmt besser, vergilbt und verkratzt aber mit den Jahren.

## 4. Lüftung: der wichtigste Teil

Sobald die Sonne herauskommt, heizt sich ein geschlossenes Gewächshaus viel schneller auf, als Anfänger erwarten. Fachratgeber nennen rund **40 °C** für den Blütenabwurf bei Tomaten und rund **45 °C** für Blattverbrennungen.

- **Dachfenster**: Die heißeste Luft sammelt sich oben, daher wirken sie besser als Seitenfenster. Ideal sind **tiefe Zuluft- und hohe Abluftöffnungen**, damit die Luft von selbst zirkuliert.
- **Automatische Fensteröffner mit Wachszylinder**: Sie öffnen das Fenster ohne Strom, wenn es warm wird. Nutzer raten, zu prüfen, **bei welcher Temperatur sie wirklich öffnen** (das stimmt nicht immer mit der Skala überein), einen **ausreichend starken** Öffner für das Fenstergewicht zu wählen und ihn in gefrorenem Zustand nicht zu bewegen.
- **Tür und Fenster als Reserve**: An sehr heißen Tagen reicht der Öffner nicht; lass die Tür offen.
- **Ventilator**: Als Faustregel sollte eine Zwangslüftung **das 1- bis 1,5-Fache des Luftvolumens pro Minute** austauschen können. Ein kleiner Umluftventilator, auch ohne Abluft, hält die Luft in Bewegung und verringert Pilzkrankheiten.
- **Insektenschutznetze** an den Fenstern bremsen Blattläuse und Weiße Fliege.

## 5. Schatten und Feuchtigkeit im Sommer

- **Schattieren** von Mitte Frühling bis Anfang Herbst: Schattiernetz, Schattierfarbe oder Rollos. Im Herbst schrittweise entfernen.
- **Boden und Wege befeuchten** an den heißesten Tagen (mehrmals am Tag) senkt die Temperatur und erhöht die Luftfeuchtigkeit.
- **Morgens gießen**, damit das Gewächshaus bei Einbruch der Nacht trocken ist: Feuchte Nächte fördern Grauschimmel. Eine [Tropfbewässerung](/de/produkte/riego-por-goteo) mit Zeitschaltuhr überbrückt die Tage, an denen du nicht da bist.
- Warnzeichen: **Blätter, die mittags schlapp hängen**, verbrannte Ränder oder vertrocknete junge Triebe.

## 6. Wärme im Winter, ohne viel auszugeben

- **Speichermasse**: Dunkel gestrichene Wasserfässer, meist auf der Schattenseite, speichern tagsüber Wärme und geben sie nachts ab. Die Angaben gehen weit auseinander; ein grober Ausgangswert sind **80 bis 250 Liter Wasser pro m² sonnenseitiger Verglasung**, mehr in kälterem Klima. Sie kosten Anbaufläche – plane das ein.
- Nutzer, die es ausprobiert haben, sind sich einig: Speichermasse **mildert leichte Fröste**, ersetzt aber in sehr kaltem Klima keine Heizung.
- **Vlies** nachts über die Kulturen oder im Winter eine zweite Lage Luftpolsterfolie innen.
- **Heizung**: Wenn, dann mit Abgasführung oder elektrisch mit Thermostat. **Keine Gas- oder Petroleumöfen ohne Abzug**: Sie schaden den Pflanzen und sind gefährlich.
- Praktische Alternative: **nicht das ganze Gewächshaus heizen**, sondern nur einen Anzuchttisch mit Heizmatte.

## 7. Was anbauen und wie das Jahr planen

- **Frühling**: Jungpflanzen für den ganzen Garten, mehrere Wochen früher als draußen möglich.
- **Sommer**: Tomaten, Paprika, Auberginen, Gurken und Melonen, die unter Dach früher und besser reifen.
- **Herbst und Winter**: Salat, Spinat, Mangold, Rucola und andere kältetolerante Blattgemüse. Ohne Heizung wachsen sie nicht schneller, aber du erntest mehr Monate lang.
- **Fruchtfolge einhalten**, auch wenn es schwer ist: Tomate, Paprika und Aubergine gehören zur selben Familie und teilen Krankheiten. Ideal ist, sie etwa 3 Jahre nicht an derselben Stelle zu wiederholen; jede Fruchtfolge ist besser als keine.
- **Den Boden pflegen**: jede Saison organisches Material zugeben. **Hochbeete** erleichtern den Austausch kranker Erde, und auf resistente Unterlagen veredelte Tomaten helfen bei Problemböden.

## 8. Schädlinge: Vorbeugen ist leichter als Heilen

Wärme und fehlender Regen, die deinen Kulturen guttun, gefallen auch Blattläusen, Weißer Fliege, Spinnmilben und Thripsen.

- **Gelbtafeln**, wöchentlich kontrolliert, warnen früh vor Weißer Fliege und geflügelten Blattläusen.
- **Blattunterseiten mit der Lupe prüfen**: Spinnmilben und Blattläuse sind winzig und sitzen in Gruppen.
- **Sparsam mit Stickstoff**: Weiches Wachstum lockt Schädlinge an.
- **Zwischen den Saisons putzen**: Reste entfernen, Tische und Scheiben reinigen.
- **Nützlinge**: Schlupfwespen (*Encarsia formosa*) gegen die Weiße Fliege und Raubmilben gegen Spinnmilben und Thripse wirken in geschlossenen Räumen sehr gut – solange du keine Insektizide verwendest, die sie töten.

## 9. Wind und Sturm

- Die meisten Gewächshäuser gehen kaputt, weil **der Wind durch eine offene Tür oder ein Fenster eindringt** und von innen drückt. **Vor einem Sturm alles schließen.**
- **Tiefe Verankerung** des Fundaments und **Diagonalstreben** im Rahmen.
- Bei Polycarbonat sichern Besitzer die Platten mit **Draht von außen** oder Klebeband und Silikon, damit sie nicht aus den Klammern springen.
- Schrauben und Anker nach jedem Sturm prüfen.

## Häufigste Fehler

- Ein **zu kleines** Gewächshaus kaufen.
- An die Kälte denken und **die Hitze vergessen**: zu wenige Fenster, keine Schattierung, keine automatischen Öffner.
- **Abends gießen** und das Gewächshaus mit Schimmel füllen.
- Es dort aufstellen, wo **Winterschatten** es verdeckt.
- **Tomaten Jahr für Jahr im selben Boden** ziehen.
- **Die Tür bei Sturm offen lassen.**

Wie viel Anbaufläche deine Familie braucht, steht im Leitfaden zum [Gemüsegarten](/de/ratgeber/gemuesegarten-selbstversorgung-wie-viel-anbauen). Wer mit eigenem Wasser gießen will, findet Hilfe beim [Regenwassersammeln](/de/ratgeber/regenwasser-sammeln-wie-viel): Auch das Gewächshausdach fängt Wasser auf.`,
};

export const GREENHOUSE_FR: Body = {
  slug: "serre-au-jardin-choisir-et-cultiver",
  title: "Une serre au jardin : comment la choisir, où la placer et comment éviter que tout cuise",
  seoTitle: "Serre au jardin : taille, matériau, aération et cultures | Selfree",
  meta: "Choisir et utiliser une serre pour produire toute l’année : taille, verre, polycarbonate ou bâche, aération, chaleur d’hiver économique, ravageurs et erreurs les plus fréquentes.",
  excerpt: "Une serre allonge la saison de plusieurs mois, mais le problème numéro un n’est pas le froid, c’est la chaleur. Quelle taille, quel matériau et comment la conduire, selon des conseillers agricoles et des propriétaires expérimentés.",
  content: `Une serre permet de semer plus tôt, de récolter plus tard et de cultiver ce qui ne mûrit pas en plein air sous votre climat. Pour une maison autonome, c’est l’outil qui allonge le plus la saison du [potager](/fr/guides/potager-autosuffisant-combien-planter). Mais les propriétaires expérimentés le répètent : **le premier problème n’est pas le froid, c’est la chaleur**. Ce guide rassemble les recommandations des services de vulgarisation agricole et l’expérience de ceux qui utilisent leur serre depuis des années.

## 1. Quelle taille ? Plus grande que vous ne le pensez

- Les conseillers recommandent de la faire **aussi grande que le terrain et le budget le permettent**.
- Les propriétaires sont unanimes : presque personne ne dit « j’aurais dû la prendre plus petite », et beaucoup la remplissent dès la première saison. Entre deux tailles, choisissez la plus grande.
- Une petite serre a peu d’air pour beaucoup de surface : **la température monte et descend très vite**, et elle est plus difficile à stabiliser qu’une serre moyenne.
- Prévoyez une **allée confortable**, une table de semis et des étagères : c’est là que la serre rend vraiment service au printemps.

## 2. Où l’installer

- **Le plus de soleil possible**, surtout en hiver, quand le soleil est le plus bas. Ce qui ne fait pas d’ombre en été peut la masquer de novembre à février.
- **Orientation** : de nombreux guides conseillent de tourner le grand côté vers le soleil (au sud dans l’hémisphère nord). Aux hautes latitudes, où la lumière manque, on préfère un axe est-ouest ; plus près de l’équateur, un axe nord-sud réduit les ombres.
- **À l’abri du vent** sans perdre de soleil : une haie ou une clôture à une certaine distance, pas un mur collé.
- **Près de la maison et de l’eau** : en été, vous y passerez plusieurs fois par jour pour arroser, ouvrir et fermer.
- **Adossée ou indépendante** : une serre adossée à un mur de la maison profite de sa chaleur et coûte moins à chauffer, mais reçoit moins de lumière et s’aère moins bien. Une serre indépendante reçoit plus de lumière mais perd plus de chaleur la nuit.

## 3. Verre, polycarbonate ou bâche

| | Verre | Polycarbonate alvéolaire | Bâche (tunnel) |
|---|---|---|---|
| Lumière | La meilleure (environ 90 %) | Un peu moins (70–85 %), mais diffuse | Élevée neuve, baisse avec l’âge |
| Isolation | Faible en simple vitrage | La meilleure des trois | Faible ; meilleure en double paroi |
| Durée de vie | Des décennies | Environ 10–25 ans | Changer la bâche tous les quelques ans |
| Prix | Le plus cher | Intermédiaire | Le moins cher au m² |
| Idéal pour | Climat doux, lumière maximale | Climat froid, hiver | Beaucoup de surface à petit budget |

- Une **double bâche gonflée** réduit les pertes de chaleur en hiver de 30 à 40 % par rapport au simple vitrage, au prix d’un peu de lumière.
- Le **tunnel** est la façon la moins chère de couvrir une grande surface ; les propriétaires l’utilisent pour les cultures en pleine terre et gardent la serre rigide pour les semis.
- Le **polycarbonate** casse moins et isole mieux, mais jaunit et se raye avec les années.

## 4. L’aération : le point le plus important

Dès que le soleil sort, une serre fermée chauffe bien plus vite que ne l’imaginent les débutants. Les guides spécialisés situent vers **40 °C** la chute des fleurs de tomate et vers **45 °C** les brûlures des feuilles.

- **Lucarnes de toit** : l’air le plus chaud s’accumule en haut, elles sont donc plus efficaces que les ouvertures latérales. L’idéal : **entrées d’air basses et sorties hautes** pour que l’air circule seul.
- **Ouvre-lucarnes automatiques à vérin de cire** : ils ouvrent sans électricité quand la température monte. Les utilisateurs conseillent de vérifier **à quelle température ils s’ouvrent vraiment** (cela ne correspond pas toujours à la graduation), d’en choisir un **assez puissant** pour le poids de la lucarne et de ne pas les manipuler quand ils sont gelés.
- **Porte et ouvertures en renfort** : par fortes chaleurs, l’ouvre-lucarne ne suffit pas ; laissez la porte ouverte.
- **Ventilateur** : en règle générale, une ventilation forcée doit pouvoir renouveler **1 à 1,5 fois le volume d’air de la serre par minute**. Un petit ventilateur intérieur, même sans extraction, brasse l’air et limite les maladies.
- **Filets anti-insectes** sur les ouvertures : ils freinent pucerons et aleurodes.

## 5. Ombre et humidité en été

- **Ombrer** du milieu du printemps au début de l’automne : filet d’ombrage, blanc d’ombrage ou stores. À retirer progressivement à l’automne.
- **Mouiller le sol et les allées** les jours les plus chauds (plusieurs fois par jour) fait baisser la température et monter l’humidité.
- **Arroser le matin**, pour que la serre soit sèche à la tombée de la nuit : l’humidité nocturne favorise la pourriture grise. Un [goutte-à-goutte](/fr/produits/riego-por-goteo) avec programmateur règle les jours d’absence.
- Signaux d’alerte : **feuilles qui flétrissent** à midi, bords brûlés ou jeunes pousses desséchées.

## 6. De la chaleur en hiver sans trop dépenser

- **Masse thermique** : des fûts d’eau peints en sombre, en général du côté ombragé, stockent la chaleur le jour et la restituent la nuit. Les chiffres varient beaucoup ; un point de départ indicatif est **de 80 à 250 litres d’eau par m² de vitrage exposé au soleil**, davantage sous climat froid. Ils prennent de la place de culture : prévoyez-le.
- Les utilisateurs qui l’ont testée s’accordent : la masse thermique **atténue les gelées légères** mais ne remplace pas le chauffage sous climat très froid.
- **Voile d’hivernage** sur les cultures la nuit, ou un second film à bulles à l’intérieur en hiver.
- **Chauffage** : si vous en utilisez, choisissez un appareil avec évacuation des fumées ou électrique avec thermostat. **Pas de chauffage au gaz ou au pétrole sans évacuation** : il abîme les plantes et il est dangereux.
- Alternative pratique : **ne pas chauffer toute la serre**, seulement une table de semis avec un tapis chauffant.

## 7. Que cultiver et comment organiser l’année

- **Printemps** : les plants de tout le potager, plusieurs semaines plus tôt qu’en extérieur.
- **Été** : tomates, poivrons, aubergines, concombres et melons, qui mûrissent plus tôt et mieux sous abri.
- **Automne et hiver** : laitues, épinards, blettes, roquette et autres feuilles résistantes au froid. Sans chauffage, elles ne poussent pas plus vite, mais on récolte plus longtemps.
- **Faire une rotation** même si c’est difficile : tomate, poivron et aubergine sont de la même famille et partagent leurs maladies. L’idéal est de ne pas les remettre au même endroit pendant environ 3 ans ; toute rotation vaut mieux qu’aucune.
- **Soigner le sol** : apporter de la matière organique à chaque saison. Les **bacs surélevés** facilitent le remplacement d’une terre malade, et les tomates greffées sur porte-greffes résistants aident dans les sols à problèmes.

## 8. Ravageurs : prévenir est plus simple que guérir

La chaleur et l’absence de pluie qui profitent à vos cultures profitent aussi aux pucerons, aleurodes, acariens et thrips.

- **Pièges jaunes englués**, contrôlés chaque semaine : ils signalent tôt aleurodes et pucerons ailés.
- **Inspecter le revers des feuilles** à la loupe : acariens et pucerons sont minuscules et se regroupent.
- **Ne pas forcer sur l’azote** : une croissance tendre attire les ravageurs.
- **Nettoyer entre les saisons** : retirer les débris, laver tables et parois.
- **Auxiliaires** : micro-guêpes parasitoïdes (*Encarsia formosa*) contre l’aleurode et acariens prédateurs contre acariens et thrips fonctionnent très bien en espace clos, tant que vous n’utilisez pas d’insecticides qui les tuent.

## 9. Vent et tempêtes

- La plupart des serres qui cèdent le font parce que **le vent entre par une porte ou une lucarne ouverte** et pousse de l’intérieur. **Fermez tout avant une tempête.**
- **Ancrage profond** de la base et **contreventements en diagonale** dans la structure.
- Avec le polycarbonate, les propriétaires renforcent les plaques avec du **fil de fer à l’extérieur** ou du ruban et du silicone pour qu’elles ne sautent pas de leurs clips.
- Vérifiez vis et ancrages après chaque tempête.

## Erreurs les plus fréquentes

- Acheter une serre **trop petite**.
- Penser au froid et **oublier la chaleur** : trop peu d’ouvertures, pas d’ombrage, pas d’ouvre-lucarnes automatiques.
- **Arroser le soir** et remplir la serre de moisissures.
- L’installer là où **l’ombre d’hiver** la recouvre.
- Cultiver **des tomates dans la même terre** année après année.
- Laisser **la porte ouverte pendant une tempête**.

Pour savoir quelle surface de culture il faut à votre famille, voir le guide du [potager autosuffisant](/fr/guides/potager-autosuffisant-combien-planter). Pour arroser avec votre propre eau, voir [récupérer l’eau de pluie](/fr/guides/recuperer-eau-de-pluie-combien) : le toit de la serre capte aussi de l’eau.`,
};

export const GREENHOUSE_ARTICLE: A = {
  key: "greenhouse",
  category: "gardening",
  related: ["invernadero", "riego-por-goteo", "semillas-de-huerto", "herramientas-de-huerto"],
  sources: [CLEMSON, UGA_HOBBY, OKSTATE, UTK, WSU_STRUCT, ALABAMA_ENV, UGA_PSG, MEN_MASS, RHS_VENT, MISSOURI_IPM, UCONN_IPM, ALMANAC_ROT, UMASS_TOM, GROWVEG_WIND, CHARLEYS, GH_STORES, JOEGARDENER, PERMIES_VENT, PERMIES_OPENER, PERMIES_MASS, GARDENORG, MUMSNET, MSE_WIND],
  es: ES,
  en: EN,
};
