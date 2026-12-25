/** Guías de energía: respaldo en cortes de luz, viento y microturbina, agua caliente solar (ES, EN). */
import type { Body } from "../articles";

export const BACKUP_ES: Body = {
  slug: "energia-de-respaldo-para-cortes-de-luz",
  title: "Energía de respaldo para cortes de luz: estación portátil, panel plegable y generador",
  seoTitle: "Energía de respaldo para cortes de luz: cómo calcularla | Selfree",
  meta: "Cómo calcular cuánta energía necesitas en un corte de luz, cuánto aguanta una estación portátil con la nevera, cuándo compensa un generador y cómo usarlo sin riesgo de monóxido.",
  excerpt: "Una estación portátil con un panel plegable mantiene la nevera, la luz y el móvil durante un corte. Cómo calcular la capacidad, qué conectar primero y cuándo hace falta un generador.",
  content: `Un corte de luz de unas horas es una molestia; uno de varios días puede costarte la comida del congelador, el agua del pozo y la calefacción. No hace falta una instalación solar completa para estar cubierto: una **estación de energía portátil**, un **panel solar plegable** y, si acaso, un **generador** bien usado bastan para lo esencial. Esta guía junta lo que recomiendan los organismos de seguridad y lo que cuentan los usuarios que ya han pasado por cortes largos.

## 1. Decide qué es esencial

Antes de comprar nada, haz una lista corta. Lo habitual, por orden de importancia:

| Aparato | Consumo típico | Por qué |
|---|---|---|
| Nevera o congelador | 1–2 kWh al día (mira la etiqueta) | Es lo que más dinero cuesta perder |
| Luz LED | 5–10 W por punto | Seguridad por la noche |
| Móvil, radio y router | 10–30 W | Información y avisos |
| Bomba del pozo | 500–1.500 W al arrancar | Sin ella no hay agua |
| Caldera o estufa de pellet (solo la electrónica) | 50–150 W | Calefacción en invierno |

- **Mira la etiqueta de cada aparato** o mídelo con un enchufe medidor una semana: las cifras de la tabla son orientativas.
- **Deja fuera** lo que calienta con resistencia (horno, termo, secador, placa de inducción): agota cualquier batería portátil en poco tiempo.

## 2. Cuánto aguanta una estación portátil

La cuenta es sencilla: **horas ≈ capacidad útil (Wh) ÷ consumo medio (W)**.

- **La capacidad útil es menor que la nominal:** el inversor pierde energía al convertir a corriente de casa. Cuenta con un **80–85 %** de lo que pone la caja.
- **Añade un margen del 20–30 %** para el frío, el envejecimiento de la batería y los picos de arranque.
- **Ejemplo:** una estación de 1.024 Wh mueve una nevera normal unas **7 horas** seguidas. Como la nevera no está siempre funcionando, en la práctica cubre bastante más si abres la puerta poco.
- **Potencia de salida:** fíjate también en los **vatios** que entrega. Un compresor de nevera o una bomba arrancan con un pico de 2 a 3 veces su consumo normal.
- **Pruébala antes de necesitarla:** los usuarios recomiendan hacer un simulacro de una noche con la nevera conectada para saber de verdad cuánto dura.

- **Mantenla lista:** guárdala con un **50–80 %** de carga y revísala cada pocos meses; pierde unos puntos al mes aunque no la uses. Si quieres que la nevera siga funcionando sola cuando se va la luz, comprueba que el modelo tiene **función SAI (UPS)** con un tiempo de conmutación indicado: cargar mientras alimenta aparatos («carga pasante») no es lo mismo.

## 3. Recargar con el sol

- Un **panel plegable de 200 W** da, en un día despejado, del orden de **600–1.000 Wh**; con nubes, bastante menos.
- **Orienta el panel al sol** y muévelo 2–3 veces al día: un panel plano en el suelo produce mucho menos.
- **Comprueba la entrada solar** de la estación (voltaje y vatios máximos) antes de comprar el panel: si el panel supera el límite, no carga más rápido.
- Con nevera, luz y móviles, un panel de 200 W y una estación de 1–2 kWh pueden **mantener lo esencial durante días** si hace sol.

## 4. La comida durante el corte

Los organismos de seguridad alimentaria dan estas referencias:

- **Nevera cerrada:** mantiene el frío unas **4 horas**.
- **Congelador lleno y cerrado:** unas **48 horas**; **medio lleno**, unas **24 horas**.
- **Temperaturas seguras:** nevera a **4 °C o menos** y congelador a **−18 °C o menos**. Un termómetro barato en cada uno te saca de dudas.
- **Recongelar:** puedes volver a congelar lo que **todavía tenga cristales de hielo** o esté a 4 °C o menos.
- **Ante la duda, tíralo:** nunca pruebes un alimento para saber si se ha estropeado.

## 5. Cuándo hace falta un generador

- **Para cortes largos sin sol** o para aparatos potentes (bomba del pozo, herramientas).
- **Inverter** si vas a conectar electrónica: da una corriente más limpia y gasta menos a media carga.
- **Combinarlo con la estación:** muchos usuarios encienden el generador 1–2 horas al día para recargar la estación y lo apagan el resto. Gasta menos combustible y hace menos ruido.
- **Combustible:** guárdalo en bidones homologados, lejos de la casa, y rótalo; la gasolina envejece en pocos meses si no lleva estabilizador.

## 6. Monóxido de carbono: la regla que no se negocia

- **Nunca uses un generador dentro de casa,** ni en el garaje, el sótano, un trastero o un cobertizo, **aunque abras puertas y ventanas.**
- **Ponlo al menos a 6 metros** de puertas, ventanas y tomas de aire, con el escape hacia fuera.
- **Instala detectores de monóxido** en casa: mira la guía de [seguridad en una casa autosuficiente](/es/guias/seguridad-en-una-casa-autosuficiente).
- **La estación portátil no emite gases:** se puede usar dentro, y es lo que la hace tan práctica.

## 7. Un plan sencillo, por niveles

| Nivel | Qué cubre | Equipo |
|---|---|---|
| Básico | Luz, móvil y radio durante días | Linternas, pilas, power bank y una [radio de manivela](/es/guias/seguridad-en-una-casa-autosuficiente) |
| Intermedio | Además, la nevera | Estación de 1–2 kWh y panel plegable de 200 W |
| Completo | Además, bomba y calefacción | Estación grande o generador inverter, con su conexión hecha por un electricista |

## 8. Errores más comunes

- **Comprar por la capacidad de la caja** sin restar las pérdidas ni comprobar la potencia de arranque.
- **Guardar la estación descargada** durante meses: la batería se degrada. Cárgala cada 3–6 meses.
- **Usar el generador en el garaje** «solo un rato».
- **Conectar el generador a la instalación de casa** con un cable improvisado: puede electrocutar a quien trabaje en la línea. Hace falta un conmutador instalado por un profesional.
- **No probar nada hasta el día del corte.**

Si quieres pasar de respaldo a producir tu propia energía todo el año, sigue con la guía para [dimensionar una instalación solar](/es/guias/como-dimensionar-instalacion-solar).`,
};

