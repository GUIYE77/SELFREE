/**
 * Fuentes de las 16 guías prácticas: servicios de extensión agraria, organismos oficiales,
 * fabricantes de normas y comunidades de usuarios con experiencia. Las cifras son orientativas.
 */
const s = (title: string, url: string) => ({ title, url });

// 1. Energía de respaldo
export const BOBVILA_PS = s("Bob Vila — How to choose the right size power station", "https://www.bobvila.com/reviews/how-to-choose-the-right-size-power-station/");
export const POWEROUTAGE_FRIDGE = s("PowerOutage.us — How long can a power station run a refrigerator?", "https://poweroutage.us/home-battery-backup/how-long-power-station-run-refrigerator");
export const FDA_OUTAGE = s("U.S. FDA — Power outages: key tips for consumers about food safety", "https://www.fda.gov/food/emergencies/power-outages-key-tips-consumers-about-food-safety");
export const FOODSAFETY_OUTAGE = s("FoodSafety.gov — Avoid foodborne illness during power outages", "https://www.foodsafety.gov/blog/avoid-foodborne-illness-during-temporary-power-outages");
export const CDC_CO = s("CDC — Carbon monoxide: generator safety", "https://www.cdc.gov/nceh/multimedia/infographics/carbon_monoxide_danger.html");
export const CPSC_GEN = s("U.S. CPSC — Portable generator safety alert", "https://www.cpsc.gov/s3fs-public/Portable-Generator-Safety-Alert-2017_5123.pdf");
export const READY_KIT = s("Ready.gov — Build a kit", "https://www.ready.gov/kit");

// 2. Viento y agua
export const MIZZOU_WIND = s("University of Missouri Extension — Small wind energy systems (EM505)", "https://extension.missouri.edu/publications/em505");
export const UNL_WIND = s("Nebraska Extension — Small wind systems (G2022)", "https://extensionpubs.unl.edu/publication/g2022/2010/pdf/view/g2022-2010.pdf");
export const DOE_WIND = s("U.S. DOE WINDExchange — Small wind guidebook", "https://windexchange.energy.gov/small-wind-guidebook.pdf");
export const ASES_SAGRILLO = s("American Solar Energy Society — Mick Sagrillo on small wind towers", "https://ases.org/?p=6973");
export const GBA_WIND = s("Green Building Advisor — Wind power: why it doesn't make sense everywhere", "https://greenbuildingadvisor.com/article/wind-power-why-it-doesnt-make-sense-everywhere");
export const LBORO_WIND = s("Loughborough University — Potential yield of small building-mounted wind turbines", "https://repository.lboro.ac.uk/articles/Estimating_the_potential_yield_of_small_building-mounted_wind_turbines/9574760/files/17208866.pdf");
export const DOE_HYDRO = s("U.S. DOE Energy Saver — Planning a microhydropower system", "https://www.energy.gov/energysaver/planning-microhydropower-system");
export const NRCAN_HYDRO = s("Natural Resources Canada — Micro-hydropower systems: a buyer's guide", "https://ressources-naturelles.canada.ca/sites/nrcan/files/canmetenergy/files/pubs/Intro_MicroHydro_ENG.pdf");
export const ATTRA_HYDRO = s("ATTRA (NCAT) — Micro-hydro design", "https://attra.ncat.org/wp-content/uploads/2022/06/microhydrodesign.pdf");

// 3. Agua caliente solar
export const DOE_SWH = s("U.S. DOE Energy Saver — Solar water heaters", "https://www.energy.gov/energysaver/solar-water-heaters");
export const IEA_STAG = s("IEA SHC Task 49 — Overheating and stagnation in solar thermal systems", "https://iea-shc.org/Data/Sites/1/publications/IEA%20Task%2049_Deliverable%20A1_Frank_OverheatingStagnationReport_approved_v-2-3.pdf");
export const SRCC_FREEZE = s("ICC-SRCC — Overview of overheat and freeze protection mechanisms", "https://solar-rating.org/wp-content/uploads/2019/05/ICC-SRCC_Overview_of_Overheat-Freeze_Mechanisms.pdf");
export const HEATINGHELP_SOLAR = s("HeatingHelp community — Troubleshooting recurring overheating events", "https://forum.heatinghelp.com/discussion/192802/troubleshooting-of-recurring-overheating-events");

