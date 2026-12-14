/**
 * Guías fundamentales (huerto, gallinas, agua de pozo, conservación y calefacción).
 * Basadas en servicios de extensión agraria, organismos públicos y experiencias de usuarios.
 * Las cifras son orientativas y se atribuyen a su fuente; las experiencias de usuarios se indican como tales.
 */
import type { A } from "./articles";

const s = (title: string, url: string) => ({ title, url });

// Huerto
const ALMANAC_FAMILY = s("The Old Farmer's Almanac — Growing enough food to feed a family", "https://gardenplanner.almanac.com/guides/growing-enough-food-to-feed-a-family/");
const ALMANAC_PLAN = s("The Old Farmer's Almanac — Vegetable garden plan for a family of four", "https://www.almanac.com/vegetable-garden-plan-family-four");
const MEN_SIZE = s("Mother Earth News — What size garden to feed a family?", "https://www.motherearthnews.com/organic-gardening/vegetables/what-size-garden-feed-family-zm0z26fmzols/");
const PERMIES_MISTAKE = s("Permies (comunidad de usuarios) — Biggest mistake as a gardener", "https://permies.com/t/377233/biggest-mistake-gardener");
const PERMIES_LESSONS = s("Permies (comunidad de usuarios) — Lessons learned this year", "https://permies.com/t/231923/Lessons-learned-year");
const INFOJARDIN_16 = s("Infojardín (comunidad de usuarios) — Planificación de mi nuevo huerto de 16-20 m²", "https://archivo.infojardin.com/posts/1998482");
const MADRID_HUERTO = s("Ayuntamiento de Madrid — Manual del huerto urbano ecológico", "https://madrid.es/UnidadesDescentralizadas/Educacion_Ambiental/ContenidosBasicos/Descriptivos/Huertos%20urbanos%20comunitarios/Manual_huerto_urbano_ecol%C3%B3gico/manual_huerto_urbano_ecologico.pdf");

// Gallinas
const VT_SPACE = s("Virginia Tech Extension — Space requirements for small-scale poultry", "https://pubs.ext.vt.edu/2902/2902-1092.html");
const OSU_COOP = s("Oregon State University Extension — Backyard chicken coop design (EC 1644)", "https://extension.oregonstate.edu/catalog/pub/ec-1644-backyard-chicken-coop-design");
const OSU_LAYING = s("Oregon State University Extension — Why did my chickens stop laying? (PNW 565)", "https://extension.oregonstate.edu/catalog/pnw-565-why-did-my-chickens-stop-laying");
const ARIZONA_LAYING = s("University of Arizona Extension — Nine common reasons your hens aren't laying", "https://extension.arizona.edu/publication/nine-common-reasons-your-hens-arent-laying");
const DUMMIES_FLOCK = s("Dummies — How to determine your flock size and space requirements", "https://www.dummies.com/article/home-auto-hobbies/hobby-farming/chickens/how-to-determine-your-flock-size-and-space-requirements-163005/");
const HALTON_MISTAKES = s("Town of Halton Hills — Urban hens: 10 common mistakes", "https://www.haltonhills.ca/en/residents/resources/Documents/Urban%20Hens/Urban%20Hens%20Infographics%2010%20mistakes.pdf");
const PSU_PULLETS = s("Penn State Extension — Management requirements for laying flocks", "https://extension.psu.edu/management-requirements-for-laying-flocks");
const TAMU_FLOCK = s("Texas A&M AgriLife Extension — The small laying flock", "https://agrilifeextension.tamu.edu/wp-content/uploads/2025/03/The-Small-Laying-Flock.pdf");
const USU_CHICKS = s("Utah State University Extension — Managing chickens from chicks to peak egg production", "https://extension.usu.edu/small-acreage-livestock/research/managing-chickens-from-chicks-to-peak-egg-production");
const MSU_BREEDS = s("Mississippi State University Extension — Chicken breeds for small flocks (P3036)", "https://extension.msstate.edu/sites/default/files/document/2026-02/P3036_web.pdf");
const ALMANAC_BREEDS = s("The Old Farmer's Almanac — Raising chickens 101: choosing chicken breeds", "https://www.almanac.com/raising-chickens-101-choosing-chicken-breeds");
const UKY_DUCKS = s("University of Kentucky — Raising ducks (ASC-198)", "https://publications.ca.uky.edu/sites/publications.ca.uky.edu/files/ASC198_0.pdf");
const EXT_DUCK_BREEDS = s("Extension Foundation — Selecting a duck breed for small or backyard flocks", "https://poultry.extension.org/articles/getting-started-with-small-and-backyard-poultry/selecting-a-duck-breed-for-small-or-backyard-poultry-flocks/");
const MEN_DUCK_BREEDS = s("Mother Earth News — Duck breeds", "https://www.motherearthnews.com/homesteading-and-livestock/raising-ducks-geese/duck-breeds-zm0z14fmzchr");
const CHELSEA_DUCKS = s("Chelsea Green — Are you team duck or team chicken?", "https://www.chelseagreen.com/2023/ducks-vs-chickens/");
const HOBBY_DUCKS = s("Hobby Farms — Chickens vs. ducks: are ducks the new chicken?", "https://www.hobbyfarms.com/chickens-vs-ducks-are-ducks-the-new-chicken/");
const PERMIES_DUCKS = s("Permies (comunidad de usuarios) — Chickens or ducks", "https://permies.com/t/158075/Chickens-Ducks");
const PERMIES_DUCKS2 = s("Permies (comunidad de usuarios) — Ducks or chickens for starting", "https://permies.com/t/53251/Ducks-Chickens-Starting");
const BYC_DUCKS = s("BackYard Chickens (comunidad de usuarios) — Ducks or chickens? Pros and cons", "https://www.backyardchickens.com/threads/ducks-or-chickens-pros-cons.605398/page-13");
const EXT_SPACE = s("Extension Foundation — Space allowances in housing for small and backyard poultry flocks", "https://poultry.extension.org/articles/getting-started-with-small-and-backyard-poultry/housing-for-small-and-backyard-poultry-flocks/space-allowances-in-housing-for-small-and-backyard-poultry-flocks/");
const CORNELL_DUCKS = s("Cornell Duck Research Laboratory — Duck housing and management", "https://www.vet.cornell.edu/index%2Ephp/animal-health-diagnostic-center/programs/duck-research-laboratory/duck-housing-and-management");
const RSPCA_DUCKS = s("RSPCA Australia — How should I care for my pet ducks?", "https://kb.rspca.org.au/knowledge-base/how-should-i-care-for-my-pet-ducks/");
const RVC_DUCKS = s("Royal Veterinary College — Duck care sheet", "https://rvc.ac.uk/Media/Default/Beaumont%20Sainsbury%20Animal%20Hospital/EXOTICS/Animal%20Care%20Factsheets/Duck%20caresheet%20Dec%202024%20vb.pdf");
const OPENSANCT_DUCKS = s("The Open Sanctuary Project — Ducks and other species", "https://opensanctuary.org/ducks-and-other-species/");
const METZER_SPACE = s("Metzer Farms — How much space should I have for my ducks?", "https://www.metzerfarms.com/blogs/How_Much_Space_Should_I_Have_For_My_Ducks.cfm?article=17");
const MEYER_NIACIN = s("Meyer Hatchery — Nutritional needs of ducks", "https://meyerhatchery.zendesk.com/hc/en-us/articles/4755865177997-Nutritional-Needs-of-Ducks");
const ENGORMIX_FEED = s("Engormix — Nutrición de gallinas ponedoras", "https://www.engormix.com/avicultura/nutricion-ponedoras/");

// Apicultura
const UGA_BEES = s("University of Georgia Extension — Beginner's guide to beekeeping", "https://fieldreport.caes.uga.edu/beginners-guide-to-beekeeping/");
const ACES_COLONY = s("Alabama Cooperative Extension — Establishing a honey bee colony", "https://www.aces.edu/blog/topics/bees-pollinators/establishing-a-honey-bee-colony/");
const UF_NUCS = s("UF/IFAS Extension — Starting new honey bee colonies: packages vs. nucs", "https://blogs.ifas.ufl.edu/osceolaco/2024/11/26/starting-new-honey-bee-colonies-packages-vs-nucs/");
const BEECULTURE_TWO = s("Bee Culture — 2 hives: why two?", "https://beeculture.com/?p=54816");
const MAAREC_STOCK = s("MAAREC (University of Delaware) — Selecting the right type of bee", "https://canr.udel.edu/maarec/selecting-the-right-type-of-bee/");
const NCSU_TYPES = s("NC State Extension — The different types of honey bees", "https://content.ces.ncsu.edu/the-different-types-of-honey-bees");
const MEN_HIVES = s("Mother Earth News — Top bar vs. Warré vs. Langstroth hives", "https://www.motherearthnews.com/homesteading-and-livestock/the-difference-between-top-bar-vs-warre-vs-langstroth-hives-zbcz1608/");
const HONEYBEESUITE_HIVE = s("Honey Bee Suite — The beginner hive: Langstroth or top bar?", "https://www.honeybeesuite.com/the-beginner-hive-langstroth-or-top-bar/");
const ALMANAC_HIVES = s("The Old Farmer's Almanac — Beekeeping 101: types of beehives", "https://www.almanac.com/news/beekeeping/beekeeping-101-types-of-beehives");
const MSU_ALCOHOL = s("Mississippi State University Extension — Sampling for varroa mites using alcohol wash", "https://extension.msstate.edu/publications/sampling-for-varroa-mites-using-alcohol-wash");
const UF_VARROA = s("UF/IFAS Extension — Varroa mite monitoring (IN1257)", "https://ask.ifas.ufl.edu/publication/IN1257");
const UMN_VARROA = s("University of Minnesota Bee Lab — Varroa mite testing and management", "https://beelab.umn.edu/node/786");
const MSU_SITE = s("Mississippi State University Extension — Beekeeping in Mississippi (P2937)", "https://www.accessibility.extension.msstate.edu/sites/default/files/publications/P2937_web.pdf");
const HONEYBEESUITE_MISTAKES = s("Honey Bee Suite — 17 costly beekeeping mistakes and how to avoid them", "https://www.honeybeesuite.com/17-costly-beekeeping-mistakes-and-how-to-avoid-them/");
const PSU_ES = s("Penn State Extension — Apicultura, ¿cómo empezar?", "https://extension.psu.edu/apicultura-como-empezar");
const PSU_BEES_ES = s("Penn State Extension — Manteniendo abejas melíferas", "https://extension.psu.edu/manteniendo-abejas-meliferas");
const ALLERGY_NETWORK = s("Allergy & Asthma Network — Beekeeping with a honeybee allergy", "https://allergyasthmanetwork.org/news/beekeeping-with-honeybee-allergy/");

// Agua de pozo
const CDC_WELL = s("CDC — Guidelines for testing well water", "https://www.cdc.gov/drinking-water/safety/guidelines-for-testing-well-water.html");
const EPA_WELL = s("EPA — Protect your home's water (private wells)", "https://www.epa.gov/privatewells/protect-your-homes-water");
const HC_TREAT = s("Health Canada — Well water and health: treat your well water", "https://www.canada.ca/en/health-canada/services/environment/drinking-water/well/treat.html");
const CSU_BACTERIA = s("Colorado State University Extension — Bacteria in water wells", "https://extension.colostate.edu/resource/bacteria-in-water-wells/");
const MAINE_ECOLI = s("Maine CDC — What are coliform bacteria?", "https://www.maine.gov/dhhs/ecoli");
const VT_COLIFORM = s("Vermont Department of Health — Coliform bacteria in drinking water", "https://healthvermont.gov/water/coliform-bacteria");
const UGA_DISINFECT = s("University of Georgia Extension — Water disinfection methods and devices", "https://fieldreport.caes.uga.edu/?p=62371");
const WHO_NITRATE = s("WHO — Nitrate and nitrite in drinking-water (chemical fact sheet)", "https://www.who.int/docs/default-source/wash-documents/wash-chemicals/nitrate-nitrite-chemical-fact-sheet.pdf");
const EXT_SETBACK = s("Extension Foundation — Setback distance from septic to drinking water well", "https://drinking-water.extension.org/setback-distance-from-septic-to-drinking-water-well");
const MSU_SETBACK = s("Mississippi State University Extension — Private water well setback distances", "https://extension.msstate.edu/publications/private-water-well-setback-distances");
const WHO = s("WHO — Guidelines for drinking-water quality", "https://www.who.int/publications/i/item/9789240045064");