export const BACKUP_EN: Body = {
  slug: "backup-power-for-outages",
  title: "Backup power for outages: power station, folding panel and generator",
  seoTitle: "Backup power for outages: how to size it | Selfree",
  meta: "How to work out how much energy you need in a power cut, how long a portable power station runs a fridge, when a generator makes sense and how to use it without carbon monoxide risk.",
  excerpt: "A portable power station and a folding solar panel keep the fridge, lights and phone going during an outage. How to size it, what to plug in first and when you need a generator.",
  content: `A power cut of a few hours is a nuisance; one that lasts days can cost you the food in the freezer, water from the well and your heating. You don't need a full solar system to be covered: a **portable power station**, a **folding solar panel** and, if needed, a **generator** used correctly are enough for the essentials. This guide brings together safety agencies' advice and what owners who have been through long outages report.

## 1. Decide what is essential

Before buying anything, make a short list. The usual order of priority:

| Appliance | Typical use | Why |
|---|---|---|
| Fridge or freezer | 1–2 kWh a day (check the label) | The most expensive thing to lose |
| LED lights | 5–10 W each | Safety at night |
| Phone, radio and router | 10–30 W | Information and alerts |
| Well pump | 500–1,500 W at start-up | No pump, no water |
| Boiler or pellet stove (electronics only) | 50–150 W | Heat in winter |

- **Check each appliance's label** or measure it with a plug-in meter for a week: the figures above are rough.
- **Leave out** anything that heats with an element (oven, water heater, hair dryer, induction hob): it drains any portable battery fast.

## 2. How long a power station lasts

The sum is simple: **hours ≈ usable capacity (Wh) ÷ average draw (W)**.

- **Usable capacity is less than rated:** the inverter loses energy converting to household current. Count on **80–85%** of the figure on the box.
- **Add a 20–30% margin** for cold, battery ageing and start-up surges.
- **Example:** a 1,024 Wh unit runs a standard fridge for about **7 hours** continuously. Because the fridge cycles on and off, in practice it covers quite a bit more if you keep the door shut.
- **Output power:** check the **watts** it can deliver too. A fridge compressor or a pump starts with a surge of 2–3 times its running draw.
- **Test it before you need it:** owners recommend a one-night trial with the fridge plugged in to learn how long it really lasts.

- **Keep it ready:** store it at **50–80 %** charge and check it every few months; it loses a few percent a month even when unused. If you want the fridge to keep running on its own when the power goes, check that the model has a **UPS function** with a stated switchover time: charging while powering devices (pass-through) is not the same thing.

## 3. Recharging from the sun

- A **200 W folding panel** gives roughly **600–1,000 Wh** on a clear day; much less when it's cloudy.
- **Point the panel at the sun** and move it 2–3 times a day: a panel lying flat produces far less.
- **Check the station's solar input** (maximum voltage and watts) before buying a panel: going over the limit won't charge it any faster.
- With a fridge, lights and phones, a 200 W panel and a 1–2 kWh station can **keep the essentials running for days** in sunny weather.

## 4. Food during the outage

Food safety agencies give these benchmarks:

- **Closed fridge:** stays cold for about **4 hours**.
- **Full, closed freezer:** about **48 hours**; **half full**, about **24 hours**.
- **Safe temperatures:** fridge at **40 °F (4 °C) or below**, freezer at **0 °F (−18 °C) or below**. A cheap thermometer in each settles any doubt.
- **Refreezing:** you can refreeze food that **still has ice crystals** or is at 40 °F (4 °C) or below.
- **When in doubt, throw it out:** never taste food to check whether it has gone off.

## 5. When you need a generator

- **For long outages without sun** or for heavy loads (well pump, tools).
- **Choose an inverter model** if you'll plug in electronics: cleaner power and lower fuel use at part load.
- **Pair it with the station:** many owners run the generator 1–2 hours a day to recharge the station and switch it off the rest of the time. Less fuel, less noise.
- **Fuel:** store it in approved cans, away from the house, and rotate it; petrol goes stale within months without stabiliser.

## 6. Carbon monoxide: the non-negotiable rule

- **Never run a generator indoors,** or in a garage, basement, crawlspace or shed, **even with doors and windows open.**
- **Keep it at least 20 ft (6 m)** from doors, windows and vents, with the exhaust pointing away.
- **Fit carbon monoxide alarms** at home: see the guide to [home safety in a self-sufficient house](/en/guides/home-safety-self-sufficient-house).
- **A power station gives off no fumes:** it can be used indoors, which is what makes it so practical.

## 7. A simple plan in tiers

| Tier | What it covers | Kit |
|---|---|---|
| Basic | Lights, phone and radio for days | Torches, batteries, power bank and a [crank radio](/en/guides/home-safety-self-sufficient-house) |
| Intermediate | Plus the fridge | 1–2 kWh station and 200 W folding panel |
| Full | Plus pump and heating | Large station or inverter generator, connected by an electrician |

## 8. Most common mistakes

- **Buying on the box capacity** without allowing for losses or checking surge power.
- **Storing the station flat** for months: the battery degrades. Top it up every 3–6 months.
- **Running the generator in the garage** "just for a bit".
- **Back-feeding the house wiring** with a home-made cable: it can electrocute line workers. You need a transfer switch fitted by a professional.
- **Testing nothing until the day of the outage.**

If you want to move from backup to producing your own power all year, continue with the guide on [how to size a home solar system](/en/guides/how-to-size-a-home-solar-system).`,
};