// 4. Saneamiento
export const HUMANURE = s("Joseph Jenkins — The Humanure Handbook (manual)", "https://cdn.shopify.com/s/files/1/0271/7381/4385/files/Humanure_Manual_2019.pdf");
export const CAT_TOILET = s("Centre for Alternative Technology (CAT) — Compost toilets", "https://cat.org.uk/?p=27617");
export const ECOSAN_STORAGE = s("EcoSanRes — Guidelines on the safe use of urine and faeces (fact sheet)", "https://susana.org/_resources/documents/default/2-323-esr-factsheet-5-en.pdf");
export const GREYWATER_ACTION = s("Greywater Action — Greywater basics", "https://greywateraction.org/?page_id=28");
export const OASIS_L2L = s("Oasis Design (Art Ludwig) — Laundry to landscape greywater", "https://oasisdesign.net/greywater/laundry/");
export const SFPUC_L2L = s("SFPUC — How to build a laundry-to-landscape system", "https://menlopark.gov/files/sharedassets/public/v/1/public-works/documents/water/sfpuc-how-to-laundry-to-landscape.pdf");
export const EPA_SEPTIC = s("U.S. EPA — How to care for your septic system", "https://www.epa.gov/septic/how-care-your-septic-system");
export const TAMU_WETLAND = s("Texas A&M AgriLife — Constructed wetlands (L-5230)", "https://ossf.tamu.edu/files/2023/01/L-5230-9.08-Constructed-wetlands.pdf");
export const UNHABITAT_WETLAND = s("UN-Habitat — Constructed wetlands manual", "https://new.unhabitat.org/sites/default/files/download-manager-files/Constructed%20Wetlands%20Manual.pdf");

// 5. Agua segura sin electricidad
export const CDC_WATER = s("CDC — How to make water safe in an emergency", "https://www.cdc.gov/water-emergency/about/");
export const EPA_DISINFECT = s("U.S. EPA — Emergency disinfection of drinking water", "https://www.epa.gov/ground-water-and-drinking-water/emergency-disinfection-drinking-water");
export const CDC_STORE = s("CDC — How to create an emergency water supply", "https://cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html");
export const READY_WATER = s("Ready.gov — Water", "https://www.ready.gov/water");
export const CQ_CERAMIC = s("Crystal Quest — Ceramic water filters: what they remove", "https://crystalquest.com/blogs/ceramic-filters/ceramic-water-filter-guide");

// 6. Compost
export const UGA_COMPOST = s("UGA Extension — Composting (C1365)", "https://fieldreport.caes.uga.edu/publications/C1365-01/");
export const CORNELL_COMPOST = s("Cornell Waste Management Institute — Compost physics", "https://www.css.cornell.edu/cwmi/compost/physics.html");
export const UMASS_COMPOST = s("UMass Extension — Composting", "https://www.umass.edu/agriculture-food-environment/crops-dairy-livestock-equine/fact-sheets/waste-management-composting");
export const UMN_MANURE = s("University of Minnesota Extension — Aged manure is not composted manure", "https://blog-crop-news.extension.umn.edu/2022/02/aged-manure-is-not-composted-manure.html");
export const NCSU_VERMI = s("NC State Extension — Worms can recycle your garbage", "https://content.ces.ncsu.edu/show_ep3_pdf/1709568177/19204/");
export const OKSTATE_VERMI = s("Oklahoma State Extension — The basics of vermicomposting", "https://extension.okstate.edu/fact-sheets/the-basics-of-vermicomposting.html");
export const UGA_VERMI = s("UGA Extension — Vermicomposting basics", "https://fieldreport.caes.uga.edu/publications/B1596-01/vermicomposting-basics-for-gardens-landscapes-farms/");

