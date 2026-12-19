/**
 * Ampliación del catálogo (49 tipos de producto) repartida en las cuatro áreas de siempre.
 * Igual que el resto: fichas GENÉRICAS, sin marca, precio, valoraciones ni disponibilidad.
 * El «molino de cereales» y el «molino de harina» de la lista original son el mismo aparato:
 * está una sola vez, en alimentación.
 */
type L = { name: string; desc: string; features: string[]; pros: string[]; cons: string[] };
export type ExtraSeed = { slug: string; area: "energy" | "water" | "food" | "housing"; kind: string; es: L; en: L };

export const EXTRA_PRODUCTS: ExtraSeed[] = [
  // ───────────── ENERGÍA ─────────────
  {
    slug: "estacion-de-energia-portatil", area: "energy", kind: "power_station",
    es: { name: "Estación de energía portátil", desc: "Batería con inversor y enchufes integrados: guarda energía de la red, del coche o de paneles solares y la da donde la necesites.", features: ["Capacidad en Wh y potencia de salida en W", "Enchufes de casa, USB y salida de 12 V", "Entrada solar con regulador MPPT integrado"], pros: ["Lista para usar, sin instalación", "Silenciosa y sin combustible", "Sirve de respaldo en cortes de luz"], cons: ["Capacidad limitada frente a una instalación fija", "Las grandes pesan bastante", "Cuesta más por kWh que una batería de instalación"] },
    en: { name: "Portable power station", desc: "A battery with a built-in inverter and outlets: store energy from the grid, your car or solar panels and use it wherever you need it.", features: ["Capacity in Wh and output power in W", "Household outlets, USB and 12 V output", "Solar input with built-in MPPT controller"], pros: ["Ready to use, no installation", "Silent and fuel-free", "Backup during power cuts"], cons: ["Limited capacity compared with a fixed system", "Large units are heavy", "Higher cost per kWh than a home battery"] },
  },
  {
    slug: "panel-solar-plegable", area: "energy", kind: "folding_solar",
    es: { name: "Panel solar plegable portátil", desc: "Panel ligero que se despliega en minutos para cargar una estación portátil, una batería o el móvil lejos de la red.", features: ["Potencia en W y tensión de salida", "Patas o cáncamos para orientarlo al sol", "Conectores compatibles con estaciones portátiles"], pros: ["Se guarda en poco espacio", "Ideal para huertos, caravanas y cortes de luz", "No necesita estructura ni obra"], cons: ["Produce menos que un panel rígido de igual tamaño", "Hay que orientarlo a mano", "Más delicado frente al viento y los golpes"] },
    en: { name: "Portable folding solar panel", desc: "A light panel that unfolds in minutes to charge a power station, a battery or your phone away from the grid.", features: ["Output in W and voltage", "Kickstands or eyelets to aim it at the sun", "Connectors for portable power stations"], pros: ["Packs away small", "Great for allotments, vans and outages", "No mounting or building work"], cons: ["Less output than a rigid panel of the same size", "Must be aimed by hand", "More fragile in wind and knocks"] },
  },
  {
    slug: "aerogenerador-domestico", area: "energy", kind: "wind_turbine",
    es: { name: "Aerogenerador doméstico", desc: "Pequeña turbina eólica que complementa a los paneles solares, sobre todo en invierno y por la noche en zonas con viento constante.", features: ["Potencia nominal y velocidad de arranque del viento", "Regulador de carga con freno o resistencia de descarga", "Mástil arriostrado o autoportante"], pros: ["Produce de noche y en días nublados", "Complementa bien a la solar en invierno", "Útil en lugares altos y despejados"], cons: ["Solo compensa con viento medio alto y constante", "Necesita un mástil alto y lejos de obstáculos", "Ruido y mantenimiento de piezas móviles"] },
    en: { name: "Home wind turbine", desc: "A small wind turbine that complements solar panels, especially in winter and at night where the wind is steady.", features: ["Rated power and cut-in wind speed", "Charge controller with brake or dump load", "Guyed or free-standing mast"], pros: ["Produces at night and on cloudy days", "Pairs well with solar in winter", "Useful on high, open sites"], cons: ["Only worthwhile with a high, steady average wind", "Needs a tall mast clear of obstacles", "Noise and moving-part maintenance"] },
  },
  {
    slug: "solar-termico-agua-caliente", area: "energy", kind: "solar_thermal",
    es: { name: "Sistema solar térmico para agua caliente", desc: "Colectores que calientan agua con el sol y la guardan en un acumulador: cubren buena parte del agua caliente del año.", features: ["Colectores planos o de tubos de vacío", "Acumulador con apoyo eléctrico o de caldera", "Circulación forzada o por termosifón"], pros: ["Aprovecha el sol con mucho rendimiento por m²", "Reduce mucho el gasto en agua caliente", "Tecnología sencilla y duradera"], cons: ["En invierno necesita apoyo", "Riesgo de heladas y de sobrecalentamiento en verano", "Instalación de fontanería en el tejado"] },
    en: { name: "Solar water heating system", desc: "Collectors that heat water with the sun and store it in a tank: they cover a large share of the year's hot water.", features: ["Flat-plate or evacuated-tube collectors", "Tank with electric or boiler backup", "Pumped or thermosiphon circulation"], pros: ["Very high yield per m² of roof", "Cuts hot-water costs sharply", "Simple, long-lasting technology"], cons: ["Needs backup in winter", "Risk of freezing and of overheating in summer", "Plumbing work on the roof"] },
  },
  {
    slug: "monitor-de-energia", area: "energy", kind: "energy_monitor",
    es: { name: "Sistema de monitorización energética", desc: "Sensores que miden en tiempo real cuánto consume la casa y cuánto producen tus paneles, para saber dónde se va la energía.", features: ["Pinzas amperimétricas en el cuadro eléctrico", "App con consumo por circuito y por hora", "Medida de producción solar y de la red"], pros: ["Descubre consumos ocultos", "Ayuda a dimensionar paneles y baterías", "Permite usar más energía cuando hay sol"], cons: ["La instalación en el cuadro debe hacerla alguien cualificado", "Algunos dependen de la nube del fabricante", "Las pinzas deben ser del tamaño adecuado"] },
    en: { name: "Home energy monitor", desc: "Sensors that measure in real time how much your home uses and your panels produce, so you know where the energy goes.", features: ["Current clamps in the consumer unit", "App with use per circuit and per hour", "Solar production and grid measurement"], pros: ["Reveals hidden loads", "Helps size panels and batteries", "Lets you use more power when the sun is out"], cons: ["Fitting inside the panel needs a qualified person", "Some rely on the maker's cloud", "Clamps must match your cable size"] },
  },
  {
    slug: "microturbina-hidroelectrica", area: "energy", kind: "micro_hydro",
    es: { name: "Microturbina hidroeléctrica", desc: "Si tienes un arroyo con desnivel, una microturbina puede producir electricidad día y noche, todo el año.", features: ["Turbina Pelton, Turgo o de hélice según salto y caudal", "Tubería forzada desde una toma de agua", "Regulador con carga de disipación"], pros: ["Producción continua, también de noche", "Muy rentable donde hay salto y caudal", "Larga vida útil"], cons: ["Solo sirve con un curso de agua adecuado", "La toma y la tubería requieren obra", "El caudal baja en verano y en sequía"] },
    en: { name: "Micro-hydro turbine", desc: "With a stream that drops in height, a micro-hydro turbine can generate electricity day and night, all year round.", features: ["Pelton, Turgo or propeller turbine for your head and flow", "Penstock pipe from an intake", "Controller with diversion load"], pros: ["Continuous output, even at night", "Excellent value where head and flow exist", "Long service life"], cons: ["Only works with a suitable stream", "Intake and pipe need building work", "Flow drops in summer and drought"] },
  },

  // ───────────── AGUA ─────────────
  {
    slug: "filtro-de-agua-por-gravedad", area: "water", kind: "gravity_filter",
    es: { name: "Filtro de agua por gravedad", desc: "Dos depósitos y unos cartuchos: el agua baja sola a través del filtro, sin electricidad ni presión.", features: ["Cartuchos de carbón activo o cerámica", "Capacidad en litros por llenado", "Grifo en el depósito inferior"], pros: ["Funciona sin luz ni bomba", "Buena opción para agua de lluvia ya tratada o de red", "Fácil de mover y mantener"], cons: ["Filtra despacio", "Los cartuchos se cambian según los litros filtrados", "No todos eliminan virus ni todos los contaminantes"] },
    en: { name: "Gravity water filter", desc: "Two chambers and some cartridges: water drips through the filter on its own, with no electricity or pressure.", features: ["Activated carbon or ceramic elements", "Capacity in litres per fill", "Tap on the lower chamber"], pros: ["Works without power or a pump", "Good for treated rainwater or mains water", "Easy to move and maintain"], cons: ["Filters slowly", "Elements are replaced by litres filtered", "Not all remove viruses or every contaminant"] },
  },
  {
    slug: "desinfeccion-uv", area: "water", kind: "uv_purifier",
    es: { name: "Sistema de desinfección UV", desc: "Una lámpara ultravioleta inactiva bacterias, virus y quistes en el agua de pozo o de lluvia, sin productos químicos.", features: ["Caudal máximo en l/min", "Lámpara con aviso de cambio", "Prefiltro de sedimentos obligatorio"], pros: ["Desinfecta sin añadir nada al agua", "No cambia el sabor", "Mantenimiento sencillo"], cons: ["Necesita electricidad continua", "El agua debe llegar limpia y transparente", "La lámpara se cambia aunque siga encendida"] },
    en: { name: "UV water disinfection system", desc: "An ultraviolet lamp inactivates bacteria, viruses and cysts in well or rain water, with no chemicals.", features: ["Maximum flow rate", "Lamp with replacement alert", "Sediment pre-filter required"], pros: ["Disinfects without adding anything", "Doesn't change the taste", "Simple maintenance"], cons: ["Needs constant electricity", "Water must arrive clear", "The lamp is replaced even if it still lights"] },
  },
  {
    slug: "kit-analisis-de-agua", area: "water", kind: "water_test",
    es: { name: "Kit de análisis de potabilidad del agua", desc: "Tiras, reactivos o envío a laboratorio para saber qué lleva el agua de tu pozo, lluvia o grifo antes de elegir un tratamiento.", features: ["Bacterias, nitratos, pH, dureza, metales…", "Tiras rápidas o análisis de laboratorio", "Resultados con valores de referencia"], pros: ["Te dice qué filtro necesitas de verdad", "Detecta problemas que no se ven ni se huelen", "Las tiras son baratas para controles frecuentes"], cons: ["Las tiras son orientativas", "Un análisis completo requiere laboratorio", "Hay que repetirlo periódicamente"] },
    en: { name: "Drinking water test kit", desc: "Strips, reagents or a mail-in lab test to find out what's in your well, rain or tap water before choosing a treatment.", features: ["Bacteria, nitrates, pH, hardness, metals…", "Quick strips or lab analysis", "Results with reference values"], pros: ["Shows which filter you really need", "Detects problems you can't see or smell", "Strips are cheap for regular checks"], cons: ["Strips are only indicative", "A full analysis needs a lab", "Must be repeated regularly"] },
  },
  {
    slug: "bomba-manual-de-agua", area: "water", kind: "hand_pump",
    es: { name: "Bomba manual de agua", desc: "Bomba de palanca para sacar agua de un pozo o depósito sin electricidad: el respaldo más fiable.", features: ["Bomba de pistón aspirante o de pozo profundo", "Profundidad máxima de aspiración", "Cuerpo de hierro fundido o acero inoxidable"], pros: ["Funciona siempre, sin luz", "Mecánica sencilla y reparable", "Puede convivir con la bomba eléctrica"], cons: ["Esfuerzo físico", "Las aspirantes no pasan de unos 7 m", "Caudal bajo"] },
    en: { name: "Manual water pump", desc: "A lever pump to draw water from a well or tank without electricity: the most reliable backup.", features: ["Suction piston or deep-well pump", "Maximum lift depth", "Cast iron or stainless steel body"], pros: ["Always works, no power needed", "Simple, repairable mechanism", "Can sit alongside the electric pump"], cons: ["Physical effort", "Suction pumps reach only about 7 m", "Low flow"] },
  },
  {
    slug: "reutilizacion-aguas-grises", area: "water", kind: "greywater",
    es: { name: "Sistema de reutilización de aguas grises", desc: "Aprovecha el agua de la ducha, el lavabo o la lavadora para regar o para la cisterna del inodoro.", features: ["Desvío con filtro de pelos y fibras", "Riego subterráneo o por goteo", "Versiones con depósito y tratamiento"], pros: ["Reduce mucho el consumo de agua", "Riego útil en épocas secas", "Los sistemas simples son baratos"], cons: ["No se debe guardar sin tratar más de un día", "Exige jabones biodegradables y sin sal", "No sirve para regar hortalizas que se comen crudas por encima"] },
    en: { name: "Greywater reuse system", desc: "Reuses water from the shower, basin or washing machine for irrigation or for flushing toilets.", features: ["Diverter with hair and lint filter", "Subsurface or drip irrigation", "Versions with tank and treatment"], pros: ["Cuts water use a lot", "Useful irrigation in dry spells", "Simple systems are cheap"], cons: ["Shouldn't be stored untreated for more than a day", "Needs biodegradable, salt-free soaps", "Not for watering the edible part of raw-eaten crops"] },
  },
  {
    slug: "bano-seco-compostador", area: "water", kind: "composting_toilet",
    es: { name: "Baño seco compostador", desc: "Inodoro sin agua que separa la orina y seca los sólidos para compostarlos: ahorra miles de litros al año.", features: ["Separación de orina y sólidos", "Ventilador para evitar olores", "Material de cubierta: fibra de coco o serrín"], pros: ["No gasta agua ni necesita alcantarillado", "Sin olores si se usa bien", "Produce compost para árboles y ornamentales"], cons: ["Hay que vaciarlo con regularidad", "El compost necesita un año de maduración", "Curva de adaptación para la familia"] },
    en: { name: "Composting toilet", desc: "A waterless toilet that separates urine and dries solids for composting: it saves thousands of litres a year.", features: ["Urine and solids separation", "Fan to prevent odours", "Cover material: coir or sawdust"], pros: ["Uses no water and needs no sewer", "No smell when used properly", "Makes compost for trees and ornamentals"], cons: ["Must be emptied regularly", "Compost needs a year to mature", "An adjustment for the household"] },
  },
  {
    slug: "depuradora-aguas-residuales", area: "water", kind: "wastewater",
    es: { name: "Sistema doméstico de tratamiento de aguas residuales", desc: "Fosa séptica, depuradora compacta o filtro de plantas para tratar las aguas de una casa sin conexión al alcantarillado.", features: ["Capacidad en habitantes equivalentes", "Tratamiento biológico con o sin electricidad", "Salida a zanja filtrante o a filtro de plantas"], pros: ["Permite vivir lejos de la red de saneamiento", "Los filtros de plantas casi no gastan energía", "Protege el pozo y el terreno"], cons: ["Diseño e instalación por profesionales", "Vaciado periódico de lodos", "Necesita espacio y un terreno adecuado"] },
    en: { name: "Home wastewater treatment system", desc: "A septic tank, compact treatment plant or reed bed to treat a home's wastewater without a sewer connection.", features: ["Capacity in population equivalent", "Biological treatment with or without power", "Outlet to a drainage field or reed bed"], pros: ["Lets you live away from the sewer network", "Reed beds use almost no energy", "Protects your well and land"], cons: ["Must be designed and installed by professionals", "Sludge must be emptied periodically", "Needs space and suitable ground"] },
  },

  // ───────────── ALIMENTACIÓN: cultivo ─────────────
  {
    slug: "compostador-domestico", area: "food", kind: "composter",
    es: { name: "Compostador doméstico", desc: "Convierte restos de cocina y de jardín en abono para el huerto: en cajón, en silo o giratorio.", features: ["Capacidad en litros", "Modelo fijo o giratorio (tambor)", "Ventilación y trampilla de extracción"], pros: ["Abono gratis para el huerto", "Reduce mucho la basura orgánica", "Mejora la estructura del suelo"], cons: ["Hay que equilibrar restos verdes y secos", "Tarda de semanas a meses", "Los abiertos pueden atraer animales"] },
    en: { name: "Home composter", desc: "Turns kitchen and garden scraps into feed for your soil: bin, silo or tumbler.", features: ["Capacity in litres", "Static or tumbling drum", "Ventilation and harvest hatch"], pros: ["Free fertiliser for the garden", "Cuts food waste a lot", "Improves soil structure"], cons: ["Greens and browns must be balanced", "Takes weeks to months", "Open bins can attract animals"] },
  },
  {
    slug: "vermicompostador", area: "food", kind: "wormery",
    es: { name: "Vermicompostador", desc: "Bandejas apilables donde las lombrices rojas transforman los restos de cocina en humus de gran calidad.", features: ["Bandejas que se van añadiendo", "Grifo para el lixiviado", "Apto para interior, terraza o cobertizo"], pros: ["Cabe en un piso", "Humus muy rico para semilleros y macetas", "Sin olores si se cuida bien"], cons: ["Las lombrices se compran aparte", "No admite cítricos, carne ni mucho de golpe", "Sensible al calor y al frío extremos"] },
    en: { name: "Worm composter (wormery)", desc: "Stackable trays where red worms turn kitchen scraps into high-quality castings.", features: ["Trays you add as it fills", "Tap for the liquid", "Fits indoors, on a balcony or in a shed"], pros: ["Fits in a flat", "Very rich castings for seedlings and pots", "No smell when looked after"], cons: ["Worms are bought separately", "No citrus, meat or big loads at once", "Sensitive to extreme heat and cold"] },
  },
  {
    slug: "bandejas-de-semillero", area: "food", kind: "seed_trays",
    es: { name: "Bandejas de germinación y semilleros", desc: "Bandejas con alveolos, tapa y base de riego para sacar tus propias plántulas a partir de semilla.", features: ["Alveolos de distintos tamaños", "Tapa para mantener la humedad", "Bandeja base sin agujeros para regar por abajo"], pros: ["Mucho más barato que comprar plantel", "Más variedades a tu alcance", "Reutilizables varios años las rígidas"], cons: ["Hay que vigilar riego y luz cada día", "Las finas se rompen pronto", "Sin luz suficiente las plantas se ahílan"] },
    en: { name: "Seed-starting trays", desc: "Cell trays with a lid and a watering base to raise your own seedlings from seed.", features: ["Cells in several sizes", "Humidity dome", "Solid base tray for bottom watering"], pros: ["Far cheaper than buying plants", "Many more varieties to choose from", "Rigid trays last several years"], cons: ["Water and light need checking daily", "Thin trays break quickly", "Without enough light seedlings get leggy"] },
  },
  {
    slug: "kit-conservacion-de-semillas", area: "food", kind: "seed_storage",
    es: { name: "Kit de conservación de semillas", desc: "Sobres, botes herméticos y desecante para guardar tu propia semilla seca, fresca y a oscuras de un año a otro.", features: ["Sobres o botes herméticos", "Gel de sílice para absorber la humedad", "Etiquetas para variedad y fecha"], pros: ["Guardas las variedades que mejor te funcionan", "Alarga mucho la vida de la semilla", "Inversión mínima"], cons: ["Solo sirve con variedades no híbridas", "Hay que secar bien la semilla antes", "Algunas especies duran pocos años aun bien guardadas"] },
    en: { name: "Seed-saving kit", desc: "Envelopes, airtight jars and desiccant to keep your own seed dry, cool and dark from one year to the next.", features: ["Envelopes or airtight jars", "Silica gel to absorb moisture", "Labels for variety and date"], pros: ["Keep the varieties that do best for you", "Greatly extends seed life", "Minimal cost"], cons: ["Only works with open-pollinated varieties", "Seed must be dried well first", "Some species last few years even when stored well"] },
  },
  {
    slug: "trituradora-de-restos-vegetales", area: "food", kind: "shredder",
    es: { name: "Trituradora de restos vegetales", desc: "Convierte ramas de poda y restos de jardín en astilla para acolchar o compostar.", features: ["Diámetro máximo de rama", "Sistema de rodillo silencioso o de cuchillas", "Eléctrica o con motor de gasolina"], pros: ["Acolchado gratis para el huerto", "Composta mucho más rápido", "Evita quemar o tirar la poda"], cons: ["Las de cuchillas son ruidosas", "Ramas gruesas solo en modelos potentes", "Requiere protección de ojos y oídos"] },
    en: { name: "Garden shredder", desc: "Turns pruning branches and garden waste into chips for mulch or compost.", features: ["Maximum branch diameter", "Quiet roller or blade system", "Electric or petrol engine"], pros: ["Free mulch for the garden", "Composts much faster", "No burning or dumping prunings"], cons: ["Blade models are noisy", "Thick branches need powerful models", "Eye and ear protection required"] },
  },
  {
    slug: "medidor-de-suelo", area: "food", kind: "soil_test",
    es: { name: "Medidor de pH y nutrientes del suelo", desc: "Kits químicos, medidores o análisis de laboratorio para saber el pH y los nutrientes de tu tierra antes de abonar.", features: ["pH, nitrógeno, fósforo y potasio", "Kit de reactivos, sonda digital o laboratorio", "Tabla de interpretación"], pros: ["Abonas solo lo que falta", "Explica por qué algo no crece", "Los kits sencillos son baratos"], cons: ["Las sondas baratas son poco precisas", "Un análisis fiable requiere laboratorio", "Hay que tomar varias muestras"] },
    en: { name: "Soil pH and nutrient tester", desc: "Chemical kits, meters or lab analysis to learn your soil's pH and nutrients before feeding it.", features: ["pH, nitrogen, phosphorus and potassium", "Reagent kit, digital probe or lab", "Interpretation chart"], pros: ["Feed only what's missing", "Explains why something won't grow", "Simple kits are cheap"], cons: ["Cheap probes are imprecise", "Reliable results need a lab", "Several samples are needed"] },
  },
  {
    slug: "sistema-de-hidroponia", area: "food", kind: "hydroponics",
    es: { name: "Sistema de hidroponía", desc: "Cultivo sin tierra en agua con nutrientes: desde huertos de cocina con luz LED hasta torres y canales para invernadero.", features: ["Depósito, bomba y soporte para las plantas", "Luz LED en los modelos de interior", "Nutrientes y control de pH"], pros: ["Verduras de hoja y aromáticas todo el año", "Gasta menos agua que el cultivo en tierra", "Sirve en pisos sin jardín"], cons: ["Depende de la electricidad", "Hay que comprar nutrientes", "Poco práctico para cultivos grandes o de raíz"] },
    en: { name: "Hydroponic system", desc: "Soil-free growing in nutrient water: from kitchen gardens with LED lights to towers and channels for greenhouses.", features: ["Reservoir, pump and plant support", "LED light on indoor models", "Nutrients and pH control"], pros: ["Leafy greens and herbs all year", "Uses less water than soil growing", "Works in flats without a garden"], cons: ["Depends on electricity", "Nutrients must be bought", "Impractical for large or root crops"] },
  },

  // ───────────── ALIMENTACIÓN: conservación y transformación ─────────────
  {
    slug: "cubos-alimentarios-hermeticos", area: "food", kind: "food_buckets",
    es: { name: "Cubos alimentarios herméticos", desc: "Cubos de plástico de uso alimentario con tapa estanca para guardar grano, harina, legumbres o azúcar a salvo de humedad y bichos.", features: ["Plástico HDPE apto para alimentos", "Tapa de rosca con junta o de presión", "Capacidades de unos 10 a 25 litros"], pros: ["Protege de humedad, insectos y roedores", "Se apilan y aprovechan el espacio", "Reutilizables durante años"], cons: ["El plástico no frena del todo el oxígeno a largo plazo", "Para años, mejor con bolsas de mylar y absorbedores", "Guardar en un sitio fresco sigue siendo clave"] },
    en: { name: "Airtight food-grade buckets", desc: "Food-grade plastic buckets with sealed lids to keep grain, flour, beans or sugar safe from damp and pests.", features: ["Food-safe HDPE plastic", "Screw-on gasket lid or press-on lid", "Sizes of roughly 10 to 25 litres"], pros: ["Protect from damp, insects and rodents", "Stack neatly", "Reusable for years"], cons: ["Plastic doesn't fully block oxygen long term", "For years of storage, add mylar bags and absorbers", "A cool place still matters most"] },
  },
  {
    slug: "tarros-para-conservas", area: "food", kind: "canning_jars",
    es: { name: "Tarros y kits para conservas", desc: "Tarros de vidrio con tapa nueva o con junta y estribo, y los utensilios para llenarlos y sacarlos sin quemarte.", features: ["Tarros de vidrio templado de varias capacidades", "Tapas de un solo uso o juntas de recambio", "Embudo, pinza para tarros y medidor de espacio libre"], pros: ["Conservas para todo el año", "El vidrio se reutiliza durante décadas", "Los utensilios hacen el trabajo más seguro"], cons: ["Las tapas o juntas se cambian en cada conserva", "Hay que seguir recetas probadas", "Ocupan espacio en la despensa"] },
    en: { name: "Canning jars and kits", desc: "Glass jars with new lids or seal-and-clamp jars, plus the tools to fill them and lift them out without burns.", features: ["Tempered glass jars in several sizes", "Single-use lids or replacement seals", "Funnel, jar lifter and headspace tool"], pros: ["Preserves all year round", "Glass jars last decades", "The tools make the job safer"], cons: ["Lids or seals must be replaced each time", "Tested recipes must be followed", "Take up pantry space"] },
  },
  {
    slug: "olla-conservas-a-presion", area: "food", kind: "pressure_canner",
    es: { name: "Olla para conservas a presión", desc: "La única forma segura de hacer conservas caseras de verduras, legumbres, carne o pescado, que no son ácidos.", features: ["Manómetro o válvula de peso", "Capacidad en tarros por tanda", "Rejilla interior para separar los tarros"], pros: ["Permite conservar alimentos poco ácidos con seguridad", "Grandes tandas de una vez", "Duran muchos años"], cons: ["Hay que seguir tiempos y presiones de receta probada", "El manómetro debe comprobarse cada año", "Algunas no sirven en placas de inducción"] },
    en: { name: "Pressure canner", desc: "The only safe way to can low-acid foods at home: vegetables, beans, meat or fish.", features: ["Dial gauge or weighted gauge", "Capacity in jars per batch", "Inner rack to separate jars"], pros: ["Safely preserves low-acid foods", "Large batches at once", "Lasts many years"], cons: ["Tested times and pressures must be followed", "Dial gauges must be checked yearly", "Some don't work on induction hobs"] },
  },
  {
    slug: "molino-de-cereales-manual", area: "food", kind: "grain_mill",
    es: { name: "Molino de cereales y harina", desc: "Muele en casa trigo, centeno, maíz o legumbres para tener harina fresca; manual o eléctrico.", features: ["Muelas de piedra, de acero o de impacto", "Ajuste de finura de la molienda", "Versiones manuales que funcionan sin electricidad"], pros: ["Harina fresca con todo el grano", "El grano entero se conserva mucho más que la harina", "Los manuales funcionan sin luz"], cons: ["Moler a mano para pan requiere esfuerzo y tiempo", "Los eléctricos hacen ruido y polvo", "Los buenos son caros"] },
    en: { name: "Grain and flour mill", desc: "Grind wheat, rye, corn or beans at home for fresh flour; hand-cranked or electric.", features: ["Stone, steel or impact grinding", "Fineness adjustment", "Hand versions that need no power"], pros: ["Fresh wholegrain flour", "Whole grain keeps far longer than flour", "Hand mills work without power"], cons: ["Hand-grinding for bread takes effort and time", "Electric mills are noisy and dusty", "Good ones are expensive"] },
  },
  {
    slug: "fermentadores", area: "food", kind: "fermenter",
    es: { name: "Fermentadores de alimentos", desc: "Vasijas de barro con cierre de agua o tapas con válvula para hacer chucrut, encurtidos y kimchi en casa.", features: ["Vasija con canal de agua o tarro con válvula", "Pesos para mantener las verduras bajo la salmuera", "Capacidades de 1 a 20 litros"], pros: ["Conserva verduras sin energía", "Alimentos fermentados sabrosos", "Proceso sencillo y barato"], cons: ["Requiere temperatura estable", "Las vasijas de barro pesan y son frágiles", "Hay que vigilar que todo quede bajo la salmuera"] },
    en: { name: "Fermentation crocks and kits", desc: "Water-seal crocks or valve lids to make sauerkraut, pickles and kimchi at home.", features: ["Water-sealed crock or valve-lid jar", "Weights to keep vegetables under brine", "Capacities of 1 to 20 litres"], pros: ["Preserves vegetables with no energy", "Tasty fermented food", "Simple, cheap process"], cons: ["Needs a steady temperature", "Stoneware crocks are heavy and fragile", "Everything must stay under the brine"] },
  },
  {
    slug: "almacenamiento-raices-tuberculos", area: "food", kind: "root_storage",
    es: { name: "Almacenamiento de raíces y tubérculos", desc: "Cajas, sacos y estanterías ventiladas para guardar patatas, cebollas, zanahorias y manzanas en fresco durante meses.", features: ["Cajas con ranuras o sacos transpirables", "Estanterías para bodega o garaje", "Termómetro e higrómetro"], pros: ["Cosechas de otoño hasta primavera sin electricidad", "Inversión pequeña", "Ideal para patatas, cebollas y calabazas"], cons: ["Necesita un lugar fresco, oscuro y ventilado", "Cada cultivo pide temperatura y humedad distintas", "Hay que revisar y retirar lo que se estropea"] },
    en: { name: "Root and tuber storage", desc: "Slatted crates, breathable sacks and ventilated racks to keep potatoes, onions, carrots and apples fresh for months.", features: ["Slatted crates or breathable sacks", "Racks for a cellar or garage", "Thermometer and hygrometer"], pros: ["Autumn harvests last to spring with no power", "Small investment", "Ideal for potatoes, onions and squash"], cons: ["Needs a cool, dark, ventilated place", "Each crop wants different conditions", "Must be checked and spoiled items removed"] },
  },
  {
    slug: "horno-solar", area: "food", kind: "solar_oven",
    es: { name: "Horno solar de cocina", desc: "Caja o tubo que concentra el sol para hornear, guisar o hervir sin gas ni electricidad.", features: ["Caja con reflectores o tubo de vacío", "Temperatura alcanzable", "Plegable o fijo"], pros: ["Cocina gratis con sol", "Sin humo ni riesgo de incendio", "Útil también para pasteurizar agua"], cons: ["Depende del sol y de la hora", "Cocina más lento que un fogón", "Capacidad limitada en los portátiles"] },
    en: { name: "Solar cooker", desc: "A box or tube that concentrates sunlight to bake, stew or boil without gas or electricity.", features: ["Box with reflectors or evacuated tube", "Achievable temperature", "Folding or fixed"], pros: ["Free cooking when sunny", "No smoke or fire risk", "Also useful to pasteurise water"], cons: ["Depends on sun and time of day", "Slower than a stove", "Portable models hold little"] },
  },

  // ───────────── ALIMENTACIÓN: animales ─────────────
  {
    slug: "incubadora-de-huevos", area: "food", kind: "incubator",
    es: { name: "Incubadora de huevos", desc: "Mantiene temperatura y humedad para sacar pollitos o patitos sin gallina clueca.", features: ["Capacidad en huevos", "Volteo automático o manual", "Control de temperatura y humedad"], pros: ["Renuevas tus aves cuando quieras", "Puedes elegir razas", "Los modelos automáticos facilitan mucho el trabajo"], cons: ["Hay que vigilar la humedad", "Un corte de luz largo puede arruinar la tanda", "Después necesitas criadora con calor"] },
    en: { name: "Egg incubator", desc: "Holds temperature and humidity to hatch chicks or ducklings without a broody hen.", features: ["Capacity in eggs", "Automatic or manual turning", "Temperature and humidity control"], pros: ["Renew your flock when you choose", "Pick your breeds", "Automatic models make it much easier"], cons: ["Humidity needs watching", "A long power cut can ruin a batch", "Chicks then need a heated brooder"] },
  },
  {
    slug: "comederos-bebederos-automaticos", area: "food", kind: "feeder",
    es: { name: "Comederos y bebederos automáticos", desc: "Tolvas y bebederos de gran capacidad para que tus animales tengan pienso y agua limpia varios días.", features: ["Capacidad en kg de pienso y litros de agua", "Comederos con pedal que se cierran a roedores", "Bebederos de tetina o de cazoleta"], pros: ["Menos visitas diarias", "Menos desperdicio de pienso", "Agua más limpia"], cons: ["Los animales tardan en aprender el pedal", "En invierno el agua puede helarse", "Hay que limpiarlos con regularidad"] },
    en: { name: "Automatic feeders and waterers", desc: "Large-capacity hoppers and drinkers so your animals have feed and clean water for days.", features: ["Capacity in kg of feed and litres of water", "Treadle feeders that close to rodents", "Nipple or cup drinkers"], pros: ["Fewer daily visits", "Less wasted feed", "Cleaner water"], cons: ["Animals take time to learn the treadle", "Water can freeze in winter", "Must be cleaned regularly"] },
  },
  {
    slug: "cercado-electrico-solar", area: "food", kind: "electric_fence",
    es: { name: "Cercado eléctrico solar", desc: "Pastor eléctrico con panel solar y malla o cinta para proteger gallinas, huerto o ganado de depredadores.", features: ["Energizador con panel y batería", "Malla, cinta o cable electrificado", "Toma de tierra y aisladores"], pros: ["Funciona lejos de enchufes", "Muy eficaz contra zorros y jabalíes", "Fácil de mover a otra parcela"], cons: ["La hierba en contacto le quita fuerza", "Necesita una buena toma de tierra", "Señalízalo si pasa gente cerca"] },
    en: { name: "Solar electric fencing", desc: "A solar-powered energiser with netting or tape to protect hens, vegetables or livestock from predators.", features: ["Energiser with panel and battery", "Electric netting, tape or wire", "Ground rod and insulators"], pros: ["Works far from sockets", "Very effective against foxes and boar", "Easy to move to another plot"], cons: ["Grass touching it drains the charge", "Needs a good ground", "Add warning signs if people walk nearby"] },
  },
  {
    slug: "equipo-de-ordeno", area: "food", kind: "milking",
    es: { name: "Equipo de ordeño", desc: "Ordeñadora manual de vacío o pequeña ordeñadora eléctrica para una o dos cabras, ovejas o una vaca.", features: ["Bomba manual o motor de vacío", "Pezoneras del tamaño del animal", "Cubos y filtros de leche de acero inoxidable"], pros: ["Ordeño más rápido y limpio", "Menos esfuerzo en las manos", "Leche fresca cada día"], cons: ["Hay que lavar y desinfectar todo tras cada ordeño", "El animal necesita adaptarse", "Ordeñar es un compromiso diario"] },
    en: { name: "Milking equipment", desc: "A hand vacuum milker or small electric milker for one or two goats, sheep or a cow.", features: ["Hand pump or vacuum motor", "Teat cups sized to the animal", "Stainless steel buckets and milk filters"], pros: ["Faster, cleaner milking", "Less strain on your hands", "Fresh milk every day"], cons: ["Everything must be washed and sanitised every time", "The animal needs to get used to it", "Milking is a daily commitment"] },
  },
  {
    slug: "equipo-para-queso", area: "food", kind: "cheese",
    es: { name: "Equipo para elaboración de queso", desc: "Cuajo, fermentos, moldes, paños y termómetro para hacer quesos frescos y curados con tu propia leche.", features: ["Cuajo y fermentos lácticos", "Moldes, prensa y paño de quesería", "Termómetro de precisión"], pros: ["Conserva la leche en forma de queso", "Los frescos salen en un día", "Ingredientes baratos"], cons: ["Los curados necesitan cámara con temperatura y humedad", "La higiene es crítica", "Curva de aprendizaje"] },
    en: { name: "Cheese-making equipment", desc: "Rennet, cultures, moulds, cheesecloth and a thermometer to make fresh and aged cheese from your own milk.", features: ["Rennet and starter cultures", "Moulds, press and cheesecloth", "Accurate thermometer"], pros: ["Preserves milk as cheese", "Fresh cheeses are ready in a day", "Cheap ingredients"], cons: ["Aged cheeses need a cave with controlled temperature and humidity", "Hygiene is critical", "Learning curve"] },
  },

  // ───────────── VIVIENDA: cocina ─────────────
  {
    slug: "cocina-de-lena", area: "housing", kind: "wood_cookstove",
    es: { name: "Cocina de leña", desc: "Cocina económica con horno y placa que funciona con leña: cocina, calienta la casa y puede dar agua caliente.", features: ["Placa de hierro, horno y caja de fuego", "Opción de serpentín para agua caliente", "Salida de humos y aporte de aire"], pros: ["Cocina y calienta a la vez", "Funciona sin electricidad", "Aprovecha leña propia"], cons: ["Instalación de chimenea por profesionales", "Calor excesivo en verano", "Requiere detector de monóxido de carbono"] },
    en: { name: "Wood cookstove", desc: "A range with oven and hotplate that runs on wood: it cooks, heats the house and can supply hot water.", features: ["Cast iron hotplate, oven and firebox", "Optional water jacket for hot water", "Flue outlet and air supply"], pros: ["Cooks and heats at once", "Works without electricity", "Uses your own firewood"], cons: ["Chimney must be fitted by professionals", "Too much heat in summer", "A carbon monoxide alarm is essential"] },
  },

  // ───────────── VIVIENDA: higiene ─────────────
  {
    slug: "kit-para-hacer-jabon", area: "housing", kind: "soap",
    es: { name: "Kit para fabricar jabón", desc: "Moldes, báscula, termómetro y protección para hacer jabón en casa con aceites y sosa.", features: ["Moldes de silicona o madera", "Báscula de precisión y termómetro", "Guantes y gafas para manejar la sosa"], pros: ["Jabón con aceites que eliges tú", "Aprovecha aceite usado o de tu cosecha", "Muy barato por pastilla"], cons: ["La sosa cáustica es peligrosa: protección siempre", "Hay que calcular bien cada receta", "Las pastillas curan de 4 a 6 semanas"] },
    en: { name: "Soap-making kit", desc: "Moulds, scale, thermometer and protection to make soap at home with oils and lye.", features: ["Silicone or wooden moulds", "Precision scale and thermometer", "Gloves and goggles for handling lye"], pros: ["Soap made with oils you choose", "Uses spare or home-grown oil", "Very cheap per bar"], cons: ["Lye is dangerous: always wear protection", "Each recipe must be calculated carefully", "Bars cure for 4 to 6 weeks"] },
  },
  {
    slug: "lavado-manual-de-ropa", area: "housing", kind: "manual_laundry",
    es: { name: "Sistema de lavado manual de ropa", desc: "Lavadora de manivela, émbolo de lavado y escurridor para lavar ropa sin electricidad.", features: ["Tambor de manivela o émbolo de vacío", "Escurridor de rodillos o centrifugado manual", "Capacidad de unos pocos kilos"], pros: ["Funciona sin luz", "Gasta poca agua", "Útil en cortes, cabañas y viajes"], cons: ["Más esfuerzo y tiempo", "Poca capacidad por carga", "La ropa sale más húmeda que con centrifugado"] },
    en: { name: "Manual laundry system", desc: "A hand-crank washer, plunger and wringer to wash clothes without electricity.", features: ["Crank drum or vacuum plunger", "Roller wringer or manual spinner", "Capacity of a few kilos"], pros: ["Works without power", "Uses little water", "Handy for outages, cabins and travel"], cons: ["More effort and time", "Small loads", "Clothes come out wetter than after a spin"] },
  },
  {
    slug: "tendedero-solar", area: "housing", kind: "clothesline",
    es: { name: "Tendedero solar y secador de ropa", desc: "Tendedero giratorio, de pared o plegable para secar la ropa al sol y al aire en lugar de usar secadora.", features: ["Metros de cuerda", "Giratorio, de pared o plegable", "Funda o tejadillo para la lluvia"], pros: ["Secado gratis", "El sol blanquea y desinfecta", "Alarga la vida de la ropa"], cons: ["Depende del tiempo", "Ocupa espacio exterior", "Más lento en invierno"] },
    en: { name: "Clothesline and drying rack", desc: "A rotary, wall-mounted or folding line to dry clothes in the sun and air instead of a dryer.", features: ["Metres of line", "Rotary, wall-mounted or folding", "Cover or canopy for rain"], pros: ["Free drying", "Sun bleaches and freshens", "Clothes last longer"], cons: ["Weather dependent", "Takes outdoor space", "Slower in winter"] },
  },

  // ───────────── VIVIENDA: herramientas ─────────────
  {
    slug: "banco-de-trabajo", area: "housing", kind: "workbench",
    es: { name: "Banco de trabajo", desc: "Una superficie firme para reparar, construir y afilar: el centro de cualquier taller doméstico.", features: ["Carga máxima en kg", "Tablero de madera maciza o acero", "Cajones, panel perforado o altura regulable"], pros: ["Trabajos más precisos y seguros", "Todo ordenado y a mano", "Base para tornillo de banco y herramientas"], cons: ["Ocupa espacio", "Los ligeros se mueven al trabajar", "Los macizos pesan mucho"] },
    en: { name: "Workbench", desc: "A solid surface to repair, build and sharpen: the heart of any home workshop.", features: ["Maximum load in kg", "Solid wood or steel top", "Drawers, pegboard or adjustable height"], pros: ["More accurate, safer work", "Everything tidy and within reach", "A base for a vice and tools"], cons: ["Takes up space", "Light ones move while you work", "Solid ones are very heavy"] },
  },
  {
    slug: "tornillo-de-banco", area: "housing", kind: "vise",
    es: { name: "Tornillo de banco", desc: "Sujeta firmemente piezas de metal o madera para cortar, limar, taladrar o soldar.", features: ["Ancho y apertura de mordazas", "Base giratoria", "Para metal (con yunque) o para madera"], pros: ["Trabajo más seguro y preciso", "Dura toda la vida", "Imprescindible para reparaciones"], cons: ["Debe atornillarse a un banco firme", "Los de calidad pesan y cuestan más", "Las mordazas marcan piezas blandas sin protectores"] },
    en: { name: "Bench vice", desc: "Holds metal or wood firmly for cutting, filing, drilling or welding.", features: ["Jaw width and opening", "Swivel base", "For metal (with anvil) or for wood"], pros: ["Safer, more accurate work", "Lasts a lifetime", "Essential for repairs"], cons: ["Must be bolted to a solid bench", "Quality ones are heavy and pricier", "Jaws mark soft work without pads"] },
  },
  {
    slug: "equipo-de-soldadura", area: "housing", kind: "welder",
    es: { name: "Equipo de soldadura", desc: "Soldadora inverter de electrodo o de hilo para reparar aperos, cercas, remolques y estructuras.", features: ["Tipo: electrodo (MMA), hilo (MIG) o TIG", "Amperaje y ciclo de trabajo", "Funciona con enchufe doméstico"], pros: ["Reparas en casa lo que antes tirabas", "Fabricas soportes, rejas y herramientas", "Los inverter son ligeros"], cons: ["Exige careta, guantes y ropa ignífuga", "Riesgo de incendio: zona despejada y extintor", "Necesita práctica"] },
    en: { name: "Welding equipment", desc: "An inverter stick or wire welder to repair tools, fences, trailers and frames.", features: ["Type: stick (MMA), wire (MIG) or TIG", "Amperage and duty cycle", "Runs on a household socket"], pros: ["Repair at home what you used to throw away", "Make brackets, gates and tools", "Inverter units are light"], cons: ["Needs a helmet, gloves and flame-resistant clothes", "Fire risk: clear area and an extinguisher", "Takes practice"] },
  },
  {
    slug: "compresor-de-aire", area: "housing", kind: "compressor",
    es: { name: "Compresor de aire", desc: "Aire a presión para inflar ruedas, limpiar, pintar y usar herramientas neumáticas.", features: ["Litros de depósito y caudal (l/min)", "Presión máxima en bar", "Modelos silenciosos sin aceite"], pros: ["Mantienes ruedas y maquinaria", "Herramientas neumáticas baratas y robustas", "Limpieza rápida de filtros y talleres"], cons: ["Los de pistón son ruidosos", "Hay que purgar el agua del depósito", "El caudal limita qué herramientas mueve"] },
    en: { name: "Air compressor", desc: "Compressed air to inflate tyres, clean, spray paint and run air tools.", features: ["Tank litres and airflow", "Maximum pressure", "Quiet oil-free models"], pros: ["Keep tyres and machinery in shape", "Air tools are cheap and tough", "Quick cleaning of filters and workshops"], cons: ["Piston models are loud", "Tank water must be drained", "Airflow limits which tools it can run"] },
  },
  {
    slug: "afiladora-de-herramientas", area: "housing", kind: "sharpener",
    es: { name: "Afiladora de herramientas", desc: "Piedras, sistemas de ángulo fijo o afiladoras de banda para mantener cuchillos, hachas, azadas y formones a punto.", features: ["Piedras de grano grueso y fino", "Guía de ángulo", "Manual, de agua o eléctrica de banda"], pros: ["Herramientas que cortan más con menos esfuerzo", "Alarga mucho su vida", "Más seguras que las romas"], cons: ["Requiere técnica", "Las de banda quitan mucho material si te pasas", "Las piedras hay que aplanarlas de vez en cuando"] },
    en: { name: "Tool sharpener", desc: "Stones, guided-angle systems or belt sharpeners to keep knives, axes, hoes and chisels keen.", features: ["Coarse and fine grits", "Angle guide", "Manual, whetstone or electric belt"], pros: ["Tools cut more with less effort", "Greatly extends their life", "Safer than blunt tools"], cons: ["Takes technique", "Belts remove a lot of metal if overdone", "Stones need flattening now and then"] },
  },

  // ───────────── VIVIENDA: seguridad ─────────────
  {
    slug: "detector-de-monoxido", area: "housing", kind: "co_detector",
    es: { name: "Detector de monóxido de carbono", desc: "Imprescindible con estufas, cocinas de leña, calderas o generadores: avisa de un gas que no se ve ni se huele.", features: ["Sensor electroquímico", "Batería sellada de larga duración o enchufe con batería", "Pantalla con nivel de CO en algunos modelos"], pros: ["Puede salvar vidas", "Barato y fácil de colocar", "Aviso antes de que aparezcan síntomas"], cons: ["El sensor caduca (suele durar 7–10 años)", "No detecta humo: hace falta también detector de humo", "Hay que probarlo cada mes"] },
    en: { name: "Carbon monoxide alarm", desc: "Essential with stoves, wood cookers, boilers or generators: it warns of a gas you can't see or smell.", features: ["Electrochemical sensor", "Long-life sealed battery or plug-in with backup", "Display with CO level on some models"], pros: ["Can save lives", "Cheap and easy to fit", "Warns before symptoms appear"], cons: ["The sensor expires (usually after 7–10 years)", "Doesn't detect smoke: you need a smoke alarm too", "Test it monthly"] },
  },
  {
    slug: "detector-de-humo", area: "housing", kind: "smoke_detector",
    es: { name: "Detector de humo", desc: "Avisa de un incendio en sus primeros minutos, cuando todavía hay tiempo para salir o apagarlo.", features: ["Sensor óptico (fotoeléctrico)", "Batería de 10 años", "Interconexión entre detectores en algunos modelos"], pros: ["La protección más eficaz contra incendios en casa", "Barato", "Sin cables si es de batería"], cons: ["Mal colocado en la cocina da falsas alarmas", "Caduca a los 10 años", "Hay que probarlo cada mes"] },
    en: { name: "Smoke alarm", desc: "Warns of a fire in its first minutes, while there's still time to get out or put it out.", features: ["Optical (photoelectric) sensor", "10-year battery", "Interconnection between alarms on some models"], pros: ["The most effective home fire protection", "Cheap", "No wiring with battery models"], cons: ["False alarms if placed too near the kitchen", "Expires after 10 years", "Test it monthly"] },
  },
  {
    slug: "extintor-domestico", area: "housing", kind: "extinguisher",
    es: { name: "Extintor doméstico", desc: "Un extintor polivalente en la cocina, el taller y junto a la estufa para apagar un fuego antes de que crezca.", features: ["Agente: polvo ABC, CO₂ o espuma", "Peso de carga (2–6 kg habituales en casa)", "Manómetro de presión"], pros: ["Detiene un fuego pequeño en segundos", "Imprescindible con leña, generadores y talleres", "Barato frente al daño que evita"], cons: ["El polvo ensucia mucho", "Hay que revisarlo periódicamente", "No sirve para fuegos grandes: lo primero es salir"] },
    en: { name: "Home fire extinguisher", desc: "A multipurpose extinguisher in the kitchen, the workshop and near the stove to put out a fire before it grows.", features: ["Agent: ABC powder, CO₂ or foam", "Charge weight (2–6 kg is usual at home)", "Pressure gauge"], pros: ["Stops a small fire in seconds", "Essential with wood stoves, generators and workshops", "Cheap compared with the damage it prevents"], cons: ["Powder makes a big mess", "Must be checked periodically", "Not for big fires: getting out comes first"] },
  },
  {
    slug: "radio-de-emergencia", area: "housing", kind: "crank_radio",
    es: { name: "Radio de emergencia con manivela", desc: "Radio que se carga con manivela, panel solar o pilas, con linterna y salida USB: informa cuando todo lo demás falla.", features: ["AM/FM y, en algunos, onda corta", "Carga por manivela, solar y USB", "Linterna y powerbank"], pros: ["Funciona sin red eléctrica ni móvil", "Información oficial en emergencias", "Carga el móvil a lo justo"], cons: ["La manivela da poca energía por minuto", "La recepción varía según la zona", "Las baratas se estropean pronto"] },
    en: { name: "Hand-crank emergency radio", desc: "A radio charged by crank, solar panel or batteries, with a torch and USB output: it keeps you informed when everything else fails.", features: ["AM/FM and, on some, shortwave or weather band", "Crank, solar and USB charging", "Torch and power bank"], pros: ["Works without mains power or phone signal", "Official information in emergencies", "Tops up a phone in a pinch"], cons: ["Cranking gives little energy per minute", "Reception varies by area", "Cheap ones break quickly"] },
  },

  // ───────────── VIVIENDA: fabricación artesanal ─────────────
  {
    slug: "kit-para-hacer-velas", area: "housing", kind: "candles",
    es: { name: "Kit de fabricación de velas", desc: "Cera, mechas, moldes y jarra de fundir para hacer velas con cera de abeja o vegetal.", features: ["Cera de abeja, soja o parafina", "Mechas de distintos grosores", "Jarra para fundir al baño María"], pros: ["Aprovecha la cera de tus colmenas", "Luz de reserva para cortes", "Proceso sencillo"], cons: ["Riesgo de quemaduras y de incendio al fundir", "Hay que elegir bien el grosor de la mecha", "Las velas no sustituyen a una linterna segura"] },
    en: { name: "Candle-making kit", desc: "Wax, wicks, moulds and a melting jug to make candles from beeswax or plant wax.", features: ["Beeswax, soy or paraffin", "Wicks in several sizes", "Jug for melting in a double boiler"], pros: ["Uses wax from your hives", "Backup light for outages", "Simple process"], cons: ["Burn and fire risk when melting", "Wick size must be chosen carefully", "Candles don't replace a safe torch"] },
  },
  {
    slug: "kit-de-costura", area: "housing", kind: "sewing",
    es: { name: "Kit de costura y reparación textil", desc: "Agujas, hilos resistentes, parches, botones y, si quieres ir más allá, máquina de coser mecánica.", features: ["Agujas de mano, dedal y descosedor", "Hilos resistentes y parches", "Máquina de coser mecánica opcional"], pros: ["La ropa dura años más", "Ahorro inmediato", "Arreglas también lonas, mochilas y fundas"], cons: ["Requiere práctica", "Las máquinas baratas dan problemas con tejidos gruesos", "Tiempo de dedicación"] },
    en: { name: "Sewing and mending kit", desc: "Needles, strong thread, patches, buttons and, if you want to go further, a mechanical sewing machine.", features: ["Hand needles, thimble and seam ripper", "Strong thread and patches", "Optional mechanical sewing machine"], pros: ["Clothes last years longer", "Immediate savings", "Also mend tarps, bags and covers"], cons: ["Takes practice", "Cheap machines struggle with thick fabric", "Time-consuming"] },
  },
  {
    slug: "herramientas-de-carpinteria", area: "housing", kind: "woodworking",
    es: { name: "Herramientas de carpintería manual", desc: "Serruchos, formones, cepillo, escuadra y gramil para construir y reparar muebles, cajas y estructuras de madera.", features: ["Serrucho de costilla y de corte", "Juego de formones y cepillo", "Escuadra, gramil y sargentos"], pros: ["Trabajo sin ruido ni electricidad", "Duran generaciones si se cuidan", "Arreglas y fabricas lo que necesitas"], cons: ["Hay que mantenerlas afiladas", "Más lentas que las eléctricas", "Curva de aprendizaje"] },
    en: { name: "Hand woodworking tools", desc: "Saws, chisels, plane, square and marking gauge to build and repair furniture, boxes and wooden structures.", features: ["Backsaw and panel saw", "Chisel set and plane", "Square, marking gauge and clamps"], pros: ["Quiet work with no power", "Last generations with care", "Make and mend what you need"], cons: ["Must be kept sharp", "Slower than power tools", "Learning curve"] },
  },
  {
    slug: "kit-reparacion-calzado", area: "housing", kind: "shoe_repair",
    es: { name: "Kit de reparación de calzado", desc: "Pegamento de contacto, hormas, leznas, hilo encerado y tapas para alargar la vida de botas y zapatos.", features: ["Pegamento para suelas", "Lezna y hilo encerado para coser", "Tapas, medias suelas y yunque de zapatero"], pros: ["Las buenas botas duran muchos años más", "Ahorro frente a comprar nuevo", "Reparaciones rápidas en casa"], cons: ["Algunas suelas requieren zapatero profesional", "El pegamento necesita ventilación", "Práctica para coser cuero"] },
    en: { name: "Shoe repair kit", desc: "Contact cement, lasts, awls, waxed thread and heel tips to extend the life of boots and shoes.", features: ["Sole adhesive", "Awl and waxed thread for stitching", "Heel tips, half soles and cobbler's anvil"], pros: ["Good boots last many more years", "Cheaper than buying new", "Quick repairs at home"], cons: ["Some soles need a professional cobbler", "Adhesive needs ventilation", "Stitching leather takes practice"] },
  },
];
