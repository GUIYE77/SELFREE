/**
 * Fuentes de las 6 guías de cultivo: servicios de extensión agraria, la RHS y comunidades de usuarios.
 * Las cifras de las guías salen de estas fuentes y son orientativas.
 */
const s = (title: string, url: string) => ({ title, url });

// Hortalizas de verano
export const UMD_TRANSPLANTS = s("University of Maryland Extension — Planting vegetable transplants", "https://extension.umd.edu/resource/planting-vegetable-transplants");
export const PURDUE_TIMING = s("Purdue Extension — Vegetable planting calendar (HO-186)", "https://ag.purdue.edu/department/hla/extension/extension-publications-library/ext-pubs/ho-186-w.html");
export const MSU_HARDEN = s("Michigan State University Extension — Hardening off vegetable transplants is easy", "https://www.canr.msu.edu/news/hardening-off-vegetable-transplants-is-easy");
export const UVM_HARDEN = s("University of Vermont Extension — Hardening off transplants", "https://www.uvm.edu/d10-files/documents/2026-04/HardeningOffTransplants_factsheet.pdf");
export const ILLINOIS_EARLY = s("University of Illinois Extension — Don't get started too early planting seed", "https://extension.illinois.edu/blogs/flowers-fruits-and-frass/2014-03-11-dont-get-started-too-early-planting-seed");
export const UGA_SOIL = s("UGA Cooperative Extension — Warm air doesn't mean warm soil", "https://site.extension.uga.edu/evansag/2026/03/warm-air-doesnt-mean-warm-soil/");
export const RHS_TENDER = s("Royal Horticultural Society (RHS) — When to plant out tender plants", "https://www.rhs.org.uk/garden-jobs/when-to-plant-out-tender-plants-avoiding-late-frosts");
export const UCIPM_BER = s("UC IPM — Fighting blossom end rot", "https://ucanr.edu/blog/real-dirt/article/fighting-blossom-end-rot");
export const UDEL_BER = s("University of Delaware — Avoiding blossom end rot", "https://sites.udel.edu/weeklycropupdate/?p=22552");
export const RHS_BER = s("Royal Horticultural Society (RHS) — Blossom end rot", "https://www.rhs.org.uk/problems/blossom-end-rot");
export const UMN_CORN = s("University of Minnesota Extension — Growing sweet corn in home gardens", "https://extension.umn.edu/vegetables/growing-sweet-corn");
export const PURDUE_CORN = s("Purdue Extension — “A maizing” sweet corn", "https://www.purdue.edu/hla/sites/yardandgarden/a-maizing-sweet-corn/");
export const UCANR_SEED = s("UC Master Gardeners — Five common seed starting mistakes", "https://ucanr.edu/blog/uc-master-gardener-program-statewide-blog/article/five-common-seed-starting-mistakes-and-how");

// Temporada fresca
export const RHS_BOLT = s("Royal Horticultural Society (RHS) — Bolting in vegetables", "https://rhs.org.uk/vegetables/bolting");
export const MSU_BOLT = s("Michigan State University Extension — Bolting in spring vegetables", "https://www.canr.msu.edu/news/bolting-in-spring-vegetables");
export const UMD_LETTUCE = s("University of Maryland Extension — Growing lettuce in the home garden", "https://extension.umd.edu/resource/growing-lettuce-home-garden");
export const OSU_COLD = s("Oregon State University Extension — Cold-hardy vegetables", "https://extension.oregonstate.edu/news/plant-cold-hardy-vegetables-now-spring-harvest");
export const PSU_COOL = s("Penn State Extension — Cool-season vs. warm-season vegetables", "https://extension.psu.edu/cool-season-vs-warm-season-vegetables");
export const SDSU_FROST = s("South Dakota State University Extension — Fall frost tolerance of common vegetables", "https://extension.sdstate.edu/fall-frost-tolerance-common-vegetables");
export const GARDENORG_FALL = s("Garden.org — Planting a fall vegetable garden", "https://garden.org/learn/articles/view/3955/");
export const CORNELL_SUCC = s("Cornell University — Succession planting for a fall harvest", "https://blogs.cornell.edu/fruition/2021/07/20");
export const OSU_GARLIC = s("Oregon State University Extension — Fall is the best time to plant garlic", "https://extension.oregonstate.edu/news/fall-best-time-plant-garlic-oregon");
export const UMN_GARLIC = s("University of Minnesota Extension — Growing garlic in home gardens", "https://extension.umn.edu/vegetables/growing-garlic-home-gardens");
export const GFM_GARLIC = s("Growing for Market — How and when to plant garlic", "https://www.growingformarket.com/articles/how-and-when-to-plant-garlic");
export const WSU_DAYLENGTH = s("Washington State University Extension — Day length and vegetable gardens", "https://wpcdn.web.wsu.edu/extension/uploads/sites/57/2020/04/04-27-12_Day-Length-Vegetable-Gardens.pdf");

