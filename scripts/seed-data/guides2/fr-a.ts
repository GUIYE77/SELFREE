/** Versions françaises : énergie et eau (secours, éolien et micro-hydraulique, eau chaude solaire, assainissement, eau potable). */
import type { Body } from "../articles";

export const BACKUP_FR: Body = {
  slug: "energie-de-secours-coupure-de-courant",
  title: "Énergie de secours en cas de coupure : station portable, panneau pliable et groupe électrogène",
  seoTitle: "Énergie de secours en cas de coupure : bien la dimensionner | Selfree",
  meta: "Combien d'énergie il te faut pendant une coupure, combien de temps une station portable alimente le réfrigérateur, quand un groupe électrogène vaut la peine et comment l'utiliser sans risque de monoxyde.",
  excerpt: "Une station portable et un panneau solaire pliable font tourner le frigo, la lumière et le téléphone pendant une coupure. Comment calculer la capacité, quoi brancher en premier et quand un groupe électrogène devient utile.",
  content: `Une coupure de quelques heures est une gêne ; une coupure de plusieurs jours peut te coûter le contenu du congélateur, l'eau du puits et le chauffage. Pas besoin d'une installation solaire complète pour être couvert : une **station d'énergie portable**, un **panneau solaire pliable** et, si besoin, un **groupe électrogène** bien utilisé suffisent pour l'essentiel. Ce guide réunit les recommandations des organismes de sécurité et l'expérience d'utilisateurs ayant vécu de longues coupures.

## 1. Décide de ce qui est essentiel

Avant d'acheter quoi que ce soit, fais une liste courte. L'ordre habituel :

| Appareil | Consommation typique | Pourquoi |
|---|---|---|
| Réfrigérateur ou congélateur | 1–2 kWh par jour (voir l'étiquette) | La perte la plus coûteuse |
| Éclairage LED | 5–10 W par point | Sécurité la nuit |
| Téléphone, radio et box | 10–30 W | Information et alertes |
| Pompe du puits | 500–1 500 W au démarrage | Sans elle, pas d'eau |
| Chaudière ou poêle à granulés (électronique seule) | 50–150 W | Chauffage en hiver |

- **Regarde l'étiquette de chaque appareil** ou mesure-le une semaine avec une prise wattmètre : les chiffres ci-dessus sont indicatifs.
- **Laisse de côté** tout ce qui chauffe avec une résistance (four, chauffe-eau, sèche-cheveux, plaque à induction) : cela vide n'importe quelle batterie portable très vite.

## 2. Combien de temps tient une station portable

Le calcul est simple : **heures ≈ capacité utile (Wh) ÷ consommation moyenne (W)**.

- **La capacité utile est inférieure à la capacité nominale :** l'onduleur perd de l'énergie en convertissant le courant. Compte **80–85 %** du chiffre affiché.
- **Ajoute une marge de 20–30 %** pour le froid, le vieillissement de la batterie et les pics de démarrage.
- **Exemple :** une station de 1 024 Wh fait tourner un frigo standard environ **7 heures** d'affilée. Comme le frigo ne tourne pas en continu, elle tient en pratique nettement plus si tu ouvres peu la porte.
- **Puissance de sortie :** vérifie aussi les **watts** qu'elle délivre. Un compresseur de frigo ou une pompe démarre avec un pic de 2 à 3 fois sa consommation normale.
- **Teste-la avant d'en avoir besoin :** les utilisateurs conseillent un essai d'une nuit avec le frigo branché.

- **Garde-la prête :** stocke-la entre **50 et 80 %** de charge et vérifie-la tous les quelques mois ; elle perd quelques pour cent par mois même sans servir. Si tu veux que le frigo continue tout seul quand le courant saute, vérifie que le modèle a une **fonction onduleur (UPS)** avec un temps de basculement indiqué : charger en alimentant des appareils (pass-through) n'est pas la même chose.

## 3. Recharger avec le soleil

- Un **panneau pliable de 200 W** donne, par temps clair, environ **600–1 000 Wh** par jour ; beaucoup moins par temps couvert.
- **Oriente le panneau vers le soleil** et déplace-le 2–3 fois par jour : posé à plat, il produit bien moins.
- **Vérifie l'entrée solaire** de la station (tension et puissance maximales) avant d'acheter le panneau.
- Avec frigo, éclairage et téléphones, un panneau de 200 W et une station de 1–2 kWh peuvent **assurer l'essentiel pendant des jours** s'il fait beau.

## 4. Les aliments pendant la coupure

Les autorités de sécurité alimentaire donnent ces repères :

- **Réfrigérateur fermé :** garde le froid environ **4 heures**.
- **Congélateur plein et fermé :** environ **48 heures** ; **à moitié plein**, environ **24 heures**.
- **Températures sûres :** frigo à **4 °C ou moins**, congélateur à **−18 °C ou moins**. Un thermomètre bon marché dans chacun lève le doute.
- **Recongeler :** tu peux recongeler ce qui **contient encore des cristaux de glace** ou est à 4 °C ou moins.
- **Dans le doute, jette :** ne goûte jamais un aliment pour savoir s'il est gâté.

## 5. Quand un groupe électrogène est nécessaire

- **Pour les longues coupures sans soleil** ou les appareils puissants (pompe du puits, outils).
- **Modèle inverter** si tu branches de l'électronique : courant plus propre et moins de carburant à charge partielle.
- **Le combiner avec la station :** beaucoup d'utilisateurs le font tourner 1–2 heures par jour pour recharger la station, puis l'arrêtent.
- **Carburant :** dans des jerricans homologués, loin de la maison, et renouvelé ; l'essence vieillit en quelques mois sans stabilisant.

## 6. Monoxyde de carbone : la règle absolue

- **N'utilise jamais un groupe électrogène à l'intérieur,** ni dans le garage, la cave ou un abri, **même portes et fenêtres ouvertes.**
- **Place-le à au moins 6 mètres** des portes, fenêtres et entrées d'air, échappement vers l'extérieur.
- **Installe des détecteurs de monoxyde** : voir le guide [sécurité dans une maison autonome](/fr/guides/securite-maison-autonome).
- **Une station portable n'émet aucun gaz :** elle s'utilise à l'intérieur, c'est ce qui la rend si pratique.

## 7. Un plan simple, par niveaux

| Niveau | Ce qu'il couvre | Équipement |
|---|---|---|
| Base | Lumière, téléphone et radio pendant des jours | Lampes, piles, batterie externe et une [radio à manivelle](/fr/guides/securite-maison-autonome) |
| Intermédiaire | En plus, le frigo | Station de 1–2 kWh et panneau pliable de 200 W |
| Complet | En plus, pompe et chauffage | Grande station ou groupe inverter, raccordé par un électricien |

## 8. Erreurs les plus courantes

- **Acheter selon la capacité affichée** sans retirer les pertes ni vérifier la puissance de démarrage.
- **Stocker la station vide** pendant des mois : la batterie s'abîme. Recharge-la tous les 3–6 mois.
- **Faire tourner le groupe dans le garage** « juste un moment ».
- **Brancher le groupe sur l'installation de la maison** avec un câble bricolé : cela peut électrocuter les agents qui travaillent sur la ligne. Il faut un inverseur posé par un professionnel.
- **Ne rien tester avant le jour de la coupure.**

Pour passer du secours à ta propre énergie toute l'année, poursuis avec le guide [dimensionner une installation solaire](/fr/guides/dimensionner-installation-solaire).`,
};