// 7. Semilleros y semillas
export const UMN_SEEDS = s("University of Minnesota Extension — Starting seeds indoors", "https://extension.umn.edu/gardening-minnesota/starting-seeds-indoors");
export const UCONN_SEEDS = s("UConn Home & Garden Education Center — Seed starting", "https://homegarden.cahnr.uconn.edu/seed-starting");
export const USU_SEEDS = s("Utah State University Extension — Starting vegetable seeds indoors", "https://extension.usu.edu/yardandgarden/research/starting-vegetable-seeds-indoors-seeding-culture-and-transplanting");
export const ILLINOIS_SAVE = s("University of Illinois Extension — How to save seeds", "https://extension.illinois.edu/sites/default/files/how_to_save_seeds_062021.pdf");
export const UCANR_ISOLATION = s("UC Master Gardeners — Seed saving chart (isolation and longevity)", "https://ucanr.edu/node/167114");
export const MSU_ISOLATION = s("Michigan State University Extension — Distance matters when saving seed", "https://canr.msu.edu/news/distance_matters_when_saving_seed");
export const SSE_ISOLATION = s("Seed Savers Exchange — Isolation methods", "https://seedsavers.org/isolation-methods");
export const ILLINOIS_OP = s("University of Illinois Extension — Open-pollinated vs. hybrid when saving seeds", "https://extension.illinois.edu/blogs/good-growing/2025-10-10-open-pollinated-vs-hybrid-important-distinction-when-saving-seeds");

// 8. Hidroponía
export const UMN_HYDRO = s("University of Minnesota Extension — A quick guide to hydroponics", "https://extension.umn.edu/planting-and-growing-guides/hydroponics");
export const PSU_HYDRO = s("Penn State Extension — Simple hydroponics", "https://extension.psu.edu/simple-hydroponics");
export const UF_KRATKY = s("UF/IFAS — Small-scale hydroponic lettuce (HS1488)", "https://edis.ifas.ufl.edu/publication/HS1488");
export const VT_DWC = s("Virginia Tech Extension — Deep water culture systems (SPES-464)", "https://pubs.ext.vt.edu/SPES/spes-464/spes-464.html");

// 9. Despensa
export const USU_STORAGE = s("Utah State University Extension — Food storage conditions", "https://extension.usu.edu/preserve-the-harvest/research/storage-conditions.php");
export const USU_FACTORS = s("Utah State University Extension — 7 factors that prolong your food storage", "https://extension.usu.edu/news_sections/home_family_and_food/foodstorage");
export const USU_PACKAGING = s("Utah State University Extension — Packaging methods for food storage", "https://extension.usu.edu/preserve-the-harvest/research/packaging-methods");
export const UMASS_STORAGECROPS = s("UMass Extension — Optimal storage conditions and ethylene sensitivity", "https://www.umass.edu/agriculture-food-environment/vegetable/fact-sheets/optimal-storage-conditions-ethylene-sensitivity-of-fall-storage-crops");
export const UAF_CELLAR = s("University of Alaska Fairbanks Extension — Vegetable storage in root cellars", "https://www.uaf.edu/ces/publications/database/food/vegetable-storage.php");
export const MIZZOU_STORAGE = s("University of Missouri Extension — Storing fruits and vegetables (MP562)", "https://extension.missouri.edu/mp562");

// 10. Incubación
export const MSSTATE_HATCH = s("Mississippi State University Extension — Hatching quality chicks", "https://extension.msstate.edu/publications/hatching-quality-chicks");
export const TAMU_HATCH = s("Texas A&M AgriLife — Tips for a successful hatch", "https://poultry.tamu.edu/wp-content/uploads/sites/14/2023/07/EPS-003-Tips-for-a-Successful-Hatch.pdf");
export const UNL_INCUBATION = s("Nebraska Extension — Incubation guidelines", "https://lancaster.unl.edu/sites/unl.edu.ianr.extension.lancaster/files/media/file/Incubation-Guidelines.pdf");
export const BYC_CALIBRATE = s("BackYardChickens community — Before you plug in that incubator", "https://www.backyardchickens.com/threads/before-you-plug-in-that-incubator.1216162");
export const BYC_DRY = s("BackYardChickens community — Dry incubation", "https://www.backyardchickens.com/threads/dry-incubation.1072462");