// Cultivos que dan calorías
export const UMN_POTATO = s("University of Minnesota Extension — Growing potatoes in home gardens", "https://extension.umn.edu/vegetables/growing-potatoes");
export const UMAINE_POTATO = s("University of Maine Extension — Potato facts: growing potatoes in the home garden (Bulletin 2077)", "https://extension.umaine.edu/publications/2077e/");
export const USU_POTATO = s("Utah State University Extension — Potatoes in the garden", "https://extension.usu.edu/yardandgarden/research/potatoes-in-the-garden.php");
export const PSU_SWEETPOTATO = s("Penn State Extension — Sweetpotato curing and storage", "https://extension.psu.edu/sweetpotato-curing-and-storage");
export const UMASS_SWEETPOTATO = s("UMass Extension — Sweet potato harvest and storage", "https://www.umass.edu/agriculture-food-environment/vegetable/fact-sheets/sweet-potato-harvest-storage");
export const UDEL_SQUASH = s("University of Delaware — Curing winter squash", "https://sites.udel.edu/weeklycropupdate/?p=23547");
export const ISU_STORAGE = s("Iowa State University Extension — Storing winter storage vegetables", "https://yardandgarden.extension.iastate.edu/how-to/storing-winter-storage-vegetables");
export const WSU_DRYBEAN = s("Washington State University Extension — Growing dry beans in the home garden (FS135E)", "https://wpcdn.web.wsu.edu/extension/uploads/sites/25/FS135E-Growing-dry-bean-in-home-garden-publication.pdf");
export const WSU_BEAN_POST = s("Washington State University — Small-scale dry bean post-harvest", "https://vegetables.wsu.edu/small-scale-dry-bean-post-harvest/");
export const MEN_STAPLE = s("Mother Earth News — Staple crops (Carol Deppe)", "https://www.motherearthnews.com/organic-gardening/staple-crops-zm0z13jjzsto/");
export const GROWBIO_CAL = s("Ecology Action / Grow Biointensive — Calories FAQ", "https://growbiointensive.org/Enewsletter/Summer2019/caloriesFAQ.html");
export const PERMIES_CAL = s("Permies (comunidad de usuarios) — Calories from the garden", "https://permies.com/t/121429/Calories");
export const PERMIES_CAL2 = s("Permies (comunidad de usuarios) — What percentage of your calories do you grow?", "https://permies.com/t/120/151516/Plant-Grow-Percentage-Total-Calories");
export const PERMIES_DRYBEAN = s("Permies (comunidad de usuarios) — Small-ish scale dry beans", "https://permies.com/t/150863/Small-ish-Scale-Dry-Bean");