export const WIND_FR: Body = {
  slug: "petit-eolien-et-micro-hydraulique",
  title: "Petit éolien et micro-hydraulique : quand le vent et l'eau valent la peine",
  seoTitle: "Éolienne domestique et micro-turbine : quand ça vaut la peine | Selfree",
  meta: "Quand une éolienne domestique ou une micro-centrale hydraulique valent la peine : hauteur du mât, mesurer le vent, chute et débit, calculer la puissance et erreurs courantes.",
  excerpt: "Au bon endroit, le vent et un ruisseau produisent de l'énergie jour et nuit. Au mauvais, presque rien. Comment savoir si ton terrain convient avant de dépenser de l'argent.",
  content: `Le soleil est la source la plus facile pour presque tout le monde, mais pas la seule. Une **éolienne** sur un terrain venté, ou une **micro-turbine** sur un ruisseau avec du dénivelé, produisent **aussi la nuit et en hiver**, justement quand le solaire faiblit. Le problème : elles dépendent énormément du site. Sur un bon site, c'est le meilleur investissement ; sur un mauvais, un objet décoratif coûteux. Ce guide réunit les données des services de vulgarisation agricole et des agences de l'énergie et l'expérience des propriétaires.

## 1. D'abord, le bon ordre

- **Économiser avant de produire :** chaque kWh non consommé coûte moins cher que n'importe quelle éolienne.
- **Le solaire passe généralement en premier :** moins cher par kWh et presque sans pièces mobiles.
- **Vent ou eau en complément :** utile quand ton site a une ressource claire et que tu veux couvrir l'hiver ou la nuit.

## 2. L'éolien : le vent décide de tout

- **La puissance croît avec le cube de la vitesse du vent :** si le vent souffle deux fois plus fort, il y a **huit fois** plus d'énergie. Quelques mètres de hauteur changent donc tout.
- **Mesure avant d'acheter :** l'idéal est de mesurer le vent **un an à la hauteur du rotor**. Les cartes de vent et les stations météo proches donnent une première idée, mais ne remplacent pas une mesure sur place.
- **Production réelle :** les petites éoliennes produisent en moyenne **9 à 22 %** de leur puissance nominale sur l'année. Une machine de 1 kW donne en moyenne 90 à 220 W.

## 3. Le mât compte plus que l'éolienne

Les services de vulgarisation et les installateurs expérimentés disent la même chose :

- **La règle des 9 mètres :** le bas des pales doit se trouver **au moins 9 m au-dessus** de tout obstacle (arbres, maisons) dans un rayon de **90 à 150 m**.
- **Mâts habituels de 14 à 36 m :** en dessous d'environ **14 m**, la production est généralement très réduite.
- **Les obstacles créent des turbulences :** une maison de 9 m de haut en crée jusqu'à environ **18 m** de hauteur et **180 m** derrière elle.
- **Pas sur le toit :** les études sur les éoliennes fixées aux bâtiments ont trouvé des rendements très faibles, avec vibrations et bruit dans la maison.
- **Entretien :** le mât doit être **basculant** ou offrir un accès sûr pour vérifier la machine une ou deux fois par an.

## 4. Micro-hydraulique : chute et débit

Sur un ruisseau qui coule toute l'année, une micro-turbine peut être la source la plus régulière de toutes.

- **Deux données décident de tout :** la **chute** (dénivelé entre la prise d'eau et la turbine, en mètres) et le **débit** (litres par seconde).
- **Calcul rapide :** **puissance (W) ≈ 9,81 × débit (l/s) × chute nette (m) × 0,5–0,7**. Le dernier chiffre est le rendement global.
- **Exemple :** 5 l/s avec 20 m de chute nette donnent environ **500–700 W**, jour et nuit. Soit **12–17 kWh par jour**, plus que ce que consomme une maison économe.
- **Chute nette :** la chute réelle moins les pertes par frottement dans la conduite. Une conduite trop étroite mange une bonne partie de l'énergie.
- **Avec moins d'environ 0,6 m de chute**, le projet est probablement irréalisable.
- **Mesure le débit pendant la saison la plus sèche :** c'est l'été qui compte, pas le printemps. Laisse toujours assez d'eau dans le lit pour la vie du ruisseau.

## 5. Mesurer ta ressource, étape par étape

| Ressource | Comment la mesurer | Combien de temps |
|---|---|---|
| Vent | Anémomètre enregistreur sur un mât, à la hauteur prévue du rotor | Idéalement 1 an ; au moins quelques mois d'hiver |
| Débit | Méthode du seau : dériver l'eau dans un récipient et chronométrer le remplissage | Plusieurs fois, surtout en saison sèche |
| Chute | Tuyau rempli d'eau ou niveau, par tronçons, de la prise à la turbine | Une fois, soigneusement |

## 6. Comment cela s'intègre à ton installation

- **Même parc de batteries :** vent et eau alimentent généralement les batteries de l'installation solaire, chacun avec son **régulateur**.
- **Charge de délestage :** éoliennes et micro-turbines **ne doivent jamais tourner à vide** quand les batteries sont pleines ; il leur faut une résistance qui absorbe le surplus (pour chauffer de l'eau, par exemple).
- **Mesure ce que tu produis :** un **moniteur d'énergie** te dit si la machine fournit ce que tu attendais.

## 7. Erreurs les plus courantes

- **Mettre l'éolienne sur le toit** ou sur un mât court entre les arbres.
- **Acheter selon la puissance nominale** sans savoir combien de vent il y a vraiment.
- **Mesurer le débit au printemps** et découvrir en août que le ruisseau est presque à sec.
- **Utiliser une conduite trop étroite** pour la micro-turbine.
- **Oublier la charge de délestage.**

Pour le reste de ton énergie, consulte le guide [dimensionner une installation solaire](/fr/guides/dimensionner-installation-solaire) et celui sur l'[énergie de secours](/fr/guides/energie-de-secours-coupure-de-courant).`,
};