// Conservación
const USDA_GUIDE = s("USDA / NCHFP — Complete Guide to Home Canning (2015)", "https://nchfp.uga.edu/papers/guide/INTRO_HomeCanrev0715.pdf");
const NCHFP_PUBS = s("National Center for Home Food Preservation — USDA publications", "https://nchfp.uga.edu/publications/usda-publications");
const CDC_CANNING = s("CDC — Home-canned foods and botulism", "https://cdc.gov/botulism/prevention/home-canned-foods.html");
const PSU_CANNING = s("Penn State Extension — Basics of home canning", "https://extension.psu.edu/basics-of-home-canning");
const MSU_PRESSURE = s("Michigan State University Extension — Pressure canning basics", "https://canr.msu.edu/resources/pressure_canning_basics");
const UMN_FERMENT = s("University of Minnesota Extension — Fermentation", "https://extension.umn.edu/preserve-your-own-food/fermentation");
const ILLINOIS_FERMENT = s("University of Illinois Extension — Fermentation: fill your pantry", "https://extension.illinois.edu/sites/default/files/fermentation_fill_your_pantry_final_2021.08.20_ls.pdf");
const ILLINOIS_PRESERVE = s("University of Illinois Extension — Food preservation", "https://extension.illinois.edu/food-preservation/food-preservation");

// Calefacción
const ESTAR_SEAL = s("ENERGY STAR — Seal and insulate", "https://www.energystar.gov/saveathome/seal_insulate");
const DOE_AIR = s("U.S. Department of Energy — Air sealing your home", "https://www.energy.gov/sites/default/files/2021-08/ES-Air%20Sealing_080421.pdf");
const PNNL_ATTIC = s("Building America Solution Center (PNNL) — Attic air sealing and insulation", "https://basc.pnnl.gov/home-improvement-expert/checklists/attic-air-sealing-and-insulation");
const EPA_MOISTURE = s("EPA Burn Wise — Medidor de humedad para leña", "https://www.epa.gov/system/files/documents/2021-10/spanishmoisturemeter_flyerjulyfinal.pdf");
const CTFC_LENA = s("Centre de Ciència i Tecnologia Forestal de Catalunya — Producción de leñas", "https://eforown.ctfc.cat/pdf/44b_2_Biomasa%20forestal%20-%20Produccion%20de%20lenas.pdf");
const WVU_FIREWOOD = s("West Virginia University Extension — Firewood", "https://extension.wvu.edu/community-business-safety/home-safety/firewood");
const MIZZOU_WOOD = s("University of Missouri Extension — Wood fuel for heating (G5450)", "https://extension.missouri.edu/publications/g5450");
const PSU_WOOD = s("Penn State Extension — Heating with wood: an introduction", "https://extension.psu.edu/heating-with-wood-an-introduction");
const GUIA_LENAS = s("Ayuntamiento de San Esteban del Valle — Guía de leñas para calefacción", "https://www.sanestebandelvalle.es/pdf/guia_lenas_calefaccion.pdf");

// Biomasa
const CORNELL_EQUIP = s("Cornell Cooperative Extension — Heating with wood: comparing combustion equipment", "https://albany.cce.cornell.edu/energy/heating-with-wood/comparing-combustion-equipment");
const CAT_WOOD = s("Centre for Alternative Technology — Wood-fired heating", "https://cat.org.uk/info-resources/free-information-service/energy/wood-fired-heating/");
const HB_BIOMASS = s("Homebuilding & Renovating — Biomass boilers: an expert guide", "https://www.homebuilding.co.uk/advice/biomass-boilers");
const GBA_BIOMASS = s("Green Building Advisor — Biomass boilers: taking wood hauling out of the user's hands", "https://www.greenbuildingadvisor.com/article/biomass-boilers-part-2-taking-wood-hauling-out-of-the-users-hands");
const BV_PELLET = s("Bob Vila — Pellet stove vs. wood stove", "https://bobvila.com/articles/pellet-stove-vs-wood-stove");
const CONS_HANDBOOK = s("The Conservation Handbooks — Wood as a fuel (rendimiento del monte bajo)", "https://conservationhandbooks.com/?p=424");
const OK_WOODLOT = s("Oklahoma Department of Agriculture, Forestry — Managing your woodlot for firewood", "https://ag.ok.gov/wp-content/uploads/2020/12/Forestry-landowner-assistance-Managing-Your-Woodlot-for-Firewood.pdf");
const ISU_FIREWOOD = s("Iowa State University Extension — Wood for fuel", "https://naturalresources.extension.iastate.edu/tags/firewood");
const NW_COPPICE = s("Northern Woodlands — Coppicing firewood", "https://northernwoodlands.org/articles/article/coppicing-firewood");
const EPA_BURN = s("EPA Burn Wise — Best wood-burning practices", "https://www.epa.gov/burnwise/best-wood-burning-practices");
const HEARTH_GASIFIER = s("Hearth.com (comunidad de usuarios) — Gasifier dilemma", "https://hearth.com/talk/threads/gasifier-dilemma.86533/page-2");
const HEARTH_COPPICE = s("Hearth.com (comunidad de usuarios) — Does anyone coppice trees for firewood?", "https://www.hearth.com/talk/threads/does-anyone-coppice-trees-for-firewood-anymore.74239/");
const PERMIES_WOODFUEL = s("Permies (comunidad de usuarios) — Sustainable planning of wood fuel consumption", "https://permies.com/t/69205/Sustainable-Planning-Wood-Fuel-Consumption");
const EARTH911_BIOGAS = s("Earth911 — Home biogas digesters turn waste into green energy", "https://earth911.com/eco-tech/home-biogas-digesters-turn-waste-into-green-energy/");
const SIMPLICITY_BIOGAS = s("Simplicity Collective — Home biogas review: independent assessment", "https://simplicitycollective.com/home-biogas-review-independent-assessment-from-australia");

