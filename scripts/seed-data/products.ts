/**
 * Fichas GENÉRICAS de tipos de producto (contenido educativo). No incluyen marca,
 * precio, valoraciones ni disponibilidad: esos datos se añaden desde el panel o
 * mediante integraciones de afiliación (ver docs/INTEGRATIONS.md).
 */
import { EXTRA_PRODUCTS } from "./products-extra";

type Seed = {
  slug: string; area: "energy" | "water" | "food" | "housing"; kind: string; featured?: boolean;
  es: { name: string; desc: string; features: string[]; pros: string[]; cons: string[] };
  en: { name: string; desc: string; features: string[]; pros: string[]; cons: string[] };
};

export const SEED_PRODUCTS: Seed[] = [
  {
    slug: "paneles-solares-monocristalinos", area: "energy", kind: "solar_panel", featured: true,
    es: { name: "Paneles solares monocristalinos", desc: "La tecnología fotovoltaica más extendida en viviendas: alta eficiencia por m² y larga vida útil.", features: ["Potencia típica por módulo indicada en vatios pico (Wp)", "Garantía de producto y de rendimiento del fabricante", "Compatibles con inversores de red, híbridos y aislados"], pros: ["Buena producción en tejados con poco espacio", "Mantenimiento mínimo", "Vida útil de varias décadas"], cons: ["La producción depende de orientación, inclinación y sombras", "Requiere estructura y, a menudo, permisos", "Sin baterías solo se aprovecha durante el día"] },
    en: { name: "Monocrystalline solar panels", desc: "The most common residential PV technology: high efficiency per m² and a long service life.", features: ["Output per module rated in watts peak (Wp)", "Manufacturer product and performance warranties", "Work with grid-tie, hybrid and off-grid inverters"], pros: ["Good output on small roofs", "Minimal maintenance", "Decades-long lifespan"], cons: ["Output depends on orientation, tilt and shading", "Needs mounting and often permits", "Without batteries, only useful during daylight"] },
  },
  {
    slug: "inversor-hibrido", area: "energy", kind: "inverter", featured: true,
    es: { name: "Inversor híbrido", desc: "Convierte la corriente continua de los paneles en alterna y gestiona baterías y red en un solo equipo.", features: ["Entrada para paneles (MPPT) y para baterías", "Funcionamiento con red, sin red o mixto", "Monitorización del consumo y la producción"], pros: ["Permite añadir baterías más adelante", "Un solo equipo para toda la gestión", "Respaldo ante cortes (según modelo)"], cons: ["Más caro que un inversor de red simple", "Debe dimensionarse según potencia y batería", "Compatibilidad limitada con algunas baterías"] },
    en: { name: "Hybrid inverter", desc: "Converts DC from panels into AC and manages batteries and the grid in a single unit.", features: ["Inputs for panels (MPPT) and batteries", "On-grid, off-grid or mixed operation", "Consumption and production monitoring"], pros: ["Lets you add batteries later", "One unit handles everything", "Backup during outages (model dependent)"], cons: ["Pricier than a simple grid-tie inverter", "Must be sized to power and battery", "Limited compatibility with some batteries"] },
  },
  {
    slug: "baterias-litio-lfp", area: "energy", kind: "battery", featured: true,
    es: { name: "Baterías de litio LFP", desc: "Almacenan la energía solar para usarla por la noche o en días nublados. La química LiFePO4 es la más usada en viviendas.", features: ["Capacidad en kWh y profundidad de descarga útil", "Número de ciclos garantizados", "Sistema de gestión de batería (BMS) integrado"], pros: ["Aumentan mucho el autoconsumo", "Muchos ciclos de vida", "Más seguras térmicamente que otras químicas de litio"], cons: ["Inversión elevada por kWh", "Sensibles a temperaturas extremas", "Deben ser compatibles con el inversor"] },
    en: { name: "LFP lithium batteries", desc: "Store solar energy for night-time or cloudy days. LiFePO4 is the most widely used chemistry for homes.", features: ["Capacity in kWh and usable depth of discharge", "Warranted cycle count", "Built-in battery management system (BMS)"], pros: ["Greatly increase self-consumption", "Long cycle life", "More thermally stable than other lithium chemistries"], cons: ["High cost per kWh", "Sensitive to extreme temperatures", "Must be compatible with the inverter"] },
  },
  {
    slug: "regulador-de-carga-mppt", area: "energy", kind: "charge_controller",
    es: { name: "Regulador de carga MPPT", desc: "Controla la carga de las baterías en instalaciones aisladas extrayendo la máxima potencia de los paneles.", features: ["Seguimiento del punto de máxima potencia (MPPT)", "Tensión de batería 12/24/48 V", "Protecciones contra sobrecarga"], pros: ["Mejor rendimiento que los reguladores PWM", "Alarga la vida de las baterías", "Ideal para sistemas pequeños y aislados"], cons: ["Necesario solo si el inversor no lo integra", "Hay que dimensionarlo por corriente y tensión"] },
    en: { name: "MPPT charge controller", desc: "Manages battery charging in off-grid systems while extracting maximum power from the panels.", features: ["Maximum power point tracking (MPPT)", "12/24/48 V battery voltage", "Overcharge protection"], pros: ["Better yield than PWM controllers", "Extends battery life", "Ideal for small off-grid systems"], cons: ["Only needed if the inverter lacks one", "Must be sized by current and voltage"] },
  },
  {
    slug: "generador-auxiliar", area: "energy", kind: "generator",
    es: { name: "Generador auxiliar", desc: "Respaldo para periodos largos sin sol o picos de consumo en instalaciones aisladas.", features: ["Combustible: gasolina, diésel, gas o multicombustible", "Arranque manual o automático", "Inverter para cargas electrónicas sensibles"], pros: ["Garantiza suministro en invierno", "Permite baterías más pequeñas", "Autonomía según combustible"], cons: ["Ruido y emisiones", "Coste y almacenamiento de combustible", "Requiere mantenimiento periódico"] },
    en: { name: "Backup generator", desc: "Backup for long sunless spells or demand peaks in off-grid systems.", features: ["Fuel: petrol, diesel, gas or multi-fuel", "Manual or automatic start", "Inverter type for sensitive electronics"], pros: ["Secures supply in winter", "Allows smaller battery banks", "Runtime depends on fuel"], cons: ["Noise and emissions", "Fuel cost and storage", "Needs regular maintenance"] },
  },
  {
    slug: "kit-recogida-agua-lluvia", area: "water", kind: "rain_kit", featured: true,
    es: { name: "Kit de recogida de agua de lluvia", desc: "Conjunto de canalones, filtro de hojas y separador de primeras lluvias para captar agua del tejado.", features: ["Filtro de hojas y separador de primer lavado", "Conexión a depósito", "Rebosadero para excedentes"], pros: ["Reduce la factura de agua", "Agua ideal para riego y limpieza", "Instalación sencilla en casas con canalones"], cons: ["Depende del régimen de lluvias", "Para consumo humano requiere filtración y desinfección", "La normativa local puede regularlo"] },
    en: { name: "Rainwater harvesting kit", desc: "Gutters, leaf filter and first-flush diverter to collect water from your roof.", features: ["Leaf filter and first-flush diverter", "Tank connection", "Overflow outlet"], pros: ["Cuts water bills", "Great for irrigation and cleaning", "Easy to fit to homes with gutters"], cons: ["Depends on local rainfall", "Drinking use needs filtration and disinfection", "Local rules may apply"] },
  },
  {
    slug: "deposito-de-agua", area: "water", kind: "water_tank",
    es: { name: "Depósito de almacenamiento de agua", desc: "Depósitos aéreos o enterrados para almacenar agua de lluvia o de pozo.", features: ["Capacidad en litros o m³", "Materiales: polietileno, fibra de vidrio u hormigón", "Versiones aptas para uso alimentario"], pros: ["Reserva ante cortes y sequías", "Escalable con varios depósitos", "Larga duración"], cons: ["Ocupa espacio", "Los enterrados requieren obra", "Hay que evitar luz y estancamiento"] },
    en: { name: "Water storage tank", desc: "Above-ground or underground tanks to store rain or well water.", features: ["Capacity in litres or m³", "Polyethylene, fibreglass or concrete", "Food-grade versions available"], pros: ["Reserve against outages and drought", "Scalable with several tanks", "Long-lasting"], cons: ["Takes up space", "Underground tanks need excavation", "Must avoid light and stagnation"] },
  },
  {
    slug: "bomba-de-agua", area: "water", kind: "water_pump",
    es: { name: "Bomba de agua (superficie o sumergible)", desc: "Impulsa el agua desde el depósito o el pozo hasta la vivienda o el riego.", features: ["Caudal y altura manométrica", "Versiones solares de corriente continua", "Presostato o variador de velocidad"], pros: ["Presión constante en casa", "Las solares funcionan sin red", "Automatizable"], cons: ["Consumo eléctrico", "Dimensionado según profundidad y caudal", "Requiere protección contra marcha en seco"] },
    en: { name: "Water pump (surface or submersible)", desc: "Moves water from a tank or well to the house or irrigation.", features: ["Flow rate and head", "Solar DC versions", "Pressure switch or variable-speed drive"], pros: ["Steady pressure at home", "Solar versions run off-grid", "Can be automated"], cons: ["Uses electricity", "Must be sized for depth and flow", "Needs dry-run protection"] },
  },
  {
    slug: "sistema-filtracion-agua", area: "water", kind: "water_filter", featured: true,
    es: { name: "Sistema de filtración de agua", desc: "Etapas de sedimentos, carbón activo, ultrafiltración, ósmosis o UV para mejorar la calidad del agua.", features: ["Combinación de etapas según el agua de origen", "Cartuchos reemplazables", "Opciones para toda la casa o punto de uso"], pros: ["Agua más segura y de mejor sabor", "Imprescindible para lluvia o pozo", "Reduce la compra de agua embotellada"], cons: ["Mantenimiento y recambios periódicos", "La ósmosis desperdicia parte del agua", "Conviene analizar el agua antes de elegir"] },
    en: { name: "Water filtration system", desc: "Sediment, activated carbon, ultrafiltration, reverse osmosis or UV stages to improve water quality.", features: ["Stages chosen for the source water", "Replaceable cartridges", "Whole-house or point-of-use options"], pros: ["Safer, better-tasting water", "Essential for rain or well water", "Less bottled water"], cons: ["Regular maintenance and cartridges", "Reverse osmosis wastes some water", "Test your water before choosing"] },
  },
  {
    slug: "semillas-de-huerto", area: "food", kind: "seeds",
    es: { name: "Semillas de huerto (variedades tradicionales)", desc: "Semillas de hortalizas, legumbres y aromáticas, preferiblemente no híbridas para poder guardar semilla.", features: ["Variedades adaptadas al clima local", "Semillas ecológicas o tradicionales", "Calendario de siembra"], pros: ["Coste bajo frente a la producción", "Permite guardar semilla propia", "Gran diversidad"], cons: ["Requiere planificación de siembras", "La germinación varía", "Curva de aprendizaje"] },
    en: { name: "Garden seeds (heirloom varieties)", desc: "Vegetable, legume and herb seeds — ideally open-pollinated so you can save your own.", features: ["Varieties suited to local climate", "Organic or heirloom seed", "Sowing calendar"], pros: ["Low cost relative to yield", "You can save your own seed", "Huge diversity"], cons: ["Needs sowing planning", "Germination varies", "Learning curve"] },
  },
  {
    slug: "herramientas-de-huerto", area: "food", kind: "garden_tools",
    es: { name: "Herramientas de huerto", desc: "Azada, horca de doble mango, rastrillo, plantador y carretilla: lo básico para trabajar la tierra.", features: ["Mangos ergonómicos", "Acero templado o forjado", "Recambios disponibles"], pros: ["Inversión única y duradera", "Trabajo sin combustible", "Adecuadas para huertos pequeños y medianos"], cons: ["Esfuerzo físico", "En superficies grandes conviene motocultor"] },
    en: { name: "Garden hand tools", desc: "Hoe, broadfork, rake, dibber and wheelbarrow: the basics for working the soil.", features: ["Ergonomic handles", "Tempered or forged steel", "Spare parts available"], pros: ["One-off, durable investment", "No fuel needed", "Right for small and medium plots"], cons: ["Physically demanding", "Large areas may need a tiller"] },
  },
  {
    slug: "riego-por-goteo", area: "food", kind: "drip_irrigation", featured: true,
    es: { name: "Sistema de riego por goteo", desc: "Lleva el agua directamente a la raíz con mínimas pérdidas; combinable con programador y depósito.", features: ["Tubería con goteros integrados", "Programador y filtro", "Funciona con baja presión o por gravedad"], pros: ["Ahorra mucha agua frente al riego por aspersión", "Reduce malas hierbas", "Automatizable"], cons: ["Los goteros pueden obstruirse", "Requiere filtro y revisión", "Montaje inicial laborioso"] },
    en: { name: "Drip irrigation system", desc: "Delivers water straight to the roots with minimal losses; pairs with a timer and tank.", features: ["Tubing with built-in emitters", "Timer and filter", "Works with low pressure or gravity"], pros: ["Uses far less water than sprinklers", "Fewer weeds", "Easy to automate"], cons: ["Emitters can clog", "Needs a filter and checks", "Fiddly initial setup"] },
  },
  {
    slug: "invernadero", area: "food", kind: "greenhouse",
    es: { name: "Invernadero", desc: "Protege los cultivos y alarga la temporada; desde túneles sencillos hasta estructuras de policarbonato.", features: ["Cubierta de plástico, policarbonato o vidrio", "Ventilación lateral o cenital", "Anclaje contra viento"], pros: ["Cosechas más tempranas y tardías", "Protección frente a heladas y plagas", "Semilleros propios"], cons: ["Riesgo de exceso de calor en verano", "Requiere permiso en algunos municipios", "Mantenimiento de la cubierta"] },
    en: { name: "Greenhouse", desc: "Protects crops and extends the season — from simple tunnels to polycarbonate structures.", features: ["Plastic, polycarbonate or glass cover", "Side or roof ventilation", "Wind anchoring"], pros: ["Earlier and later harvests", "Frost and pest protection", "Raise your own seedlings"], cons: ["Can overheat in summer", "May need a permit", "Cover maintenance"] },
  },
  {
    slug: "gallinero", area: "food", kind: "chicken_coop",
    es: { name: "Gallinero", desc: "Refugio con ponederos, aseladeros y zona de paseo para un pequeño grupo de gallinas.", features: ["Ponederos y aseladeros", "Protección contra depredadores", "Fácil limpieza"], pros: ["Huevos frescos", "Aprovecha restos de cocina", "Abono para el huerto"], cons: ["Cuidado diario", "Hay que protegerlas de depredadores", "Necesita espacio exterior"] },
    en: { name: "Chicken coop", desc: "Shelter with nest boxes, roosts and a run for a small flock.", features: ["Nest boxes and roosts", "Predator protection", "Easy to clean"], pros: ["Fresh eggs", "Uses kitchen scraps", "Fertiliser for the garden"], cons: ["Daily care", "Must be protected from predators", "Needs outdoor space"] },
  },
  {
    slug: "equipo-de-apicultura", area: "food", kind: "beekeeping",
    es: { name: "Equipo de apicultura", desc: "Colmenas, traje con velo, guantes, ahumador y palanca: lo básico para empezar con dos colmenas.", features: ["Colmena Langstroth, Layens o de barras superiores (top bar)", "Traje o chaqueta con velo y guantes", "Ahumador, palanca y cepillo de abejas"], pros: ["Miel, cera y polen propios", "Mejor polinización del huerto y los frutales", "Ocupa muy poco terreno"], cons: ["El primer año casi no hay miel", "Hay que controlar la varroa cada temporada", "No apto si alguien en casa es alérgico a las picaduras"] },
    en: { name: "Beekeeping equipment", desc: "Hives, veiled suit, gloves, smoker and hive tool: the basics to start with two hives.", features: ["Langstroth, Layens or top-bar hive", "Veiled suit or jacket and gloves", "Smoker, hive tool and bee brush"], pros: ["Your own honey, wax and pollen", "Better pollination of garden and orchard", "Takes up very little land"], cons: ["Little or no honey in the first year", "Varroa must be monitored every season", "Not suitable if someone at home is allergic to stings"] },
  },
  {
    slug: "equipos-de-conservacion", area: "food", kind: "preservation",
    es: { name: "Equipos de conservación de alimentos", desc: "Deshidratador, envasadora al vacío, esterilizador de conservas y congelador para guardar las cosechas.", features: ["Distintos métodos según el alimento", "Ahorro de energía en congeladores eficientes", "Tarros y bolsas reutilizables"], pros: ["Aprovechas los excedentes", "Despensa para todo el año", "Menos desperdicio"], cons: ["Requiere seguir protocolos de seguridad alimentaria", "Consumo eléctrico de algunos equipos", "Espacio de almacenamiento"] },
    en: { name: "Food preservation equipment", desc: "Dehydrator, vacuum sealer, canner and freezer to store your harvest.", features: ["Different methods for different foods", "Efficient freezers save energy", "Reusable jars and bags"], pros: ["Make use of surpluses", "Year-round pantry", "Less waste"], cons: ["Food safety procedures must be followed", "Some equipment uses electricity", "Needs storage space"] },
  },
  {
    slug: "aislamiento-termico", area: "housing", kind: "insulation", featured: true,
    es: { name: "Aislamiento térmico", desc: "Reducir la demanda de calefacción y refrigeración es el primer paso para necesitar menos energía.", features: ["Materiales: lana mineral, fibra de madera, celulosa, corcho…", "Fachada, cubierta, suelo y carpinterías", "Conductividad térmica (λ) y espesor"], pros: ["Menor consumo todo el año", "Más confort", "Permite instalaciones solares más pequeñas"], cons: ["Obra según la solución", "Hay que cuidar la ventilación y la humedad"] },
    en: { name: "Thermal insulation", desc: "Cutting heating and cooling demand is the first step to needing less energy.", features: ["Mineral wool, wood fibre, cellulose, cork…", "Walls, roof, floor and windows", "Thermal conductivity (λ) and thickness"], pros: ["Lower consumption year-round", "More comfort", "Allows smaller solar systems"], cons: ["Building work depending on solution", "Ventilation and moisture need care"] },
  },
  {
    slug: "climatizacion-eficiente", area: "housing", kind: "heating",
    es: { name: "Climatización eficiente", desc: "Bombas de calor, estufas de biomasa y sistemas de ventilación con recuperación de calor.", features: ["Rendimiento estacional (SCOP/SEER)", "Compatibles con autoconsumo solar", "Opciones con combustible local (leña, pellet)"], pros: ["Grandes ahorros frente a sistemas antiguos", "La bomba de calor aprovecha la energía solar", "La biomasa usa recursos propios"], cons: ["Inversión inicial", "La biomasa requiere almacenamiento y limpieza", "Dimensionado profesional"] },
    en: { name: "Efficient heating & cooling", desc: "Heat pumps, biomass stoves and heat-recovery ventilation.", features: ["Seasonal efficiency (SCOP/SEER)", "Pairs with solar self-consumption", "Local-fuel options (wood, pellets)"], pros: ["Big savings vs. old systems", "Heat pumps use your solar power", "Biomass uses your own resources"], cons: ["Upfront investment", "Biomass needs storage and cleaning", "Needs professional sizing"] },
  },
  {
    slug: "calefaccion-de-biomasa", area: "housing", kind: "biomass",
    es: { name: "Calefacción de biomasa", desc: "Estufas y calderas de leña o pellet, y lo necesario para preparar tu propia leña: hacha, rajador y medidor de humedad.", features: ["Estufa de leña (sin electricidad) o de pellet (automática)", "Caldera de leña con depósito de inercia o caldera de pellet", "Medidor de humedad: la leña debe estar por debajo del 20 %"], pros: ["Puede usar leña de tu propia finca", "La estufa de leña calienta aunque se vaya la luz", "Coste de combustible estable"], cons: ["Necesita espacio para almacenar el combustible seco", "Limpieza de cenizas y deshollinado periódico", "La estufa de pellet no funciona sin electricidad"] },
    en: { name: "Biomass heating", desc: "Wood and pellet stoves and boilers, plus the kit to prepare your own firewood: splitting axe, log splitter and moisture meter.", features: ["Wood stove (no electricity) or pellet stove (automatic)", "Log boiler with buffer tank, or pellet boiler", "Moisture meter: firewood should be below 20%"], pros: ["Can run on wood from your own land", "A wood stove keeps heating in a power cut", "Stable fuel cost"], cons: ["Needs dry storage space for fuel", "Ash removal and regular chimney sweeping", "Pellet stoves stop without electricity"] },
  },
  {
    slug: "equipamiento-rural", area: "housing", kind: "rural_equipment",
    es: { name: "Equipamiento rural", desc: "Motocultor, desbrozadora, motosierra y remolque: maquinaria para mantener una finca.", features: ["Motor de combustión o eléctrico a batería", "Accesorios intercambiables", "Equipos de protección"], pros: ["Ahorra mucho tiempo en terrenos grandes", "Versiones eléctricas recargables con solar"], cons: ["Inversión y mantenimiento", "Requiere formación y seguridad"] },
    en: { name: "Rural equipment", desc: "Tiller, brush cutter, chainsaw and trailer: machinery to keep a homestead running.", features: ["Petrol or battery-electric", "Interchangeable attachments", "Protective equipment"], pros: ["Huge time savings on larger plots", "Battery versions can charge from solar"], cons: ["Investment and maintenance", "Training and safety needed"] },
  },
  {
    slug: "kit-de-herramientas", area: "housing", kind: "toolkit",
    es: { name: "Kit de herramientas de mantenimiento", desc: "Taladro, multímetro, llaves, sierra y material de fontanería para resolver reparaciones por tu cuenta.", features: ["Herramientas manuales y eléctricas", "Multímetro para instalaciones solares", "Organización y almacenamiento"], pros: ["Menos dependencia de servicios externos", "Reparaciones rápidas"], cons: ["Ciertas instalaciones requieren profesional habilitado"] },
    en: { name: "Maintenance toolkit", desc: "Drill, multimeter, spanners, saw and plumbing supplies to handle repairs yourself.", features: ["Hand and power tools", "Multimeter for solar systems", "Organised storage"], pros: ["Less reliance on outside services", "Quick repairs"], cons: ["Some installations legally require a licensed professional"] },
  },
  ...EXTRA_PRODUCTS,
];