export const SOLARHW_FR: Body = {
  slug: "eau-chaude-solaire-thermique-ou-photovoltaique",
  title: "L'eau chaude avec le soleil : solaire thermique ou photovoltaïque avec chauffe-eau",
  seoTitle: "Eau chaude solaire : thermique ou photovoltaïque, que choisir ? | Selfree",
  meta: "Comment chauffer l'eau avec le soleil : capteurs plans ou tubes sous vide, ou panneaux photovoltaïques avec chauffe-eau électrique. Gel, surchauffe, entretien et erreurs courantes.",
  excerpt: "L'eau chaude est l'un des plus gros postes d'énergie d'une maison. Les deux façons de la chauffer avec le soleil, laquelle convient à ton climat et comment éviter le gel et la surchauffe.",
  content: `Après le chauffage, l'**eau chaude** est souvent le plus gros poste d'énergie d'une maison. La chauffer avec le soleil fait partie des investissements les plus vite rentabilisés. Il y a deux voies : le **solaire thermique**, qui chauffe l'eau directement avec des capteurs, et le **photovoltaïque avec chauffe-eau électrique**, qui utilise des panneaux solaires classiques. Ce guide réunit les données des agences de l'énergie, des laboratoires qui certifient ces équipements et des propriétaires.

## 1. Les deux options

| | Solaire thermique | Photovoltaïque + chauffe-eau |
|---|---|---|
| Fonctionnement | Les capteurs chauffent un liquide qui chauffe l'eau du ballon | Les panneaux alimentent la résistance du chauffe-eau |
| Production par m² de toit | Élevée | Plus faible par m², mais les panneaux sont de moins en moins chers |
| Entretien | Antigel, pompe, purges | Presque aucun |
| Risques | Gel et surchauffe | Peu |
| Le surplus | Doit être évacué | Peut servir à d'autres appareils ou aux batteries |

- **Solaire thermique :** intéressant si tu consommes beaucoup d'eau chaude (grande famille, animaux, lessives) et que tu as peu de toit.
- **Photovoltaïque avec chauffe-eau :** de plus en plus choisi pour sa simplicité, surtout si tu as déjà des panneaux. Un routeur qui envoie le surplus au chauffe-eau valorise une énergie qui serait perdue.

## 2. Types de capteurs thermiques

- **Capteur plan :** le plus courant, robuste et moins cher.
- **Tubes sous vide :** les plus efficaces, meilleurs par temps couvert et grand froid (jusqu'à environ −40 °C), mais peuvent coûter **deux fois plus par m²**.
- **Capteur-stockeur intégré :** simple et bon marché, mais **uniquement pour les climats à gel léger**.

## 3. Le gel : choisir le système selon ton climat

- **Climats à fortes gelées :** **circuit fermé avec antigel** (glycol). Il protège tant que la **concentration** est bonne : contrôle-la.
- **Climats doux :** les systèmes simples ou ouverts peuvent convenir, mais une seule nuit de forte gelée peut faire éclater un capteur.
- **Systèmes autovidangeables :** l'eau retourne au ballon quand la pompe s'arrête ; rien ne reste pour geler.

## 4. La surchauffe : le problème de l'été

C'est la panne dont parlent le plus les techniciens et les propriétaires :

- **Ce qui se passe :** en été, ballon déjà chaud et peu de consommation, le capteur n'est plus refroidi et le liquide bout (**stagnation**).
- **Conséquences :** le glycol **se dégrade** et devient acide, et le circuit perd du liquide. Beaucoup de propriétaires signalent des pertes après une panne de pompe ou une coupure de courant en plein été.
- **Solutions :** **vase d'expansion** bien dimensionné, **dissipateur** de chaleur, **refroidissement nocturne** (la pompe tourne la nuit pour refroidir le ballon) ou couvrir une partie des capteurs pendant les vacances.
- **Contrôle le pH du glycol** régulièrement : s'il baisse, il faut le remplacer.
- **Ne surdimensionne pas :** plus de capteurs n'est pas mieux si tu as trop de chaleur l'été.

## 5. Mesure avant de décider

- **Combien d'eau chaude tu consommes :** un **moniteur d'énergie** sur le chauffe-eau te dit combien de kWh par jour partent dans l'eau chaude.
- **Orientation :** plein sud dans l'hémisphère nord (plein nord dans le sud), inclinaison proche de la latitude, ou un peu plus forte pour favoriser l'hiver.
- **Ombres :** un capteur à l'ombre en hiver ne produit presque rien.

## 6. Entretien de base

- **Une fois par an :** pression du circuit, état du glycol, anode du ballon, pompe et régulateur.
- **Purge l'air** si tu entends des bulles dans le circuit.
- **Légionelle :** monte régulièrement le ballon au-dessus d'environ **60 °C** (beaucoup de régulateurs le font seuls) et évite les bras morts d'eau tiède.

## 7. Erreurs les plus courantes

- **Pas de protection antigel** dans un climat à gelées.
- **Trop de capteurs** et aucun moyen d'évacuer la chaleur l'été.
- **Ne jamais contrôler le glycol.**
- **Capteurs à l'ombre en hiver.**
- **Choisir le thermique par habitude** alors que des panneaux photovoltaïques avec chauffe-eau seraient plus simples dans ton cas.

Pour dimensionner les panneaux, consulte le guide [dimensionner une installation solaire](/fr/guides/dimensionner-installation-solaire). Si tu chauffes au bois, celui sur le [chauffage biomasse](/fr/guides/chauffage-biomasse-buches-granules-plaquettes) explique comment le combiner avec l'eau chaude.`,
};