export const WIND_ES: Body = {
  slug: "aerogenerador-y-microturbina-cuando-compensan",
  title: "Aerogenerador y microturbina: cuándo compensan el viento y el agua",
  seoTitle: "Aerogenerador doméstico y microturbina: cuándo compensan | Selfree",
  meta: "Cuándo compensa un aerogenerador doméstico o una microturbina hidroeléctrica: altura de la torre, medir el viento, salto y caudal, cómo calcular la potencia y los errores más comunes.",
  excerpt: "En el sitio adecuado, el viento y un arroyo producen energía día y noche. En el equivocado, casi nada. Cómo saber si tu terreno sirve antes de gastar dinero.",
  content: `El sol es la fuente más fácil para casi todo el mundo, pero no la única. Un **aerogenerador** en un terreno con buen viento, o una **microturbina** en un arroyo con desnivel, producen **también de noche y en invierno**, justo cuando la solar flojea. La pega es que dependen muchísimo del sitio: en uno bueno son la mejor inversión; en uno malo, un adorno caro. Esta guía junta lo que dicen los servicios de extensión y los organismos de energía, y la experiencia de los propietarios.

## 1. Primero, el orden correcto

- **Ahorra antes de producir:** cada kWh que no gastas es más barato que cualquier aerogenerador.
- **La solar suele ir primero:** es más barata por kWh y casi no tiene partes móviles.
- **Viento o agua, como complemento:** tienen sentido cuando tu sitio tiene un recurso claro y quieres cubrir el invierno o la noche.

## 2. Aerogenerador: el viento manda

- **La potencia crece con el cubo de la velocidad del viento:** si el viento sopla el doble de fuerte, hay **ocho veces** más energía. Por eso unos pocos metros de altura cambian todo.
- **Mide antes de comprar:** lo ideal es medir el viento **un año a la altura del rotor**. Los mapas de viento y las estaciones meteorológicas cercanas sirven como primera idea, pero no sustituyen la medida en tu sitio.
- **Rendimiento real:** los aerogeneradores pequeños producen de media entre un **9 % y un 22 %** de su potencia nominal a lo largo del año. Un aparato de 1 kW no da 1 kW: da, de media, entre 90 y 220 W.

## 3. La torre es más importante que el aerogenerador

Los servicios de extensión y los instaladores con más experiencia insisten en lo mismo:

- **Regla de los 9 metros:** la parte más baja de las palas debe quedar **al menos 9 m por encima** de cualquier obstáculo (árboles, casas) en un radio de **90 a 150 m**.
- **Torres típicas de 14 a 36 m:** por debajo de unos **14 m**, el rendimiento suele quedar muy mermado.
- **Los obstáculos crean turbulencia:** una casa de 9 m de alto la genera hasta unos **18 m de altura** y unos **180 m** por detrás.
- **En el tejado, no:** los estudios con aparatos montados en edificios encontraron rendimientos muy bajos, además de vibraciones y ruido en la casa.
- **Mantenimiento:** la torre debe poder **abatirse** o tener acceso seguro para revisar el aparato una o dos veces al año.

## 4. Microturbina: salto y caudal

En un arroyo que corre todo el año, una microturbina puede ser la fuente más regular de todas.

- **Dos datos deciden todo:** el **salto** (desnivel entre la toma y la turbina, en metros) y el **caudal** (litros por segundo).
- **Cálculo rápido:** **potencia (W) ≈ 9,81 × caudal (l/s) × salto neto (m) × 0,5–0,7**. El último número es el rendimiento del conjunto.
- **Ejemplo:** 5 l/s con 20 m de salto neto dan unos **500–700 W**, día y noche. Son **12–17 kWh al día**, más de lo que consume una casa eficiente.
- **Salto neto:** es el salto real menos lo que se pierde por rozamiento en la tubería. Una tubería demasiado estrecha se come buena parte de la energía.
- **Con menos de unos 0,6 m de salto**, el proyecto es probablemente inviable.
- **Mide el caudal en la época más seca:** lo que importa es lo que baja en verano, no en primavera. Deja siempre agua suficiente en el cauce para la vida del arroyo.

## 5. Cómo medir tu recurso, paso a paso

| Recurso | Cómo medirlo | Cuánto tiempo |
|---|---|---|
| Viento | Anemómetro con registrador en un mástil, a la altura prevista del rotor | Ideal 1 año; mínimo unos meses del invierno |
| Caudal | Método del cubo: desvía el agua a un recipiente y cronometra cuánto tarda en llenarse | Varias veces, sobre todo en la época seca |
| Salto | Manguera con agua o nivel, por tramos, desde la toma hasta la turbina | Una vez, con cuidado |

## 6. Cómo encaja con tu instalación

- **Mismo banco de baterías:** viento y agua se suelen conectar a las baterías de la instalación solar, cada uno con su **regulador**.
- **Carga de desvío:** los aerogeneradores y las microturbinas **no pueden quedarse sin carga** cuando las baterías están llenas; necesitan una resistencia que se lleve el sobrante (por ejemplo, calentando agua).
- **Mide lo que produces:** un **monitor de energía** te dice si el aparato rinde lo que esperabas.

## 7. Errores más comunes

- **Poner el aerogenerador en el tejado** o en una torre corta entre árboles.
- **Comprar por la potencia nominal** sin saber cuánto viento hay de verdad.
- **Medir el caudal en primavera** y descubrir en agosto que el arroyo casi se seca.
- **Usar una tubería demasiado estrecha** en la microturbina.
- **Olvidar la carga de desvío.**

Para el resto de tu energía, mira la guía para [dimensionar una instalación solar](/es/guias/como-dimensionar-instalacion-solar) y la de [energía de respaldo para cortes de luz](/es/guias/energia-de-respaldo-para-cortes-de-luz).`,
};

