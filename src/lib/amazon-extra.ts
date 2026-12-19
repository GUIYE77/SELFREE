/**
 * Amazon searches and recommended models for the extended catalogue (scripts/seed-data/products-extra.ts).
 * Searches use the words people type in each store. Models are only listed where a published test or
 * buyer's guide backs them (source linked); everything else is a plain search. Ireland and Canada are
 * filled from the UK and US entries by amazon.ts.
 */
import type { AmazonSearch, ModelPick } from "./amazon";

type Row = [es: string, en: string, de: string, fr: string, ES: string, US: string, UK: string, AU: string, DE: string, FR: string];

const S: Record<string, Row[]> = {
  "estacion-de-energia-portatil": [["Estaciones de energía portátiles", "Portable power stations", "Powerstations", "Stations d’énergie portables", "estación de energía portátil", "portable power station", "portable power station", "portable power station", "Powerstation", "station électrique portable"]],
  "panel-solar-plegable": [["Paneles solares plegables", "Folding solar panels", "Faltbare Solarmodule", "Panneaux solaires pliables", "panel solar plegable portátil", "portable folding solar panel", "portable folding solar panel", "folding solar panel", "faltbares Solarmodul", "panneau solaire pliable"]],
  "aerogenerador-domestico": [["Aerogeneradores domésticos", "Small wind turbines", "Kleinwindanlagen", "Éoliennes domestiques", "aerogenerador doméstico 12V", "wind turbine generator home", "wind turbine generator 12v", "wind turbine generator", "Windgenerator 12V", "éolienne domestique"]],
  "solar-termico-agua-caliente": [["Calentadores solares de agua", "Solar water heaters", "Solarthermie", "Chauffe-eau solaires", "termo solar agua caliente", "solar water heater", "solar thermal water heater", "solar hot water", "Solarthermie Kollektor", "chauffe-eau solaire"]],
  "monitor-de-energia": [["Monitores de consumo eléctrico", "Home energy monitors", "Energiemonitore", "Moniteurs d’énergie", "monitor consumo eléctrico", "home energy monitor", "home energy monitor", "home energy monitor", "Energiemonitor Stromzähler", "compteur consommation électrique"]],
  "microturbina-hidroelectrica": [["Microturbinas hidráulicas", "Micro-hydro turbines", "Kleinwasserkraft", "Micro-turbines hydrauliques", "microturbina hidráulica", "micro hydro turbine generator", "micro hydro turbine", "micro hydro turbine", "Wasserturbine Generator", "micro turbine hydraulique"]],
  "filtro-de-agua-por-gravedad": [["Filtros por gravedad", "Gravity water filters", "Schwerkraft-Wasserfilter", "Filtres par gravité", "filtro de agua por gravedad", "gravity water filter", "gravity water filter", "gravity water filter", "Schwerkraft Wasserfilter", "filtre à eau par gravité"]],
  "desinfeccion-uv": [["Esterilizadores UV de agua", "UV water sterilisers", "UV-Wasserentkeimung", "Stérilisateurs UV", "esterilizador UV agua", "UV water purifier whole house", "UV water steriliser", "UV water steriliser", "UV Wasserentkeimung", "stérilisateur UV eau"]],
  "kit-analisis-de-agua": [["Kits de análisis de agua", "Water test kits", "Wassertests", "Kits d’analyse d’eau", "kit análisis agua potable", "drinking water test kit", "water test kit", "water test kit", "Wassertest Trinkwasser", "kit analyse eau potable"]],
  "bomba-manual-de-agua": [["Bombas manuales de pozo", "Hand well pumps", "Schwengelpumpen", "Pompes manuelles", "bomba manual de agua pozo", "hand well pump", "hand water pump cast iron", "hand water pump", "Schwengelpumpe", "pompe à eau manuelle"]],
  "reutilizacion-aguas-grises": [["Aguas grises", "Greywater systems", "Grauwasser", "Eaux grises", "desviador aguas grises", "greywater diverter", "greywater diverter", "greywater diverter", "Grauwasser Anlage", "récupérateur eaux grises"]],
  "bano-seco-compostador": [["Inodoros secos", "Composting toilets", "Trockentrenntoiletten", "Toilettes sèches", "inodoro seco compostador", "composting toilet", "composting toilet", "composting toilet", "Trockentrenntoilette", "toilette sèche"]],
  "depuradora-aguas-residuales": [["Fosas sépticas", "Septic tanks", "Kleinkläranlagen", "Fosses septiques", "fosa séptica", "septic tank", "septic tank", "septic tank", "Kleinkläranlage", "fosse septique"]],
  "compostador-domestico": [["Compostadores", "Composters", "Komposter", "Composteurs", "compostador jardín", "compost tumbler", "compost bin", "compost tumbler", "Komposter", "composteur de jardin"]],
  "vermicompostador": [["Vermicompostadores", "Worm farms", "Wurmkomposter", "Lombricomposteurs", "vermicompostador", "worm composting bin", "wormery", "worm farm", "Wurmkomposter", "lombricomposteur"]],
  "bandejas-de-semillero": [["Semilleros", "Seed trays", "Anzuchtschalen", "Plateaux de semis", "bandeja semillero alveolos", "seed starter trays", "seed trays with lid", "seed raising trays", "Anzuchtschale", "plateau semis alvéolé"]],
  "kit-conservacion-de-semillas": [["Conservación de semillas", "Seed storage", "Saatgut aufbewahren", "Conservation des graines", "sobres semillas y gel de sílice", "seed storage containers", "seed storage box", "seed storage box", "Saatgut Aufbewahrung", "boîte rangement graines"]],
  "trituradora-de-restos-vegetales": [["Biotrituradoras", "Garden shredders", "Gartenhäcksler", "Broyeurs de végétaux", "biotrituradora", "wood chipper shredder", "garden shredder", "garden mulcher", "Gartenhäcksler", "broyeur de végétaux"]],
  "medidor-de-suelo": [["Análisis de suelo", "Soil test kits", "Bodentests", "Analyse du sol", "kit análisis suelo pH NPK", "soil test kit", "soil test kit", "soil pH test kit", "Bodentest", "kit analyse sol"]],
  "sistema-de-hidroponia": [["Hidroponía", "Hydroponic systems", "Hydrokultur", "Hydroponie", "kit hidroponía", "hydroponic growing system", "hydroponic growing system", "hydroponic system", "Hydrokultur System", "système hydroponique"]],
  "cubos-alimentarios-hermeticos": [["Cubos alimentarios", "Food-grade buckets", "Lebensmitteleimer", "Seaux alimentaires", "cubo alimentario hermético", "food grade bucket with gamma lid", "food grade bucket with lid", "food grade bucket", "Lebensmitteleimer mit Deckel", "seau alimentaire hermétique"]],
  "tarros-para-conservas": [["Tarros de conserva", "Canning jars", "Einkochgläser", "Bocaux", "tarros conserva", "mason jars canning", "Kilner preserve jars", "preserving jars", "Einkochgläser", "bocaux conserve"], ["Utensilios para conservas", "Canning tools", "Einkoch-Zubehör", "Ustensiles de conserve", "kit utensilios conservas", "canning kit tools", "jam making kit", "preserving kit", "Einkochzubehör", "kit ustensiles conserves"]],
  "olla-conservas-a-presion": [["Ollas para conservas a presión", "Pressure canners", "Druck-Einkochtöpfe", "Autoclaves", "olla esterilizadora conservas", "pressure canner", "pressure canner", "pressure canner", "Einkochtopf mit Druck", "autoclave stérilisateur"]],
  "molino-de-cereales-manual": [["Molinos de cereales", "Grain mills", "Getreidemühlen", "Moulins à céréales", "molino de cereales manual", "hand grain mill", "hand grain mill", "grain mill", "Getreidemühle", "moulin à céréales"]],
  "fermentadores": [["Fermentación", "Fermentation crocks", "Gärtöpfe", "Fermentation", "kit fermentación tarro", "fermentation crock", "fermentation crock", "fermentation kit", "Gärtopf", "pot lactofermentation"]],
  "almacenamiento-raices-tuberculos": [["Guardar patatas y cebollas", "Root vegetable storage", "Kartoffellagerung", "Stockage des légumes", "caja guardar patatas", "potato storage bin", "potato storage sack", "potato storage", "Kartoffel Aufbewahrung", "conservateur pommes de terre"]],
  "horno-solar": [["Hornos solares", "Solar cookers", "Solarkocher", "Fours solaires", "horno solar", "solar oven", "solar cooker", "solar oven", "Solarkocher", "four solaire"]],
  "incubadora-de-huevos": [["Incubadoras", "Egg incubators", "Brutapparate", "Couveuses", "incubadora huevos automática", "egg incubator", "egg incubator", "egg incubator", "Brutautomat", "couveuse automatique"]],
  "comederos-bebederos-automaticos": [["Comederos y bebederos", "Feeders and waterers", "Futter- und Tränkeautomaten", "Mangeoires et abreuvoirs", "comedero automático gallinas", "chicken feeder and waterer", "chicken feeder and drinker", "chicken feeder", "Futterautomat Hühner", "mangeoire poules"]],
  "cercado-electrico-solar": [["Pastores eléctricos solares", "Solar fence energisers", "Solar-Weidezaungeräte", "Électrificateurs solaires", "pastor eléctrico solar", "solar fence charger", "solar electric fence energiser", "solar fence energiser", "Solar Weidezaungerät", "électrificateur clôture solaire"], ["Mallas eléctricas para aves", "Poultry netting", "Geflügelnetz", "Filet volailles", "malla eléctrica gallinas", "electric poultry netting", "electric poultry netting", "poultry netting electric", "Geflügelnetz", "filet électrifié volailles"]],
  "equipo-de-ordeno": [["Ordeñadoras", "Milking machines", "Melkmaschinen", "Trayeuses", "ordeñadora cabras", "goat milking machine", "goat milking machine", "milking machine", "Melkmaschine Ziege", "trayeuse chèvre"]],
  "equipo-para-queso": [["Elaboración de queso", "Cheese making", "Käse selber machen", "Fabrication de fromage", "kit hacer queso", "cheese making kit", "cheese making kit", "cheese making kit", "Käse selber machen Set", "kit fabrication fromage"]],
  "cocina-de-lena": [["Cocinas de leña", "Wood cookstoves", "Holzherde", "Cuisinières à bois", "cocina de leña con horno", "wood cook stove", "wood burning range cooker", "wood cook stove", "Holzherd", "cuisinière à bois"]],
  "kit-para-hacer-jabon": [["Hacer jabón", "Soap making", "Seife herstellen", "Fabrication de savon", "kit hacer jabón", "soap making kit", "soap making kit", "soap making kit", "Seife selber machen Set", "kit fabrication savon"]],
  "lavado-manual-de-ropa": [["Lavado manual", "Manual washers", "Handwaschgeräte", "Lavage manuel", "lavadora manual", "manual washing machine", "manual washing machine", "portable hand washer", "Handwaschmaschine", "machine à laver manuelle"]],
  "tendedero-solar": [["Tendederos", "Clotheslines", "Wäscheständer", "Étendoirs", "tendedero exterior", "outdoor clothesline", "rotary washing line", "clothesline", "Wäschespinne", "étendoir parapluie"]],
  "banco-de-trabajo": [["Bancos de trabajo", "Workbenches", "Werkbänke", "Établis", "banco de trabajo", "workbench", "workbench", "workbench", "Werkbank", "établi"]],
  "tornillo-de-banco": [["Tornillos de banco", "Bench vises", "Schraubstöcke", "Étaux", "tornillo de banco", "bench vise", "bench vice", "bench vice", "Schraubstock", "étau d’établi"]],
  "equipo-de-soldadura": [["Soldadoras inverter", "Welders", "Schweißgeräte", "Postes à souder", "soldador inverter", "welder", "welder inverter", "welder inverter", "Schweißgerät Inverter", "poste à souder inverter"], ["Caretas de soldar", "Welding helmets", "Schweißhelme", "Masques de soudure", "careta soldar automática", "auto darkening welding helmet", "auto darkening welding helmet", "auto darkening welding helmet", "Automatik Schweißhelm", "masque soudure automatique"]],
  "compresor-de-aire": [["Compresores", "Air compressors", "Kompressoren", "Compresseurs", "compresor de aire silencioso", "quiet air compressor", "air compressor", "air compressor", "Kompressor leise", "compresseur silencieux"]],
  "afiladora-de-herramientas": [["Afiladores", "Sharpeners", "Schärfgeräte", "Affûteurs", "piedra de afilar", "knife and tool sharpener", "sharpening stone", "sharpening stone", "Schleifstein", "pierre à aiguiser"]],
  "detector-de-monoxido": [["Detectores de CO", "CO alarms", "CO-Melder", "Détecteurs de CO", "detector monóxido de carbono", "carbon monoxide detector", "carbon monoxide alarm", "carbon monoxide alarm", "CO Melder", "détecteur monoxyde de carbone"]],
  "detector-de-humo": [["Detectores de humo", "Smoke alarms", "Rauchmelder", "Détecteurs de fumée", "detector de humo", "smoke detector", "smoke alarm", "smoke alarm", "Rauchmelder", "détecteur de fumée"]],
  "extintor-domestico": [["Extintores", "Fire extinguishers", "Feuerlöscher", "Extincteurs", "extintor polvo ABC", "fire extinguisher home", "fire extinguisher", "fire extinguisher", "Feuerlöscher", "extincteur"], ["Mantas ignífugas", "Fire blankets", "Löschdecken", "Couvertures anti-feu", "manta ignífuga", "fire blanket", "fire blanket", "fire blanket", "Löschdecke", "couverture anti-feu"]],
  "radio-de-emergencia": [["Radios de emergencia", "Emergency radios", "Notfallradios", "Radios d’urgence", "radio emergencia manivela", "emergency crank radio", "wind up radio", "emergency radio", "Kurbelradio", "radio manivelle"]],
  "kit-para-hacer-velas": [["Hacer velas", "Candle making", "Kerzen gießen", "Fabrication de bougies", "kit hacer velas", "candle making kit", "candle making kit", "candle making kit", "Kerzen gießen Set", "kit fabrication bougies"]],
  "kit-de-costura": [["Costura", "Sewing", "Nähen", "Couture", "kit de costura", "sewing kit", "sewing kit", "sewing kit", "Nähset", "kit de couture"], ["Máquinas de coser mecánicas", "Mechanical sewing machines", "Mechanische Nähmaschinen", "Machines à coudre mécaniques", "máquina de coser mecánica", "mechanical sewing machine", "mechanical sewing machine", "sewing machine", "mechanische Nähmaschine", "machine à coudre mécanique"]],
  "herramientas-de-carpinteria": [["Formones y cepillos", "Chisels and planes", "Stechbeitel und Hobel", "Ciseaux et rabots", "juego formones carpintero", "wood chisel set", "wood chisel set", "wood chisel set", "Stechbeitel Set", "jeu de ciseaux à bois"], ["Serruchos", "Hand saws", "Handsägen", "Scies à main", "serrucho carpintero", "japanese pull saw", "tenon saw", "japanese saw", "Japansäge", "scie japonaise"]],
  "kit-reparacion-calzado": [["Reparación de calzado", "Shoe repair", "Schuhreparatur", "Réparation de chaussures", "kit reparación calzado", "shoe repair kit", "shoe repair kit", "shoe repair kit", "Schuhreparatur Set", "kit réparation chaussures"]],
};