export const SANITATION_FR: Body = {
  slug: "assainissement-autonome-toilettes-seches-eaux-grises",
  title: "Assainissement autonome : toilettes sèches, eaux grises et épuration",
  seoTitle: "Assainissement autonome : toilettes sèches, eaux grises, fosse | Selfree",
  meta: "Comment gérer l'assainissement d'une maison sans tout-à-l'égout : toilettes sèches à compost, réutiliser les eaux grises pour arroser, fosse septique et filtre planté. Ce qui marche et erreurs courantes.",
  excerpt: "Une maison autonome doit aussi gérer ce qui part à l'égout. Toilettes sèches, eaux grises pour le jardin et épuration : comment ça marche et comment éviter odeurs et pannes.",
  content: `On parle beaucoup de produire son eau et son énergie, peu de ce qui sort de la maison. Pourtant une maison sans tout-à-l'égout doit régler trois choses : les **toilettes**, les **eaux grises** (douche, lavabo, lave-linge) et, avec des toilettes à chasse, l'**épuration**. Bien fait, l'assainissement économise l'eau et rend des nutriments au sol. Mal fait, il sent, pollue le puits et pose des problèmes de santé. Ce guide réunit les recommandations des organismes d'assainissement et des centres de technologies alternatives et l'expérience des propriétaires.

## 1. Les trois éléments

| Eau | D'où elle vient | Que faire |
|---|---|---|
| Eaux noires | Toilettes | Toilettes sèches (sans eau) ou fosse et épuration |
| Eaux grises | Douche, lavabo, lave-linge | Arroser arbres et arbustes, ou traiter avec le reste |
| Eaux de cuisine | Évier | Graisses et restes : mieux vaut les traiter avec les eaux noires |

- **Séparer simplifie tout :** avec des toilettes sèches, l'eau la plus polluée **n'est même pas produite**, et ce qui reste (les eaux grises) se réutilise bien plus facilement.

## 2. Toilettes sèches à compost

- **Séparer l'urine** aide le plus : le tas reste **sec et sans odeur**. Beaucoup de modèles la séparent dans la cuvette.
- **Matière de couverture :** après chaque usage, couvre avec de la sciure fine, de la fibre de coco ou équivalent. **Si ça sent, ajoute-en.** Les copeaux grossiers couvrent mal.
- **Ventilation :** un petit ventilateur ou un tuyau d'aération vers le toit évite les odeurs.
- **L'urine :** diluée (1 volume pour 10 d'eau), c'est un bon engrais pour les plantes qui ne se mangent pas crues ; sinon, vers une zone d'infiltration.

- **Les mouches :** c'est la plainte la plus fréquente des propriétaires, surtout avec la chaleur de l'été. Elles viennent presque toujours d'un **excès d'humidité** ou de matières **mal couvertes** : couvre avec une matière fine (les gros copeaux ou les feuilles entières laissent des trous), sépare l'urine et pose une moustiquaire sur la sortie d'aération. Un piège collant à proximité aide à casser le cycle.
- **Le séparateur d'urine** s'encrasse peu à peu avec les dépôts de l'urine : un peu de vinaigre ou d'acide citrique de temps en temps le garde propre.

## 3. C'est le temps qui assainit

- Les pathogènes meurent avec le **temps**, la **chaleur**, la **sécheresse** et un **pH élevé**.
- **Repère des organismes d'assainissement :** à des températures allant jusqu'à environ **20 °C**, un stockage total de **1,5 à 2 ans** élimine la plupart des bactéries et réduit fortement virus et parasites. En climat plus chaud, environ **1 an**.
- **Deux compartiments ou deux bacs :** l'un se remplit pendant que l'autre repose.
- **Destination du compost :** arbres fruitiers, haies et plantes ornementales. **Pas pour les légumes mangés crus.**
- **Les propriétaires expérimentés** insistent sur la patience : l'erreur la plus courante est de vider trop tôt.

## 4. Les eaux grises pour arroser

- **Du lave-linge au jardin :** le système le plus simple utilise la **pompe du lave-linge** pour envoyer l'eau, par un tuyau ramifié, dans des **cuvettes paillées** au pied des arbres et arbustes.
- **Dimensionne les cuvettes selon le sol :** en sol sableux, l'eau s'infiltre vite ; en sol argileux, il faut plus de surface.
- **Lessives :** choisis-les **sans sel (sodium) ni bore** ; les sols les accumulent et les plantes en souffrent.
- **Règles de base :**
  - arroser **sous le paillage**, jamais par aspersion ;
  - **ne pas stocker** plus d'une journée : elle fermente et sent ;
  - ne pas l'utiliser sur des légumes mangés crus ;
  - poser une **vanne trois voies** pour l'envoyer à l'égout lors du lavage de couches ou avec de l'eau de Javel.

## 5. Fosse septique

Avec des toilettes à chasse et sans tout-à-l'égout, on installe en général une fosse suivie d'un épandage ou d'un filtre.

- **Contrôle-la tous les 1–3 ans** et **vidange-la tous les 3–5 ans**, ou quand les boues occupent environ **2/3** de la fosse.
- **Dans les toilettes, seulement du papier toilette.** Lingettes, huile, restes et produits chimiques agressifs tuent les bactéries qui font le travail et colmatent l'épandage.
- **Ne te gare pas et ne construis pas** sur la zone d'épandage, et ne plante pas d'arbres aux racines envahissantes à proximité.
- **Étale les lessives** sur la semaine : plusieurs à la suite saturent le système.

## 6. Filtre planté (zone humide artificielle)

- **Ce que c'est :** un lit de gravier ou de sable planté (souvent de roseaux) qui épure l'eau sortant de la fosse.
- **Taille indicative :** environ **4 m² par personne** pour les filtres à écoulement vertical, selon l'expérience européenne.
- **Fonctionne bien** pour les maisons isolées et demande peu d'entretien, mais se conçoit selon le sol et le climat : mieux vaut le faire calculer par quelqu'un d'expérimenté.

## 7. Protège ton eau

- **Garde une distance** entre toute zone d'infiltration et ton puits : un puits pollué ne se répare pas avec un filtre bon marché.
- **Si tu as un puits,** fais analyser l'eau chaque année : voir le guide [eau de puits](/fr/guides/eau-de-puits-analyse-traitement).

## 8. Erreurs les plus courantes

- **Trop peu de matière de couverture** dans les toilettes sèches, puis se plaindre de l'odeur.
- **Vider le compost trop tôt** ou l'utiliser sur la salade.
- **Stocker les eaux grises** plusieurs jours dans une cuve.
- **Jeter lingettes et huile** dans la fosse.
- **Ne jamais vidanger la fosse** jusqu'au colmatage de l'épandage.

Pour l'eau qui entre dans la maison, consulte les guides sur la [récupération d'eau de pluie](/fr/guides/recuperer-eau-de-pluie-combien) et l'[eau potable sans électricité](/fr/guides/eau-potable-sans-electricite). Pour les autres déchets organiques, celui sur le [compost et lombricompost](/fr/guides/compost-et-lombricompost).`,
};