// Frutales
export const OSU_TREEFRUIT = s("Oregon State University Extension — Growing tree fruits and nuts in the home orchard (EC 819)", "https://extension.oregonstate.edu/catalog/pub/ec-819-growing-tree-fruits-nuts-home");
export const OKSTATE_FRUIT = s("Oklahoma State University Extension — Fruit FAQs", "https://extension.okstate.edu/programs/gardening/faqs/fruit");
export const AZ_CHILL = s("University of Arizona Extension — Fruit tree chilling requirements", "https://www.extension.arizona.edu/sites/default/files/2024-10/FruitTreeChillingRequirements.pdf");
export const NCSU_FRUIT = s("NC State Extension Gardener Handbook — Tree fruit and nuts", "https://content.ces.ncsu.edu/extension-gardener-handbook/15-tree-fruit-and-nuts/");
export const UCIPM_CITRUS = s("UC IPM — Freezing and frost damage to citrus", "https://ipm.ucanr.edu/home-and-landscape/freezing-and-frost-damage-to-citrus/");
export const UGA_CITRUS = s("University of Georgia Extension — Cold hardy citrus (C 1307)", "https://fieldreport.caes.uga.edu/publications/C1307/");
export const LSU_COLD = s("LSU AgCenter — Limiting effects of cold weather on fruit and nut trees", "https://www.lsuagcenter.com/articles/page1647025190160");
export const UCIPM_CURL = s("UC IPM — Peach leaf curl", "https://ipm.ucanr.edu/home-and-landscape/peach-leaf-curl/");
export const PSU_THIN = s("Penn State Extension — Thinning fruit crops in home fruit plantings", "https://extension.psu.edu/thinning-fruit-crops-in-home-fruit-plantings");
export const UCIPM_THIN = s("UC IPM — Thinning apples", "https://ipm.ucanr.edu/home-and-landscape/thinning-apples/");
export const OSU_THIN = s("Oregon State University Extension — Fruit thinning (EM 9598)", "https://extension.oregonstate.edu/catalog/em-9598-fruit-thinning");
export const PERMIES_ORCHARD = s("Permies (comunidad de usuarios) — Biggest forest garden lessons", "https://permies.com/t/273269/biggest-forest-garden-lessons");
export const PERMIES_ORCHARD2 = s("Permies (comunidad de usuarios) — Small orchard: fruit trees and area", "https://permies.com/t/243394/small-orchard-fruit-trees-area");
export const PERMIES_ORCHARD3 = s("Permies (comunidad de usuarios) — Fruit tree planting advice", "https://permies.com/t/272725/Fruit-tree-planting-advice");

// Pequeños frutos
export const WISC_FRUIT = s("University of Wisconsin Extension — Growing fruit in the home garden (A2307)", "https://hort.extension.wisc.edu/files/2022/02/A2307.pdf");
export const UMASS_BERRIES = s("UMass Extension — Backyard fruits", "https://owl.oit.umass.edu/Images/MasterGardeners/Generic/BackyardFruitSlides.pdf");
export const RUTGERS_BLUE = s("Rutgers NJAES — Blueberries in the home garden (FS750)", "https://njaes.rutgers.edu/fs750/");
export const WSU_BERRIES = s("Washington State University Extension — PNW gardener's handbook: berries and small fruits", "https://extension.wsu.edu/pnw-gardeners-handbook/chapter-9-berries-and-small-fruits/");
export const UCANR_BERRIES = s("UC Master Gardeners of Sacramento County — Backyard berries", "https://www.ucanr.edu/site/uc-master-gardeners-sacramento-county/backyard-berries-monthly-tips");
export const OSU_RASP = s("Oregon State University Extension — Raspberries in the home garden", "https://extension.oregonstate.edu/sites/extd8/files/documents/1/raspberries-home-garden.pdf");
export const UCONN_BRAMBLES = s("UConn Extension — Pruning brambles", "https://extension.uconn.edu/publication/pruning-brambles/");
export const PSU_STRAW = s("Penn State Extension — Growing strawberries", "https://extension.psu.edu/growing-strawberries");
export const CSU_STRAW = s("Colorado State University Extension — Growing strawberries in Colorado gardens", "https://extension.colostate.edu/resource/growing-strawberries-in-colorado-gardens/");
export const UMD_STRAW = s("University of Maryland Extension — Growing strawberries in the home garden", "https://www.extension.umd.edu/resource/growing-strawberries-home-garden");
export const OHIO_GRAPE = s("Ohio State University — Basic principles of pruning backyard grapevines (HYG-1428)", "https://ohioline.osu.edu/factsheet/HYG-1428");
export const USU_GRAPE = s("Utah State University Extension — Grape trellising and training basics", "https://extension.usu.edu/yardandgarden/research/grape-trellising-training-basics");
export const OSU_GRAPE = s("Oregon State University Extension — Grape pruning basics", "https://extension.oregonstate.edu/crop-production/berries/grape-pruning-basics");
export const ILLINOIS_BERRIES = s("University of Illinois Extension — Growing backyard fruits", "https://extension.illinois.edu/small-fruits/growing-backyard-fruits");
export const PERMIES_BLUE = s("Permies (comunidad de usuarios) — Thriving blueberries in acidic soil", "https://permies.com/t/286814/berry/thriving-blueberries-acidic-soil");
export const PERMIES_BLUE2 = s("Permies (comunidad de usuarios) — Growing blueberries next to raspberries", "https://permies.com/t/141730/berry/Growing-Blueberries-ft-Raspberries");