export const WIND_EN: Body = {
  slug: "small-wind-and-micro-hydro-when-they-pay-off",
  title: "Small wind and micro-hydro: when wind and water pay off",
  seoTitle: "Home wind turbine and micro-hydro: when they pay off | Selfree",
  meta: "When a home wind turbine or micro-hydro system makes sense: tower height, measuring wind, head and flow, how to estimate output and the most common mistakes.",
  excerpt: "On the right site, wind and a stream produce power day and night. On the wrong one, almost nothing. How to tell whether your land is suitable before spending money.",
  content: `Solar is the easiest source for almost everyone, but not the only one. A **wind turbine** on a windy site, or a **micro-hydro turbine** on a stream with some drop, produce power **at night and in winter too**, exactly when solar falls short. The catch is that they depend enormously on the site: on a good one they're the best investment; on a bad one, an expensive ornament. This guide combines advice from extension services and energy agencies with owners' experience.

## 1. First, the right order

- **Save before you produce:** every kWh you don't use is cheaper than any turbine.
- **Solar usually comes first:** cheaper per kWh and almost no moving parts.
- **Wind or water as a complement:** worthwhile when your site has a clear resource and you want to cover winter or night-time.

## 2. Wind turbines: the wind rules

- **Power rises with the cube of wind speed:** if the wind blows twice as hard, there is **eight times** more energy. That is why a few metres of height change everything.
- **Measure before you buy:** ideally measure the wind **for a year at hub height**. Wind maps and nearby weather stations are a first guide, but they don't replace measurements on your site.
- **Real output:** small turbines produce on average **9–22%** of their rated power over a year. A 1 kW machine doesn't give 1 kW: it averages 90–220 W.

## 3. The tower matters more than the turbine

Extension services and the most experienced installers say the same thing:

- **The 30-foot rule:** the bottom of the blades should be **at least 30 ft (9 m) above** any obstacle (trees, buildings) within **300–500 ft (90–150 m)**.
- **Typical towers are 45–120 ft (14–36 m):** below about **45 ft**, output is usually badly compromised.
- **Obstacles create turbulence:** a 30 ft house creates it up to about **60 ft high** and **600 ft** downwind.
- **Not on the roof:** studies of building-mounted turbines found very poor yields, plus vibration and noise in the house.
- **Maintenance:** the tower should **tilt down** or offer safe access to service the turbine once or twice a year.

## 4. Micro-hydro: head and flow

On a stream that runs all year, a micro-hydro turbine can be the steadiest source of all.

- **Two figures decide everything:** **head** (the drop between intake and turbine) and **flow** (how much water passes).
- **Quick estimate (metric):** **power (W) ≈ 9.81 × flow (L/s) × net head (m) × 0.5–0.7**. The last number is the overall efficiency.
- **Quick estimate (US units):** **watts ≈ net head (ft) × flow (gpm) ÷ 10**, assuming about 53% efficiency.
- **Example:** 5 L/s with 20 m (65 ft) of net head gives about **500–700 W**, day and night. That's **12–17 kWh a day**, more than an efficient home uses.
- **Net head:** the real drop minus friction losses in the pipe. A pipe that's too narrow eats much of the energy.
- **With under about 2 ft (0.6 m) of head**, a project is probably not feasible.
- **Measure flow in the driest season:** what matters is the summer flow, not spring's. Always leave enough water in the stream for its wildlife.

## 5. How to measure your resource, step by step

| Resource | How to measure | How long |
|---|---|---|
| Wind | Logging anemometer on a mast, at the planned hub height | Ideally 1 year; at least the winter months |
| Flow | Bucket method: divert the water into a container and time how long it takes to fill | Several times, especially in the dry season |
| Head | A water-filled hose or a level, section by section, from intake to turbine | Once, carefully |

## 6. How it fits your system

- **Same battery bank:** wind and hydro usually feed the solar system's batteries, each through its own **charge controller**.
- **Diversion load:** wind and hydro turbines **must never run without a load** when the batteries are full; they need a dump load to take the surplus (heating water, for instance).
- **Measure what you produce:** an **energy monitor** tells you whether the machine delivers what you expected.

## 7. Most common mistakes

- **Mounting the turbine on the roof** or on a short tower among trees.
- **Buying on rated power** without knowing how much wind there really is.
- **Measuring flow in spring** and finding in August that the stream nearly dries up.
- **Using a pipe that's too narrow** for the micro-hydro.
- **Forgetting the diversion load.**

For the rest of your energy, see the guide on [how to size a home solar system](/en/guides/how-to-size-a-home-solar-system) and the one on [backup power for outages](/en/guides/backup-power-for-outages).`,
};