export const SAFEWATER_FR: Body = {
  slug: "eau-potable-sans-electricite",
  title: "De l'eau sûre sans électricité : filtrer, désinfecter et stocker",
  seoTitle: "Eau potable sans électricité : filtre, ébullition, stockage | Selfree",
  meta: "Comment avoir de l'eau potable sans courant : combien en stocker, la faire bouillir, la désinfecter à l'eau de Javel, ce qu'élimine un filtre par gravité, les UV, la pompe manuelle et l'analyse de l'eau.",
  excerpt: "Si le courant saute, le robinet ou la pompe du puits peuvent s'arrêter. Combien d'eau garder, comment la rendre sûre avec ou sans filtre et ce qu'élimine chaque méthode.",
  content: `L'eau est la première chose qui manque en cas d'urgence. Si le réseau tombe en panne, ou si ton puits dépend d'une **pompe électrique**, une coupure te laisse sans eau. Ce guide explique comment stocker de l'eau, comment la **rendre potable sans électricité** et ce qu'élimine chaque méthode, d'après les autorités de santé publique et l'expérience des utilisateurs. Il complète le guide [eau de puits](/fr/guides/eau-de-puits-analyse-traitement), qui traite de l'analyse et du traitement permanent.

## 1. Combien d'eau stocker

- **Repère des organismes de protection civile :** au moins **4 litres par personne et par jour**, pour boire, cuisiner et une hygiène minimale.
- **Combien de jours :** au minimum quelques jours ; beaucoup d'organismes recommandent **deux semaines**. Ajoute les animaux : une poule boit environ 0,25 l par jour ; un chien, selon sa taille, 0,5 à 2 l.
- **Comment la stocker :** dans des bidons **alimentaires**, bien fermés, au frais et à l'obscurité, loin des carburants et produits chimiques.
- **Renouvelle-la :** l'eau en bouteille selon sa date ; celle que tu mets en bidon toi-même **une ou deux fois par an**.
- **Réserves que tu as déjà :** le chauffe-eau et la cuve de pluie. L'eau du chauffe-eau est potable si elle l'était à l'entrée ; l'eau de pluie doit être traitée.

## 2. Faire bouillir : le plus fiable

- **Fais bouillir l'eau 1 minute** à gros bouillons. Au-dessus d'environ **2 000 m d'altitude**, 3 minutes.
- **Tue bactéries, virus et parasites.** N'élimine ni produits chimiques, ni métaux, ni nitrates.
- **Si elle est trouble,** laisse-la décanter et filtre-la d'abord à travers un linge propre.
- **Il faut du combustible :** une [cuisinière à bois ou un four solaire](/fr/guides/cuisiner-sans-reseau-cuisiniere-a-bois-four-solaire) permettent de faire bouillir sans réseau.

## 3. L'eau de Javel : l'alternative sans feu

- **Eau de Javel ordinaire, non parfumée**, sans détergent, adaptée à la désinfection de l'eau (l'étiquette l'indique).
- **Dose indicative** pour une Javel à environ 5–6 % de chlore : environ **2 gouttes par litre**. Si l'eau est **trouble ou très froide, double la dose**.
- **Attends au moins 30 minutes.** Une légère odeur de chlore doit rester ; sinon, répète la dose et attends encore 15 minutes.
- **Vérifie toujours la concentration** de ta Javel : plus forte, il faut moins de gouttes.
- **Inefficace** contre certains parasites résistants (comme *Cryptosporidium*) et contre les produits chimiques.

## 4. Filtre par gravité

Il fonctionne sans courant : l'eau passe par son propre poids d'un réservoir supérieur à un réservoir inférieur à travers des bougies filtrantes.

| Type de filtre | Ce qu'il retient | Ce qu'il ne retient pas |
|---|---|---|
| Céramique | Bactéries et parasites (kystes) | Pas une barrière fiable contre les virus |
| Charbon actif | Chlore, goûts, odeurs et certains produits chimiques | Aucune protection contre bactéries et parasites |
| Céramique + charbon | Les deux | Virus : selon le modèle et sa certification |

- **Cherche une certification indépendante** qui précise exactement ce qui est réduit (bactéries, kystes, virus) et selon quel test. Les chiffres publicitaires ne suffisent pas.
- **Si l'eau peut contenir des virus** (eaux de surface, ruissellement, proximité de fosses), **filtre puis fais bouillir ou désinfecte**.
- **Entretien :** brosse doucement la céramique quand le débit baisse ; change le charbon selon le fabricant, souvent tous les **6 mois** ou après un certain volume.

## 5. Lumière ultraviolette

- **Ce qu'elle fait :** inactive bactéries, virus et parasites sans rien ajouter à l'eau.
- **Ce qu'il faut :** une **eau claire** (filtrée avant) et **un peu d'électricité** : un appareil UV domestique fonctionne sur une [station portable](/fr/guides/energie-de-secours-coupure-de-courant) ; ceux de poche, sur piles.
- **N'élimine pas** les produits chimiques ni la turbidité.

## 6. Pompe manuelle de puits

- **De l'eau sans courant :** une pompe à main sur le puits, à côté de l'électrique ou sur un second tube, te permet de tirer de l'eau à chaque coupure.
- **Profondeur :** les pompes à balancier simples aspirent jusqu'à environ **7 m** ; au-delà, il faut des pompes à cylindre immergé.
- **Amorce-la et utilise-la de temps en temps :** les utilisateurs racontent qu'une pompe inutilisée pendant des années se bloque justement quand on en a besoin.

## 7. Analyse ton eau

- **Kit d'analyse :** un moyen bon marché de savoir si ton eau contient des bactéries, des nitrates ou un pH anormal. Pour les bactéries et les métaux, un laboratoire est plus fiable.
- **Analyse après** une inondation, des travaux près du puits, ou un changement d'odeur, de couleur ou de goût.

## 8. Erreurs les plus courantes

- **Stocker l'eau dans des récipients non alimentaires** ou ayant contenu d'autres produits.
- **Compter sur un filtre à charbon** pour éliminer les bactéries.
- **Utiliser une Javel parfumée** ou sans vérifier sa concentration.
- **Ne pas pouvoir tirer l'eau du puits** pendant une coupure.
- **Oublier de renouveler** les réserves.

Pour capter ta propre eau, consulte le guide sur la [récupération d'eau de pluie](/fr/guides/recuperer-eau-de-pluie-combien), et pour avoir du courant pendant la coupure, celui sur l'[énergie de secours](/fr/guides/energie-de-secours-coupure-de-courant).`,
};