export const EXTRA_SEARCHES: Record<string, AmazonSearch[]> = Object.fromEntries(
  Object.entries(S).map(([slug, rows]) => [slug, rows.map(([es, en, de, fr, ES, US, UK, AU, DE, FR]) => ({ es, en, de, fr, q: { ES, US, UK, AU, DE, FR } }))]),
);

type Txt = { es: string; en: string; de?: string; fr?: string };
const pick = (name: Txt, why: Txt, source: [string, string], q: ModelPick["q"]): ModelPick => ({ name, why, source: { name: source[0], url: source[1] }, q });
const BV = (topic: string, url: string): [string, string] => [`Bob Vila: ${topic}`, url];

export const EXTRA_PICKS: Record<string, ModelPick[]> = {
  "panel-solar-plegable": [
    pick({ es: "Renogy 200 W (panel portátil plegable)", en: "Renogy 200W portable solar panel", de: "Renogy 200 W (faltbares Solarmodul)", fr: "Renogy 200 W (panneau solaire pliable)" },
      { es: "Elección de los editores de OutdoorGearLab entre los paneles portátiles por su rendimiento en sus pruebas. Comprueba que el conector sea compatible con tu estación.", en: "OutdoorGearLab Editors' Choice among portable panels for its performance in their tests. Check the connector matches your power station.", de: "Editors' Choice von OutdoorGearLab unter den tragbaren Modulen wegen seiner Leistung in den Tests. Prüfe, ob der Stecker zu deiner Powerstation passt.", fr: "Choix de la rédaction d’OutdoorGearLab parmi les panneaux portables pour ses performances en test. Vérifiez que le connecteur convient à votre station." },
      ["OutdoorGearLab: Renogy 200W Portable", "https://www.outdoorgearlab.com/reviews/camping-and-hiking/solar-power-station/renogy-200w-portable"],
      { ES: "Renogy panel solar plegable 200W", US: "Renogy 200W portable solar panel", UK: "Renogy 200W portable solar panel", AU: "Renogy 200W portable solar panel", DE: "Renogy 200W faltbares Solarmodul", FR: "Renogy panneau solaire pliable 200W" }),
  ],
  "monitor-de-energia": [
    pick({ es: "Emporia Vue 3 (monitor de energía)", en: "Emporia Vue 3 energy monitor" },
      { es: "Recomendado por EnergySage por medir el consumo de toda la casa y de cada circuito a buen precio. Modelo para cuadros eléctricos de Norteamérica: la instalación debe hacerla un electricista.", en: "Recommended by EnergySage for whole-home and per-circuit monitoring at a good price. Built for North American panels: have an electrician install it." },
      ["EnergySage: best home energy monitors", "https://www.energysage.com/energy-products/energy-monitors/"], { US: "Emporia Vue 3 energy monitor" }),
  ],
  "kit-analisis-de-agua": [
    pick({ es: "Safe Home Ultimate (análisis de laboratorio)", en: "Safe Home Ultimate (lab test)" },
      { es: "La opción más completa de la comparativa de Bob Vila: envías la muestra a un laboratorio certificado y recibes cientos de parámetros.", en: "The most thorough option in Bob Vila's comparison: you mail a sample to a certified lab and get hundreds of parameters." },
      BV("best water test kits", "https://www.bobvila.com/reviews/best-water-test-kit/"), { US: "Safe Home Ultimate water test kit" }),
    pick({ es: "Varify 17 en 1 (tiras de análisis)", en: "Varify 17-in-1 test strips" },
      { es: "Tiras rápidas recomendadas por Bob Vila para controles frecuentes en casa. Orientativas: no sustituyen a un análisis de laboratorio.", en: "Quick strips recommended by Bob Vila for frequent checks at home. Indicative only: not a substitute for a lab test." },
      BV("best water test kits", "https://www.bobvila.com/reviews/best-water-test-kit/"), { US: "Varify 17 in 1 water test strips" }),
  ],
  "bano-seco-compostador": [
    pick({ es: "Nature’s Head (inodoro compostador)", en: "Nature’s Head composting toilet" },
      { es: "La mejor opción general en la comparativa de Bob Vila: separa la orina, tiene ventilador y es muy usado en caravanas, barcos y cabañas.", en: "Top pick in Bob Vila's comparison: separates urine, has a fan and is widely used in vans, boats and cabins." },
      BV("best composting toilets", "https://www.bobvila.com/articles/best-composting-toilet/"), { US: "Nature's Head composting toilet", UK: "Nature's Head composting toilet", AU: "Nature's Head composting toilet" }),
    pick({ es: "Separett Villa (inodoro separador)", en: "Separett Villa urine-diverting toilet", de: "Separett Villa (Trenntoilette)", fr: "Separett Villa (toilettes à séparation)" },
      { es: "Mejor opción general según Futurism: modelo sueco con separación de orina y ventilador, pensado para uso diario en casa.", en: "Best overall according to Futurism: a Swedish urine-diverting model with a fan, built for daily home use.", de: "Laut Futurism die beste Wahl insgesamt: schwedisches Trennmodell mit Lüfter für den täglichen Gebrauch zu Hause.", fr: "Meilleur choix global selon Futurism : modèle suédois à séparation d’urine avec ventilateur, conçu pour un usage quotidien." },
      ["Futurism: best composting toilets", "https://futurism.com/best-compost-toilets"], { ES: "Separett Villa", UK: "Separett Villa", DE: "Separett Villa Trenntoilette", FR: "Separett Villa toilette sèche" }),
  ],
  "compostador-domestico": [
    pick({ es: "Maze 65 galones (compostador giratorio)", en: "Maze 65-gallon compost tumbler" },
      { es: "Mejor compostador giratorio en las pruebas de Bob Vila: dos cámaras para ir llenando una mientras madura la otra.", en: "Best compost tumbler in Bob Vila's tests: two chambers so one fills while the other matures." },
      BV("best compost tumblers", "https://www.bobvila.com/reviews/best-compost-tumblers/"), { US: "Maze compost tumbler 65 gallon", AU: "Maze compost tumbler" }),
  ],
  "vermicompostador": [
    pick({ es: "Worm Factory 360 (vermicompostador)", en: "Worm Factory 360 wormery" },
      { es: "La mejor opción general en la comparativa de Family Handyman: bandejas apilables ampliables y grifo para el lixiviado.", en: "Best overall in Family Handyman's comparison: expandable stacking trays and a tap for the liquid." },
      ["Family Handyman: best worm composting bins", "https://www.familyhandyman.com/list/best-worm-composting-bin/"], { US: "Worm Factory 360", UK: "Worm Factory 360", AU: "Worm Factory 360" }),
  ],
  "bandejas-de-semillero": [
    pick({ es: "Bootstrap Farmer 1020 (bandejas reforzadas)", en: "Bootstrap Farmer 1020 trays" },
      { es: "Bandejas gruesas y reutilizables recomendadas por Bob Vila: aguantan años, frente a las finas que se rompen en una temporada.", en: "Thick, reusable trays recommended by Bob Vila: they last years, unlike thin trays that crack in a season." },
      BV("best seed starting trays", "https://www.bobvila.com/reviews/best-seed-starting-trays/"), { US: "Bootstrap Farmer 1020 trays" }),
  ],
  "trituradora-de-restos-vegetales": [
    pick({ es: "Bosch AXT 25 TC (biotrituradora silenciosa)", en: "Bosch AXT 25 TC quiet shredder", de: "Bosch AXT 25 TC (Leisehäcksler)", fr: "Bosch AXT 25 TC (broyeur silencieux)" },
      { es: "Sistema de rodillo, mucho más silencioso que el de cuchillas, y ramas de hasta unos 45 mm según la comparativa de T3.", en: "Roller system, much quieter than blades, taking branches up to about 45 mm according to T3's comparison.", de: "Walzensystem, deutlich leiser als Messer, für Äste bis etwa 45 mm laut dem Vergleich von T3.", fr: "Système à rouleau, bien plus silencieux qu’à lames, pour des branches jusqu’à environ 45 mm selon le comparatif de T3." },
      ["T3: Bosch AXT 25 TC vs AXT Rapid 2200", "https://www.t3.com/us/news/bosch-axt-25-tc-vs-bosch-axt-rapid-2200-two-top-garden-shredders-compared"], { ES: "Bosch AXT 25 TC", UK: "Bosch AXT 25 TC", DE: "Bosch AXT 25 TC", FR: "Bosch AXT 25 TC" }),
  ],
  "medidor-de-suelo": [
    pick({ es: "Luster Leaf Rapitest 1662 (kit químico)", en: "Luster Leaf Rapitest 1662 soil kit" },
      { es: "Kit de reactivos recomendado por Bob Vila para medir pH, nitrógeno, fósforo y potasio en casa de forma sencilla.", en: "Reagent kit recommended by Bob Vila to test pH, nitrogen, phosphorus and potassium at home simply." },
      BV("best soil test kits", "https://www.bobvila.com/reviews/best-soil-test-kit/"), { US: "Luster Leaf 1662 Rapitest soil test kit", UK: "Rapitest soil test kit" }),
    pick({ es: "MySoil (análisis de laboratorio)", en: "MySoil lab soil test" },
      { es: "Análisis de laboratorio por correo recomendado por Bob Vila, con nutrientes y recomendaciones de abonado.", en: "Mail-in lab analysis recommended by Bob Vila, with nutrients and fertiliser recommendations." },
      BV("best soil test kits", "https://www.bobvila.com/reviews/best-soil-test-kit/"), { US: "MySoil soil test kit" }),
  ],
  "sistema-de-hidroponia": [
    pick({ es: "Click & Grow Smart Garden 3", en: "Click & Grow Smart Garden 3", de: "Click & Grow Smart Garden 3", fr: "Click & Grow Smart Garden 3" },
      { es: "Recomendado por Bob Vila como huerto de interior sencillo para aromáticas y hojas: luz LED y riego automáticos.", en: "Recommended by Bob Vila as a simple indoor garden for herbs and greens: automatic LED light and watering.", de: "Von Bob Vila empfohlen als einfacher Indoor-Garten für Kräuter und Salate: automatisches LED-Licht und Bewässerung.", fr: "Recommandé par Bob Vila comme potager d’intérieur simple pour aromatiques et salades : LED et arrosage automatiques." },
      BV("best hydroponic systems", "https://www.bobvila.com/reviews/best-hydroponics-systems/"), { ES: "Click & Grow Smart Garden 3", US: "Click & Grow Smart Garden 3", UK: "Click & Grow Smart Garden 3", AU: "Click & Grow Smart Garden 3", DE: "Click & Grow Smart Garden 3", FR: "Click & Grow Smart Garden 3" }),
  ],
  "horno-solar": [
    pick({ es: "SOS Sport (horno solar de caja)", en: "SOS Sport solar oven" },
      { es: "El favorito de America’s Test Kitchen entre los hornos solares por su capacidad y facilidad de uso.", en: "America's Test Kitchen's favourite solar cooker for its capacity and ease of use." },
      ["America’s Test Kitchen: solar cookers", "https://www.americastestkitchen.com/equipment_reviews/1078-solar-cookers"], { US: "SOS Sport solar oven" }),
    pick({ es: "GoSun Sport (horno solar de tubo)", en: "GoSun Sport solar cooker" },
      { es: "Recomendado por BestReviews: tubo de vacío que alcanza alta temperatura y se transporta con facilidad; poca capacidad.", en: "Recommended by BestReviews: an evacuated tube that gets very hot and is easy to carry; small capacity." },
      ["BestReviews: best solar ovens", "https://bestreviews.com/patio/ovens/best-solar-ovens"], { US: "GoSun Sport solar oven" }),
  ],
  "incubadora-de-huevos": [
    pick({ es: "Brinsea Mini II (incubadora)", en: "Brinsea Mini II incubator", de: "Brinsea Mini II (Brutapparat)", fr: "Brinsea Mini II (couveuse)" },
      { es: "Incubadora pequeña de fabricante británico especializado, con volteo automático, recomendada en la comparativa de ChickenFans.", en: "A small incubator from a specialist British maker, with automatic turning, recommended in ChickenFans' comparison.", de: "Kleiner Brutapparat eines britischen Spezialherstellers mit automatischer Wendung, empfohlen im Vergleich von ChickenFans.", fr: "Petite couveuse d’un fabricant britannique spécialisé, avec retournement automatique, recommandée par le comparatif de ChickenFans." },
      ["ChickenFans: best egg incubators", "https://chickenfans.com/?p=27248"], { ES: "Brinsea Mini II", US: "Brinsea Mini II", UK: "Brinsea Mini II", AU: "Brinsea Mini II", DE: "Brinsea Mini II", FR: "Brinsea Mini II" }),
  ],
  "equipo-para-queso": [
    pick({ es: "Standing Stone Farms Ultimate (kit de quesería)", en: "Standing Stone Farms Ultimate cheese kit" },
      { es: "El mejor kit general según Food Network: trae lo necesario para varios tipos de queso.", en: "Best overall kit according to Food Network: includes what you need for several cheese types." },
      ["Food Network: best cheese-making kits", "https://www.foodnetwork.com/how-to/packages/shopping/product-reviews/best-cheesemaking-kits"], { US: "Standing Stone Farms ultimate cheese making kit" }),
  ],
  "lavado-manual-de-ropa": [
    pick({ es: "Laundry POD (lavadora manual)", en: "Laundry POD manual washer" },
      { es: "Recomendada por Common Sense Home: lava y centrifuga a mano cargas pequeñas con poca agua.", en: "Recommended by Common Sense Home: washes and spins small loads by hand with little water." },
      ["Common Sense Home: portable clothes washers", "https://commonsensehome.com/portable-clothes-washer/"], { US: "Laundry POD", UK: "Laundry POD" }),
  ],
  "tornillo-de-banco": [
    pick({ es: "Wilton 11106 (tornillo de banco)", en: "Wilton 11106 bench vise" },
      { es: "La mejor opción general en la comparativa de Bob Vila: robusto, para trabajo de taller pesado.", en: "Best overall in Bob Vila's comparison: heavy-duty for serious workshop use." },
      BV("best bench vises", "https://www.bobvila.com/reviews/best-bench-vises/"), { US: "Wilton 11106 bench vise" }),
    pick({ es: "Yost (tornillo de banco de carpintero)", en: "Yost woodworking vise" },
      { es: "Recomendado por Bob Vila para carpintería: mordazas anchas que se cubren con madera para no marcar las piezas.", en: "Recommended by Bob Vila for woodworking: wide jaws you line with wood so work isn't marked." },
      BV("best bench vises", "https://www.bobvila.com/reviews/best-bench-vises/"), { US: "Yost woodworking vise" }),
  ],
  "compresor-de-aire": [
    pick({ es: "California Air Tools 8010 (compresor silencioso)", en: "California Air Tools 8010 quiet compressor" },
      { es: "Elegido por Bob Vila entre los compresores silenciosos: sin aceite y mucho menos ruidoso que uno de pistón normal.", en: "Bob Vila's pick among quiet compressors: oil-free and far quieter than a typical piston unit." },
      BV("best quiet air compressors", "https://www.bobvila.com/reviews/best-quiet-air-compressor/"), { US: "California Air Tools 8010" }),
  ],
  "afiladora-de-herramientas": [
    pick({ es: "Work Sharp Precision Adjust (afilador de ángulo fijo)", en: "Work Sharp Precision Adjust", de: "Work Sharp Precision Adjust (Schärfsystem)", fr: "Work Sharp Precision Adjust (affûteur à angle guidé)" },
      { es: "Recomendado por GearJunkie en 2026: guía de ángulo ajustable que facilita un filo constante sin experiencia.", en: "Recommended by GearJunkie in 2026: an adjustable angle guide makes a consistent edge easy without experience.", de: "Von GearJunkie 2026 empfohlen: verstellbare Winkelführung für eine gleichmäßige Schneide auch ohne Erfahrung.", fr: "Recommandé par GearJunkie en 2026 : guide d’angle réglable pour un fil régulier même sans expérience." },
      ["GearJunkie: best knife sharpeners", "https://gearjunkie.com/knives/best-knife-sharpeners"], { ES: "Work Sharp Precision Adjust", US: "Work Sharp Precision Adjust", UK: "Work Sharp Precision Adjust", AU: "Work Sharp Precision Adjust", DE: "Work Sharp Precision Adjust", FR: "Work Sharp Precision Adjust" }),
    pick({ es: "Work Sharp Ken Onion Elite (afilador de banda)", en: "Work Sharp Ken Onion Elite", de: "Work Sharp Ken Onion Elite (Bandschleifer)", fr: "Work Sharp Ken Onion Elite (affûteuse à bande)" },
      { es: "Recomendada por Outdoor Life entre las eléctricas: bandas para cuchillos y también para hachas, tijeras y herramientas de jardín.", en: "Recommended by Outdoor Life among electric sharpeners: belts for knives and also axes, shears and garden tools.", de: "Von Outdoor Life unter den elektrischen empfohlen: Bänder für Messer, aber auch Äxte, Scheren und Gartengeräte.", fr: "Recommandée par Outdoor Life parmi les électriques : bandes pour couteaux mais aussi haches, cisailles et outils de jardin." },
      ["Outdoor Life: best electric knife sharpeners", "https://outdoorlife.com/gear/best-electric-knife-sharpeners"], { ES: "Work Sharp Ken Onion Elite", US: "Work Sharp Ken Onion Elite", UK: "Work Sharp Ken Onion Elite", AU: "Work Sharp Ken Onion Elite", DE: "Work Sharp Ken Onion Elite", FR: "Work Sharp Ken Onion Elite" }),
  ],
  "detector-de-monoxido": [
    pick({ es: "Kidde Nighthawk (detector de CO con pantalla)", en: "Kidde Nighthawk CO alarm" },
      { es: "Recomendado por Bob Vila: muestra el nivel de CO en pantalla. Modelo para EE. UU.", en: "Recommended by Bob Vila: shows the CO level on a display. US model." },
      BV("best carbon monoxide detectors", "https://www.bobvila.com/articles/best-carbon-monoxide-detector"), { US: "Kidde Nighthawk carbon monoxide detector" }),
    pick({ es: "First Alert (detector de CO)", en: "First Alert CO alarm" },
      { es: "Recomendado por SafeWise entre los detectores de CO. Elige un modelo certificado para tu país.", en: "Recommended by SafeWise among CO detectors. Choose a model certified for your country." },
      ["SafeWise: best carbon monoxide detectors", "https://www.safewise.com/home-safety/best-carbon-monoxide-detectors/"], { US: "First Alert carbon monoxide detector" }),
  ],
  "detector-de-humo": [
    pick({ es: "X-Sense (detector de humo)", en: "X-Sense smoke alarm" },
      { es: "Recomendado por Bob Vila entre los detectores de humo. Elige un modelo certificado para tu país.", en: "Recommended by Bob Vila among smoke alarms. Choose a model certified for your country." },
      BV("best smoke detectors", "https://www.bobvila.com/reviews/best-smoke-detectors/"), { US: "X-Sense smoke detector" }),
  ],
  "extintor-domestico": [
    pick({ es: "Amerex B500 (extintor ABC)", en: "Amerex B500 ABC extinguisher" },
      { es: "La mejor opción general en la comparativa de Bob Vila: extintor ABC recargable con cuerpo metálico. Modelo para EE. UU.", en: "Best overall in Bob Vila's comparison: a rechargeable ABC extinguisher with a metal body. US model." },
      BV("best fire extinguishers", "https://www.bobvila.com/articles/best-fire-extinguisher/"), { US: "Amerex B500" }),
    pick({ es: "First Alert HOME1 (extintor doméstico)", en: "First Alert HOME1 extinguisher" },
      { es: "Recomendado por Bob Vila como extintor sencillo para casa. Modelo para EE. UU.", en: "Recommended by Bob Vila as a simple home extinguisher. US model." },
      BV("best fire extinguishers", "https://www.bobvila.com/articles/best-fire-extinguisher/"), { US: "First Alert HOME1 fire extinguisher" }),
  ],
  "radio-de-emergencia": [
    pick({ es: "Midland ER310 (radio de emergencia)", en: "Midland ER310 emergency radio" },
      { es: "Recomendada por Bob Vila: manivela, panel solar, linterna y banda meteorológica NOAA de EE. UU.", en: "Recommended by Bob Vila: crank, solar panel, torch and the US NOAA weather band." },
      BV("best hand-crank radios", "https://www.bobvila.com/articles/best-hand-crank-radio/"), { US: "Midland ER310" }),
    pick({ es: "Kaito KA500 (radio de emergencia)", en: "Kaito KA500 emergency radio" },
      { es: "Recomendada por Bob Vila: cinco formas de carga y onda corta además de AM/FM.", en: "Recommended by Bob Vila: five ways to charge and shortwave as well as AM/FM." },
      BV("best hand-crank radios", "https://www.bobvila.com/articles/best-hand-crank-radio/"), { US: "Kaito KA500" }),
  ],
};

/** Existing picks that also fit a new product: [new slug, existing slug, name contains]. */
export const SHARED_PICKS: [string, string, string][] = [
  ["estacion-de-energia-portatil", "generador-auxiliar", "Anker"],
  ["estacion-de-energia-portatil", "generador-auxiliar", "EcoFlow"],
  ["estacion-de-energia-portatil", "generador-auxiliar", "Bluetti"],
  ["filtro-de-agua-por-gravedad", "sistema-filtracion-agua", "Waterdrop"],
  ["olla-conservas-a-presion", "equipos-de-conservacion", "Presto"],
];

/** Safety devices must be certified where they are used: US models are not offered in Canada. */
export const US_ONLY_PICKS = ["detector-de-monoxido", "detector-de-humo", "extintor-domestico"];