export const SOLARHW_ES: Body = {
  slug: "agua-caliente-solar-termica-o-fotovoltaica",
  title: "Agua caliente con el sol: solar térmica o fotovoltaica con termo",
  seoTitle: "Agua caliente solar: térmica o fotovoltaica, cuál elegir | Selfree",
  meta: "Cómo calentar el agua con el sol: solar térmica de placa plana o tubos de vacío, o fotovoltaica con termo eléctrico. Heladas, sobrecalentamiento, mantenimiento y errores comunes.",
  excerpt: "El agua caliente es uno de los mayores gastos de energía de una casa. Las dos formas de calentarla con el sol, cuál encaja con tu clima y cómo evitar heladas y sobrecalentamientos.",
  content: `Después de la calefacción, el **agua caliente** suele ser el mayor gasto de energía de una casa. Calentarla con el sol es de las inversiones que antes se pagan. Hay dos caminos: la **solar térmica**, que calienta el agua directamente con captadores, y la **fotovoltaica con termo eléctrico**, que usa paneles solares normales. Esta guía junta lo que recomiendan los organismos de energía, los laboratorios que certifican estos equipos y los propietarios.

## 1. Las dos opciones

| | Solar térmica | Fotovoltaica + termo |
|---|---|---|
| Cómo funciona | Captadores que calientan un líquido y este, el agua del depósito | Paneles que dan electricidad a la resistencia del termo |
| Rendimiento por m² de tejado | Alto: aprovecha más energía del sol | Menor por m², pero los paneles cada vez son más baratos |
| Mantenimiento | Líquido anticongelante, bomba, purgas | Casi ninguno |
| Riesgos | Heladas y sobrecalentamiento | Pocos |
| El excedente | Hay que disiparlo | Puede servir para otros aparatos o las baterías |

- **Solar térmica:** interesante si gastas mucha agua caliente (familia grande, animales, lavados) y tienes poco tejado.
- **Fotovoltaica con termo:** cada vez más elegida por su sencillez, sobre todo si ya tienes o vas a poner paneles. Un regulador que desvía el excedente al termo aprovecha la energía que sobraría.

## 2. Tipos de captadores térmicos

- **Placa plana:** la más habitual, robusta y más barata.
- **Tubos de vacío:** los más eficientes, funcionan mejor con nubes y con mucho frío (hasta unos −40 °C), pero pueden costar **el doble por m²** que la placa plana.
- **Captador con depósito integrado:** sencillo y barato, pero **solo para climas de heladas suaves**.

## 3. Heladas: elige el sistema según tu clima

- **Climas con heladas fuertes:** usa un **circuito cerrado con anticongelante** (glicol). Protege mientras se mantenga la **concentración** correcta: revísala.
- **Climas suaves:** los sistemas sencillos o de circuito abierto pueden servir, pero una sola noche de helada fuerte puede romper un captador.
- **Sistemas de vaciado («drainback»):** el agua vuelve al depósito cuando la bomba para, así que no queda nada que se congele.

## 4. Sobrecalentamiento: el problema del verano

Es el fallo del que más hablan los técnicos y los propietarios:

- **Qué pasa:** en verano, con el depósito ya caliente y poco consumo, el captador se queda sin enfriar y el líquido hierve (**estancamiento**).
- **Consecuencias:** el glicol se **degrada** y se vuelve ácido, y el circuito pierde líquido. Muchos propietarios cuentan pérdidas de anticongelante tras un fallo de la bomba o un corte de luz en pleno verano.
- **Soluciones:** **vaso de expansión** bien dimensionado, un **disipador** de calor, **refrigeración nocturna** (la bomba funciona de noche para enfriar el depósito) o tapar parte de los captadores en las vacaciones.
- **Revisa el pH del glicol** periódicamente: si baja, toca cambiarlo.
- **No sobredimensiones:** más captadores no es mejor si en verano te sobra calor. Dimensiona para que el verano cubra casi el 100 % sin pasarte.

## 5. Antes de decidir, mide

- **Cuánta agua caliente gastas:** un **monitor de energía** en el termo te dice cuántos kWh al día se van en agua caliente.
- **Orientación:** al sur en el hemisferio norte (al norte en el sur), con una inclinación cercana a la latitud o algo más empinada si quieres más en invierno.
- **Sombras:** un captador a la sombra en invierno rinde muy poco.

## 6. Mantenimiento básico

- **Una vez al año:** presión del circuito, estado del glicol, ánodo del depósito y funcionamiento de la bomba y el controlador.
- **Purga el aire** si oyes burbujas en el circuito.
- **Legionela:** mantén el depósito por encima de unos **60 °C** de vez en cuando (muchos controladores lo hacen solos) y evita zonas de agua estancada templada.

## 7. Errores más comunes

- **Sistema sin protección antihielo** en un clima con heladas.
- **Demasiados captadores** y sin forma de disipar el calor en verano.
- **No revisar nunca el glicol.**
- **Captadores con sombra en invierno.**
- **Elegir térmica por inercia** cuando unos paneles fotovoltaicos con termo serían más sencillos para tu caso.

Para dimensionar los paneles, mira la guía para [dimensionar una instalación solar](/es/guias/como-dimensionar-instalacion-solar). Si calientas la casa con leña, la de [calefacción con biomasa](/es/guias/calefaccion-con-biomasa-lena-pellet-astilla) explica cómo combinarla con el agua caliente.`,
};