// 11. Depredadores
export const MSU_FENCE = s("Michigan State University Extension — Selecting and installing an electric fence charger", "https://www.canr.msu.edu/resources/considerations-for-selecting-installing-an-electric-fence-charger");
export const UMAINE_FENCE = s("University of Maine Extension — Electric fence design", "https://extension.umaine.edu/livestock/?p=3180");
export const PREMIER_FAQ = s("Premier1 Supplies — Electric fencing FAQs", "https://www.premier1supplies.com/img/product/pdf/fencing-faqs.pdf");

// 12. Cabras y queso
export const UGA_GOATMILK = s("UGA Extension — Strategies for high-quality milk in dairy goats", "https://fieldreport.caes.uga.edu/publications/B1588/strategies-to-achieve-high-quality-milk-production-in-dairy-goats/");
export const UF_MASTITIS = s("UF/IFAS — Mastitis in small ruminants", "https://edis.ifas.ufl.edu/publication/AN382/pdf");
export const USDA_GOATS = s("USDA APHIS NAHMS — Goat 2019: management practices", "https://www.aphis.usda.gov/sites/default/files/goat2019-management-practices.pdf");
export const OSU_PASTEURIZE = s("Oregon State University Extension — Home pasteurization of raw milk", "https://extension.oregonstate.edu/food/preservation/home-pasteurization-raw-milk");
export const OHIO_PASTEURIZE = s("Ohio State University Extension — Pasteurizing raw milk for home consumption", "https://ohioline.osu.edu/factsheet/hyg-5817");
export const NMSU_CHEESE = s("New Mexico State University — Making homemade cheese (E-216)", "https://pubs.nmsu.edu/_e/E216/");
export const PERMIES_GOATS = s("Permies community — Just started with goats, advice needed", "https://permies.com/mobile/t/44012/started-goats-advice-needed");

// 13. Cocinar sin red
export const UIDAHO_CREOSOTE = s("University of Idaho Extension — The creosote problem, chimney fires and chimney cleaning", "https://www.uidaho.edu/-/media/UIdaho-Responsive/Files/Extension/topic/forestry/WFS6-The-Creosote-Problem-Chimney-Fires-and-Chimney-Cleaning.pdf");
export const MIZZOU_WOOD = s("University of Missouri Extension — Wood stove safety (G1735)", "https://extension.missouri.edu/publications/g1735");
export const PERMIES_COOKSTOVE = s("Permies community — Tips and tricks for cooking on a wood stove", "https://permies.com/t/234648/Tips-tricks-cooking-wood-stove");
export const SOLARCOOKING_SAFETY = s("Solar Cookers International wiki — Health and safety", "https://solarcooking.fandom.com/wiki/Health_and_safety");
export const SOLARCOOKING_INTRO = s("Solar Cookers International wiki — Introduction to solar cooking", "https://solarcooking.fandom.com/wiki/Introduction_to_solar_cooking");

// 14. Seguridad
export const REDCROSS_ALARMS = s("American Red Cross — Fire safety equipment", "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/fire/fire-safety-equipment.html");
export const CPSC_COALARM = s("U.S. CPSC — Carbon monoxide alarms", "https://www.cpsc.gov/s3fs-public/Quarter_Pg_CO_Alarms_10-22-14.pdf");
export const USFA_EXT = s("U.S. Fire Administration — Fire extinguishers", "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/fire-extinguishers/");
export const ILLINOIS_KITCHENFIRE = s("University of Illinois Extension — Kitchen fires", "https://extension.illinois.edu/food-safety/kitchen-fires");
export const BU_PASS = s("Boston University EHS — The PASS method for fire extinguishers", "https://www.bu.edu/ehs/ehs-topics/fire-safety/fire-extinguisher/the-pass-method-for-fire-extinguishers");

// 15. Taller
export const UF_SHARPEN = s("UF/IFAS Gardening Solutions — Sharpening your tools", "https://gardeningsolutions.ifas.ufl.edu/home/care/tools-and-equipment/sharpening-your-tools");
export const UCANR_SHARPEN = s("UC Master Gardeners — Tool sharpening", "https://ucanr.edu/sites/default/files/2025-08/Tool_Sharpening%20%281%29.pdf");
export const KSU_TOOLS = s("Kansas State University — Garden tool care (MF3288)", "https://bookstore.ksre.ksu.edu/pubs/mf3288.pdf");
export const MASS_WELDING = s("Commonwealth of Massachusetts — Safe welding practices", "https://www.mass.gov/info-details/safe-welding-practices");
export const OSHA_WELDING = s("OSHA — Welding, cutting and brazing", "https://osha.gov/welding-cutting-brazing/standards");

