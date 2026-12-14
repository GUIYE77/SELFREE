/**
 * Version française des guides (même contenu qu’en ES/EN, sans lois ni démarches administratives).
 * Clé = translationKey de l’article.
 */
import type { Body } from "./articles";

export const FR_ARTICLES: Record<string, Body> = {
  "start-self-sufficiency": {
    slug: "commencer-autonomie",
    title: "Comment commencer à devenir autonome : les leçons de ceux qui l’ont fait",
    seoTitle: "Devenir autonome : conseils concrets pour bien commencer | Selfree",
    meta: "Ce que répètent les personnes déjà autonomes : observer un an, mesurer sa consommation, commencer près de la maison, prévoir large et éviter les dettes.",
    excerpt: "Nous avons rassemblé l’expérience de centaines de personnes qui vivent déjà en autonomie. Voici les conseils qui reviennent sans cesse, et les erreurs qui coûtent le plus cher.",
    content: `Les personnes qui ont déjà construit une maison autonome partagent presque toujours la même leçon : on échoue rarement par manque d’enthousiasme. On échoue en faisant trop, trop tôt, sans mesurer. Ce guide résume les conseils qui reviennent le plus.

## 1. Observer une année complète avant les grands projets

C’est le conseil le plus répété à qui démarre sur un nouveau terrain. Pendant un an, notez :

- **Le soleil** : où il tombe et où se trouve l’ombre en hiver, quand le soleil est au plus bas. Un arbre ou un mur sans importance en été peut ombrer vos panneaux de novembre à février.
- **L’eau** : où elle ruisselle lors des fortes pluies, où elle stagne et quelles zones sèchent en premier.
- **Le gel et le vent** : premières et dernières gelées, poches de gel et vents dominants.

Pendant que vous observez, commencez par ce qui ne peut pas être mal placé : mesurer votre consommation, isoler et un petit potager près de la maison.

## 2. Mesurer avant d’acheter quoi que ce soit

Les propriétaires qui ont dimensionné eux-mêmes leur installation solaire disent tous la même chose : **impossible de concevoir sans données de consommation réelles**.

- **Électricité** : téléchargez votre consommation horaire depuis l’espace client de votre fournisseur ou l’appli de votre compteur communicant. Elle montre non seulement combien vous consommez, mais *quand*, et c’est ce qui décide si une batterie est rentable.
- **Appareils** : un wattmètre à prise bon marché révèle les consommations en veille (box, décodeurs, chargeurs) et vos plus gros consommateurs.
- **Eau** : consommation quotidienne du foyer et, à part, ce que demanderait l’arrosage en été.
- **Alimentation** : notez pendant un mois ce que vous achetez et combien cela coûte. Vous verrez ce qui vaut la peine d’être cultivé.

Avec ces données, le [calculateur d’autonomie](/fr/calculateur) peut estimer l’investissement, les économies et le retour sur investissement.

## 3. Réduire avant de produire

Le kWh le moins cher est celui que vous ne consommez pas, et chaque kWh quotidien économisé réduit à la fois les panneaux **et** les batteries. Beaucoup de propriétaires racontent qu’un bilan énergétique réduit nettement l’installation nécessaire avant même d’acheter du matériel. C’est pareil pour l’eau : un goutte-à-goutte bien programmé consomme bien moins qu’un tuyau d’arrosage.

## 4. Commencer près de la maison et s’étendre ensuite

La règle la plus répétée : commencez par ce que vous voyez chaque jour, un petit potager devant la porte, quelques poules, l’eau de pluie du toit. Ce qui est loin finit négligé. N’agrandissez que lorsque l’existant fonctionne sans vous asservir.

## 5. L’eau avant la nourriture, les clôtures avant les animaux

- Sans eau fiable, pas de potager d’été. Installez d’abord la [récupération d’eau de pluie](/fr/blog/recuperer-eau-de-pluie-combien) et l’arrosage.
- Les personnes expérimentées sont unanimes : **la clôture d’abord**. Les animaux qui s’échappent et les prédateurs qui entrent causent le plus de chagrin.
- Commencez par les **poules** : c’est l’animal le plus indulgent pour apprendre. N’en prenez pas trop la première année, c’est l’une des erreurs les plus fréquentes. Voir [Des poules au jardin](/fr/blog/poules-au-jardin-debutants).
- Si vous avez un puits, [faites analyser l’eau](/fr/blog/eau-de-puits-analyse-traitement) avant de la boire.
- Pour le potager, voir [combien planter](/fr/blog/potager-autosuffisant-combien-planter) et, dès qu’il y a des surplus, comment [les conserver en sécurité](/fr/blog/conserves-maison-en-securite).

## 6. Être patient avec le sol

Un sol productif se construit en plusieurs saisons, et les premiers potagers donnent souvent moins qu’espéré. Commencez par ce que vous mangez le plus et ce qui est cher ou périssable à l’achat (aromatiques, salades, tomates, courgettes), plutôt que de tout cultiver.

## 7. Prévoir large et éviter les dettes

Plusieurs personnes autonomes de longue date le disent ainsi : tout, sauf le terrain, coûte 20 à 40 % de plus que prévu et prend jusqu’à deux fois plus de temps. C’est de l’expérience vécue, pas une statistique, mais il vaut mieux le prévoir :

- Gardez une réserve pour les imprévus.
- N’empruntez pas pour des projets dont la rentabilité suppose que tout se passe bien.
- Avancez par étapes qui se paient et s’utilisent chacune seule.

## 8. Choisir un objectif réaliste

25 % ou 50 % d’autonomie sont atteignables pour beaucoup de foyers. La dernière marche vers 100 % est de loin la plus chère : elle exige de grosses batteries, une solution de secours pour l’hiver et beaucoup de terrain et de travail pour l’alimentation.

Pour adapter les coûts à la taille du foyer, nous utilisons l’**échelle d’équivalence de l’OCDE modifiée** : le premier adulte compte pour 1, chaque personne supplémentaire de 14 ans ou plus pour 0,5 et chaque enfant pour 0,3.

## Les erreurs les plus fréquentes

- Acheter du matériel avant de mesurer sa consommation.
- Poser les panneaux là où il y a de l’ombre en hiver.
- Lancer trop de projets à la fois.
- Prendre trop d’animaux la première année, sans clôtures.
- S’endetter en comptant sur des économies qui n’existent pas encore.

Avant d’investir, demandez plusieurs devis et comparez ce que chacun comprend. Vous pouvez les demander via l’[annuaire des entreprises](/fr/entreprises).`,
  },
  "size-solar": {
    slug: "dimensionner-installation-solaire",
    title: "Dimensionner une installation solaire : ce que les calculateurs ne disent pas",
    seoTitle: "Bien dimensionner panneaux solaires et batteries | Selfree",
    meta: "Raccordée au réseau ou autonome : dimensionner panneaux et batteries à partir de la consommation horaire, du pire mois, de la consommation à vide de l’onduleur et du froid.",
    excerpt: "Une installation raccordée et une installation autonome se dimensionnent de façon opposée. Voici comment faire, d’après l’expérience réelle de propriétaires et d’installateurs.",
    content: `« Combien de panneaux me faut-il ? » a deux réponses très différentes selon que vous restez raccordé au réseau ou non. Ce guide rassemble ce qui revient le plus chez les propriétaires et installateurs qui partagent les chiffres réels de leurs installations.

## D’abord : votre consommation heure par heure

L’erreur numéro un, selon les propriétaires eux-mêmes, est de dimensionner à partir du total annuel de la facture. Ce qui compte, c’est **quand** vous consommez :

- Téléchargez vos données horaires ou à la demi-heure depuis votre fournisseur ou l’appli de votre compteur communicant. Quelques mois aident ; une année complète, c’est l’idéal.
- Regardez quelle part de votre consommation tombe en journée et quelle part le soir et la nuit.
- Mesurez à part les gros postes : chauffe-eau, pompe à chaleur, four, pompe de puits.

## Cas 1 : solaire raccordé au réseau

### Panneaux

**Puissance (kWc) ≈ consommation annuelle à couvrir (kWh) ÷ production annuelle par kWc chez vous**

Des outils gratuits comme [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/) de la Commission européenne, qui couvre la majeure partie du monde, donnent la production par kWc pour votre toit, votre orientation et votre inclinaison.

*Exemple illustratif :* pour couvrir 2 000 kWh par an là où chaque kWc produit 1 500 kWh, il faudrait environ 2 000 ÷ 1 500 ≈ 1,3 kWc.

Avec le réseau, le but n’est pas de couvrir 100 % de la consommation, mais **d’utiliser au maximum ce que vous produisez**. Ce que vous n’utilisez pas est injecté, et presque toujours payé ou crédité moins cher que l’électricité que vous achetez. C’est pourquoi chaque kWh consommé au moment où il est produit vaut plus qu’un kWh injecté. Renseignez-vous sur ce que votre fournisseur paie pour le surplus : c’est ce qui change le plus le calcul.

### Batterie ou pas ?

Une règle pratique partagée par les propriétaires de panneaux :

**Batterie utile (kWh) ≈ le plus petit entre votre surplus quotidien injecté et votre consommation de nuit**

Une batterie plus grande que votre surplus ne se remplit jamais ; une plus grande que votre consommation de nuit ne se vide jamais. Comptez environ 90 % de la capacité nominale d’une batterie lithium comme utilisable.

Ce que rapportent les propriétaires :

- Une batterie **est rarement rentable** si le surplus est bien rémunéré ou si votre fournisseur propose une « batterie virtuelle ».
- Elle a plus de sens avec une forte consommation le soir (voiture électrique, pompe à chaleur), de gros écarts de prix selon l’heure ou un besoin de secours pendant les coupures.
- Ne fondez pas votre rentabilité sur le maintien du tarif de rachat actuel. Beaucoup de propriétaires préviennent que c’est le chiffre le moins stable.

Simulez avec vos propres données horaires avant de décider.

## Cas 2 : site isolé (autonome)

Ici la logique s’inverse. On ne dimensionne pas pour la moyenne, mais pour **la pire période de l’année**.

### Panneaux : dimensionner pour décembre, pas pour l’année

L’hiver apporte moins d’heures de soleil et plus de consommation (éclairage, chauffage). Un exemple partagé par un propriétaire, avec les données PVWatts pour Duluth (Minnesota) : 1 kWc de panneaux donnait environ 69 kWh en novembre contre 130 kWh en août, soit à peu près la moitié.

**Panneaux (kWc) ≈ consommation quotidienne d’hiver ÷ production quotidienne par kWc le pire mois**

Utilisez la production **mensuelle** de décembre ou janvier, pas le chiffre annuel. En site isolé, on incline souvent davantage les panneaux pour profiter du soleil bas d’hiver.

### Batteries : jours d’autonomie

**Batterie (kWh) ≈ consommation quotidienne × jours d’autonomie ÷ profondeur de décharge utile**

- La règle empirique la plus répétée chez les propriétaires est **environ 3 jours d’autonomie**.
- Avec un groupe électrogène fiable, beaucoup se contentent d’**1 jour**.
- Profondeur de décharge utile : environ 80 à 90 % pour le lithium (LiFePO4), et environ **50 % pour le plomb** si vous ne voulez pas raccourcir fortement sa durée de vie.

### Ne pas oublier la recharge après les jours gris

Un propriétaire en site isolé le résume : après deux jours nuageux, les panneaux doivent couvrir la consommation du jour **et** recharger la batterie. Si les panneaux couvrent tout juste la consommation quotidienne, la batterie ne récupère jamais. Prévoyez une marge de puissance.

### Un groupe électrogène n’est pas un échec

Presque toutes les maisons familiales autonomes dont les propriétaires partagent leur expérience ont un **groupe électrogène de secours** pour les mauvaises semaines d’hiver. Dimensionner panneaux et batteries pour ne jamais en avoir besoin fait généralement exploser les coûts.

## Les « détails » qui coulent une installation autonome

- **Consommation à vide de l’onduleur.** Un onduleur allumé consomme même sans rien de branché : environ 20 à 40 W selon le modèle, soit environ 1 % de sa puissance. Cela fait 0,5 à 1 kWh par jour, une part importante de la production d’hiver. Mesurez-la avec un shunt, tout éteint.
- **Pics de démarrage.** Pompes de puits, compresseurs et moteurs appellent plusieurs fois leur puissance nominale au démarrage. Certains propriétaires équipés d’onduleurs de 3 000 W n’arrivent pas à démarrer une pompe de 1 CV.
- **Tension du système.** À 3 000 W, 12 V signifie 250 A ; 48 V environ 62,5 A. Au-delà des petits systèmes, le 48 V permet des câbles plus fins et moins de pertes.
- **Le froid et les batteries lithium.** Le LiFePO4 **ne doit pas être chargé sous 0 °C**. Le BMS bloque généralement la charge et la reprend vers 5 °C. La décharge reste possible par temps plus froid. Si la batterie est dans un abri non chauffé, choisissez un modèle autochauffant ou isolez-la.

## Avant d’acheter

- Vérifiez l’ombrage en hiver, pas seulement en été.
- Demandez des devis détaillés avec marques, garanties, production estimée mois par mois et consommation à vide de l’onduleur.

Vous pouvez obtenir une estimation complète pour votre cas avec le [calculateur d’autonomie](/fr/calculateur) et demander des devis via l’[annuaire des entreprises](/fr/entreprises).`,
  },
  rainwater: {
    slug: "recuperer-eau-de-pluie-combien",
    title: "Récupérer l’eau de pluie : dimensionnement, cuves et erreurs qui se répètent",
    seoTitle: "Récupération d’eau de pluie : dimensionnement et erreurs fréquentes | Selfree",
    meta: "Combien de pluie votre toit collecte, comment dimensionner la cuve pour les mois secs, combien de premières pluies dériver et comment éviter algues et moustiques.",
    excerpt: "Un millimètre de pluie sur un mètre carré, c’est un litre. Mais la taille de la cuve, la dérivation des premières pluies et le matériau du toit décident si le système fonctionne.",
    content: `Récupérer l’eau de pluie est simple sur le papier. Selon ceux qui le font depuis des années, les vrais problèmes sont rarement les calculs : ce sont les algues, les moustiques, les dépôts remis en suspension et les cuves vides en plein été.

## Combien votre toit collecte

**1 mm de pluie sur 1 m² = 1 litre.**

**Eau récupérable (litres/an) ≈ surface au sol du toit (m²) × pluviométrie annuelle (mm) × coefficient**

- **Surface** : mesurez la projection horizontale du toit, pas la surface en pente.
- **Coefficient** : il couvre les pertes par évaporation, éclaboussures et eau dérivée. Pour un toit lisse, on utilise couramment environ 0,8.

*Exemple illustratif :* 100 m² avec 600 mm par an donnent environ 100 × 600 × 0,8 = 48 000 litres (48 m³).

## C’est l’été qui fixe la taille de la cuve, pas l’année

Le chiffre annuel est trompeur. Sous beaucoup de climats, il pleut le moins justement quand le potager a le plus besoin d’eau. C’est pourquoi les utilisateurs expérimentés dimensionnent la cuve pour **la plus longue période sèche de votre région** :

1. Consultez la pluviométrie **mensuelle** auprès du service météorologique de votre pays.
2. Calculez vos besoins pendant les mois secs, surtout pour l’arrosage.
3. La cuve doit stocker assez pendant les mois humides pour tenir jusqu’à la fin de la saison sèche.

Si la cuve devient énorme, réduisez d’abord la demande : goutte-à-goutte, paillage et plantes adaptées à votre climat.

## Dériver les premières pluies : combien

La première pluie lave la poussière, le pollen, les feuilles et les fientes du toit. S’ils arrivent dans la cuve, ils finissent en boue au fond et nourrissent bactéries et algues. Un séparateur de premières pluies écarte cette première eau.

Il n’y a pas de chiffre unique ; tout dépend de la saleté du toit :

- **Toit propre** (sans arbres ni oiseaux) : environ **0,5 litre par m²** de toit.
- **Toit avec arbres, oiseaux ou poussière** : environ **2 litres par m²**.
- Certaines recommandations américaines indiquent 1 à 2 gallons pour 100 pieds carrés (environ 0,4 à 0,8 litre par m²).

Les utilisateurs préviennent qu’un simple tube vertical de dérivation contient souvent trop peu pour un grand toit. Un tube plus large ou une petite cuve de dérivation permettent d’ajuster le volume. Dériver un peu, même moins que l’idéal, vaut mieux que rien.

## Algues, dépôts et moustiques

- **La lumière** fait pousser les algues. La cuve doit être **opaque** et couverte. Les cuves translucides verdissent.
- **Arrivée calmée** : faites entrer l’eau par le bas avec un coude tourné vers le haut pour ne pas remuer les dépôts.
- **Prise flottante** : puisez l’eau quelques centimètres sous la surface avec un flotteur, ou au moins au-dessus de la couche de boue. C’est l’eau la plus propre de la cuve.
- **Moustiques** : grillage fin sur chaque arrivée, trop-plein et aération. Une cuve non protégée devient un nid à moustiques en été.
- **Trop-plein** : évacuez-le loin des fondations de la maison, idéalement vers une zone d’infiltration.

## Votre toit décide de l’usage de l’eau

- **Métal nu, tuile en terre cuite ou ardoise** : convient à tous les usages, avec traitement.
- **Bardeaux bitumés** : pour l’arrosage oui, pour la boisson non. Une étude du Texas Water Development Board a trouvé beaucoup de carbone organique dissous dans l’eau de ces toits.
- **Bois traité ou peintures inadaptées** : arrosage seulement.
- **Solins en plomb** : ne buvez pas d’eau ayant touché du plomb non revêtu.
- **Toit neuf** : laissez une bonne pluie le laver avant de raccorder la descente à la cuve.
- **Vieilles plaques en fibrociment amianté** : ne les poncez pas, ne les percez pas et ne les nettoyez pas au karcher. Demandez l’avis d’un professionnel.

## Usages et traitement

- **Arrosage et nettoyage** : filtre à feuilles plus séparateur de premières pluies.
- **WC et lave-linge** : ajoutez une filtration des sédiments.
- **Boisson** : aucun toit ne donne une eau potable sans traitement. Il faut une filtration en plusieurs étapes, une désinfection (UV par exemple) et des **analyses régulières en laboratoire**. Prenez comme référence les directives de l’OMS sur la qualité de l’eau de boisson.

Si vous utilisez l’eau de pluie dans la maison, gardez son réseau **séparé** de celui de l’eau potable et installez un clapet anti-retour, pour que l’eau non traitée ne puisse jamais rejoindre les canalisations d’eau potable.

Calculez combien d’eau vous pourriez couvrir avec le [calculateur d’autonomie](/fr/calculateur).`,
  },
  "home-garden": {
    slug: "potager-autosuffisant-combien-planter",
    title: "Potager familial : combien planter et comment démarrer sans s’épuiser",
    seoTitle: "Potager familial : quelle surface par personne et comment commencer | Selfree",
    meta: "Quelle surface de potager par personne, où l’installer, que cultiver la première année et les erreurs que les débutants répètent le plus.",
    excerpt: "Environ 14 à 19 m² par personne donnent des légumes presque toute l’année. Comment dimensionner, que cultiver d’abord et les erreurs les plus courantes.",
    content: `Avec l’eau, le potager est la colonne vertébrale de presque tout projet d’autonomie. C’est aussi là que la plupart abandonnent la première année, presque toujours parce qu’ils commencent trop grand. Ce guide résume ce que recommandent les ouvrages de jardinage et ce que disent les jardiniers qui ont plusieurs saisons derrière eux.

## 1. Quelle surface de potager

Les chiffres les plus souvent cités dans les guides de potager familial :

| Objectif | Surface approximative |
|---|---|
| Légumes frais d’été pour une famille de quatre | 28 à 46 m² |
| Légumes presque toute l’année | 14 à 19 m² par personne |
| Toute l’alimentation d’un végétarien, céréales et légumineuses comprises | ~370 m² |

Ce sont des repères, pas des promesses : le rendement dépend du climat, du sol et de l’expérience. Ce qui compte, c’est la différence d’échelle : **les légumes tiennent dans peu d’espace ; les aliments de base (pommes de terre, céréales, haricots secs) multiplient la surface et le travail**.

## 2. Commencer vraiment petit

L’erreur que les jardiniers répètent le plus est de démarrer avec une immense parcelle que les mauvaises herbes avalent dès juillet. Comme le dit un jardinier : quelques pieds de chaque culture nourrissent déjà une famille, et on agrandit l’année suivante.

- **Première année : 10 à 20 m²**, en 2 à 4 planches que vous pouvez arroser et désherber rapidement.
- N’agrandissez que lorsque l’existant fonctionne sans vous asservir.
- Tenez un **carnet** : ce que vous avez semé, quand, combien vous avez récolté et ce qui a échoué. C’est l’outil le plus utile la deuxième année.

## 3. Où l’installer

- **Soleil** : au moins 6 à 8 heures de soleil direct en saison. Le manque de lumière est l’une des causes d’échec les plus fréquentes.
- **Près de la maison et de l’eau** : ce qui est loin finit négligé. Si vous arrosez avec [l’eau de pluie récupérée](/fr/blog/recuperer-eau-de-pluie-combien), placez la cuve à côté.
- **Protection** : clôturez s’il y a des lapins, des chevreuils ou vos propres poules.

## 4. Le sol se construit avec patience

Ceux qui démarrent sur une terre pauvre disent la même chose : faire des planches et amender, amender, amender. Les premières années donnent moins qu’espéré.

- Apportez du **compost** à chaque saison et couvrez le sol de **paillis** (paille, feuilles, tontes) pour garder l’humidité et limiter les mauvaises herbes.
- N’abusez pas des engrais : ils peuvent brûler les racines.
- **Faites tourner les cultures** par famille (solanacées, cucurbitacées, légumineuses, feuilles et racines) pour ne pas épuiser le sol ni concentrer les ravageurs.

## 5. Que cultiver la première année

Commencez par ce que vous **mangez le plus** et ce qui est **cher ou périssable** à l’achat, avec des cultures indulgentes :

- **Feuilles et aromatiques** : laitue, blette, épinard, persil, basilic.
- **Été** : tomates, courgettes, haricots nains, poivrons.
- **Faciles à stocker** : oignons, ail, courges d’hiver.

Gardez pour plus tard les cultures lentes ou exigeantes (asperges, choux-fleurs, melons dans les régions fraîches).

## 6. Respecter le calendrier

Autre erreur courante : planter trop tôt à cause de quelques journées douces au printemps, puis tout perdre lors d’une gelée tardive.

- Renseignez-vous sur la **date moyenne des dernières gelées** chez vous et plantez les cultures d’été après.
- Utilisez un calendrier de plantation pour votre région (d’une société d’horticulture, d’une pépinière locale ou d’un service de conseil agricole) ; il est généralement meilleur qu’un calendrier générique.
- Pour allonger la saison, voiles d’hivernage, châssis ou petite **serre** avancent le printemps et prolongent l’automne.

## 7. Arrosage : ni trop ni trop peu

Avec le manque de lumière, l’excès et le manque d’eau sont les causes de pertes les plus fréquentes. Un **goutte-à-goutte** programmé et un bon paillage réduisent le travail et la consommation d’eau et gardent une humidité régulière.

## Erreurs les plus courantes

- Commencer avec trop de terrain.
- Planter avant les dernières gelées.
- Ne pas noter ce qui marche.
- Arroser à l’œil et de façon irrégulière.
- Vouloir éliminer tous les « nuisibles » : un potager équilibré vit avec quelques insectes, et beaucoup sont des alliés.

Quand le potager produit plus que vous ne mangez, l’étape suivante est de [conserver la récolte en sécurité](/fr/blog/conserves-maison-en-securite).`,
  },
  "backyard-chickens": {
    slug: "poules-au-jardin-debutants",
    title: "Des poules au jardin : combien en avoir, les meilleures races et comment commencer",
    seoTitle: "Poules pondeuses au jardin : meilleures races et guide du débutant | Selfree",
    meta: "Combien de poules par personne, poulettes ou poussins, espace, alimentation, prédateurs et meilleures races pondeuses : l’essentiel avant de se lancer.",
    excerpt: "La poule est le meilleur premier animal pour qui vise l’autonomie. Combien, à quel âge, espace, clôture, alimentation et meilleures races.",
    content: `Les personnes qui vivent déjà en autonomie sont unanimes : la poule est l’animal le plus indulgent pour apprendre. Elle pond, mange les restes de cuisine, fournit du fumier pour le compost et demande peu de place. C’est aussi l’animal avec lequel on fait le plus d’erreurs la première année. Ce guide résume ce que recommandent les services de conseil agricole et ce que rapportent les éleveurs amateurs.

## 1. Poulettes prêtes à pondre ou poussins

Les services de conseil agricole s’accordent : la façon la plus simple de commencer est d’acheter des **poulettes prêtes à pondre** (environ 16 à 22 semaines) :

- **Des œufs plus tôt** : un poussin met environ **6 mois** à commencer à pondre.
- **Moins de travail** : les poussins ont besoin d’une source de chaleur et de soins quotidiens pendant des semaines.
- **De la patience après le déménagement** : après le transport, les poulettes peuvent mettre jusqu’à **3 semaines** à pondre, et la ponte est d’abord irrégulière.
- Pour commencer, choisissez des **races pondeuses ou des hybrides** réputés calmes et productifs (voir les meilleures races plus bas).
- Achetez chez un **éleveur sérieux**, avec des animaux sains et vaccinés.

Élever des poussins est aussi possible, et beaucoup adorent, mais attendez que votre poulailler tourne bien.

## 2. Combien de poules

- Règle empirique très utilisée : **2 poules par personne qui mange des œufs**.
- Commencez avec **3 à 6**. Jamais une seule : ce sont des animaux sociaux.
- **Pas besoin de coq** pour avoir des œufs. Les coqs sont bruyants et peuvent être agressifs ; pour la reproduction, on compte habituellement 1 coq pour une dizaine de poules.
- N’en prenez pas trop la première année : la surpopulation provoque stress, picage, maladies et moins d’œufs.

## 3. Combien d’œufs attendre

- Au pic de ponte, une bonne pondeuse donne **presque un œuf par jour** (environ un toutes les 26 heures).
- La ponte **chute nettement en hiver** : les poules ont besoin d’environ **14 heures de lumière** pour continuer et ralentissent quand les jours passent sous 12 heures.
- **Mue** : une fois par an, généralement à l’automne, elles renouvellent leurs plumes et arrêtent de pondre pendant des semaines.
- **Âge** : après 2–3 ans, la production baisse nettement.

Prévoyez moins d’œufs que ce que suggère le printemps, et réfléchissez à ce que vous ferez des poules âgées.

## 4. Espace

Les services de conseil donnent des fourchettes, car il y a peu de recherches sur les petits poulaillers. À titre indicatif pour des poules de taille standard :

| Zone | Espace par poule |
|---|---|
| Dans le poulailler | 0,3 à 0,4 m² |
| Parcours extérieur | ~1 m² ou plus |
| Perchoir | 20 à 25 cm par poule |
| Pondoirs | 1 pour 4 à 5 poules |

Plus d’espace est toujours mieux, et gardez de la place pour agrandir.

## 5. La clôture et les prédateurs d’abord

C’est l’erreur la plus répétée : sous-estimer renards, fouines, belettes, rats, chiens et rapaces, aussi présents près des villes qu’à la campagne.

- Utilisez un **grillage soudé** solide, pas un fin grillage à poules.
- **Enterrez le grillage** ou ajoutez une bavette horizontale pour empêcher les prédateurs de creuser.
- **Fermez le poulailler chaque nuit** ; une porte automatique programmée aide beaucoup.
- Vérifiez les interstices : une belette passe par un petit trou.

## 6. Alimentation et eau

- **Aliment pour pondeuses** (16 à 18 % de protéines) disponible en permanence. Une poule adulte mange environ **100 à 120 g par jour**, un peu moins par forte chaleur.
- **Coquilles d’huîtres ou calcium** dans une mangeoire à part pour des coquilles solides.
- Ne donnez pas d’aliment démarrage ou croissance aux pondeuses.
- **Eau propre** en permanence ; elles boivent beaucoup plus en été.
- Les restes du potager et de la cuisine sont un complément, pas la base de l’alimentation.

## 7. Propreté et santé

- Litière sèche (copeaux ou paille) et nettoyage régulier. Le fumier composté est excellent pour le [potager](/fr/blog/potager-autosuffisant-combien-planter).
- **Isolez les nouvelles poules** quelques semaines avant de les mêler au groupe.
- Placez le poulailler **loin de votre puits** et de la récupération d’eau de pluie.

## 8. Les meilleures races de poules

La ponte varie beaucoup selon la souche, l’alimentation et le climat ; prenez ces chiffres comme repères. Voici les races que les éleveurs et services de conseil recommandent le plus aux débutants :

| Race | Œufs par an (env.) | Caractère et usage |
|---|---|---|
| **Hybrides pondeuses** (ISA Brown, Golden Comet…) | Les plus productives | Calmes et faciles ; le meilleur choix si vous voulez seulement des œufs |
| **Leghorn** | 250 à 300, blancs | Très bonne pondeuse, mais nerveuse et volage |
| **Rhode Island Red** | 200 à 300, bruns | Rustique et adaptable ; une race classique pour débuter |
| **Australorp** | ~250, bruns | Calme ; supporte bien le froid comme la chaleur |
| **Plymouth Rock** | 200 à 280, bruns | L’une des plus dociles ; idéale avec des enfants |
| **Sussex** | Jusqu’à ~260 | Bonne pondeuse et race mixte (œufs et chair) |

Sous un climat très froid, choisissez des races lourdes à petite crête ; sous un climat chaud, des races plus légères et beaucoup d’ombre dans le parcours.

## Erreurs les plus courantes

- En acheter trop la première année.
- Clôture faible ou non enterrée.
- Attendre en hiver la ponte du printemps.
- Ne nourrir qu’avec des restes de cuisine.

Une fois vos poules bien installées, vous pourrez envisager d’autres animaux, comme les [canards](/fr/blog/canards-au-jardin-debutants) ou les [abeilles](/fr/blog/apiculture-debutants). Avant cela, assurez-vous d’avoir assez d’eau, de clôtures et de pâture pour eux.`,
  },
  "backyard-ducks": {
    slug: "canards-au-jardin-debutants",
    title: "Des canards au jardin : comparaison avec les poules, meilleures races et comment commencer",
    seoTitle: "Canards pondeurs au jardin : canards ou poules, meilleures races et guide | Selfree",
    meta: "Canards ou poules : avantages et inconvénients, combien de canards, meilleures races pondeuses, eau, espace, alimentation des canetons et prédateurs.",
    excerpt: "Les canards pondent de gros œufs, se moquent de la pluie et débarrassent le potager des limaces. Mais ils demandent beaucoup d’eau. Quand ils ont du sens et comment commencer.",
    content: `De plus en plus de personnes en quête d’autonomie élèvent des canards à côté des poules, ou à leur place. Les canards pondent de gros œufs pendant plus d’années, supportent le froid et la pluie et chassent très bien les limaces. En échange, ils ont besoin de beaucoup d’eau et salissent davantage. Ce guide réunit ce que recommandent services de conseil et vétérinaires et ce que rapportent les éleveurs de canards de longue date.

## 1. Canards ou poules ?

Voici ce que rapportent ceux qui élèvent les deux :

| | Canards | Poules |
|---|---|---|
| **Œufs** | Plus gros et, chez les races pondeuses, autant ou plus que les poules ; ils pondent bien pendant plus d’années | Très bonne ponte les 2–3 premières années |
| **Ramassage** | Pondent surtout le matin | Pondent tout au long de la journée, dans les pondoirs |
| **Climat** | Supportent mieux le froid et la pluie | Souffrent davantage de l’humidité constante |
| **Potager** | Mangent limaces, escargots et insectes et grattent très peu | Grattent, abîment les semis et étalent le compost |
| **Bruit** | Généralement plus discrets, selon la race | Les poules caquettent en pondant ; les coqs chantent |
| **Eau** | Besoin de **beaucoup** d’eau : un récipient assez profond pour plonger toute la tête | Un simple abreuvoir |
| **Saleté** | Transforment le sol en boue ; le parcours sent plus | Parcours plus sec, plus facile à nettoyer |
| **Prédateurs** | Plus vulnérables : ils ne peuvent ni voler ni se défendre | Peuvent s’échapper sur un perchoir |
| **Abri** | Dorment au sol sur une litière sèche ; pas de perchoirs | Perchoir et pondoirs |
| **Clôture** | Les races domestiques volent à peine : une clôture basse suffit | Certaines races sautent les clôtures |

**Ce qu’en concluent les éleveurs :**
- Choisissez des **poules** si vous avez peu de place ou d’eau, ou si vous voulez l’installation la plus propre et la plus simple. Voir le guide [Des poules au jardin](/fr/blog/poules-au-jardin-debutants).
- Choisissez des **canards** si vous vivez sous un climat humide, avez un problème de limaces ou un grand potager ou jardin-forêt à entretenir.
- Avec les deux, beaucoup utilisent les poules pour préparer un nouveau terrain et les canards pour entretenir les zones plantées.
- Pas mal de gens essaient les canards et reviennent aux poules uniquement à cause de l’eau et de la boue : commencez avec quelques-uns.

## 2. Combien de canards

- **Jamais un seul** : ils sont très sociables et stressent seuls. Commencez avec **au moins 3**.
- **Pas besoin de mâle** pour avoir des œufs.
- Si vous gardez un mâle, prévoyez **4 à 6 canes par mâle**. Avec plus de mâles, ils se battent et blessent les femelles.
- Un petit groupe de canes, ou 4 à 6 canes avec un mâle, est la configuration la plus courante au jardin.

## 3. Les meilleures races de canards

| Race | Œufs par an (env.) | Caractère et usage |
|---|---|---|
| **Khaki Campbell** | 250 à 340 | La meilleure pondeuse ; peut pondre presque un œuf par jour pendant 10 mois |
| **Welsh Harlequin** | 150 à 330, gros et blancs | Très bonne pondeuse, calme ; moins courante |
| **Coureur indien** | 150 à 300 | Bonne pondeuse et excellente chasseuse de limaces et d’insectes ; très active |
| **Canard de Barbarie** | Peu d’œufs | Pour la chair ; très silencieux et excellente couveuse, qui couve même les œufs d’autres oiseaux |

Ces chiffres sont approximatifs : ils varient beaucoup selon la souche, l’alimentation et le climat. Pour les œufs, les éleveurs recommandent surtout le Khaki Campbell et le Coureur indien ; pour la chair et une couveuse naturelle, le canard de Barbarie.

## 4. Espace et abri

| Zone | Espace par canard adulte |
|---|---|
| Abri | 0,4 à 0,5 m² |
| Parcours extérieur | Au moins 1 m² ; plus c’est grand, mieux c’est |

- **Ni perchoirs ni pondoirs surélevés** : ils dorment et pondent au sol. Utilisez une **litière épaisse et sèche** de paille ou de copeaux et changez-la souvent : elle se mouille vite.
- **Entrée basse ou rampe douce**, car ils ne sautent pas.
- **Bonne ventilation** : les canards dégagent beaucoup d’humidité.

## 5. L’eau : le plus gros du travail

- Chaque canard boit environ **1 litre par jour**, plus par forte chaleur.
- **Pas besoin de mare**, mais d’un récipient assez profond pour **plonger toute la tête**, afin de nettoyer yeux et narines.
- Posez l’eau sur du **gravier ou un sol bien drainant** et déplacez-la souvent pour éviter un bourbier.
- L’eau sale des canards est un bon engrais pour le [potager](/fr/blog/potager-autosuffisant-combien-planter).

## 6. Alimentation

- **Adultes** : aliment pondeuse ou pour palmipèdes, toujours avec de l’eau à côté : ils avalent mieux en mouillant leur nourriture.
- **Canetons** : ils ont besoin de **plus de niacine** (vitamine B3) que les poussins. Sans elle, ils peuvent avoir des pattes faibles ou arquées. Utilisez un aliment démarrage pour canetons ou, à défaut, un aliment poussin **non médicamenteux** additionné de levure de bière.
- **Jamais d’aliment médicamenteux** pour les canetons : ils mangent plus que les poussins et peuvent être surdosés.
- Limaces, escargots et insectes trouvés au jardin sont un complément, pas la base.

## 7. Prédateurs

Les canards sont plus vulnérables que les poules : ils ne volent pas, sont lents à terre et ne peuvent pas se défendre.

- **Enfermez-les chaque nuit** dans un abri solide, avec grillage soudé et grillage enterré.
- Un parcours couvert protège des rapaces là où il y en a.

## 8. Les canards au potager

- Laissez-les dans les zones aux plantes **bien installées**, où ils mangeront limaces et insectes sans faire de dégâts.
- Tenez-les à l’écart des semis et des jeunes plants : ils les piétinent.

## Erreurs les plus courantes

- Prendre des canards sans assez d’eau ni de sol drainant.
- Garder un seul canard ou trop de mâles.
- Donner aux canetons un aliment médicamenteux ou pauvre en niacine.
- Les laisser dehors la nuit.
- Ne pas changer la litière : elle se mouille et sent vite.`,
  },
  beekeeping: {
    slug: "apiculture-debutants",
    title: "L’apiculture pour débutants : ruches, abeilles et une première année sans erreurs",
    seoTitle: "Apiculture pour débutants : types de ruches, races d’abeilles et varroa | Selfree",
    meta: "Combien de ruches, essaim sur cadres ou paquet d’abeilles, quelle ruche et quelle abeille choisir, où les placer et comment maîtriser le varroa, première cause de pertes.",
    excerpt: "Les abeilles pollinisent votre potager et donnent miel, cire et propolis. Comment démarrer avec deux ruches, quelle abeille choisir et pourquoi le varroa décide si elles passent l’hiver.",
    content: `Les abeilles sont le partenaire idéal du potager et du verger : elles pollinisent et donnent en plus miel, cire et propolis. Ce sont aussi les animaux qu’on perd le plus souvent la première année, presque toujours pour la même raison : ne pas surveiller le varroa. Ce guide réunit ce que recommandent les services universitaires d’apiculture et ce que rapportent des apiculteurs aux années d’expérience.

## 1. Est-ce pour vous ?

- **Piqûres** : vous en recevrez. Si vous ou quelqu’un à la maison avez déjà eu de fortes réactions aux piqûres, **consultez d’abord un allergologue**.
- **Temps** : au printemps et en été, les ruches demandent des visites régulières ; en hiver, on ne les ouvre presque pas.
- **Trouvez un parrain** : presque tous les guides s’accordent à dire que la première étape la plus utile est de rejoindre un **rucher-école ou une association apicole locale**. Beaucoup proposent des formations et vous mettent en relation avec un apiculteur expérimenté.

## 2. Commencer avec deux ruches

Les services de conseil recommandent de commencer avec **une ou deux ruches, pas plus**, et de préférence deux :

- Les comparer aide à repérer tôt un problème dans l’une d’elles.
- Si l’une perd sa reine ou s’affaiblit, vous pouvez lui donner un cadre de couvain de l’autre.

## 3. Essaim sur cadres ou paquet d’abeilles

| | Essaim sur cadres (ruchette) | Paquet d’abeilles |
|---|---|---|
| **Ce que c’est** | Environ 5 cadres bâtis avec une reine pondeuse, du couvain et des réserves | Des abeilles en vrac avec une reine en cage, sans cire bâtie |
| **Risque** | Plus faible : la colonie fonctionne déjà | Plus élevé : elle dépense de l’énergie à bâtir et peut mourir de faim la première année |
| **Prix** | Plus cher | Généralement la moitié aux deux tiers d’un essaim sur cadres |
| **Idéal pour** | La meilleure façon de commencer | Les ruches sans cadres standard, ou un budget serré |

Achetez toujours chez un **apiculteur sérieux** aux colonies saines, et évitez le matériel d’occasion d’origine inconnue : il peut transmettre des maladies.

## 4. Quelle ruche choisir

| Type | Avantages | Inconvénients |
|---|---|---|
| **Dadant ou Langstroth** (verticales, avec hausses) | Les plus répandues ; matériel et aide faciles à trouver ; plus de miel | Les hausses pleines sont très lourdes |
| **Layens** (horizontale, cadres hauts) | Pas de hausses à soulever ; bonne sous les climats extrêmes | Moins de matériel et moins d’apiculteurs qui la connaissent |
| **Kenyane (top-bar)** (horizontale, simples barrettes) | Bon marché et légère : on soulève un rayon à la fois | Moins de miel ; le rayon est détruit à la récolte ; peu de parrains |

Pour commencer, le choix le plus pratique est la ruche **qu’utilisent la plupart des apiculteurs de votre région** : votre parrain la connaîtra et vous pourrez échanger des cadres.

## 5. Quelle abeille choisir

| Abeille | Caractère | À savoir |
|---|---|---|
| **Italienne** | Douce et très productive | Essaime facilement ; consomme beaucoup en hiver |
| **Carniolienne (Carnica)** | Très douce et calme | Se développe avec les miellées ; essaime aussi |
| **Buckfast** | Peu essaimeuse et assez tolérante au varroa | Caractère variable selon les lignées |
| **Russe** | Rustique en hiver et résistante au varroa | Plus défensive et un peu moins productive |
| **Abeilles locales de votre région** | Adaptées à votre climat et à votre flore | Le caractère dépend de l’éleveur |

Les guides s’accordent : le mieux pour démarrer est d’avoir des **abeilles douces** (italiennes ou carnioliennes) ou des **abeilles locales** d’un éleveur qui sélectionne la douceur. Beaucoup d’abeilles vendues sont des hybrides : l’éleveur compte plus que l’étiquette.

## 6. Où placer les ruches

- **Soleil du matin** : entrée tournée vers le lever du soleil pour qu’elles butinent tôt. Sous un climat chaud, **ombre l’après-midi**.
- **À l’abri du vent** : une haie, un mur ou une rangée d’arbres derrière.
- **De l’eau à proximité** : un récipient peu profond avec des pierres ou des branches pour se poser sans se noyer. Sinon, elles iront à la piscine ou à la gamelle du chien des voisins.
- **Loin des passages** : entrée tournée à l’opposé des chemins, portes et aires de jeux. Une haie d’environ 2 m devant les fait monter au-dessus des têtes.
- **Sol sec** et bon accès pour vous : les hausses pleines sont lourdes.

## 7. Le varroa : ce qui décide de leur survie

L’acarien varroa est de loin la **première cause de perte de colonies** chez les débutants. Regarder ne suffit pas : il faut **compter**.

**Comment le mesurer (lavage à l’alcool) :**
1. Prélevez environ **300 abeilles** (un demi-verre) sur un cadre de couvain, en vérifiant que la reine n’en fait pas partie.
2. Secouez-les dans un bocal d’alcool : les varroas se détachent.
3. Comptez les varroas et **divisez par 3** : vous obtenez le nombre de varroas pour 100 abeilles.

**Quand agir**, selon les services de conseil :

| Période | Seuil indicatif |
|---|---|
| Début de saison | 1 varroa pour 100 abeilles |
| Reste de la saison | 2 à 3 varroas pour 100 abeilles |

Certaines universités conseillent d’être plus strict et de rester **sous 1 pour 100 toute l’année**. Mesurez au moins une fois par mois en saison et, si vous dépassez le seuil, traitez avec une méthode efficace autorisée pour les ruches, en alternant les produits pour éviter les résistances.

## 8. La première année

- **N’attendez pas de miel** : la colonie a besoin de ses réserves pour passer le premier hiver. Concentrez-vous sur une colonie forte au printemps.
- **Nourrissez si nécessaire** : les nouvelles colonies arrivent souvent à l’automne sans assez de réserves.
- **Vérifiez la reine** : beaucoup d’abeilles ne veut pas dire qu’il y a une reine. Cherchez des œufs et du jeune couvain.
- **N’ouvrez pas par temps froid** : visitez seulement par journée douce, au-dessus d’environ 13 °C, sans vent.
- **Tenez un carnet** : date, état de la reine, couvain, réserves, varroa et traitements. C’est l’outil qui évite le plus d’erreurs.

## 9. Équipement de base

- **Voile** : la pièce la plus importante. Pour commencer, vareuse ou combinaison complète et gants ; vous pourrez alléger la protection en prenant confiance.
- **Enfumoir** : la fumée calme les abeilles.
- **Lève-cadre** : pour décoller hausses et cadres collés par la propolis.
- **Brosse à abeilles**, et un **bocal pour le lavage à l’alcool**.

## Erreurs les plus courantes

- Ne pas mesurer le varroa, ou trop tard.
- Récolter du miel la première année.
- Se lancer seul, sans parrain ni association.
- Ne pas noter les visites.
- Placer les ruches à l’ombre, dans l’humidité ou en plein passage.
- Acheter des abeilles ou du matériel d’occasion sans en connaître l’origine.

Quelques ruches près du [potager](/fr/blog/potager-autosuffisant-combien-planter) et des arbres fruitiers améliorent la pollinisation. Et le miel, bien stocké, est l’un des aliments qui se conservent le mieux ; voir le guide pour [conserver les aliments](/fr/blog/conserves-maison-en-securite).`,
  },
  "well-water": {
    slug: "eau-de-puits-analyse-traitement",
    title: "L’eau potable d’un puits privé : analyses, protection et traitement",
    seoTitle: "Eau de puits : quand l’analyser et dans quel ordre la traiter | Selfree",
    meta: "Ce qu’il faut analyser chaque année dans votre puits, que faire en cas de bactéries et le bon ordre entre filtre à sédiments, charbon actif et UV.",
    excerpt: "Avoir un puits ne veut pas dire avoir une eau sûre. Quoi analyser chaque année, comment réagir aux bactéries et dans quel ordre installer le traitement.",
    content: `Un puits est l’un des atouts les plus précieux d’une maison autonome, mais avoir de l’eau ne veut pas dire qu’elle est **sûre à boire**. Les recommandations sanitaires de plusieurs pays s’accordent sur l’essentiel : analyser régulièrement, protéger le puits et ne traiter que ce que montrent les analyses.

## 1. Quoi analyser et quand

Les autorités sanitaires (par exemple les CDC et l’EPA aux États-Unis) recommandent d’analyser **au moins une fois par an** :

- **Bactéries coliformes et E. coli** : signes de contamination.
- **Nitrates** : issus des engrais, du fumier et des assainissements individuels. L’OMS fixe une valeur guide de **50 mg/L de nitrates** pour protéger les nourrissons nourris au biberon ; au-delà, n’utilisez pas l’eau pour préparer les biberons.
- **pH** et **matières dissoutes totales**.

Analysez aussi :

- Après une **inondation**, des travaux sur le puits ou des réparations.
- Si le **goût, la couleur ou l’odeur** change.
- Plus souvent s’il y a une **femme enceinte ou un nourrisson** au foyer.
- Une fois, un bilan élargi (arsenic, fer, manganèse, métaux) pour connaître votre point de départ. Un laboratoire d’analyse de l’eau peut vous dire ce qui est fréquent dans votre région.

## 2. Protéger le puits

La plupart des problèmes de bactéries viennent de l’extérieur :

- Un **couvercle étanche**, le tubage dépassant du sol et un terrain en pente qui éloigne l’eau du puits.
- Bien à l’écart des **fosses septiques, tas de fumier et poulaillers**. À titre indicatif, beaucoup de guides techniques recommandent au moins environ **15 m** de la fosse et **30 m** de son champ d’épandage, davantage en sol sableux.
- Idéalement **en amont** de toute source de pollution, jamais sur son trajet.
- Aucun produit chimique stocké à proximité.

## 3. Si une analyse montre des bactéries

Les recommandations sanitaires suivent cet ordre :

1. **Coliformes sans E. coli** : pas une urgence, mais cherchez la cause.
2. **E. coli** : des matières fécales ont atteint l’eau. **Ne la buvez pas et ne cuisinez pas avec** tant que ce n’est pas réglé.
3. **Trouver et corriger la source** : couvercle ou joint défectueux, fissures, assainissement, animaux à proximité.
4. **Chloration choc** : une forte dose unique de chlore dans le puits et les canalisations, selon une procédure officielle. Contournez d’abord filtres et adoucisseurs.
5. **Analyser à nouveau** 2 à 3 jours après la disparition de l’odeur de chlore. Il faut **deux résultats propres d’affilée**.

Si les bactéries reviennent, installez une **désinfection permanente**.

## 4. Traitement permanent, dans cet ordre

1. **Filtre à sédiments** (en général 5 microns ou plus fin) : les particules protègent les bactéries des ultraviolets.
2. **Charbon actif**, s’il y a des goûts ou des odeurs.
3. **Lampe UV**, en dernier, juste avant l’usage. Remplacez la lampe selon les indications du fabricant.

Les UV **n’éliminent ni les nitrates, ni l’arsenic, ni le plomb**. Il faut pour cela un traitement spécifique, comme l’osmose inverse au robinet d’eau de boisson, choisi d’après vos analyses.

## Erreurs les plus courantes

- Supposer que l’eau est bonne parce qu’« on l’a toujours bue ».
- Acheter du matériel sans analyser d’abord.
- Faire une chloration choc sans corriger la source.
- Oublier l’entretien : filtres et lampes jamais changés.

Si vous récupérez aussi la pluie, voir le guide sur la [récupération d’eau de pluie](/fr/blog/recuperer-eau-de-pluie-combien).`,
  },
  "food-preservation": {
    slug: "conserves-maison-en-securite",
    title: "Conserver les aliments à la maison en sécurité : congélation, séchage, fermentation et conserves",
    seoTitle: "Conserves maison en toute sécurité : guide pratique | Selfree",
    meta: "Quelle méthode pour quel aliment, quand il faut un autoclave, comment éviter le botulisme et pourquoi seules les recettes testées conviennent.",
    excerpt: "Conserver la récolte, c’est ce qui transforme un bon potager en autonomie. Quelle méthode choisir et la règle à ne jamais enfreindre : le botulisme.",
    content: `Un potager productif donne beaucoup en quelques semaines. Conserver cette abondance, c’est ce qui transforme un bon potager en véritable autonomie. Ce guide classe les méthodes de la plus simple à la plus exigeante, d’après les services universitaires de conseil et les recommandations sanitaires.

## 1. Commencer par le plus simple : la congélation

Les guides de conservation la décrivent comme la méthode **la plus simple et la plus rapide**.

- La plupart des **légumes** doivent être **blanchis** (ébouillantés brièvement puis refroidis dans l’eau glacée) avant congélation pour garder couleur, texture et goût.
- Emballez sans air et **étiquetez avec la date**.
- Inconvénient : elle dépend de l’électricité. Si vous êtes en site isolé, comptez le congélateur quand vous [dimensionnez votre installation solaire](/fr/blog/dimensionner-installation-solaire).

## 2. Le séchage

Simple aussi, avec peu de matériel : un **déshydrateur** ou, sous un climat sec et ensoleillé, le plein air.

- Beaucoup de légumes sont aussi blanchis avant séchage.
- Conservez les aliments séchés dans des bocaux hermétiques, au frais et à l’abri de la lumière.
- Idéal pour les aromatiques, tomates, fruits, champignons et haricots.

## 3. La fermentation

Choucroute, cornichons et kimchi : sûrs, économiques et sans électricité, mais cela demande un peu plus d’attention.

- Le sel est essentiel. Les universités donnent des proportions selon le produit : par exemple environ **3 % pour les légumes râpés** comme le chou et jusqu’à **5 % pour les gros morceaux** comme les concombres ou les carottes. Trop de sel et ça ne fermente pas ; trop peu et ça se gâte.
- Utilisez du **sel non iodé et sans antiagglomérant** (sel de conserve).
- Les légumes doivent rester **sous la saumure** en permanence.
- La fermentation est terminée quand le **pH est de 4,6 ou moins** et que les bulles s’arrêtent. Les bandelettes pH coûtent peu.
- Suivez des **recettes testées** et ne changez pas les proportions.

## 4. Les conserves stérilisées : la règle à ne jamais enfreindre

Ce sont elles qui donnent le plus d’indépendance, et c’est la seule méthode présentant un risque grave si elle est mal faite : le **botulisme**. La toxine ne se voit, ne se sent et ne se goûte pas toujours.

**L’acidité décide de la méthode :**

| Type d’aliment | Exemples | Méthode sûre |
|---|---|---|
| **Acide** (pH ≤ 4,6) | Fruits, confitures, légumes au vinaigre, tomates **acidifiées** | Bain-marie bouillant |
| **Peu acide** (pH > 4,6) | Tous les légumes frais, haricots, viande, poisson | **Uniquement à l’autoclave** |

- Le bain-marie **ne détruit pas les spores du botulisme** dans les aliments peu acides. Il faut environ **116 °C**, que seul un autoclave atteint (environ 0,7 bar au niveau de la mer, davantage en altitude).
- Un autocuiseur de cuisine **n’est pas un autoclave** : pas de manomètre et pas prévu pour les bocaux.
- Utilisez **uniquement des recettes testées**, comme le guide complet de l’USDA (révision 2015) ou celles des services universitaires de conseil. Les recettes de famille n’ont pas été testées en laboratoire.
- Il n’existe pas de méthode maison recommandée pour mettre en conserve les **produits laitiers**.
- Si un bocal est bombé, fuit, gicle à l’ouverture ou sent mauvais, **jetez-le sans goûter**.

## 5. Organiser le garde-manger

- **Étiquetez** tout, avec le contenu et la date.
- Stockez au **frais, au sec et à l’abri de la lumière**.
- Faites tourner : premier entré, premier sorti.
- Prévoyez selon ce que vous mangez vraiment, pas selon ce qui reste.

## Par où commencer

1. La première année, congeler et sécher.
2. Essayer une recette de fermentation testée.
3. Commencer les conserves avec des aliments acides au bain-marie.
4. Seulement ensuite, avec un autoclave et des recettes testées, passer aux légumes et aux haricots.`,
  },
  "home-heating": {
    slug: "chauffage-autonome-isolation-bois",
    title: "Se chauffer en autonomie : isoler d’abord, puis brûler du bois bien sec",
    seoTitle: "Chauffage autonome : étanchéité à l’air, isolation et bois de chauffage sec | Selfree",
    meta: "Pourquoi l’étanchéité à l’air et l’isolation passent avant le poêle, à quel point le bois doit être sec, combien de temps le faire sécher et quelle quantité prévoir.",
    excerpt: "La chaleur la moins chère est celle dont on n’a pas besoin. Étancher et isoler d’abord ; ensuite brûler du bois à moins de 20 % d’humidité.",
    content: `Sous un climat froid, le chauffage est le premier besoin énergétique d’une maison, et le plus difficile à couvrir avec des panneaux solaires seuls en hiver. Les recommandations en efficacité énergétique s’accordent sur l’ordre : **d’abord réduire les besoins, ensuite produire de la chaleur**.

## 1. Étancher avant d’isoler, et commencer par le haut

- **Traitez l’étanchéité à l’air avant d’ajouter de l’isolant.** C’est le conseil le plus répété par ENERGY STAR.
- Les fuites qui comptent le plus sont **en haut et en bas** de la maison : combles, sous-sol et vide sanitaire.
- Vérifiez la **ventilation** avant d’étancher. Des combles étanchés sans ventilation peuvent piéger l’humidité et provoquer moisissures ou pourriture.
- Un **audit énergétique** professionnel avec test d’infiltrométrie mesure les fuites avant et après.
- Ensuite, **isolez les combles**, par où s’échappe le plus de chaleur, puis les murs, les sols et les fenêtres.

## 2. Le bois de chauffage : l’humidité est tout

Le bois est la source de chaleur la plus autonome si vous avez un bois ou y avez accès. Mais brûler du bois humide gaspille une grande partie de la chaleur à évaporer de l’eau, encrasse le conduit et pollue.

- **Brûlez du bois à moins de 20 % d’humidité** ; idéalement 15 à 20 %.
- Le **chêne** fraîchement coupé est autour de **40 %**, le **pin** autour de **50 %**.
- Après une saison bien empilé, il descend vers 20 %. Les feuillus denses comme le chêne peuvent demander **deux ans**.
- L’humidité **ne se voit pas de l’extérieur** : un guide municipal sur le bois de chauffage prévient que du chêne vert séché six mois peut encore être à 40 %.
- Utilisez un **humidimètre** ; ils coûtent peu. Fendez une bûche et mesurez sur la face fraîchement fendue.

## 3. Comment le faire sécher et le stocker

- **Coupez et fendez** tôt : le bois sèche par les faces fendues, pas par l’écorce.
- Empilez-le **au-dessus du sol**, couvert sur le dessus et ouvert au vent sur les côtés.
- **Achetez ou coupez au printemps** pour brûler l’hiver suivant, ou celui d’après pour le chêne.

## 4. Quelle quantité prévoir

Cela dépend beaucoup du climat, de l’isolation et du poêle. À titre indicatif, le service de conseil de l’université de Virginie-Occidentale estime environ **4 cordes** (environ 14,5 stères) pour une saison moyenne dans une maison d’environ 140 m². Après isolation, ce chiffre baisse beaucoup.

Notez ce que vous brûlez le premier hiver et prévoyez le suivant avec votre propre chiffre.

## 5. Choisir et utiliser le poêle

- Un **poêle à bois fermé moderne** exploite bien mieux la chaleur qu’une cheminée ouverte.
- Dimensionnez-le pour la maison isolée, pas pour l’ancienne.
- **Faites contrôler et ramoner le conduit** avant chaque saison et installez un **détecteur de monoxyde de carbone**.

## 6. Autres options

- Avec des panneaux solaires, une **pompe à chaleur** efficace peut couvrir le printemps et l’automne ; voyez comment [dimensionner votre installation](/fr/blog/dimensionner-installation-solaire).
- Pour comparer poêles et chaudières, bûches, granulés et plaquettes, ou calculer la surface de bois nécessaire pour produire votre propre bois, voir le guide du [chauffage à la biomasse](/fr/blog/chauffage-biomasse-buches-granules-plaquettes).
- En construction neuve, un vitrage orienté au sud et de l’inertie thermique réduisent les besoins de chauffage dès le premier jour.

## Erreurs les plus courantes

- Acheter un gros poêle avant d’isoler.
- Brûler le bois de l’année.
- Se fier à « il est sec » sans mesurer.
- Couvrir tout le tas de bois au point qu’il ne respire plus.`,
  },
  "biomass-heating": {
    slug: "chauffage-biomasse-buches-granules-plaquettes",
    title: "Se chauffer à la biomasse : bûches, granulés ou plaquettes, et comment produire son propre combustible",
    seoTitle: "Chauffage biomasse : bûches, granulés ou plaquettes | Selfree",
    meta: "Poêle ou chaudière ; bûches, granulés ou plaquettes : ce qui convient à chaque maison, quelle surface de bois pour produire votre propre bois de chauffage et les erreurs les plus courantes.",
    excerpt: "Le bois bûche est l’option la plus autonome ; les granulés, la plus pratique. Comment choisir combustible et appareil, et quelle surface de bois il faut pour produire votre bois.",
    content: `Par biomasse, on entend chauffer la maison (et parfois l’eau) en brûlant des matières végétales : **bûches, granulés, plaquettes** ou résidus agricoles comme les noyaux d’olive ou les coques de noix. C’est le chauffage le plus autonome qui soit si vous avez un bois ou y avez accès, mais chaque combustible demande son appareil, son stockage et sa routine. Ce guide vous aide à choisir. La façon de faire sécher et de stocker le bois est traitée dans le guide [Se chauffer en autonomie](/fr/blog/chauffage-autonome-isolation-bois).

Avant tout : **isolez d’abord**. Moins la maison perd de chaleur, plus l’appareil est petit (et bon marché) et moins vous aurez de combustible à préparer.

## 1. Quel combustible vous convient ?

| | Bûches | Granulés | Plaquettes |
|---|---|---|---|
| Autonomie | La plus forte si vous avez un bois | Dépend de l’achat | Élevée avec un bois et des machines |
| Travail | Couper, fendre, faire sécher et charger à la main | Presque aucun : achetés en sacs ou en vrac | Broyer et faire sécher ; alimentation automatique |
| Humidité à la combustion | Sous 20 % (bois sec obligatoire) | Sous 10 % dès l’usine | Doivent être séchées avant usage |
| Espace de stockage | Beaucoup | Moyen (sec et couvert) | Beaucoup |
| Idéal pour | Les personnes présentes à la maison qui aiment travailler le bois | Qui veut du confort | Grandes propriétés ou plusieurs maisons |

Ce que répètent spécialistes et propriétaires : **la bûche est l’option la plus autonome ; les granulés, la plus pratique ; les plaquettes, la moins chère au kWh mais rentables seulement à grande échelle**, car les chaudières à plaquettes commencent généralement vers 50 kW.

## 2. Poêle ou chaudière ?

- **Poêle** : chauffe la pièce où il se trouve et, avec une bonne circulation d’air, toute la maison si elle est petite et bien isolée. C’est la solution la plus simple et la moins chère.
- **Chaudière** : chauffe l’eau des radiateurs ou du plancher chauffant, et souvent l’eau chaude sanitaire. Elle coûte nettement plus et demande une chaufferie, mais répartit la chaleur dans toute la maison.

### Le poêle à bois

- **Ne demande pas d’électricité** : il continue de chauffer pendant une coupure. Les propriétaires de maisons isolées y tiennent beaucoup.
- Il faut le recharger toutes les quelques heures, et la chaleur est moins régulière qu’avec les granulés.
- Choisissez un **poêle fermé moderne** : il tire bien plus du bois qu’une cheminée ouverte.

### Le poêle à granulés

- **Automatique** : réservoir, thermostat et souvent programmation. On le remplit une fois par jour ou tous les quelques jours.
- **A besoin d’électricité** pour le ventilateur et la vis sans fin qui amène les granulés : **il s’arrête en cas de coupure**. Si vous dépendez de panneaux solaires, comptez sa consommation (surtout à l’allumage) ou prévoyez un secours.
- Demande un **nettoyage complet au moins une fois par an**, en plus de vider les cendres.

### La chaudière à bois à gazéification

- Brûle le bois en deux étapes et atteint de très hauts rendements avec du bois sec.
- Demande un **ballon tampon** : une grande cuve d’eau qui stocke la chaleur pour que la chaudière fonctionne toujours à pleine puissance. La règle empirique des installateurs est d’**environ 50 litres par kW** de chaudière.
- Les utilisateurs qui en ont une sont d’accord : sans ballon tampon, la chaudière couve, encrasse le conduit et consomme plus de bois.

### La chaudière à granulés

- La plus confortable : avec un silo de stockage en vrac, on la **remplit une ou deux fois par an**, et les modèles récents se décendrent à peu près aussi souvent.
- C’est la solution la plus chère à l’achat et, comme le poêle à granulés, elle **a besoin d’électricité**.

## 3. Pouvez-vous produire votre propre bois ?

C’est la question clé de l’autonomie avec la biomasse. Chiffres indicatifs des services forestiers et manuels de gestion :

- Un **taillis bien géré (couper et laisser rejeter)** produit environ **3 tonnes de bois sec à l’air par hectare et par an**.
- À ce rythme, une maison familiale chauffée uniquement au bois aurait besoin d’environ **3 hectares** ; une maison bien isolée, beaucoup moins.
- Un **bois non géré** pousse beaucoup plus lentement : certains services forestiers estiment un tiers de ce chiffre.
- Sous **un hectare**, le taillis produit moins, car les arbres voisins ombragent les rejets.

**Avant de calculer, mesurez votre consommation réelle** pendant un hiver : les propriétaires expérimentés conseillent de noter chaque chargement ou chaque sac. Avec ce chiffre et la croissance de votre bois, vous saurez si vous pouvez être autonome ou s’il faudra acheter un complément.

Essences qui rejettent bien après la coupe : **chêne, châtaignier, frêne, noisetier et saule**. Le saule et le peuplier poussent très vite mais donnent moins de chaleur par volume.

## 4. Les granulés : bien les acheter

- Achetez des granulés **certifiés** (par exemple la classe **A1** du label **ENplus**) : cela garantit peu de cendres et peu d’humidité.
- Des granulés de mauvaise qualité laissent **beaucoup de cendres et de mâchefer**, imposent plus de nettoyage et peuvent bloquer le poêle.
- Stockez-les **à l’intérieur, au sec et surélevés**. Un sac qui prend l’humidité se transforme en sciure.
- Acheter **la provision de tout l’hiver au printemps ou en été** est généralement moins cher et évite la rupture.

## 5. Cendres, conduit et sécurité

- Un **détecteur de monoxyde de carbone** à côté de chaque poêle ou chaudière, et un autre dans les chambres.
- **Ramonez le conduit** avant chaque saison ; plus souvent si vous brûlez du bois pas tout à fait sec.
- **Les cendres peuvent garder des braises pendant des jours** : gardez-les dans un **seau métallique avec couvercle**, dehors et loin de la maison et du tas de bois.
- Les cendres de **bois non traité** sont une bonne source de potassium et de calcium pour le potager, **en petite quantité** : elles font monter le pH du sol. Ne les utilisez pas pour les plantes de terre acide ni sur un sol déjà calcaire. **N’utilisez jamais les cendres de bois peint ou traité, ni d’aggloméré.**

## 6. Autre biomasse : le biogaz domestique

Les **biodigesteurs domestiques** transforment restes de cuisine et fumier en gaz de cuisson et en engrais liquide. Ce que rapportent leurs utilisateurs :

- Ils fonctionnent bien sous **climat chaud** ; au froid, la production chute fortement s’ils ne sont pas dans un endroit tempéré.
- Il faut les **nourrir tous les jours** de déchets organiques.
- Ils fournissent du gaz pour **quelques heures de cuisson par jour**, pas pour le chauffage.

C’est un bon complément dans une maison avec potager et animaux, pas un remplaçant du poêle.

## Erreurs les plus courantes

- Acheter le poêle ou la chaudière **avant d’isoler**, et se retrouver avec un appareil surdimensionné qui couve.
- Choisir **les granulés dans une maison sans électricité fiable** et rester sans chauffage pendant une coupure.
- Installer une chaudière à bois **sans ballon tampon**.
- **Brûler du bois humide** ou des granulés de mauvaise qualité.
- Calculer la surface de bois nécessaire **sans avoir mesuré la consommation réelle**.
- Vider des cendres **chaudes** dans un seau en plastique ou près du tas de bois.`,
  },
};