export const FUNDAMENTAL_ARTICLES: A[] = [
  // ───────────────────────────── HUERTO ─────────────────────────────
  {
    key: "home-garden",
    category: "gardening",
    featured: true,
    related: ["semillas-de-huerto", "herramientas-de-huerto", "riego-por-goteo", "invernadero"],
    sources: [ALMANAC_FAMILY, ALMANAC_PLAN, MEN_SIZE, PERMIES_MISTAKE, PERMIES_LESSONS, INFOJARDIN_16, MADRID_HUERTO],
    es: {
      slug: "huerto-de-autoconsumo-cuanto-plantar",
      title: "Huerto de autoconsumo: cuánto plantar y cómo empezar sin frustrarte",
      seoTitle: "Huerto de autoconsumo: cuántos m² por persona y cómo empezar | Selfree",
      meta: "Cuánto huerto necesitas por persona, dónde ponerlo, qué plantar el primer año y los errores que más repiten los principiantes.",
      excerpt: "Entre 15 y 20 m² por persona dan verdura casi todo el año. Te contamos cómo dimensionarlo, qué plantar primero y los errores que más se repiten.",
      content: `El huerto es, junto con el agua, la base de casi cualquier proyecto autosuficiente. También es donde más gente abandona el primer año, casi siempre por empezar demasiado grande. Esta guía resume lo que recomiendan los manuales de horticultura y lo que cuentan los usuarios con varias temporadas a sus espaldas.

## 1. Cuánto huerto necesitas

Las cifras más citadas en las guías de horticultura familiar son:

| Objetivo | Superficie orientativa |
|---|---|
| Verdura fresca en primavera y verano para 4 personas | 28–46 m² (300–500 pies²) |
| Verdura casi todo el año | 14–19 m² por persona (150–200 pies²) |
| Toda la dieta de una persona vegetariana, incluidos cereales y legumbres | ~370 m² (4.000 pies²) |

Son referencias, no promesas: el rendimiento depende del clima, del suelo y de tu experiencia. Lo importante es la diferencia de escala: **la verdura es asequible en poco espacio; los alimentos básicos (patata, cereal, legumbre) multiplican la superficie y el trabajo**.

## 2. Empieza pequeño de verdad

El error que más se repite en las comunidades de horticultores es empezar con un huerto enorme que en julio se come la maleza. Un usuario lo resume así: con unas pocas plantas de cada cosa ya hay comida de sobra para una familia, y al año siguiente amplías.

- **Primer año: 10–20 m²**, en 2–4 bancales que puedas regar y desherbar en poco tiempo.
- Amplía cuando lo que tienes funcione sin esclavizarte.
- Lleva un **cuaderno**: qué sembraste, cuándo, cuánto cosechaste y qué falló. Es la herramienta más útil del segundo año.

## 3. Dónde ponerlo

- **Sol**: al menos 6–8 horas de sol directo en temporada. La falta de luz es una de las causas más comunes de fracaso.
- **Cerca de casa y del agua**: lo que está lejos se descuida. Si vas a regar con [agua de lluvia](/es/blog/recogida-agua-de-lluvia-cuanta-puedes-captar), coloca el depósito cerca.
- **Protección**: valla si hay conejos, corzos o tus propias gallinas.

## 4. El suelo se construye con paciencia

Quien empieza en un terreno pobre coincide en lo mismo: hay que hacer bancales y enmendar, enmendar y enmendar. Los primeros años rinden menos de lo que esperas.

- Aporta **compost** cada temporada y cubre el suelo con **acolchado** (paja, hojas, restos de siega) para conservar humedad y frenar la maleza.
- Evita el exceso de abono: puede quemar las raíces.
- **Rota los cultivos** por familias (solanáceas, cucurbitáceas, leguminosas, hojas y raíces) para no agotar el suelo ni acumular plagas.

## 5. Qué plantar el primer año

Empieza por lo que **más comes** y lo que es **caro o perecedero** en la tienda, con cultivos agradecidos:

- **Hojas y aromáticas**: lechuga, acelga, espinaca, perejil, albahaca.
- **Verano**: tomate, calabacín, judía verde, pimiento.
- **Fáciles de guardar**: cebolla, ajo, calabaza.

Deja para más adelante los cultivos lentos o exigentes (espárrago, coliflor, melón en zonas frescas).

## 6. Respeta el calendario

Otro error muy repetido: plantar demasiado pronto porque llegan unos días cálidos en primavera, y perderlo todo con una helada tardía.

- Averigua la **fecha media de la última helada** de tu zona y siembra los cultivos de verano después.
- Usa un calendario de siembra de tu zona (de una asociación de horticultores, un vivero o un servicio agrario local); suele ser mejor que uno genérico.
- Para alargar la temporada, un **túnel o un invernadero** pequeño adelanta la primavera y retrasa el otoño.

## 7. Riego: ni mucho ni poco

Junto con la falta de luz, regar de más o de menos es la causa más frecuente de pérdidas. Un **riego por goteo** con programador y un buen acolchado reducen el trabajo y el consumo de agua, y mantienen la humedad constante.

## Errores más comunes

- Empezar con demasiada superficie.
- Plantar antes de la última helada.
- No llevar registro de lo que funciona.
- Regar a ojo y de forma irregular.
- Querer eliminar todas las «plagas»: un huerto equilibrado convive con algunos insectos, y muchos son aliados.

Cuando el huerto produzca más de lo que comes, el siguiente paso es [conservar la cosecha de forma segura](/es/blog/conservar-alimentos-en-casa-de-forma-segura).`,
    },
    en: {
      slug: "home-vegetable-garden-how-much-to-plant",
      title: "Home vegetable garden: how much to plant and how to start without burning out",
      seoTitle: "Home vegetable garden: how much space per person and how to start | Selfree",
      meta: "How much garden you need per person, where to put it, what to grow in year one, and the mistakes beginners repeat most.",
      excerpt: "Around 150–200 sq ft per person gives vegetables most of the year. How to size it, what to grow first and the most common mistakes.",
      content: `Along with water, the vegetable garden is the backbone of almost any self-sufficiency plan. It's also where most people give up in year one, nearly always because they start too big. This guide sums up what gardening references recommend and what growers with several seasons behind them say.

## 1. How much garden you need

The figures most often quoted in family gardening guides:

| Goal | Approximate area |
|---|---|
| Fresh summer vegetables for a family of four | 300–500 sq ft (28–46 m²) |
| Vegetables most of the year | 150–200 sq ft (14–19 m²) per person |
| A vegetarian's entire diet, including grains and pulses | ~4,000 sq ft (~370 m²) |

These are references, not promises: yield depends on climate, soil and experience. What matters is the difference in scale: **vegetables fit in a small space; staples (potatoes, grain, beans) multiply the area and the work**.

## 2. Really start small

The mistake gardeners repeat most is starting with a huge plot that the weeds swallow by July. As one grower put it: just a few plants of each crop already feed a family, and you expand the year after.

- **Year one: 100–200 sq ft**, in 2–4 beds you can water and weed quickly.
- Expand only when what you have runs without enslaving you.
- Keep a **notebook**: what you sowed, when, how much you harvested and what failed. It's the most useful tool in year two.

## 3. Where to put it

- **Sun**: at least 6–8 hours of direct sun in season. Too little light is one of the most common reasons crops fail.
- **Close to the house and to water**: what's far away gets neglected. If you'll water with [harvested rain](/en/blog/rainwater-harvesting-how-much-can-you-collect), put the tank nearby.
- **Protection**: fence if there are rabbits, deer or your own chickens.

## 4. Soil is built with patience

People starting on poor ground say the same thing: build beds and amend, amend, amend. The first years yield less than you'd hope.

- Add **compost** every season and cover the soil with **mulch** (straw, leaves, grass clippings) to hold moisture and suppress weeds.
- Don't overdo fertiliser: it can burn roots.
- **Rotate crops** by family (nightshades, squash family, legumes, leaves and roots) so you don't exhaust the soil or build up pests.

## 5. What to grow in year one

Start with what you **eat most** and what's **expensive or perishable** to buy, using forgiving crops:

- **Leaves and herbs**: lettuce, chard, spinach, parsley, basil.
- **Summer**: tomatoes, zucchini/courgettes, bush beans, peppers.
- **Easy to store**: onions, garlic, winter squash.

Leave slow or demanding crops (asparagus, cauliflower, melons in cool areas) for later.

## 6. Respect the calendar

Another common mistake: planting too early because of a few warm spring days, then losing everything to a late frost.

- Find your area's **average last frost date** and plant summer crops after it.
- Use a planting calendar for your area (from a gardening society, a local nursery or an agricultural advisory service); it's usually better than a generic one.
- To extend the season, row covers, a cold frame or a small **greenhouse** start spring earlier and push autumn later.

## 7. Watering: not too much, not too little

Along with poor light, over- and under-watering are the most frequent causes of losses. **Drip irrigation** on a timer plus good mulch cuts work and water use and keeps moisture steady.

## Most common mistakes

- Starting with too much ground.
- Planting before the last frost.
- Not recording what works.
- Watering by eye and irregularly.
- Trying to kill every "pest": a balanced garden lives with some insects, and many are allies.

When the garden produces more than you eat, the next step is [preserving the harvest safely](/en/blog/home-food-preservation-safely).`,
    },
  },

  // ───────────────────────────── GALLINAS ─────────────────────────────
  {
    key: "backyard-chickens",
    category: "rural_life",
    featured: true,
    related: ["gallinero", "equipamiento-rural", "herramientas-de-huerto"],
    sources: [PSU_PULLETS, TAMU_FLOCK, USU_CHICKS, VT_SPACE, OSU_COOP, OSU_LAYING, ARIZONA_LAYING, ENGORMIX_FEED, DUMMIES_FLOCK, HALTON_MISTAKES, MSU_BREEDS, ALMANAC_BREEDS],
    es: {
      slug: "gallinas-en-casa-guia-para-empezar",
      title: "Gallinas en casa: cuántas tener, mejores razas y cómo empezar",
      seoTitle: "Gallinas ponedoras en casa: mejores razas y guía para empezar | Selfree",
      meta: "Cuántas gallinas por persona, pollitas o pollitos, espacio, alimentación, depredadores y las mejores razas ponedoras: lo esencial antes de empezar.",
      excerpt: "Las gallinas son el mejor primer animal para quien busca autosuficiencia. Cuántas, qué edad, espacio, valla, alimentación y mejores razas.",
      content: `Quienes ya viven de forma autosuficiente coinciden: las gallinas son el animal más agradecido para aprender. Dan huevos, aprovechan restos de cocina, producen estiércol para el compost y necesitan poco espacio. Pero también son el animal con el que más errores se cometen el primer año. Esta guía resume lo que recomiendan los servicios de extensión agraria y lo que cuentan los usuarios.

## 1. Pollitas a punto de poner o pollitos

Los servicios de extensión agraria coinciden en que, para empezar, lo más sencillo es comprar **pollitas a punto de poner** (de unas 16 a 22 semanas):

- **Huevos antes**: un pollito tarda unos **6 meses** en empezar a poner.
- **Menos trabajo**: los pollitos necesitan una fuente de calor y cuidados diarios durante semanas.
- **Paciencia con el cambio**: tras el traslado pueden tardar hasta **3 semanas** en poner, y las primeras puestas son irregulares.
- Para empezar, elige **razas o híbridos ponedores** conocidos por ser dóciles y productivos (más abajo tienes las mejores razas).
- Compra a un **criador de confianza** con aves sanas y vacunadas.

Criar pollitos también es posible, y muchos lo disfrutan, pero deja esa experiencia para cuando ya tengas el gallinero en marcha.

## 2. Cuántas gallinas

- Regla práctica muy extendida: **2 gallinas por cada persona que come huevos**.
- Para empezar, **entre 3 y 6**. Nunca una sola: son animales sociales.
- **No hace falta gallo** para tener huevos. Hace ruido y puede ser agresivo; si quieres criar, la proporción habitual es 1 gallo por cada 10 gallinas.
- No te pases el primer año: el hacinamiento causa estrés, picaje, enfermedades y menos huevos.

## 3. Cuántos huevos esperar

- En su mejor momento, una buena ponedora pone **casi un huevo al día** (aproximadamente uno cada 26 horas).
- La puesta **baja mucho en invierno**: las gallinas necesitan unas **14 horas de luz** para mantenerla y paran cuando el día baja de 12 horas.
- **Muda**: una vez al año, normalmente en otoño, cambian la pluma y dejan de poner durante semanas.
- **Edad**: a partir de los 2–3 años la producción cae de forma notable.

Planifica con menos huevos de los que pondrían en primavera, y piensa qué harás con las gallinas mayores.

## 4. Espacio

Los servicios de extensión dan rangos, porque hay poca investigación sobre gallineros pequeños. Como referencia para gallinas de tamaño normal:

| Zona | Espacio por gallina |
|---|---|
| Dentro del gallinero | 0,3–0,4 m² (3–4 pies²) |
| Parque exterior | ~1 m² (10 pies²) o más |
| Aseladero (percha) | 20–25 cm por ave |
| Nidales | 1 por cada 4–5 gallinas |

Más espacio siempre es mejor, y deja margen para ampliar.

## 5. La valla y los depredadores, primero

Es el error más repetido: subestimar a zorros, garduñas, ratas, perros y aves rapaces, que también abundan cerca de los pueblos.

- Usa **malla electrosoldada** fuerte, no malla de gallinero fina.
- **Entierra la malla** o pon un faldón horizontal para que no excaven por debajo.
- **Cierra el gallinero cada noche**; una puerta automática con temporizador ayuda mucho.
- Revisa huecos: por un agujero pequeño entra una garduña.

## 6. Alimentación y agua

- **Pienso de ponedoras** (16–18 % de proteína) a libre disposición. Una gallina adulta come unos **100–120 g al día**, algo menos con calor.
- **Concha de ostra o calcio** aparte, para cáscaras firmes.
- No les des pienso de pollitos o de recría.
- **Agua limpia** siempre; en verano consumen mucha más.
- Los restos de huerto y cocina son un complemento, no la base.

## 7. Limpieza y salud

- Cama seca (viruta o paja) y limpieza regular. El estiércol, compostado, es un abono excelente para el [huerto](/es/blog/huerto-de-autoconsumo-cuanto-plantar).
- **Separa las aves nuevas** unas semanas antes de juntarlas con las demás.
- Ten el gallinero **lejos del pozo** y de las zonas donde captas agua.

## 8. Las mejores razas de gallinas

Las cifras de puesta varían mucho según la estirpe, la alimentación y el clima; tómalas como orientación. Estas son las razas que más recomiendan criadores y servicios de extensión para empezar:

| Raza | Huevos al año (aprox.) | Carácter y uso |
|---|---|---|
| **Híbridas ponedoras** (ISA Brown, Golden Comet…) | Las más productivas | Dóciles y fáciles; la mejor opción si solo buscas huevos |
| **Leghorn** | 250–300, blancos | Muy ponedora, pero nerviosa y voladora |
| **Rhode Island Red** | 200–300, marrones | Resistente y adaptable; un clásico para empezar |
| **Australorp** | ~250, marrones | Tranquila; aguanta bien el frío y el calor |
| **Plymouth Rock** | 200–280, marrones | De las más dóciles; ideal con niños |
| **Sussex** | Hasta ~260 | Buena ponedora y de doble propósito (huevos y carne) |

Si vives en un clima muy frío, elige razas pesadas de cresta pequeña; en climas calurosos, razas ligeras y con sombra abundante en el parque.

## Errores más comunes

- Comprar demasiadas el primer año.
- Una valla débil o sin enterrar.
- Esperar la misma puesta en invierno que en primavera.
- Darles solo restos de cocina.

Cuando las gallinas funcionen sin problemas, puedes plantearte otros animales, como [patos](/es/blog/patos-en-casa-guia-para-empezar) o [abejas](/es/blog/apicultura-para-empezar-colmenas-en-casa). Antes, ten agua, valla y pasto suficientes para ellos.`,
    },
    en: {
      slug: "backyard-chickens-beginners-guide",
      title: "Backyard chickens: how many to keep, the best breeds and how to start",
      seoTitle: "Backyard laying hens: best breeds and a beginner's guide | Selfree",
      meta: "How many hens per person, pullets or chicks, space, feed, predators and the best laying breeds: the essentials before you start.",
      excerpt: "Chickens are the best first animal for anyone pursuing self-sufficiency. How many, what age, space, fencing, feed and the best breeds.",
      content: `People who already live self-sufficiently agree: chickens are the most forgiving animal to learn with. They lay eggs, eat kitchen scraps, make manure for compost and need little space. They're also the animal people make the most mistakes with in year one. This guide sums up what agricultural extension services recommend and what keepers report.

## 1. Point-of-lay pullets or chicks

Agricultural extension services agree that the easiest way to start is to buy **point-of-lay pullets** (about 16 to 22 weeks old):

- **Eggs sooner**: a chick takes about **6 months** to start laying.
- **Less work**: chicks need a heat source and daily care for weeks.
- **Patience after the move**: after moving, pullets can take up to **3 weeks** to lay, and early laying is irregular.
- To start, choose **laying breeds or hybrids** known for being calm and productive (see the best breeds below).
- Buy from a **reputable breeder** with healthy, vaccinated birds.

Raising chicks is possible too, and many people enjoy it, but leave it until your coop is running smoothly.

## 2. How many chickens

- A widely used rule of thumb: **2 hens per person who eats eggs**.
- Start with **3 to 6**. Never just one: they're social animals.
- **You don't need a rooster** for eggs. Roosters are noisy and can be aggressive; if you want to breed, the usual ratio is 1 rooster to about 10 hens.
- Don't overstock in year one: crowding causes stress, feather pecking, disease and fewer eggs.

## 3. How many eggs to expect

- At their peak, good layers produce **close to one egg a day** (roughly one every 26 hours).
- Laying **drops sharply in winter**: hens need about **14 hours of light** to keep laying and slow down when days fall below 12 hours.
- **Molt**: once a year, usually in autumn, they replace their feathers and stop laying for weeks.
- **Age**: after 2–3 years production falls noticeably.

Plan for fewer eggs than spring suggests, and decide what you'll do with older hens.

## 4. Space

Extension services give ranges because there's little research on small coops. As a guide for standard-size hens:

| Area | Space per hen |
|---|---|
| Inside the coop | 3–4 sq ft (0.3–0.4 m²) |
| Outdoor run | ~10 sq ft (~1 m²) or more |
| Roost (perch) | 8–10 in (20–25 cm) per bird |
| Nest boxes | 1 per 4–5 hens |

More space is always better, and leave room to expand.

## 5. Fencing and predators come first

This is the most repeated mistake: underestimating foxes, raccoons, weasels, rats, dogs and hawks, which are just as common near towns as in the country.

- Use strong **hardware cloth**, not thin chicken wire.
- **Bury the mesh** or add a horizontal apron so predators can't dig under.
- **Lock the coop every night**; an automatic door on a timer helps a lot.
- Check for gaps: a weasel fits through a small hole.

## 6. Feed and water

- **Layer feed** (16–18% protein) available at all times. An adult hen eats about **100–120 g (roughly a quarter pound) a day**, a little less in hot weather.
- **Oyster shell or calcium** in a separate feeder for strong shells.
- Don't feed starter or grower rations to laying hens.
- **Clean water** always; they drink much more in summer.
- Garden and kitchen scraps are a supplement, not the base diet.

## 7. Cleaning and health

- Dry bedding (shavings or straw) and regular cleaning. Composted manure is excellent for the [vegetable garden](/en/blog/home-vegetable-garden-how-much-to-plant).
- **Keep new birds apart** for a few weeks before mixing them with the flock.
- Keep the coop **away from your well** and water catchment.

## 8. The best chicken breeds

Laying figures vary a lot with strain, feed and climate; treat them as a guide. These are the breeds breeders and extension services recommend most for beginners:

| Breed | Eggs per year (approx.) | Temperament and use |
|---|---|---|
| **Hybrid layers** (ISA Brown, Golden Comet…) | The most productive | Calm and easy; the best choice if you only want eggs |
| **Leghorn** | 250–300, white | Heavy layer, but nervous and flighty |
| **Rhode Island Red** | 200–300, brown | Hardy and adaptable; a classic first breed |
| **Australorp** | ~250, brown | Calm; handles both cold and heat well |
| **Plymouth Rock** | 200–280, brown | One of the most docile; great with children |
| **Sussex** | Up to ~260 | Good layer and dual-purpose (eggs and meat) |

In very cold climates choose heavy breeds with small combs; in hot climates, lighter breeds and plenty of shade in the run.

## Most common mistakes

- Buying too many in year one.
- Weak or unburied fencing.
- Expecting spring laying in winter.
- Feeding only kitchen scraps.

Once your chickens run smoothly, you can consider other animals, such as [ducks](/en/blog/backyard-ducks-beginners-guide) or [bees](/en/blog/beekeeping-for-beginners-backyard-hives). Before that, make sure you have enough water, fencing and pasture for them.`,
    },
  },

  // ───────────────────────────── PATOS ─────────────────────────────
  {
    key: "backyard-ducks",
    category: "rural_life",
    featured: true,
    related: ["gallinero", "deposito-de-agua", "herramientas-de-huerto"],
    sources: [CHELSEA_DUCKS, HOBBY_DUCKS, PERMIES_DUCKS, PERMIES_DUCKS2, BYC_DUCKS, UKY_DUCKS, EXT_DUCK_BREEDS, MEN_DUCK_BREEDS, EXT_SPACE, CORNELL_DUCKS, RSPCA_DUCKS, RVC_DUCKS, OPENSANCT_DUCKS, METZER_SPACE, MEYER_NIACIN],
    es: {
      slug: "patos-en-casa-guia-para-empezar",
      title: "Patos en casa: ventajas frente a las gallinas, mejores razas y cómo empezar",
      seoTitle: "Patos ponedores en casa: patos o gallinas, mejores razas y guía | Selfree",
      meta: "Patos o gallinas: ventajas y desventajas, cuántos patos tener, mejores razas ponedoras, agua, espacio, alimentación de los patitos y depredadores.",
      excerpt: "Los patos ponen huevos grandes, aguantan la lluvia y acaban con las babosas del huerto. Pero necesitan mucha agua. Cuándo compensan y cómo empezar.",
      content: `Cada vez más personas que buscan autosuficiencia combinan gallinas y patos, o eligen patos directamente. Ponen huevos grandes durante más años, aguantan el frío y la lluvia y son grandes cazadores de babosas. A cambio, necesitan mucha agua y ensucian más. Esta guía reúne lo que recomiendan servicios de extensión y veterinarios, y lo que cuentan quienes crían patos desde hace años.

## 1. ¿Patos o gallinas?

Lo que cuentan quienes tienen ambos:

| | Patos | Gallinas |
|---|---|---|
| **Huevos** | Más grandes y, en razas ponedoras, tantos o más que las gallinas; siguen poniendo bien más años | Muy buena puesta los 2–3 primeros años |
| **Recogida** | Suelen poner por la mañana | Ponen a lo largo del día, en nidales |
| **Clima** | Aguantan mejor el frío y la lluvia | Sufren más con humedad constante |
| **Huerto** | Comen babosas, caracoles e insectos y escarban poco | Escarban, destrozan plantones y remueven el compost |
| **Ruido** | Suelen ser más silenciosos, según la raza | Las gallinas cacarean al poner; los gallos cantan |
| **Agua** | Necesitan **mucha**: un recipiente donde metan toda la cabeza | Solo un bebedero |
| **Suciedad** | Encharcan y embarran el suelo; el parque huele más | Parque más seco y fácil de limpiar |
| **Depredadores** | Más vulnerables: no vuelan ni se defienden | Pueden escapar subiendo a un aseladero |
| **Alojamiento** | Duermen en el suelo sobre cama seca; no usan perchas | Aseladero y nidales |
| **Contención** | Las razas domésticas apenas vuelan: basta una valla baja | Algunas razas saltan vallas |

**Conclusión de los usuarios:**
- Elige **gallinas** si tienes poco espacio, poca agua o buscas el sistema más limpio y sencillo. Tienes su guía en [Gallinas en casa](/es/blog/gallinas-en-casa-guia-para-empezar).
- Elige **patos** si vives en un clima húmedo, tienes plaga de babosas o un huerto grande o un bosque comestible que mantener.
- Con ambos, muchos usan las gallinas para preparar terreno nuevo y los patos para mantener zonas ya plantadas.
- Bastantes personas prueban los patos y vuelven solo a las gallinas por el agua y el barro: empieza con pocos.

## 2. Cuántos patos

- **Nunca uno solo**: son muy sociales y se estresan aislados. Empieza con **al menos 3**.
- **No hace falta macho** para tener huevos.
- Si tienes macho, que haya **entre 4 y 6 hembras por cada uno**. Con más machos se pelean y dañan a las hembras.
- Un grupo pequeño de hembras, o de 4–6 hembras con un macho, es lo más habitual en casa.

## 3. Las mejores razas de patos

| Raza | Huevos al año (aprox.) | Carácter y uso |
|---|---|---|
| **Khaki Campbell** | 250–340 | La más ponedora; puede poner casi un huevo al día durante 10 meses |
| **Welsh Harlequin** | 150–330, grandes y blancos | Muy buena ponedora, tranquila; algo menos común |
| **Corredor indio** (Indian Runner) | 150–300 | Gran ponedora y excelente buscadora de babosas e insectos; muy activa |
| **Pato criollo** (Muscovy) | Pocos huevos | Para carne; muy silencioso y excelente madre: incuba incluso huevos de otras aves |

Las cifras son orientativas: varían mucho según la estirpe, la alimentación y el clima. Para huevos, los criadores recomiendan sobre todo Khaki Campbell y Corredor indio; para carne y para tener una incubadora natural, el pato criollo.

## 4. Espacio y alojamiento

| Zona | Espacio por pato adulto |
|---|---|
| Caseta | 0,4–0,5 m² (4–5 pies²) |
| Parque exterior | Al menos 1 m² (10 pies²); cuanto más, mejor |

- **Sin perchas ni nidales altos**: duermen y ponen en el suelo. Pon una **cama gruesa y seca** de paja o viruta y cámbiala a menudo: se moja enseguida.
- **Entrada baja o rampa suave**, porque no saltan.
- **Buena ventilación**: los patos desprenden mucha humedad.

## 5. Agua: lo que más trabajo da

- Beben aproximadamente **1 litro al día** cada uno, más con calor.
- **No necesitan estanque**, pero sí un recipiente donde puedan **meter toda la cabeza** para limpiarse los ojos y las fosas nasales.
- Pon el agua sobre **grava o un suelo que drene** y cámbiala de sitio con frecuencia para que no se forme un barrizal.
- El agua sucia de los patos es un buen abono para el [huerto](/es/blog/huerto-de-autoconsumo-cuanto-plantar).

## 6. Alimentación

- **Adultos**: pienso para ponedoras o para aves acuáticas, siempre con agua al lado: tragan mejor mojando el alimento.
- **Patitos**: necesitan **más niacina** (vitamina B3) que los pollitos. Sin ella pueden tener patas débiles o torcidas. Usa pienso de arranque para patos o, si no lo encuentras, pienso de pollitos **sin medicar** con levadura de cerveza.
- **Nunca pienso medicado** para patitos: comen más que los pollitos y pueden pasarse de dosis.
- Las babosas, caracoles e insectos que buscan en el huerto son un complemento, no la base.

## 7. Depredadores

Los patos son más vulnerables que las gallinas: no vuelan, son lentos en tierra y no saben defenderse.

- **Enciérralos cada noche** en una caseta firme, con malla electrosoldada y la malla enterrada.
- Un parque cubierto protege de rapaces si las hay en tu zona.

## 8. Patos en el huerto

- Déjalos entrar en zonas con plantas ya **crecidas**, donde se comerán babosas e insectos sin hacer daño.
- Mantenlos fuera de los semilleros y plantones recién puestos: los pisotean.

## Errores más comunes

- Comprar patos sin tener agua suficiente ni un suelo que drene bien.
- Tener un solo pato o demasiados machos.
- Darles a los patitos pienso medicado o sin niacina suficiente.
- Dejarlos fuera por la noche.
- No cambiar la cama: se moja y huele enseguida.`,
    },
    en: {
      slug: "backyard-ducks-beginners-guide",
      title: "Backyard ducks: how they compare to chickens, the best breeds and how to start",
      seoTitle: "Backyard laying ducks: ducks vs chickens, best breeds and a guide | Selfree",
      meta: "Ducks or chickens: pros and cons, how many ducks to keep, the best laying breeds, water, space, feeding ducklings and predators.",
      excerpt: "Ducks lay big eggs, shrug off the rain and clear the garden of slugs. But they need a lot of water. When they make sense and how to start.",
      content: `More and more people pursuing self-sufficiency keep ducks alongside chickens, or instead of them. Ducks lay big eggs for more years, handle cold and rain, and are great slug hunters. In exchange, they need a lot of water and make more mess. This guide brings together what extension services and vets recommend and what long-time duck keepers report.

## 1. Ducks or chickens?

Here's what keepers of both report:

| | Ducks | Chickens |
|---|---|---|
| **Eggs** | Larger and, in laying breeds, as many as chickens or more; they keep laying well for more years | Very good laying in the first 2–3 years |
| **Collecting** | Usually lay in the morning | Lay through the day, in nest boxes |
| **Climate** | Handle cold and rain better | Suffer more with constant damp |
| **Garden** | Eat slugs, snails and insects and scratch very little | Scratch, wreck seedlings and spread compost |
| **Noise** | Usually quieter, depending on breed | Hens cackle when laying; roosters crow |
| **Water** | Need **a lot**: a container deep enough to dunk their whole head | Just a drinker |
| **Mess** | Turn the ground to mud; the run smells more | Drier run, easier to clean |
| **Predators** | More vulnerable: they can't fly or fight back | Can escape by flying up to a roost |
| **Housing** | Sleep on the floor on dry bedding; don't use perches | Roost and nest boxes |
| **Containment** | Domestic breeds barely fly: a low fence is enough | Some breeds jump fences |

**What keepers conclude:**
- Choose **chickens** if you have little space or water, or want the cleanest, simplest setup. See the [backyard chickens](/en/blog/backyard-chickens-beginners-guide) guide.
- Choose **ducks** if you live in a wet climate, have a slug problem or a large garden or food forest to maintain.
- With both, many use chickens to prepare new ground and ducks to maintain planted areas.
- Quite a few people try ducks and go back to chickens only because of the water and mud: start with a few.

## 2. How many ducks

- **Never just one**: they're very social and get stressed alone. Start with **at least 3**.
- **You don't need a drake** for eggs.
- If you keep a drake, have **4 to 6 females per male**. With more drakes they fight and injure the females.
- A small group of females, or 4–6 females with one drake, is the most common backyard setup.

## 3. The best duck breeds

| Breed | Eggs per year (approx.) | Temperament and use |
|---|---|---|
| **Khaki Campbell** | 250–340 | The top layer; can lay close to an egg a day for 10 months |
| **Welsh Harlequin** | 150–330, large and white | Very good layer, calm; less common |
| **Indian Runner** | 150–300 | Great layer and excellent slug and insect forager; very active |
| **Muscovy** | Few eggs | For meat; very quiet and an excellent mother that will even hatch other birds' eggs |

Figures are approximate: they vary a lot with strain, feed and climate. For eggs, breeders mostly recommend Khaki Campbell and Indian Runner; for meat and a natural incubator, the Muscovy.

## 4. Space and housing

| Area | Space per adult duck |
|---|---|
| House | 4–5 sq ft (0.4–0.5 m²) |
| Outdoor run | At least 10 sq ft (1 m²); the more the better |

- **No perches or raised nest boxes**: they sleep and lay on the floor. Use **deep, dry bedding** of straw or shavings and change it often: it gets wet fast.
- **Low entrance or gentle ramp**, because they don't jump.
- **Good ventilation**: ducks give off a lot of moisture.

## 5. Water: the most work

- Each duck drinks about **1 litre (1 quart) a day**, more in hot weather.
- **They don't need a pond**, but they do need a container deep enough to **dunk their whole head** to clean their eyes and nostrils.
- Put the water on **gravel or free-draining ground** and move it often so it doesn't become a mud pit.
- Dirty duck water is good fertiliser for the [vegetable garden](/en/blog/home-vegetable-garden-how-much-to-plant).

## 6. Feeding

- **Adults**: layer or waterfowl feed, always with water next to it: they swallow better by wetting their food.
- **Ducklings**: need **more niacin** (vitamin B3) than chicks. Without it they can develop weak or bowed legs. Use a duckling starter or, if you can't find one, **unmedicated** chick starter with brewer's yeast added.
- **Never medicated feed** for ducklings: they eat more than chicks and can overdose.
- The slugs, snails and insects they forage are a supplement, not the base diet.

## 7. Predators

Ducks are more vulnerable than chickens: they can't fly, they're slow on land and they can't defend themselves.

- **Lock them up every night** in a solid house with hardware cloth and buried mesh.
- A covered run protects against hawks where there are any.

## 8. Ducks in the garden

- Let them into areas with **established** plants, where they'll eat slugs and insects without causing damage.
- Keep them out of seedbeds and fresh transplants: they trample them.

## Most common mistakes

- Getting ducks without enough water and well-draining ground.
- Keeping a single duck or too many drakes.
- Feeding ducklings medicated feed or feed without enough niacin.
- Leaving them out at night.
- Not changing the bedding: it gets wet and smells fast.`,
    },
  },

  // ───────────────────────────── APICULTURA ─────────────────────────────
  {
    key: "beekeeping",
    category: "rural_life",
    featured: true,
    related: ["equipo-de-apicultura", "herramientas-de-huerto", "equipos-de-conservacion"],
    sources: [UGA_BEES, ACES_COLONY, UF_NUCS, BEECULTURE_TWO, MAAREC_STOCK, NCSU_TYPES, MEN_HIVES, HONEYBEESUITE_HIVE, ALMANAC_HIVES, MSU_ALCOHOL, UF_VARROA, UMN_VARROA, MSU_SITE, HONEYBEESUITE_MISTAKES, PSU_ES, PSU_BEES_ES, ALLERGY_NETWORK],
    es: {
      slug: "apicultura-para-empezar-colmenas-en-casa",
      title: "Apicultura para empezar: colmenas, abejas y el primer año sin errores",
      seoTitle: "Apicultura para principiantes: colmenas, razas de abejas y varroa | Selfree",
      meta: "Cuántas colmenas tener, núcleo o paquete, qué tipo de colmena y qué abeja elegir, dónde ponerlas y cómo controlar la varroa, la primera causa de pérdidas.",
      excerpt: "Las abejas polinizan el huerto y dan miel, cera y propóleo. Cómo empezar con dos colmenas, qué abeja elegir y por qué la varroa decide si llegan a la primavera.",
      content: `Las abejas son el complemento perfecto del huerto y del frutal: polinizan, y además dan miel, cera y propóleo. También son el animal con el que más se fracasa el primer año, casi siempre por la misma causa: no vigilar el ácaro varroa. Esta guía reúne lo que recomiendan los servicios de extensión apícola de varias universidades y lo que cuentan apicultores con años de experiencia.

## 1. ¿Es para ti?

- **Picaduras**: vas a recibir alguna. Si tú o alguien de casa ha tenido reacciones fuertes a picaduras, **consulta antes con un alergólogo**.
- **Tiempo**: en primavera y verano hay que revisar las colmenas con regularidad; en invierno, casi no se abren.
- **Busca un mentor**: casi todas las guías coinciden en que lo más útil para empezar es unirse a una **asociación de apicultores** de tu zona. Muchas organizan cursos y te asignan un apicultor experimentado.

## 2. Empieza con dos colmenas

Los servicios de extensión recomiendan empezar con **una o dos colmenas, no más**, y preferiblemente dos:

- Comparar las dos te ayuda a detectar pronto que algo va mal en una.
- Si una se queda sin reina o se debilita, puedes pasarle un cuadro de cría de la otra.

## 3. Núcleo o paquete

| | Núcleo | Paquete |
|---|---|---|
| **Qué es** | Unos 5 cuadros con panal construido, reina que ya pone, cría y reservas | Abejas sueltas con una reina enjaulada, sin panal |
| **Riesgo** | Menor: la colonia ya funciona | Mayor: gasta energía en construir panal y puede morir de hambre el primer año |
| **Precio** | Más caro | Suele costar entre la mitad y dos tercios que un núcleo |
| **Para quién** | La mejor opción para empezar | Si tu colmena no admite cuadros estándar o el presupuesto es ajustado |

Compra siempre a un **apicultor de confianza** con colonias sanas, y evita el material usado de procedencia desconocida: puede transmitir enfermedades.

## 4. Qué colmena elegir

| Tipo | Ventajas | Inconvenientes |
|---|---|---|
| **Langstroth** (vertical, con alzas) | La más extendida; material y ayuda fáciles de encontrar; más miel | Las alzas llenas pesan mucho |
| **Layens** (horizontal, cuadros altos) | No hay que levantar alzas; buena para climas extremos | Menos material y menos apicultores que la conozcan |
| **Top bar o kenyana** (horizontal, solo barras) | Barata y ligera: se levanta un panal cada vez | Menos miel; el panal se rompe al cosechar; poca ayuda de mentores |

Para empezar, lo más práctico es la colmena **que use la mayoría de apicultores de tu zona**: tu mentor sabrá manejarla y podrás intercambiar cuadros.

## 5. Qué abeja elegir

| Abeja | Carácter | A tener en cuenta |
|---|---|---|
| **Italiana** | Mansa y muy productiva | Tiende a enjambrar; consume mucho en invierno |
| **Carniola** | Muy mansa y tranquila | Ajusta su población a la floración; también enjambra |
| **Buckfast** | Poco enjambradora y tolerante a algunos ácaros | El carácter varía según la línea |
| **Rusa** | Resistente al invierno y a la varroa | Más defensiva y algo menos productiva |
| **Abeja local de tu zona** | Adaptada a tu clima y a tu floración | El carácter depende del criador |

Las guías coinciden en que, para empezar, lo mejor son **abejas mansas** (italiana o carniola) o la **abeja local** de un criador que seleccione por mansedumbre. Ten en cuenta que muchas abejas que se venden son híbridos: importa más el criador que la etiqueta.

## 6. Dónde poner las colmenas

- **Sol de mañana**: la piquera orientada hacia donde sale el sol, para que salgan a trabajar antes. En climas calurosos, **sombra por la tarde**.
- **Protegidas del viento**: un seto, un muro o una hilera de árboles detrás.
- **Agua cerca**: un recipiente poco profundo con piedras o ramas para que se posen y no se ahoguen. Si no les pones agua, irán a buscarla a la piscina o al bebedero de los vecinos.
- **Lejos del paso**: la piquera mirando hacia fuera de caminos, puertas y zonas de juego. Un seto de unos 2 m delante las obliga a subir y volar por encima de la gente.
- **Terreno seco** y con buen acceso para ti: las alzas llenas pesan.

## 7. La varroa: lo que decide si sobreviven

El ácaro varroa es, con diferencia, la **primera causa de pérdida de colmenas** de los principiantes. No basta con mirar: hay que **contarlo**.

**Cómo medirlo (lavado con alcohol):**
1. Toma unas **300 abejas** (media taza) de un cuadro de cría, asegurándote de que la reina no está entre ellas.
2. Agítalas en un tarro con alcohol: los ácaros se desprenden.
3. Cuenta los ácaros y **divide entre 3**: es el número de ácaros por cada 100 abejas.

**Cuándo actuar**, según los servicios de extensión:

| Época | Umbral orientativo |
|---|---|
| Principio de temporada | 1 ácaro por cada 100 abejas |
| Resto de la temporada | 2–3 ácaros por cada 100 abejas |

Algunas universidades recomiendan ser más estrictos y mantenerse **por debajo de 1 por cada 100 todo el año**. Mide al menos una vez al mes en temporada y, si superas el umbral, trata con un método eficaz y apto para colmenas, alternando productos para evitar resistencias.

## 8. El primer año

- **No esperes miel**: la colonia necesita sus reservas para pasar el primer invierno. Céntrate en que llegue fuerte a la primavera.
- **Aliméntalas si hace falta**: las colonias nuevas a menudo llegan al otoño sin reservas suficientes.
- **Comprueba la reina**: muchas abejas no significan que haya reina. Busca huevos y cría joven.
- **No abras con frío**: revisa solo en días templados, por encima de unos 13 °C, y sin viento.
- **Lleva un cuaderno**: fecha, estado de la reina, cría, reservas, varroa y tratamientos. Es la herramienta que más errores evita.

## 9. Equipo básico

- **Velo**: lo más importante. Para empezar, mejor chaqueta o traje completo y guantes; ya te quitarás protección cuando ganes confianza.
- **Ahumador**: el humo calma a las abejas.
- **Palanca o espátula**: para separar alzas y cuadros pegados con propóleo.
- **Cepillo** para apartar abejas, y un **tarro para el lavado con alcohol**.

## Errores más comunes

- No medir la varroa o hacerlo tarde.
- Cosechar miel el primer año.
- Empezar solo, sin mentor ni asociación.
- No llevar registro de las revisiones.
- Poner las colmenas en un sitio sombrío, húmedo o en mitad del paso.
- Comprar abejas o material usado sin saber de dónde vienen.

Unas colmenas cerca del [huerto](/es/blog/huerto-de-autoconsumo-cuanto-plantar) y los frutales mejoran la polinización. Y la miel, bien guardada, es uno de los alimentos que mejor se conservan; consulta la guía de [conservación de alimentos](/es/blog/conservar-alimentos-en-casa-de-forma-segura).`,
    },
    en: {
      slug: "beekeeping-for-beginners-backyard-hives",
      title: "Beekeeping for beginners: hives, bees and a first year without mistakes",
      seoTitle: "Beekeeping for beginners: hive types, bee breeds and varroa | Selfree",
      meta: "How many hives to keep, nuc or package, which hive and which bee to choose, where to put them and how to control varroa, the leading cause of losses.",
      excerpt: "Bees pollinate your garden and give honey, wax and propolis. How to start with two hives, which bee to choose and why varroa decides whether they make it to spring.",
      content: `Bees are the perfect partner for a vegetable garden and orchard: they pollinate, and they give honey, wax and propolis too. They're also the animal people most often lose in year one, nearly always for the same reason: not watching the varroa mite. This guide brings together what university beekeeping extension services recommend and what beekeepers with years of experience report.

## 1. Is it for you?

- **Stings**: you'll get some. If you or anyone at home has had strong reactions to stings, **talk to an allergist first**.
- **Time**: in spring and summer hives need regular inspections; in winter they're barely opened.
- **Find a mentor**: almost every guide agrees that the most useful first step is joining a **local beekeepers' association**. Many run courses and pair you with an experienced beekeeper.

## 2. Start with two hives

Extension services recommend starting with **one or two hives, no more**, and preferably two:

- Comparing them helps you spot early when something is wrong with one.
- If one loses its queen or weakens, you can give it a frame of brood from the other.

## 3. Nuc or package

| | Nuc | Package |
|---|---|---|
| **What it is** | About 5 frames with drawn comb, a laying queen, brood and stores | Loose bees with a caged queen, no comb |
| **Risk** | Lower: the colony is already working | Higher: it spends energy building comb and can starve in year one |
| **Price** | More expensive | Usually half to two-thirds the price of a nuc |
| **Best for** | The best way to start | Hives that don't take standard frames, or a tight budget |

Always buy from a **reputable beekeeper** with healthy colonies, and avoid used equipment of unknown origin: it can spread disease.

## 4. Which hive to choose

| Type | Pros | Cons |
|---|---|---|
| **Langstroth** (vertical, with supers) | The most common; equipment and help easy to find; more honey | Full supers are very heavy |
| **Layens** (horizontal, tall frames) | No supers to lift; good in extreme climates | Less equipment and fewer beekeepers who know it |
| **Top bar** (horizontal, bars only) | Cheap and light: you lift one comb at a time | Less honey; comb is destroyed at harvest; few mentors |

To start, the most practical choice is the hive **most beekeepers in your area use**: your mentor will know it and you can swap frames.

## 5. Which bee to choose

| Bee | Temperament | Keep in mind |
|---|---|---|
| **Italian** | Gentle and very productive | Prone to swarming; eats a lot in winter |
| **Carniolan** | Very gentle and calm | Builds up with the nectar flow; also swarms |
| **Buckfast** | Low swarming and tolerant of some mites | Temperament varies by line |
| **Russian** | Hardy in winter and resistant to varroa | More defensive and somewhat less productive |
| **Local bees from your area** | Adapted to your climate and forage | Temperament depends on the breeder |

Guides agree that the best start is **gentle bees** (Italian or Carniolan) or **local bees** from a breeder who selects for gentleness. Many bees sold are hybrids: the breeder matters more than the label.

## 6. Where to put the hives

- **Morning sun**: entrance facing sunrise so they start foraging early. In hot climates, **afternoon shade**.
- **Out of the wind**: a hedge, wall or tree line behind them.
- **Water nearby**: a shallow container with stones or sticks to land on so they don't drown. Without it, they'll use the neighbours' pool or pet bowl.
- **Away from foot traffic**: entrance facing away from paths, doors and play areas. A hedge about 2 m (6 ft) high in front makes them fly up and over people.
- **Dry ground** with good access for you: full supers are heavy.

## 7. Varroa: what decides whether they survive

The varroa mite is by far the **leading cause of colony loss** for beginners. Looking isn't enough: you have to **count**.

**How to measure it (alcohol wash):**
1. Take about **300 bees** (half a cup) from a brood frame, making sure the queen isn't among them.
2. Shake them in a jar of alcohol: the mites fall off.
3. Count the mites and **divide by 3**: that's mites per 100 bees.

**When to act**, according to extension services:

| Time of year | Guide threshold |
|---|---|
| Early season | 1 mite per 100 bees |
| Rest of the season | 2–3 mites per 100 bees |

Some universities advise being stricter and staying **below 1 per 100 all year**. Measure at least once a month in season and, if you pass the threshold, treat with an effective method approved for hives, rotating products to avoid resistance.

## 8. Year one

- **Don't expect honey**: the colony needs its stores to get through the first winter. Focus on bringing it into spring strong.
- **Feed if needed**: new colonies often reach autumn without enough stores.
- **Check the queen**: lots of bees doesn't mean there's a queen. Look for eggs and young brood.
- **Don't open in the cold**: inspect only on mild days, above about 13 °C (55 °F), with no wind.
- **Keep a notebook**: date, queen status, brood, stores, varroa and treatments. It's the tool that prevents the most mistakes.

## 9. Basic equipment

- **Veil**: the most important piece. To start, a jacket or full suit and gloves; you can take protection off as your confidence grows.
- **Smoker**: smoke calms the bees.
- **Hive tool**: to separate boxes and frames stuck with propolis.
- **Bee brush**, and a **jar for the alcohol wash**.

## Most common mistakes

- Not measuring varroa, or doing it too late.
- Harvesting honey in year one.
- Going it alone, with no mentor or association.
- Not recording inspections.
- Siting hives somewhere shady, damp or in the middle of foot traffic.
- Buying bees or used equipment without knowing where they come from.

A few hives near the [vegetable garden](/en/blog/home-vegetable-garden-how-much-to-plant) and fruit trees improve pollination. And honey, stored well, is one of the foods that keeps best; see the guide to [preserving food](/en/blog/home-food-preservation-safely).`,
    },
  },

  // ───────────────────────────── AGUA DE POZO ─────────────────────────────
  {
    key: "well-water",
    category: "water",
    related: ["sistema-filtracion-agua", "bomba-de-agua", "deposito-de-agua"],
    sources: [CDC_WELL, WHO_NITRATE, EXT_SETBACK, MSU_SETBACK, EPA_WELL, HC_TREAT, CSU_BACTERIA, MAINE_ECOLI, VT_COLIFORM, UGA_DISINFECT, WHO],
    es: {
      slug: "agua-de-pozo-potable-analisis-y-tratamiento",
      title: "Agua de pozo potable: análisis, protección y tratamiento",
      seoTitle: "Agua de pozo para beber: análisis y tratamiento | Selfree",
      meta: "Qué analizar cada año en el agua de tu pozo, cómo protegerlo y qué hacer si aparecen bacterias: cloración, filtros y UV en el orden correcto.",
      excerpt: "Tener pozo no significa tener agua potable. Qué hay que analizar cada año, cómo proteger el pozo y en qué orden se instala el tratamiento.",
      content: `Un pozo es una de las piezas más valiosas de una casa autosuficiente, pero tener agua no significa que sea **potable**. Las guías de salud pública de varios países coinciden en lo esencial: analiza con regularidad, protege el pozo y trata solo lo que el análisis indique.

## 1. Qué analizar y cuándo

Las guías de salud pública (por ejemplo, las de los CDC y la EPA) recomiendan, como mínimo, **un análisis al año** de:

- **Bacterias coliformes totales y E. coli**: indican contaminación.
- **Nitratos**: llegan de abonos, estiércol y fosas sépticas. La OMS fija como valor guía **50 mg/l de nitrato** para proteger a los bebés alimentados con biberón; por encima, no uses esa agua para biberones.
- **pH** y **sólidos disueltos totales**.

Y además, analiza:

- Después de **inundaciones**, obras o reparaciones en el pozo.
- Si cambian el **sabor, el color o el olor**.
- Con más frecuencia si en casa hay **embarazadas o bebés**.
- Una vez, un análisis más amplio (arsénico, hierro, manganeso, metales) para conocer tu punto de partida. Un laboratorio de análisis de aguas te dirá qué es habitual en tu zona.

## 2. Protege el pozo

Casi todos los problemas de bacterias vienen de fuera:

- **Tapa sellada** y brocal por encima del suelo, con el terreno en pendiente hacia fuera.
- Lejos de **fosas sépticas, estercoleros y gallineros**. Como referencia, muchas guías técnicas recomiendan al menos unos **15 m** hasta una fosa séptica y unos **30 m** hasta su campo de drenaje, y más en suelos arenosos.
- Mejor **cuesta arriba** de cualquier fuente de contaminación, nunca en su camino.
- Nada de productos químicos almacenados cerca.

## 3. Si el análisis da bacterias

Las guías sanitarias siguen este orden:

1. **Coliformes totales sin E. coli**: no es una urgencia, pero hay que investigar.
2. **E. coli**: ha llegado materia fecal al agua. **No la bebas ni cocines con ella** hasta resolverlo.
3. **Busca y arregla el origen**: tapa en mal estado, grietas, fosa séptica, animales cerca.
4. **Cloración de choque**: una dosis fuerte de cloro en el pozo y en las tuberías, una sola vez, siguiendo un procedimiento oficial. Desconecta antes filtros y descalcificadores.
5. **Vuelve a analizar** 2–3 días después de que desaparezca el olor a cloro. Hacen falta **dos resultados limpios seguidos**.

Si las bacterias vuelven, instala una **desinfección continua**.

## 4. Tratamiento continuo: en este orden

1. **Filtro de sedimentos** (habitualmente de 5 micras o menos): las partículas protegen a las bacterias de la luz ultravioleta.
2. **Carbón activo**, si hay sabores u olores.
3. **Lámpara ultravioleta (UV)**, al final, justo antes del consumo. Cambia la lámpara cuando indique el fabricante.

La UV **no elimina nitratos, arsénico ni plomo**. Para eso hacen falta tratamientos específicos, como la ósmosis inversa en el grifo de beber, elegidos a partir del análisis.

## Errores más comunes

- Suponer que el agua es buena porque «siempre se ha bebido».
- Instalar equipos sin un análisis previo.
- Clorar sin arreglar el origen del problema.
- Olvidar el mantenimiento: filtros y lámparas sin cambiar.

Si también recoges lluvia, consulta la guía de [recogida de agua de lluvia](/es/blog/recogida-agua-de-lluvia-cuanta-puedes-captar).`,
    },
    en: {
      slug: "private-well-water-testing-and-treatment",
      title: "Drinking water from a private well: testing, protection and treatment",
      seoTitle: "Private well water: testing schedule and treatment order | Selfree",
      meta: "What to test in your well every year, what to do if bacteria show up, and the right order for sediment filters, carbon and UV.",
      excerpt: "Having a well doesn't mean having safe water. What to test each year, how to respond to bacteria and in what order to install treatment.",
      content: `A well is one of the most valuable parts of a self-sufficient home, but having water doesn't mean it's **safe to drink**. Public health guidance from several countries agrees on the essentials: test regularly, protect the well, and treat only what testing shows.

## 1. What to test and when

Public health guidance (for example from the CDC and EPA) recommends testing **at least once a year** for:

- **Total coliform bacteria and E. coli**: signs of contamination.
- **Nitrate**: from fertiliser, manure and septic systems. The WHO sets a guideline value of **50 mg/L as nitrate** to protect bottle-fed babies; above it, don't use the water for infant formula.
- **pH** and **total dissolved solids**.

Also test:

- After **flooding**, well work or repairs.
- If the **taste, colour or smell** changes.
- More often if someone in the home is **pregnant or there's an infant**.
- Once, a broader panel (arsenic, iron, manganese, metals) to know your baseline. A water-testing laboratory can tell you what's common in your area.

## 2. Protect the well

Most bacteria problems come from outside:

- A **sealed cap** with the casing above ground and the soil sloping away.
- Well away from **septic systems, manure piles and chicken coops**. As a reference, many technical guides recommend at least about **15 m (50 ft)** from a septic tank and **30 m (100 ft)** from its drainfield, and more in sandy soil.
- Ideally **uphill** of any contamination source, never in its path.
- No chemicals stored nearby.

## 3. If a test shows bacteria

Health guidance follows this order:

1. **Total coliform without E. coli**: not an emergency, but investigate.
2. **E. coli**: faecal material has reached the water. **Don't drink or cook with it** until it's fixed.
3. **Find and fix the source**: faulty cap or seal, cracks, septic system, animals nearby.
4. **Shock chlorination**: a strong one-time chlorine dose through the well and plumbing, following an official procedure. Bypass filters and softeners first.
5. **Retest** 2–3 days after the chlorine smell is gone. You need **two clean results in a row**.

If bacteria come back, install **continuous disinfection**.

## 4. Continuous treatment, in this order

1. **Sediment filter** (typically 5 microns or finer): particles shield bacteria from ultraviolet light.
2. **Activated carbon**, if there are tastes or odours.
3. **Ultraviolet (UV) lamp**, last, right before use. Replace the lamp as the manufacturer specifies.

UV **does not remove nitrate, arsenic or lead**. Those need specific treatment, such as reverse osmosis at the drinking tap, chosen from your test results.

## Most common mistakes

- Assuming the water is fine because "we've always drunk it".
- Buying equipment without testing first.
- Shock chlorinating without fixing the source.
- Forgetting maintenance: filters and lamps left unchanged.

If you also collect rain, see the guide to [rainwater harvesting](/en/blog/rainwater-harvesting-how-much-can-you-collect).`,
    },
  },

  // ───────────────────────────── CONSERVACIÓN ─────────────────────────────
  {
    key: "food-preservation",
    category: "preparedness",
    related: ["equipos-de-conservacion", "semillas-de-huerto"],
    sources: [USDA_GUIDE, NCHFP_PUBS, CDC_CANNING, PSU_CANNING, MSU_PRESSURE, UMN_FERMENT, ILLINOIS_FERMENT, ILLINOIS_PRESERVE],
    es: {
      slug: "conservar-alimentos-en-casa-de-forma-segura",
      title: "Conservar alimentos en casa de forma segura: congelar, secar, fermentar y embotar",
      seoTitle: "Conservar alimentos en casa sin riesgos: guía práctica | Selfree",
      meta: "Qué método usar para cada alimento, cuándo hace falta olla a presión, cómo evitar el botulismo y por qué solo hay que usar recetas probadas.",
      excerpt: "Conservar la cosecha es lo que convierte un buen huerto en autosuficiencia. Qué método elegir y la única regla que no se puede saltar: el botulismo.",
      content: `Un huerto productivo da mucho en pocas semanas. Conservar esa abundancia es lo que convierte un buen huerto en autosuficiencia real. Esta guía ordena los métodos de menos a más exigentes, según los servicios de extensión de varias universidades y las guías de salud pública.

## 1. Empieza por lo más sencillo: congelar

Las guías de conservación lo describen como el método **más fácil y rápido**.

- Casi todas las **verduras** deben **escaldarse** (hervir unos minutos y enfriar en agua con hielo) antes de congelarlas, para que conserven color, textura y sabor.
- Envasa sin aire y **etiqueta con fecha**.
- Inconveniente: depende de la electricidad. Si tu casa es aislada, ten en cuenta el consumo del congelador al [dimensionar la instalación solar](/es/blog/como-dimensionar-instalacion-solar).

## 2. Secar

También es sencillo y necesita poco equipo: un **deshidratador** o, en climas secos y soleados, el aire libre.

- Muchas verduras también se escaldan antes de secarlas.
- Guarda lo seco en tarros herméticos, en un lugar fresco y oscuro.
- Es ideal para aromáticas, tomate, fruta, setas y legumbres.

## 3. Fermentar

Chucrut, encurtidos y kimchi: seguro, barato y sin electricidad, aunque requiere algo más de atención.

- La sal es clave. Las universidades dan proporciones según el producto: por ejemplo, alrededor de un **3 % para verduras ralladas** como el repollo y hasta un **5 % para piezas grandes** como pepinos o zanahorias. Con demasiada sal no fermenta; con muy poca, se estropea.
- Usa **sal sin yodo ni antiaglomerantes** (sal de conservas).
- Las verduras deben quedar **siempre bajo la salmuera**.
- La fermentación está lista cuando el **pH baja a 4,6 o menos** y deja de burbujear. Unas tiras de pH son baratas.
- Sigue **recetas probadas** y no cambies las proporciones.

## 4. Embotar (conservas en tarro): la regla que no se puede saltar

Es el método que más autonomía da, y el único con un riesgo grave si se hace mal: el **botulismo**. La toxina no siempre se ve, ni se huele, ni se nota al probar.

**La acidez decide el método:**

| Tipo de alimento | Ejemplos | Método seguro |
|---|---|---|
| **Ácido** (pH ≤ 4,6) | Fruta, mermeladas, encurtidos con vinagre, tomate **acidificado** | Baño María en agua hirviendo |
| **Poco ácido** (pH > 4,6) | Todas las verduras frescas, legumbres, carne, pescado | **Solo olla a presión para conservas** |

- El baño María **no destruye las esporas** del botulismo en alimentos poco ácidos. Hace falta llegar a unos **116 °C**, que solo alcanza una olla a presión para conservas (unas 10 libras de presión a nivel del mar, más en altitud).
- Una olla exprés de cocina **no sirve**: no tiene manómetro ni tamaño para tarros.
- Usa **solo recetas probadas**, como las de la guía del USDA (revisión de 2015) o las de servicios de extensión. Las recetas «de toda la vida» no se han comprobado en laboratorio.
- No hay métodos caseros recomendados para embotar **lácteos**.
- Si un tarro está hinchado, rezuma, salpica al abrir o huele mal, **tíralo sin probarlo**.

## 5. Organiza la despensa

- **Etiqueta** todo con contenido y fecha.
- Guarda en un lugar **fresco, seco y oscuro**.
- Rota: lo primero que entra es lo primero que se consume.
- Planifica según lo que comes de verdad, no según lo que sobra.

## Por dónde empezar

1. Congela y seca el primer año.
2. Prueba a fermentar una receta probada.
3. Empieza las conservas con alimentos ácidos al baño María.
4. Solo después, con olla a presión y recetas probadas, pasa a verduras y legumbres.`,
    },
    en: {
      slug: "home-food-preservation-safely",
      title: "Preserving food at home safely: freezing, drying, fermenting and canning",
      seoTitle: "Safe home food preservation: a practical guide | Selfree",
      meta: "Which method suits each food, when you need a pressure canner, how to avoid botulism and why only tested recipes will do.",
      excerpt: "Preserving the harvest is what turns a good garden into self-sufficiency. Which method to choose and the one rule you can't break: botulism.",
      content: `A productive garden gives a lot in a few weeks. Preserving that abundance is what turns a good garden into real self-sufficiency. This guide orders the methods from easiest to most demanding, following university extension services and public health guidance.

## 1. Start with the simplest: freezing

Preservation guides describe it as the **easiest and quickest** method.

- Most **vegetables** should be **blanched** (boiled briefly, then cooled in ice water) before freezing to keep colour, texture and flavour.
- Pack without air and **label with the date**.
- Downside: it depends on electricity. If you're off-grid, count the freezer when you [size your solar system](/en/blog/how-to-size-a-home-solar-system).

## 2. Drying

Also simple, with little equipment: a **dehydrator** or, in dry sunny climates, open air.

- Many vegetables are blanched before drying too.
- Store dried food in airtight jars somewhere cool and dark.
- Ideal for herbs, tomatoes, fruit, mushrooms and beans.

## 3. Fermenting

Sauerkraut, pickles and kimchi: safe, cheap and no electricity, though it takes a bit more attention.

- Salt is key. Universities give ratios by product: for example, around **3% for shredded vegetables** such as cabbage and up to **5% for large pieces** such as cucumbers or carrots. Too much salt and it won't ferment; too little and it spoils.
- Use **non-iodised salt without anti-caking agents** (canning or pickling salt).
- Vegetables must stay **under the brine** at all times.
- Fermentation is done when the **pH is 4.6 or lower** and bubbling stops. pH strips are cheap.
- Follow **tested recipes** and don't change the proportions.

## 4. Canning: the rule you can't break

It gives the most independence, and it's the only method with a serious risk if done wrong: **botulism**. The toxin can't always be seen, smelled or tasted.

**Acidity decides the method:**

| Food type | Examples | Safe method |
|---|---|---|
| **Acid** (pH ≤ 4.6) | Fruit, jams, vinegar pickles, **acidified** tomatoes | Boiling water bath |
| **Low-acid** (pH > 4.6) | All fresh vegetables, beans, meat, fish | **Pressure canner only** |

- A water bath **doesn't destroy botulism spores** in low-acid foods. You need about **240 °F (116 °C)**, which only a pressure canner reaches (about 10 psi at sea level, more at altitude).
- A kitchen pressure cooker **isn't a canner**: no gauge and not sized for jars.
- Use **only tested recipes**, such as the USDA Complete Guide (2015 revision) or extension services. Family recipes haven't been lab-tested.
- There are no recommended home methods for canning **dairy**.
- If a jar is bulging, leaking, spurts when opened or smells off, **throw it out without tasting**.

## 5. Organise the pantry

- **Label** everything with contents and date.
- Store somewhere **cool, dry and dark**.
- Rotate: first in, first out.
- Plan around what you actually eat, not what's left over.

## Where to start

1. Freeze and dry in year one.
2. Try one tested fermentation recipe.
3. Start canning with acid foods in a water bath.
4. Only then, with a pressure canner and tested recipes, move on to vegetables and beans.`,
    },
  },

  // ───────────────────────────── CALEFACCIÓN ─────────────────────────────
  {
    key: "home-heating",
    category: "homes",
    related: ["calefaccion-de-biomasa", "aislamiento-termico", "climatizacion-eficiente", "equipamiento-rural"],
    sources: [ESTAR_SEAL, DOE_AIR, PNNL_ATTIC, EPA_MOISTURE, CTFC_LENA, GUIA_LENAS, WVU_FIREWOOD, MIZZOU_WOOD, PSU_WOOD],
    es: {
      slug: "calefaccion-autosuficiente-aislar-y-lena",
      title: "Calefacción autosuficiente: primero aislar, después leña bien seca",
      seoTitle: "Calefacción autosuficiente: aislamiento y leña seca | Selfree",
      meta: "Por qué el aislamiento y el sellado van antes que la estufa, cuánta humedad debe tener la leña, cuánto tarda en secarse y cuánta hace falta.",
      excerpt: "La calefacción más barata es la que no necesitas. Primero sellar y aislar; después, leña por debajo del 20 % de humedad.",
      content: `En climas fríos, la calefacción es la mayor necesidad de energía de una casa, y la más difícil de cubrir solo con placas solares en invierno. Las guías de eficiencia energética coinciden en el orden: **primero reducir lo que necesitas y después producir calor**.

## 1. Sellar antes de aislar, y empezar por arriba

- **Sella las fugas de aire antes de añadir aislamiento**. Es la recomendación más repetida en las guías de ENERGY STAR.
- Las fugas que más importan están **arriba y abajo** de la casa: desván, bajo cubierta, sótano y cámaras.
- Revisa la **ventilación** antes de sellar. Cerrar una cubierta sin ventilación puede atrapar humedad y provocar moho o pudrición.
- Una **auditoría energética** con prueba de estanqueidad (*blower door*) mide las fugas antes y después.
- Después, **aísla la cubierta**, que es donde más calor se escapa, y luego muros, suelos y ventanas.

## 2. Leña: la humedad lo es todo

La leña es la fuente de calor más autosuficiente si tienes monte o acceso a ella. Pero quemar leña húmeda desperdicia buena parte del calor en evaporar agua, ensucia la chimenea y contamina.

- **Quema leña por debajo del 20 % de humedad**; idealmente entre el 15 y el 20 %.
- Recién cortada, la **encina o el roble** rondan el **40 %**, y el **pino** el **50 %**.
- Tras una temporada bien apilada baja a alrededor del 20 %. Las maderas duras y densas, como el roble o la encina, pueden necesitar **dos años**.
- La humedad **no se ve por fuera**: una guía municipal advierte que la encina con seis meses de secado aún puede tener un 40 %.
- Usa un **medidor de humedad**, que es barato. Parte un tronco y mide en la cara recién abierta.

## 3. Cómo secarla y guardarla

- **Corta y parte** la leña cuanto antes: secan las caras abiertas, no la corteza.
- Apila **separada del suelo**, con la parte de arriba cubierta y los lados abiertos al viento.
- **Compra o corta en primavera** para quemar el invierno siguiente, o el otro si es encina.

## 4. Cuánta leña hace falta

Depende mucho del clima, del aislamiento y de la estufa. Como referencia, una universidad estadounidense calcula unas **4 cuerdas** (unos 14,5 m³ apilados) en una temporada media para una casa de unos 140 m² en un clima frío continental. Tras aislar, las cifras bajan mucho.

Anota lo que quemas el primer invierno y planifica el siguiente con tu dato real.

## 5. Elegir y usar la estufa

- Una **estufa de leña moderna y cerrada** aprovecha mucho mejor el calor que una chimenea abierta.
- Dimensiónala para la casa ya aislada, no para la de antes.
- **Revisa y limpia la chimenea** antes de cada temporada y pon un **detector de monóxido de carbono**.

## 6. Otras opciones

- Si tienes placas solares, una **bomba de calor** eficiente puede cubrir la entretemporada; consulta cómo [dimensionar la instalación](/es/blog/como-dimensionar-instalacion-solar).
- Si quieres comparar estufa y caldera, leña, pellet o astilla, o saber cuánto monte necesitas para producir tu propia leña, consulta la guía de [calefacción con biomasa](/es/blog/calefaccion-con-biomasa-lena-pellet-astilla).
- En casa nueva, la orientación al sur y la inercia térmica reducen la necesidad de calefacción desde el principio.

## Errores más comunes

- Comprar una estufa grande antes de aislar.
- Quemar leña del año.
- Fiarse del «está seca» del vendedor sin medir.
- Apilar la leña tapada por completo, sin ventilación.`,
    },
    en: {
      slug: "self-sufficient-heating-insulation-and-wood",
      title: "Self-sufficient heating: insulate first, then burn properly dry wood",
      seoTitle: "Self-sufficient home heating: air sealing, insulation and dry firewood | Selfree",
      meta: "Why air sealing and insulation come before the stove, how dry firewood must be, how long it takes to season and how much you need.",
      excerpt: "The cheapest heat is the heat you don't need. Seal and insulate first; then burn wood below 20% moisture.",
      content: `In cold climates, heating is a home's biggest energy need, and the hardest to cover with solar panels alone in winter. Energy-efficiency guidance agrees on the order: **first cut what you need, then produce heat**.

## 1. Seal before you insulate, and start at the top

- **Air-seal before adding insulation**. It's ENERGY STAR's most repeated advice.
- The leaks that matter most are at the **top and bottom** of the house: attic, basement and crawlspace.
- Check **ventilation** before sealing. Sealing an attic without it can trap moisture and cause mould, rot or ice dams.
- A professional **energy assessment** with a blower door test measures leaks before and after.
- Then **insulate the attic**, where most heat escapes, and after that walls, floors and windows.

## 2. Firewood: moisture is everything

Wood is the most self-sufficient heat source if you have woodland or access to it. But burning wet wood wastes much of the heat boiling off water, dirties the chimney and pollutes.

- **Burn wood below 20% moisture**; ideally 15–20%.
- Freshly cut **oak** is around **40%**, and **pine** around **50%**.
- After a season properly stacked it drops to about 20%. Dense hardwoods such as oak can take **two years**.
- Moisture **isn't visible from outside**: one municipal firewood guide warns that holm oak dried for six months can still be at 40%.
- Use a **moisture meter**; they're cheap. Split a log and measure the fresh face.

## 3. How to season and store it

- **Cut and split** early: wood dries through split faces, not bark.
- Stack it **off the ground**, top covered and sides open to the wind.
- **Buy or cut in spring** to burn next winter, or the one after for oak.

## 4. How much you'll need

It depends heavily on climate, insulation and stove. As a reference, West Virginia University Extension estimates about **4 cords** in an average season for a 1,500 sq ft home. After insulating, that number falls a lot.

Record what you burn the first winter and plan the next one from your own figure.

## 5. Choosing and using the stove

- A **modern closed wood stove** uses heat far better than an open fireplace.
- Size it for the insulated house, not the old one.
- **Inspect and sweep the chimney** before each season and fit a **carbon monoxide detector**.

## 6. Other options

- With solar panels, an efficient **heat pump** can cover spring and autumn; see how to [size your system](/en/blog/how-to-size-a-home-solar-system).
- To compare stoves and boilers, firewood, pellets and chips, or to work out how much woodland you need to grow your own firewood, see the [biomass heating](/en/blog/biomass-heating-firewood-pellets-wood-chips) guide.
- In a new build, south-facing glazing and thermal mass cut heating needs from day one.

## Most common mistakes

- Buying a big stove before insulating.
- Burning this year's wood.
- Trusting "it's seasoned" without measuring.
- Covering the whole woodpile so it can't breathe.`,
    },
  },
  {
    key: "biomass-heating",
    category: "homes",
    related: ["calefaccion-de-biomasa", "climatizacion-eficiente", "aislamiento-termico", "equipamiento-rural"],
    sources: [CORNELL_EQUIP, CAT_WOOD, HB_BIOMASS, GBA_BIOMASS, BV_PELLET, CONS_HANDBOOK, OK_WOODLOT, ISU_FIREWOOD, NW_COPPICE, EPA_BURN, HEARTH_GASIFIER, HEARTH_COPPICE, PERMIES_WOODFUEL, EARTH911_BIOGAS, SIMPLICITY_BIOGAS],
    es: {
      slug: "calefaccion-con-biomasa-lena-pellet-astilla",
      title: "Calefacción con biomasa: leña, pellet o astilla, y cómo producir tu propio combustible",
      seoTitle: "Calefacción con biomasa: leña, pellet o astilla | Selfree",
      meta: "Estufa o caldera, leña, pellet o astilla: qué conviene a cada casa, cuánto monte hace falta para autoabastecerse de leña y cómo evitar los errores más comunes.",
      excerpt: "La leña es la opción más independiente; el pellet, la más cómoda. Cómo elegir combustible y equipo, y cuánto monte necesitas para producir tu propia leña.",
      content: `Con biomasa nos referimos a calentar la casa (y, a veces, el agua) quemando materia vegetal: **leña, pellets, astilla** o restos agrícolas como el hueso de aceituna o la cáscara de almendra. Es la forma de calefacción más autosuficiente que existe si tienes monte o acceso a él, pero cada combustible pide un aparato, un almacén y una rutina distintos. Esta guía te ayuda a elegir. Cómo secar y guardar la leña lo explicamos en la guía de [calefacción autosuficiente](/es/blog/calefaccion-autosuficiente-aislar-y-lena).

Antes de nada: **aísla primero**. Cuanto menos calor pierda la casa, más pequeño (y barato) será el equipo y menos combustible tendrás que preparar.

## 1. ¿Qué combustible te conviene?

| | Leña | Pellet | Astilla |
|---|---|---|---|
| Autosuficiencia | Máxima si tienes monte | Depende de comprarlo | Alta si tienes monte y maquinaria |
| Trabajo | Cortar, partir, secar y cargar a mano | Casi nulo: se compra en sacos o a granel | Astillar y secar; carga automática |
| Humedad al quemar | Menos del 20 % (hay que secarla) | Menos del 10 % de fábrica | Debe secarse antes de usar |
| Espacio de almacén | Mucho | Medio (seco y a cubierto) | Mucho |
| Para quién | Quien está en casa y disfruta con la leña | Quien quiere comodidad | Fincas grandes o varias viviendas |

Lo que repiten especialistas y propietarios: **la leña es la opción más independiente; el pellet, la más cómoda; la astilla, la más barata por kWh pero solo compensa a gran escala**, porque las calderas de astilla suelen empezar en unos 50 kW.

## 2. ¿Estufa o caldera?

- **Estufa**: calienta la estancia donde está y, con buena distribución, la casa entera si es pequeña y está bien aislada. Es la opción más sencilla y barata.
- **Caldera**: calienta el agua de los radiadores o del suelo radiante y, a menudo, el agua caliente sanitaria. Cuesta bastante más y ocupa un cuarto técnico, pero reparte el calor por toda la casa.

### La estufa de leña

- **No necesita electricidad**: sigue calentando en un apagón. Los propietarios lo valoran mucho en casas aisladas.
- Hay que cargarla cada pocas horas y el calor es menos regular que con pellet.
- Elige un **modelo cerrado y moderno**: aprovecha mucho mejor la leña que una chimenea abierta.

### La estufa de pellets

- **Automática**: tiene tolva, termostato y, a menudo, programación. La cargas una vez al día o cada pocos días.
- **Necesita electricidad** para el ventilador y el sinfín que lleva el pellet: **se apaga en un apagón**. Si dependes de placas solares, cuenta con su consumo (sobre todo en el encendido) o prevé una alternativa.
- Necesita una **limpieza a fondo al menos una vez al año** además de vaciar la ceniza.

### La caldera de leña de gasificación

- Quema la leña en dos fases y alcanza rendimientos muy altos con leña seca.
- Necesita un **depósito de inercia**: un gran tanque de agua que guarda el calor para que la caldera trabaje siempre a pleno rendimiento. La regla orientativa de los instaladores es de **unos 50 litros por kW** de caldera.
- Los usuarios que la tienen coinciden: sin depósito de inercia, la caldera se ahoga, ensucia la chimenea y gasta más leña.

### La caldera de pellets

- La más cómoda: con un silo o almacén a granel se **llena una o dos veces al año** y la ceniza se vacía con una frecuencia parecida en los modelos modernos.
- Es la opción más cara de comprar, y como la estufa de pellets, **necesita electricidad**.

## 3. ¿Puedes producir tu propia leña?

Es la pregunta clave para ser autosuficiente con biomasa. Las cifras orientativas de servicios forestales y manuales de gestión:

- Un **monte bajo (tallar y dejar rebrotar)** bien gestionado produce unas **3 toneladas de leña seca por hectárea y año**.
- Con esa cifra, una casa familiar que quiera cubrir toda su calefacción con leña necesitaría en torno a **3 hectáreas**; en una casa bien aislada, bastante menos.
- Un **bosque sin gestionar** crece mucho más despacio: algunos servicios forestales calculan un tercio de esa cifra.
- Por debajo de **una hectárea** el monte bajo rinde menos, porque los árboles de alrededor dan sombra a los rebrotes.

**Antes de calcular, mide tu consumo real** un invierno: los propietarios con experiencia recomiendan anotar cada carga o cada saco. Con ese dato y el crecimiento de tu monte sabrás si puedes autoabastecerte o tendrás que comprar parte.

Especies que rebrotan bien tras el corte: **encina, roble, castaño, fresno, avellano y sauce**. El sauce y el álamo crecen muy deprisa pero dan menos calor por volumen.

## 4. El pellet: cómo comprarlo bien

- Compra pellet con **certificado de calidad** (por ejemplo, la clase **A1** del sello **ENplus**): garantiza poca ceniza y humedad baja.
- Un pellet malo deja **mucha ceniza y escoria**, obliga a limpiar más y puede atascar la estufa.
- Guárdalo **en interior, seco y separado del suelo**. Un saco que coge humedad se deshace en serrín.
- Comprar **todo el invierno de una vez en primavera o verano** suele salir más barato y evita quedarse sin suministro.

## 5. Cenizas, chimenea y seguridad

- **Detector de monóxido de carbono** junto a cada estufa o caldera, y otro en los dormitorios.
- **Deshollina** la chimenea antes de cada temporada; más a menudo si quemas leña poco seca.
- Las **cenizas pueden mantener brasas durante días**: guárdalas en un **cubo metálico con tapa**, en el exterior y lejos de la casa y la leña.
- La ceniza de **leña limpia** es un buen aporte de potasio y calcio para el huerto, **en poca cantidad**: sube el pH del suelo. No la uses en plantas que prefieren suelo ácido ni si tu suelo ya es calizo. **Nunca uses ceniza de madera pintada, tratada o de aglomerado**.

## 6. Otras biomasas: biogás casero

Los **biodigestores domésticos** convierten restos de cocina y estiércol en gas para cocinar y en abono líquido. Lo que cuentan quienes los usan:

- Funcionan bien en **climas cálidos**; con frío la producción cae mucho salvo que estén en un lugar templado.
- Necesitan **alimentarse a diario** con restos orgánicos.
- Dan gas para **unas horas de cocina al día**, no para calefacción.

Son un buen complemento en una casa con huerto y animales, no un sustituto de la estufa.

## Errores más comunes

- Comprar la estufa o caldera **antes de aislar**, y quedarse con un equipo demasiado grande que trabaja ahogado.
- Elegir **pellet en una casa sin electricidad fiable** y quedarse sin calefacción en un apagón.
- Instalar una caldera de leña **sin depósito de inercia**.
- **Quemar leña húmeda** o pellet de mala calidad.
- Calcular el monte necesario **sin medir antes el consumo real**.
- Tirar la ceniza **caliente** en un cubo de plástico o junto a la leñera.`,
    },
    en: {
      slug: "biomass-heating-firewood-pellets-wood-chips",
      title: "Biomass heating: firewood, pellets or wood chips, and how to grow your own fuel",
      seoTitle: "Biomass heating: firewood, pellets or wood chips | Selfree",
      meta: "Stove or boiler; firewood, pellets or chips: what suits each home, how much woodland you need to supply your own firewood and the most common mistakes.",
      excerpt: "Firewood is the most independent option; pellets the most convenient. How to choose fuel and appliance, and how much woodland you need to grow your own firewood.",
      content: `By biomass we mean heating the house (and sometimes the water) by burning plant material: **firewood, pellets, wood chips** or farm residues such as olive pits or nut shells. It's the most self-sufficient kind of heating there is if you have woodland or access to it, but each fuel calls for its own appliance, storage and routine. This guide helps you choose. How to season and store firewood is covered in the [self-sufficient heating](/en/blog/self-sufficient-heating-insulation-and-wood) guide.

First things first: **insulate first**. The less heat the house loses, the smaller (and cheaper) the appliance and the less fuel you'll need to prepare.

## 1. Which fuel suits you?

| | Firewood | Pellets | Wood chips |
|---|---|---|---|
| Self-sufficiency | Highest if you have woodland | Depends on buying them | High with woodland and machinery |
| Work | Cut, split, season and load by hand | Almost none: bought in bags or bulk | Chip and dry; automatic feed |
| Moisture when burned | Below 20% (must be seasoned) | Below 10% from the factory | Must be dried before use |
| Storage space | A lot | Medium (dry and covered) | A lot |
| Best for | People at home who enjoy working with wood | People who want convenience | Large properties or several homes |

What specialists and owners keep repeating: **firewood is the most independent option; pellets the most convenient; chips the cheapest per kWh but only worth it at scale**, because chip boilers usually start at around 50 kW.

## 2. Stove or boiler?

- **Stove**: heats the room it's in and, with good air movement, the whole house if it's small and well insulated. It's the simplest and cheapest option.
- **Boiler**: heats the water for radiators or underfloor heating and often hot water too. It costs considerably more and needs a plant room, but spreads the heat through the whole house.

### The wood stove

- **Needs no electricity**: it keeps heating in a power cut. Owners of remote homes value this highly.
- It needs loading every few hours, and the heat is less even than with pellets.
- Choose a **modern closed stove**: it gets far more out of the wood than an open fireplace.

### The pellet stove

- **Automatic**: hopper, thermostat and often a timer. You fill it once a day or every few days.
- **Needs electricity** for the fan and the auger that feeds the pellets: **it stops in a power cut**. If you rely on solar panels, allow for its consumption (especially at ignition) or plan a backup.
- Needs a **thorough clean at least once a year** on top of emptying the ash.

### The wood gasification boiler

- Burns the wood in two stages and reaches very high efficiencies with dry wood.
- Needs a **buffer tank**: a large water tank that stores the heat so the boiler always runs flat out. Installers' rule of thumb is **about 50 litres per kW** of boiler.
- Users who own one agree: without a buffer tank the boiler smoulders, dirties the chimney and burns more wood.

### The pellet boiler

- The most convenient: with a bulk store it's **filled once or twice a year**, and modern units need the ash emptying about as often.
- It's the most expensive option to buy and, like the pellet stove, **needs electricity**.

## 3. Can you grow your own firewood?

This is the key question for biomass self-sufficiency. Indicative figures from forestry services and management handbooks:

- Well-managed **coppice (cut and let regrow)** produces about **3 tonnes of air-dried wood per hectare per year** (roughly a cord per acre).
- At that rate, a family home heating entirely with wood would need around **3 hectares (7.5 acres)**; a well-insulated house, much less.
- An **unmanaged woodland** grows much more slowly: some forestry services estimate a third of that figure.
- Below **one hectare** coppice yields less, because the surrounding trees shade the regrowth.

**Before you calculate, measure your real consumption** for one winter: experienced owners recommend logging every load or bag. With that figure and your woodland's growth you'll know whether you can supply yourself or will need to buy some.

Species that regrow well after cutting: **oak, sweet chestnut, ash, hazel and willow**. Willow and poplar grow very fast but give less heat per volume.

## 4. Pellets: buying them well

- Buy pellets with a **quality certification** (for example class **A1** of the **ENplus** mark): it guarantees low ash and low moisture.
- Poor pellets leave **lots of ash and clinker**, mean more cleaning and can jam the stove.
- Store them **indoors, dry and off the floor**. A bag that takes on damp crumbles into sawdust.
- Buying **the whole winter's supply in spring or summer** is usually cheaper and avoids running out.

## 5. Ash, chimney and safety

- A **carbon monoxide detector** next to every stove or boiler, and another in the bedrooms.
- **Sweep the chimney** before each season; more often if you burn wood that isn't fully dry.
- **Ash can hold live embers for days**: keep it in a **metal bucket with a lid**, outdoors and away from the house and the woodpile.
- Ash from **clean wood** is a good source of potassium and calcium for the garden, **in small amounts**: it raises soil pH. Don't use it on acid-loving plants or on soil that's already alkaline. **Never use ash from painted or treated wood, or chipboard**.

## 6. Other biomass: home biogas

**Home biodigesters** turn kitchen scraps and manure into cooking gas and liquid fertiliser. What their users report:

- They work well in **warm climates**; in the cold, output drops sharply unless they're kept somewhere mild.
- They need **feeding every day** with organic scraps.
- They provide gas for **a few hours of cooking a day**, not for heating.

They're a good complement in a home with a garden and animals, not a replacement for the stove.

## Most common mistakes

- Buying the stove or boiler **before insulating**, and ending up with an oversized appliance that smoulders.
- Choosing **pellets in a home without reliable electricity** and losing heat in a power cut.
- Installing a wood boiler **without a buffer tank**.
- **Burning wet wood** or poor-quality pellets.
- Working out how much woodland you need **without measuring real consumption first**.
- Tipping **hot** ash into a plastic bucket or next to the woodpile.`,
    },
  },
];