// 16. Oficios caseros
export const BRAMBLE_CP = s("Bramble Berry — Beginner's guide to cold process soap", "https://www.brambleberry.com/beginner/beginners-guide-to-cold-process.html");
export const SOAPQUEEN_LYE = s("Soap Queen — Lye safety guide", "https://www.soapqueen.com/bath-and-body-tutorials/tips-and-tricks/back-to-basics-lye-safety-guide/");
export const USU_BEESWAX = s("Utah State University Extension — Processing and using beeswax", "https://extension.usu.edu/beekeeping/research/processing-and-using-beeswax");
export const CANDLESCIENCE_MELT = s("CandleScience — How to melt wax using a double boiler", "https://support.candlescience.com/en_us/how-to-melt-wax-using-a-double-boiler-r1JeMXG0Zx.md");

// Ampliación con experiencia de usuarios (foros y servicios de extensión)
export const SLASHGEAR_PS = s("SlashGear — The right (and wrong) ways to care for a portable power station", "https://www.slashgear.com/1893284/portable-power-station-care-lifespan/");
export const PERMIES_ODORS = s("Permies community — Preventing odors in composting toilets", "https://permies.com/t/48250/Preventing-odors");
export const SUSANA_FLIES = s("SuSanA forum — How to get rid of flies in a dual-chamber UDDT", "https://forum.susana.org/uddts-for-particular-situations-urine-diverting-dry-toilets/22443-how-to-get-rid-of-flies-in-dual-chamber-uddt");
export const MSSTATE_VERMI = s("Mississippi State University Extension — Vermicomposting for the Mississippi gardener", "https://extension.msstate.edu/publications/vermicomposting-for-the-mississippi-gardener");
export const GREENACTION_VERMI = s("Green Action Centre — Vermicompost troubleshooting", "https://greenactioncentre.ca/all-content/vermicompost-troubleshooting");
export const UCIPM_GNATS = s("UC IPM — Gnats in your houseplants", "https://ucanr.edu/blog/pests-urban-landscape/article/gnats-your-houseplants");
export const OKSTATE_GNATS = s("Oklahoma State Extension — Get control of fungus gnats", "https://extension.okstate.edu/programs/gardening/grow-gardening-columns/grow-columns-2022/jan-23-2022-fungus-gnats.html");
export const GG_HOTROOTS = s("Greenhouse Grower — Hot weather: check plant roots and scout for disease", "https://www.greenhousegrower.com/production/hot-weather-means-its-time-to-check-plant-roots-and-scout-for-disease/");
export const BRINSEA_POWER = s("Brinsea — What happens if the power goes off?", "https://www.brinsea.com/t-PowerOff.aspx");
export const BYC_POWER = s("BackYardChickens community — I'm incubating: what do I do if the power goes out?", "https://www.backyardchickens.com/threads/im-incubating-what-do-i-do-if-the-power-goes-out.689897/page-2");
export const PREMIER_NETFAQ = s("Premier1 Supplies — Electrified netting FAQ", "https://www.premier1supplies.com/img/product/pdf/NettingFAQsIT.pdf");
export const OSU_MINERALS = s("Oregon State University Extension — Meeting mineral needs of livestock in mixed pastures", "https://extension.oregonstate.edu/animals-livestock/beef/how-meet-mineral-needs-livestock-mixed-pastures");
export const MSSTATE_GOATMIN = s("Mississippi State University Extension — Mineral requirements in dairy and meat goat production", "https://extension.msstate.edu/publications/mineral-requirements-and-impact-dairy-and-meat-goat-production");
export const HEARTH_SUMMER = s("Hearth.com community — Summer cooking stove", "https://www.hearth.com/talk/threads/summer-cooking-stove.198935");
export const PERMIES_SUMMERCOOK = s("Permies community — Summer cooking with cookstoves", "https://permies.com/t/51010/Curious-Summer-cooking-rocket-cookstoves");