export const SOLARHW_EN: Body = {
  slug: "solar-hot-water-thermal-or-pv",
  title: "Hot water from the sun: solar thermal or PV with a water heater",
  seoTitle: "Solar hot water: thermal or PV, which to choose | Selfree",
  meta: "How to heat water with the sun: flat-plate or evacuated-tube solar thermal, or PV panels with an electric water heater. Freezing, overheating, maintenance and common mistakes.",
  excerpt: "Hot water is one of a home's biggest energy costs. The two ways to heat it with the sun, which suits your climate and how to avoid freezing and overheating.",
  content: `After space heating, **hot water** is usually a home's biggest energy cost. Heating it with the sun is one of the investments that pays back soonest. There are two routes: **solar thermal**, which heats water directly with collectors, and **PV with an electric water heater**, which uses ordinary solar panels. This guide combines advice from energy agencies, the labs that certify this equipment and owners.

## 1. The two options

| | Solar thermal | PV + water heater |
|---|---|---|
| How it works | Collectors heat a fluid, which heats the tank water | Panels power the water heater's element |
| Output per m² of roof | High: captures more of the sun's energy | Lower per m², but panels keep getting cheaper |
| Maintenance | Antifreeze fluid, pump, bleeding air | Almost none |
| Risks | Freezing and overheating | Few |
| Surplus | Has to be dumped | Can run other loads or charge batteries |

- **Solar thermal:** worth it if you use lots of hot water (big family, animals, washing) and have little roof.
- **PV with a water heater:** increasingly chosen for its simplicity, especially if you already have or plan panels. A diverter that sends surplus to the heater uses energy that would otherwise be wasted.

## 2. Types of thermal collector

- **Flat plate:** the most common, robust and cheaper.
- **Evacuated tube:** the most efficient, works better in overcast and very cold weather (down to about −40 °F/−40 °C), but can cost **twice as much per m²** as flat plate.
- **Integral collector-storage:** simple and cheap, but **only for mild-freeze climates**.

## 3. Freezing: choose the system for your climate

- **Hard-freeze climates:** use a **closed loop with antifreeze** (glycol). It protects as long as the **concentration** is right: check it.
- **Mild climates:** simple or open-loop systems can work, but a single hard frost can split a collector.
- **Drainback systems:** the water returns to the tank when the pump stops, so nothing is left to freeze.

## 4. Overheating: the summer problem

This is the failure technicians and owners talk about most:

- **What happens:** in summer, with the tank already hot and little use, the collector stops being cooled and the fluid boils (**stagnation**).
- **Consequences:** the glycol **degrades** and turns acidic, and the loop loses fluid. Many owners report antifreeze losses after a pump failure or power cut in midsummer.
- **Fixes:** a properly sized **expansion vessel**, a **heat dump**, **night cooling** (the pump runs at night to cool the tank) or covering some collectors during holidays.
- **Check the glycol pH** periodically: if it drops, replace it.
- **Don't oversize:** more collectors isn't better if you have surplus heat all summer. Size so that summer covers close to 100% without overshooting.

## 5. Measure before you decide

- **How much hot water you use:** an **energy monitor** on the water heater tells you how many kWh a day go into hot water.
- **Orientation:** south-facing in the northern hemisphere (north in the southern), tilted close to your latitude, or a little steeper for more winter output.
- **Shade:** a collector in winter shade produces very little.

## 6. Basic maintenance

- **Once a year:** loop pressure, glycol condition, the tank's anode, and that the pump and controller work.
- **Bleed the air** if you hear bubbling in the loop.
- **Legionella:** take the tank above about **140 °F (60 °C)** regularly (many controllers do it automatically) and avoid dead legs of lukewarm water.

## 7. Most common mistakes

- **No freeze protection** in a climate with frosts.
- **Too many collectors** and no way to dump summer heat.
- **Never checking the glycol.**
- **Collectors shaded in winter.**
- **Choosing thermal out of habit** when PV panels with a water heater would be simpler for your situation.

To size panels, see the guide on [how to size a home solar system](/en/guides/how-to-size-a-home-solar-system). If you heat with wood, the guide to [biomass heating](/en/guides/biomass-heating-firewood-pellets-wood-chips) explains how to combine it with hot water.`,
};