// Perennes y aromáticas
export const VT_ASPARAGUS = s("Virginia Tech Extension — Asparagus (426-401)", "https://pubs.ext.vt.edu/426/426-401/426-401.html");
export const UMASS_ASPARAGUS = s("UMass Extension — Asparagus growing tips", "https://www.umass.edu/agriculture-food-environment/home-lawn-garden/fact-sheets/asparagus-growing-tips");
export const OKSTATE_ASPARAGUS = s("Oklahoma State University Extension — Asparagus culture in the home garden", "https://extension.okstate.edu/fact-sheets/asparagus-culture-in-the-home-garden.html");
export const OHIO_RHUBARB = s("Ohio State University — Growing rhubarb in the home garden (HYG-1631)", "https://ohioline.osu.edu/factsheet/hyg-1631");
export const PURDUE_RHUBARB = s("Purdue Extension — Rhubarb (HO-97)", "https://ag.purdue.edu/department/hla/extension/extension-publications-library/ext-pubs/ho-97-w.html");
export const WSU_RHUBARB = s("Washington State University Extension — Rhubarb (FS360E)", "https://wpcdn.web.wsu.edu/wp-ecommerce/uploads/sites/2/product-4671-sku-FS360E.pdf");
export const WISC_RHUBARB = s("University of Wisconsin Extension — Rhubarb", "https://hort.extension.wisc.edu/articles/rhubarb/");
export const UCANR_ARTICHOKE = s("UC Master Gardeners of Sonoma County — Growing artichokes", "https://ucanr.edu/node/125010");
export const USU_ARTICHOKE = s("Utah State University Extension — Artichoke in the garden", "https://extension.usu.edu/yardandgarden/research/artichoke-in-the-garden.php");
export const UMAINE_ARTICHOKE = s("University of Maine Extension — Growing globe artichokes in Maine (Bulletin 2075)", "https://extension.umaine.edu/publications/2075e/");
export const RHS_HERBS = s("Royal Horticultural Society (RHS) — Herbs in containers", "https://www.rhs.org.uk/advice/profile?pid=142");
export const UGA_HERBS = s("UGA Cooperative Extension — Growing herbs in containers 101", "https://site.extension.uga.edu/fultonag/2025/05/growing-herbs-in-containers-101");
export const ILLINOIS_CONTAINER = s("University of Illinois Extension — Container drainage options", "https://extension.illinois.edu/container-gardens/container-drainage-options");
export const PERMIES_PERENNIAL = s("Permies (comunidad de usuarios) — Planting perennial vegetables on your homestead", "https://permies.com/t/96921/Planting-Perennial-Vegetables-Homestead");
