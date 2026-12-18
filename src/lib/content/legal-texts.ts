/**
 * Aviso legal, privacidad y cookies (ES, EN, DE, FR).
 *
 * Describen lo que la web hace de verdad (formularios, estadísticas sin cookies,
 * ubicación opcional en las calculadoras, proveedores). Si cambia algo de eso,
 * actualiza estos textos.
 *
 * {{OWNER}} se sustituye al mostrar la página por los datos del titular, que se
 * configuran con variables de entorno (ver legalOwner() en legal.ts).
 */
import type { Locale } from "../i18n/config";

type Page = { title: string; description: string; body: string };

// ───────────────────────────── Aviso legal ─────────────────────────────

export const LEGAL_NOTICE: Record<Locale, Page> = {
  es: {
    title: "Aviso legal y condiciones de uso",
    description: "Quién está detrás de Selfree, cómo puedes usar la web y qué alcance tiene su información.",
    body: `## Titular del sitio web

En cumplimiento del artículo 10 de la Ley 34/2002, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos del titular de Selfree:

{{OWNER}}

## Qué es Selfree

Selfree es una web informativa sobre autosuficiencia: guías, calculadoras orientativas, recomendaciones de productos y un directorio de empresas. Selfree no vende productos ni presta servicios de instalación.

## Condiciones de uso

Al usar la web aceptas estas condiciones. Te comprometes a usarla de forma lícita, a no enviar información falsa por los formularios y a no intentar dañar su funcionamiento ni su seguridad.

## Información orientativa

- Las guías y las calculadoras son información general. Los resultados son estimaciones a partir de datos públicos (las fuentes están en [Cómo calculamos](methodology)) y de lo que tú introduces. Los resultados reales dependen de tu caso.
- Nada de lo publicado es asesoramiento técnico, financiero, sanitario, veterinario ni legal.
- Las instalaciones eléctricas, de gas o de combustión, los pozos y las estructuras debe hacerlas o revisarlas un profesional cualificado, cumpliendo la normativa de tu zona.
- Para conservar alimentos, sigue recetas probadas y las indicaciones oficiales de seguridad alimentaria.
- Si un animal tiene un problema de salud, consulta con un veterinario.

## Productos, precios y enlaces de afiliado

- Algunos enlaces son de afiliado: si compras a través de ellos, Selfree puede recibir una comisión, sin coste adicional para ti.
- Selfree participa en los Programas de Afiliados de Amazon de España, Estados Unidos, Reino Unido, Irlanda, Alemania, Francia, Canadá y Australia. En calidad de Afiliado de Amazon, Selfree obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.
- La compra se hace siempre en la tienda. El precio, la disponibilidad, el envío, la garantía y las devoluciones dependen de ella. Comprueba siempre el precio final en la tienda antes de comprar.
- Elegimos los productos con criterios propios, a partir de opiniones de usuarios y de expertos. La comisión no cambia qué recomendamos.

## Empresas y patrocinio

La información del directorio de empresas la facilitan las propias empresas. Selfree no garantiza sus productos ni sus servicios. Las empresas que pagan por aparecer destacadas se marcan siempre como «Patrocinado». El patrocinio no cambia los cálculos ni el contenido de las guías.

## Enlaces a otras webs

Selfree enlaza a webs de terceros (tiendas, fuentes, empresas). No controlamos su contenido ni respondemos de él. Si detectas un enlace a contenido ilícito, avísanos y lo retiraremos.

## Responsabilidad

Procuramos que la información sea correcta y esté actualizada, pero no podemos garantizar que no contenga errores ni que la web esté siempre disponible. Salvo dolo o negligencia grave, Selfree no responde de los daños derivados del uso de la información publicada. Esta limitación no afecta a los derechos que la ley te reconoce como consumidor.

## Propiedad intelectual

Los textos, ilustraciones, vídeos, diseño, código y la marca Selfree pertenecen a su titular o se usan con licencia. Puedes compartir enlaces y citar fragmentos breves indicando la fuente. Para cualquier otro uso, pide permiso. Las marcas de terceros pertenecen a sus propietarios.

## Ley aplicable

Estas condiciones se rigen por la ley española. Si eres consumidor, puedes acudir a los tribunales de tu domicilio y conservas la protección de las normas obligatorias de tu país de residencia.

## Contacto

Para cualquier consulta sobre la web: {{EMAIL}}

*Última actualización: 18 de diciembre de 2026.*`,
  },
  en: {
    title: "Legal notice and terms of use",
    description: "Who runs Selfree, how you may use the site and the scope of its information.",
    body: `## Website owner

Selfree is operated by:

{{OWNER}}

## What Selfree is

Selfree is an information website about self-sufficiency: guides, indicative calculators, product recommendations and a company directory. Selfree does not sell products or provide installation services.

## Terms of use

By using the site you accept these terms. You agree to use it lawfully, not to submit false information through the forms and not to try to harm its operation or security.

## Information only

- The guides and calculators are general information. Results are estimates based on public data (sources are listed in [How we calculate](methodology)) and on what you enter. Real results depend on your situation.
- Nothing published here is technical, financial, health, veterinary or legal advice.
- Electrical, gas and combustion installations, wells and structures should be built or checked by a qualified professional, following the rules where you live.
- When preserving food, follow tested recipes and official food-safety guidance.
- If an animal has a health problem, see a vet.

## Products, prices and affiliate links

- Some links are affiliate links: if you buy through them, Selfree may earn a commission at no extra cost to you.
- Selfree is a participant in the Amazon Associates programs of Spain, the United States, the United Kingdom, Ireland, Germany, France, Canada and Australia. As an Amazon Associate, Selfree earns from qualifying purchases.
- Purchases are always made in the store. Price, availability, shipping, warranty and returns depend on the store. Always check the final price in the store before buying.
- We choose products using our own criteria, based on user and expert reviews. Commissions do not change what we recommend.

## Companies and sponsorship

Information in the company directory is provided by the companies themselves. Selfree does not guarantee their products or services. Companies that pay to be featured are always labelled "Sponsored". Sponsorship does not change the calculators or the content of the guides.

## Links to other websites

Selfree links to third-party websites (stores, sources, companies). We do not control their content and are not responsible for it. If you find a link to unlawful content, tell us and we will remove it.

## Liability

We try to keep the information accurate and up to date, but we cannot guarantee it is error-free or that the site is always available. Except in cases of wilful misconduct or gross negligence, Selfree is not liable for damage arising from use of the published information. This does not affect your statutory rights as a consumer.

## Intellectual property

The texts, illustrations, videos, design, code and the Selfree brand belong to their owner or are used under licence. You may share links and quote short extracts with credit. For any other use, ask for permission. Third-party trademarks belong to their owners.

## Governing law

These terms are governed by Spanish law. If you are a consumer, you may go to the courts where you live and you keep the protection of the mandatory laws of your country of residence.

## Contact

For any question about the site: {{EMAIL}}

*Last updated: 18 December 2026.*`,
  },
  de: {
    title: "Impressum und Nutzungsbedingungen",
    description: "Wer hinter Selfree steht, wie du die Website nutzen kannst und welche Reichweite ihre Informationen haben.",
    body: `## Angaben zum Betreiber

Betreiber von Selfree:

{{OWNER}}

## Was Selfree ist

Selfree ist eine Informationswebsite zum Thema Selbstversorgung: Ratgeber, Rechner mit Richtwerten, Produktempfehlungen und ein Unternehmensverzeichnis. Selfree verkauft keine Produkte und bietet keine Installationsleistungen an.

## Nutzungsbedingungen

Mit der Nutzung der Website akzeptierst du diese Bedingungen. Du verpflichtest dich, sie rechtmäßig zu nutzen, keine falschen Angaben über die Formulare zu senden und ihren Betrieb oder ihre Sicherheit nicht zu beeinträchtigen.

## Nur zur Information

- Die Ratgeber und Rechner sind allgemeine Informationen. Die Ergebnisse sind Schätzungen auf Grundlage öffentlicher Daten (die Quellen stehen unter [So rechnen wir](methodology)) und deiner Eingaben. Die tatsächlichen Ergebnisse hängen von deinem Fall ab.
- Nichts davon ist eine technische, finanzielle, gesundheitliche, tierärztliche oder rechtliche Beratung.
- Elektro-, Gas- und Feuerungsanlagen, Brunnen und Bauwerke sollte eine Fachkraft errichten oder prüfen, nach den Vorschriften an deinem Wohnort.
- Halte dich beim Einkochen an erprobte Rezepte und an die offiziellen Hinweise zur Lebensmittelsicherheit.
- Wenn ein Tier gesundheitliche Probleme hat, wende dich an einen Tierarzt.

## Produkte, Preise und Affiliate-Links

- Einige Links sind Affiliate-Links: Wenn du darüber kaufst, kann Selfree eine Provision erhalten, ohne Mehrkosten für dich.
- Selfree nimmt an den Amazon-Partnerprogrammen von Spanien, den USA, dem Vereinigten Königreich, Irland, Deutschland, Frankreich, Kanada und Australien teil. Als Amazon-Partner verdient Selfree an qualifizierten Verkäufen.
- Der Kauf erfolgt immer im Shop. Preis, Verfügbarkeit, Versand, Garantie und Rückgabe hängen vom Shop ab. Prüfe vor dem Kauf immer den Endpreis im Shop.
- Wir wählen Produkte nach eigenen Kriterien aus, auf Grundlage von Nutzer- und Expertenmeinungen. Die Provision ändert nichts an unseren Empfehlungen.

## Unternehmen und Sponsoring

Die Angaben im Unternehmensverzeichnis stammen von den Unternehmen selbst. Selfree übernimmt keine Gewähr für deren Produkte oder Leistungen. Unternehmen, die für eine hervorgehobene Platzierung bezahlen, sind immer als „Gesponsert“ gekennzeichnet. Sponsoring ändert weder die Rechner noch den Inhalt der Ratgeber.

## Links zu anderen Websites

Selfree verlinkt auf Websites Dritter (Shops, Quellen, Unternehmen). Wir haben keinen Einfluss auf deren Inhalte und haften nicht dafür. Wenn du einen Link zu rechtswidrigen Inhalten findest, sag uns Bescheid und wir entfernen ihn.

## Haftung

Wir bemühen uns um richtige und aktuelle Informationen, können aber weder Fehlerfreiheit noch eine ständige Verfügbarkeit der Website garantieren. Außer bei Vorsatz oder grober Fahrlässigkeit haftet Selfree nicht für Schäden aus der Nutzung der veröffentlichten Informationen. Deine gesetzlichen Rechte als Verbraucher bleiben unberührt.

## Urheberrecht

Texte, Illustrationen, Videos, Design, Code und die Marke Selfree gehören ihrem Inhaber oder werden unter Lizenz verwendet. Du darfst Links teilen und kurze Auszüge mit Quellenangabe zitieren. Für jede andere Nutzung frag bitte vorher. Marken Dritter gehören ihren Inhabern.

## Anwendbares Recht

Für diese Bedingungen gilt spanisches Recht. Als Verbraucher kannst du die Gerichte an deinem Wohnsitz anrufen und behältst den Schutz der zwingenden Vorschriften deines Wohnsitzlandes.

## Kontakt

Für Fragen zur Website: {{EMAIL}}

*Zuletzt aktualisiert: 18. Dezember 2026.*`,
  },
  fr: {
    title: "Mentions légales et conditions d’utilisation",
    description: "Qui édite Selfree, comment utiliser le site et la portée de ses informations.",
    body: `## Éditeur du site

Selfree est édité par :

{{OWNER}}

## Ce qu’est Selfree

Selfree est un site d’information sur l’autonomie : guides, calculateurs indicatifs, recommandations de produits et annuaire d’entreprises. Selfree ne vend pas de produits et ne réalise pas d’installations.

## Conditions d’utilisation

En utilisant le site, vous acceptez ces conditions. Vous vous engagez à l’utiliser de manière licite, à ne pas envoyer de fausses informations par les formulaires et à ne pas tenter de nuire à son fonctionnement ou à sa sécurité.

## Information indicative

- Les guides et les calculateurs sont des informations générales. Les résultats sont des estimations fondées sur des données publiques (les sources figurent dans [Notre méthode de calcul](methodology)) et sur ce que vous saisissez. Les résultats réels dépendent de votre situation.
- Rien de ce qui est publié ne constitue un conseil technique, financier, médical, vétérinaire ou juridique.
- Les installations électriques, au gaz ou à combustion, les puits et les structures doivent être réalisés ou vérifiés par un professionnel qualifié, conformément aux règles de votre région.
- Pour les conserves, suivez des recettes éprouvées et les recommandations officielles de sécurité alimentaire.
- Si un animal a un problème de santé, consultez un vétérinaire.

## Produits, prix et liens d’affiliation

- Certains liens sont des liens d’affiliation : si vous achetez par leur intermédiaire, Selfree peut percevoir une commission, sans surcoût pour vous.
- Selfree participe aux programmes Partenaires Amazon d’Espagne, des États-Unis, du Royaume-Uni, d’Irlande, d’Allemagne, de France, du Canada et d’Australie. En tant que Partenaire Amazon, Selfree réalise un bénéfice sur les achats remplissant les conditions requises.
- L’achat se fait toujours sur le site du marchand. Le prix, la disponibilité, la livraison, la garantie et les retours dépendent de lui. Vérifiez toujours le prix final chez le marchand avant d’acheter.
- Nous choisissons les produits selon nos propres critères, à partir des avis d’utilisateurs et d’experts. La commission ne change pas nos recommandations.

## Entreprises et parrainage

Les informations de l’annuaire sont fournies par les entreprises elles-mêmes. Selfree ne garantit pas leurs produits ni leurs services. Les entreprises qui paient pour être mises en avant sont toujours signalées « Sponsorisé ». Le parrainage ne modifie ni les calculateurs ni le contenu des guides.

## Liens vers d’autres sites

Selfree renvoie vers des sites tiers (marchands, sources, entreprises). Nous ne contrôlons pas leur contenu et n’en sommes pas responsables. Si vous trouvez un lien vers un contenu illicite, prévenez-nous et nous le retirerons.

## Responsabilité

Nous veillons à ce que les informations soient exactes et à jour, mais ne pouvons garantir l’absence d’erreurs ni la disponibilité permanente du site. Sauf faute intentionnelle ou négligence grave, Selfree n’est pas responsable des dommages liés à l’utilisation des informations publiées. Cela ne limite pas les droits que la loi vous reconnaît en tant que consommateur.

## Propriété intellectuelle

Les textes, illustrations, vidéos, le design, le code et la marque Selfree appartiennent à leur titulaire ou sont utilisés sous licence. Vous pouvez partager des liens et citer de courts extraits en indiquant la source. Pour tout autre usage, demandez l’autorisation. Les marques de tiers appartiennent à leurs propriétaires.

## Droit applicable

Ces conditions sont régies par le droit espagnol. Si vous êtes consommateur, vous pouvez saisir les tribunaux de votre domicile et vous conservez la protection des règles impératives de votre pays de résidence.

## Contact

Pour toute question sur le site : {{EMAIL}}

*Dernière mise à jour : 18 décembre 2026.*`,
  },
};

// ───────────────────────────── Privacidad ─────────────────────────────

export const PRIVACY: Record<Locale, Page> = {
  es: {
    title: "Política de privacidad",
    description: "Qué datos personales trata Selfree, para qué, durante cuánto tiempo y cómo ejercer tus derechos.",
    body: `## Resumen

- Para usar Selfree no necesitas cuenta ni registro.
- Las calculadoras no guardan tus respuestas.
- Solo guardamos datos personales cuando nos los envías por un formulario: el boletín o el formulario para empresas.
- No vendemos tus datos ni los cedemos a terceros con fines comerciales.

## Responsable del tratamiento

{{OWNER}}

## Qué datos tratamos, para qué y durante cuánto tiempo

| Qué | Datos | Para qué | Base legal (RGPD) | Cuánto tiempo |
|---|---|---|---|---|
| Boletín | Email, idioma y fecha del consentimiento | Enviarte novedades de Selfree | Tu consentimiento (art. 6.1.a) | Hasta que te des de baja |
| Formulario para empresas | Empresa, persona de contacto, email, teléfono (opcional), web, país, categorías, opción elegida y mensaje | Responder a tu solicitud y gestionar tu ficha o patrocinio | Medidas precontractuales a petición tuya (art. 6.1.b) | 24 meses desde el último contacto o, si hay contrato, lo que exija la ley |
| Ubicación en las calculadoras (opcional) | Coordenadas redondeadas, solo si pulsas «Usar mi ubicación» y lo permites en el navegador | Obtener los datos de sol, lluvia y heladas de tu zona | Tu consentimiento (art. 6.1.a) | No se guardan |
| Estadísticas de uso | Página visitada, idioma, país de compra elegido, web de procedencia, tipo de dispositivo y un identificador diario irreversible | Saber qué contenido se usa y mejorar la web | Interés legítimo (art. 6.1.f) | El identificador cambia cada día y no permite reconocerte; no guardamos tu IP |
| Seguridad | Dirección IP | Frenar el spam y los abusos (límite de envíos) | Interés legítimo (art. 6.1.f) | Solo en memoria, como máximo 1 hora |

Para calcular los datos de tu zona, enviamos las coordenadas redondeadas a PVGIS (Comisión Europea) y a NASA POWER. Esos servicios reciben solo las coordenadas, no tus datos ni tu IP.

## Quién más trata los datos

Usamos estos proveedores, que actúan como encargados del tratamiento:

- **Railway** (Railway Corporation, EE. UU.): alojamiento de la web y de la base de datos.
- **Brevo** (Sendinblue SAS, Francia): envío de los correos que genera el formulario para empresas.
- **Google** (Gmail): buzón donde recibimos esos correos.
- **Analítica y publicidad** (Plausible, Google Analytics o Google AdSense): solo si están activadas en la web y solo si aceptas esas cookies.

Si pulsas un enlace de una tienda, como Amazon, sales de Selfree y la tienda trata tus datos según su propia política de privacidad.

Solo comunicaremos datos a otras personas si la ley nos obliga.

## Transferencias fuera del Espacio Económico Europeo

Railway y Google están en Estados Unidos. Las transferencias se hacen con las garantías del RGPD: el Marco de Privacidad de Datos UE-EE. UU. cuando el proveedor está adherido, o las cláusulas contractuales tipo de la Comisión Europea.

## Tus derechos

Puedes pedir el acceso, la rectificación o la supresión de tus datos, oponerte a su tratamiento, pedir que se limite o que te los entreguemos (portabilidad), y retirar tu consentimiento en cualquier momento. Escribe a {{EMAIL}} con el asunto «Privacidad». Te responderemos en un plazo máximo de un mes.

Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es) o ante la autoridad de protección de datos de tu país.

## Menores

Selfree no está dirigida a menores de 14 años. Si tienes menos de 14 años, no nos envíes datos personales.

## Seguridad

La web funciona con conexión cifrada (HTTPS). Al panel de administración solo accede personal autorizado, con contraseña y permisos por función, y se hacen copias de seguridad de la base de datos.

## Cambios en esta política

Si cambia la forma en que tratamos los datos, actualizaremos esta página y la fecha de abajo.

*Última actualización: 18 de diciembre de 2026.*`,
  },
  en: {
    title: "Privacy policy",
    description: "What personal data Selfree processes, why, for how long and how to exercise your rights.",
    body: `## Summary

- You don't need an account to use Selfree.
- The calculators don't store your answers.
- We only store personal data when you send it through a form: the newsletter or the form for companies.
- We do not sell your data or share it with third parties for marketing.

## Data controller

{{OWNER}}

## What we process, why and for how long

| What | Data | Purpose | Legal basis (GDPR) | How long |
|---|---|---|---|---|
| Newsletter | Email, language and date of consent | Send you Selfree news | Your consent (Art. 6(1)(a)) | Until you unsubscribe |
| Form for companies | Company, contact person, email, phone (optional), website, country, categories, chosen option and message | Answer your request and manage your listing or sponsorship | Pre-contractual steps at your request (Art. 6(1)(b)) | 24 months from the last contact or, if there is a contract, as long as the law requires |
| Location in the calculators (optional) | Rounded coordinates, only if you tap "Use my location" and allow it in your browser | Get sun, rain and frost data for your area | Your consent (Art. 6(1)(a)) | Not stored |
| Usage statistics | Page visited, language, chosen shopping country, referring site, device type and a non-reversible daily identifier | Learn which content is used and improve the site | Legitimate interest (Art. 6(1)(f)) | The identifier changes every day and cannot recognise you; we do not store your IP |
| Security | IP address | Stop spam and abuse (submission limits) | Legitimate interest (Art. 6(1)(f)) | In memory only, 1 hour at most |

To get the data for your area, we send the rounded coordinates to PVGIS (European Commission) and NASA POWER. They receive only the coordinates, not your details or your IP.

## Who else processes the data

We use these providers, acting as processors:

- **Railway** (Railway Corporation, USA): website and database hosting.
- **Brevo** (Sendinblue SAS, France): sending the emails created by the form for companies.
- **Google** (Gmail): the mailbox where we receive those emails.
- **Analytics and advertising** (Plausible, Google Analytics or Google AdSense): only if enabled on the site and only if you accept those cookies.

If you click a link to a store such as Amazon, you leave Selfree and the store processes your data under its own privacy policy.

We will only disclose data to others if the law requires it.

## Transfers outside the European Economic Area

Railway and Google are in the United States. Transfers are made with GDPR safeguards: the EU-US Data Privacy Framework where the provider is certified, or the European Commission's standard contractual clauses.

## Your rights

You can ask for access to, correction or deletion of your data, object to its processing, ask us to restrict it or to give it to you (portability), and withdraw your consent at any time. Write to {{EMAIL}} with the subject "Privacy". We will reply within one month.

If you think we have not handled your data properly, you can complain to the Spanish Data Protection Agency (aepd.es) or to the data protection authority in your country. In the UK, that is the ICO (ico.org.uk).

## Children

Selfree is not aimed at children under 14. If you are under 14, please don't send us personal data.

## Security

The site uses an encrypted connection (HTTPS). Only authorised staff can access the admin panel, with a password and role-based permissions, and the database is backed up.

## Changes to this policy

If the way we process data changes, we will update this page and the date below.

*Last updated: 18 December 2026.*`,
  },
  de: {
    title: "Datenschutzerklärung",
    description: "Welche personenbezogenen Daten Selfree verarbeitet, wozu, wie lange und wie du deine Rechte ausübst.",
    body: `## Kurz gesagt

- Für Selfree brauchst du kein Konto.
- Die Rechner speichern deine Antworten nicht.
- Wir speichern personenbezogene Daten nur, wenn du sie über ein Formular sendest: den Newsletter oder das Formular für Unternehmen.
- Wir verkaufen deine Daten nicht und geben sie nicht zu Werbezwecken an Dritte weiter.

## Verantwortlicher

{{OWNER}}

## Was wir verarbeiten, wozu und wie lange

| Was | Daten | Zweck | Rechtsgrundlage (DSGVO) | Wie lange |
|---|---|---|---|---|
| Newsletter | E-Mail, Sprache und Datum der Einwilligung | Dir Neuigkeiten von Selfree senden | Deine Einwilligung (Art. 6 Abs. 1 lit. a) | Bis zur Abmeldung |
| Formular für Unternehmen | Unternehmen, Ansprechperson, E-Mail, Telefon (optional), Website, Land, Kategorien, gewählte Option und Nachricht | Deine Anfrage beantworten und deinen Eintrag oder dein Sponsoring verwalten | Vorvertragliche Maßnahmen auf deine Anfrage (Art. 6 Abs. 1 lit. b) | 24 Monate ab dem letzten Kontakt oder, bei einem Vertrag, so lange wie gesetzlich vorgeschrieben |
| Standort in den Rechnern (optional) | Gerundete Koordinaten, nur wenn du „Meinen Standort verwenden“ tippst und es im Browser erlaubst | Sonnen-, Regen- und Frostdaten für deine Gegend abrufen | Deine Einwilligung (Art. 6 Abs. 1 lit. a) | Werden nicht gespeichert |
| Nutzungsstatistik | Besuchte Seite, Sprache, gewähltes Einkaufsland, verweisende Website, Gerätetyp und eine nicht umkehrbare Tageskennung | Wissen, welche Inhalte genutzt werden, und die Website verbessern | Berechtigtes Interesse (Art. 6 Abs. 1 lit. f) | Die Kennung wechselt täglich und erkennt dich nicht wieder; deine IP speichern wir nicht |
| Sicherheit | IP-Adresse | Spam und Missbrauch verhindern (Begrenzung der Einsendungen) | Berechtigtes Interesse (Art. 6 Abs. 1 lit. f) | Nur im Arbeitsspeicher, höchstens 1 Stunde |

Für die Daten deiner Gegend senden wir die gerundeten Koordinaten an PVGIS (Europäische Kommission) und NASA POWER. Diese Dienste erhalten nur die Koordinaten, weder deine Daten noch deine IP.

## Wer die Daten außerdem verarbeitet

Wir nutzen diese Dienstleister als Auftragsverarbeiter:

- **Railway** (Railway Corporation, USA): Hosting der Website und der Datenbank.
- **Brevo** (Sendinblue SAS, Frankreich): Versand der E-Mails aus dem Formular für Unternehmen.
- **Google** (Gmail): Postfach, in dem wir diese E-Mails empfangen.
- **Analyse und Werbung** (Plausible, Google Analytics oder Google AdSense): nur wenn sie auf der Website aktiviert sind und nur, wenn du diese Cookies akzeptierst.

Wenn du einen Link zu einem Shop wie Amazon anklickst, verlässt du Selfree, und der Shop verarbeitet deine Daten nach seiner eigenen Datenschutzerklärung.

Wir geben Daten nur an andere weiter, wenn das Gesetz uns dazu verpflichtet.

## Übermittlungen außerhalb des Europäischen Wirtschaftsraums

Railway und Google sitzen in den USA. Die Übermittlung erfolgt mit den Garantien der DSGVO: dem EU-US Data Privacy Framework, wenn der Anbieter zertifiziert ist, oder den Standardvertragsklauseln der Europäischen Kommission.

## Deine Rechte

Du kannst Auskunft, Berichtigung oder Löschung deiner Daten verlangen, der Verarbeitung widersprechen, ihre Einschränkung oder die Herausgabe deiner Daten (Datenübertragbarkeit) verlangen und deine Einwilligung jederzeit widerrufen. Schreib an {{EMAIL}} mit dem Betreff „Datenschutz“. Wir antworten innerhalb eines Monats.

Wenn du meinst, dass wir deine Daten nicht richtig behandelt haben, kannst du dich bei der spanischen Datenschutzbehörde (aepd.es) oder bei der Datenschutzbehörde deines Landes beschweren.

## Kinder

Selfree richtet sich nicht an Kinder unter 14 Jahren. Wenn du jünger als 14 bist, sende uns bitte keine personenbezogenen Daten.

## Sicherheit

Die Website nutzt eine verschlüsselte Verbindung (HTTPS). Auf den Verwaltungsbereich hat nur befugtes Personal mit Passwort und rollenbasierten Rechten Zugriff, und die Datenbank wird gesichert.

## Änderungen

Wenn sich die Art der Datenverarbeitung ändert, aktualisieren wir diese Seite und das Datum unten.

*Zuletzt aktualisiert: 18. Dezember 2026.*`,
  },
  fr: {
    title: "Politique de confidentialité",
    description: "Quelles données personnelles Selfree traite, pourquoi, combien de temps et comment exercer vos droits.",
    body: `## En bref

- Vous n’avez pas besoin de compte pour utiliser Selfree.
- Les calculateurs n’enregistrent pas vos réponses.
- Nous n’enregistrons des données personnelles que si vous les envoyez par un formulaire : la newsletter ou le formulaire pour les entreprises.
- Nous ne vendons pas vos données et ne les cédons pas à des tiers à des fins commerciales.

## Responsable du traitement

{{OWNER}}

## Ce que nous traitons, pourquoi et combien de temps

| Quoi | Données | Finalité | Base légale (RGPD) | Durée |
|---|---|---|---|---|
| Newsletter | E-mail, langue et date du consentement | Vous envoyer les nouveautés de Selfree | Votre consentement (art. 6.1.a) | Jusqu’à votre désinscription |
| Formulaire pour les entreprises | Entreprise, personne de contact, e-mail, téléphone (facultatif), site web, pays, catégories, option choisie et message | Répondre à votre demande et gérer votre fiche ou votre parrainage | Mesures précontractuelles à votre demande (art. 6.1.b) | 24 mois après le dernier contact ou, en cas de contrat, la durée imposée par la loi |
| Localisation dans les calculateurs (facultatif) | Coordonnées arrondies, uniquement si vous touchez « Utiliser ma position » et l’autorisez dans le navigateur | Obtenir les données de soleil, de pluie et de gel de votre région | Votre consentement (art. 6.1.a) | Non enregistrées |
| Statistiques d’utilisation | Page visitée, langue, pays d’achat choisi, site de provenance, type d’appareil et un identifiant quotidien irréversible | Savoir quels contenus sont utilisés et améliorer le site | Intérêt légitime (art. 6.1.f) | L’identifiant change chaque jour et ne permet pas de vous reconnaître ; nous n’enregistrons pas votre IP |
| Sécurité | Adresse IP | Limiter le spam et les abus (limite d’envois) | Intérêt légitime (art. 6.1.f) | En mémoire uniquement, 1 heure au maximum |

Pour obtenir les données de votre région, nous envoyons les coordonnées arrondies à PVGIS (Commission européenne) et à NASA POWER. Ces services ne reçoivent que les coordonnées, ni vos données ni votre IP.

## Qui d’autre traite les données

Nous faisons appel à ces prestataires, en tant que sous-traitants :

- **Railway** (Railway Corporation, États-Unis) : hébergement du site et de la base de données.
- **Brevo** (Sendinblue SAS, France) : envoi des e-mails générés par le formulaire pour les entreprises.
- **Google** (Gmail) : boîte où nous recevons ces e-mails.
- **Mesure d’audience et publicité** (Plausible, Google Analytics ou Google AdSense) : uniquement si elles sont activées sur le site et uniquement si vous acceptez ces cookies.

Si vous cliquez sur le lien d’un marchand comme Amazon, vous quittez Selfree et le marchand traite vos données selon sa propre politique de confidentialité.

Nous ne communiquons des données à d’autres personnes que si la loi nous y oblige.

## Transferts hors de l’Espace économique européen

Railway et Google sont situés aux États-Unis. Les transferts se font avec les garanties du RGPD : le cadre de protection des données UE-États-Unis lorsque le prestataire y adhère, ou les clauses contractuelles types de la Commission européenne.

## Vos droits

Vous pouvez demander l’accès à vos données, leur rectification ou leur effacement, vous opposer à leur traitement, en demander la limitation ou la portabilité, et retirer votre consentement à tout moment. Écrivez à {{EMAIL}} avec l’objet « Confidentialité ». Nous répondrons dans un délai d’un mois.

Si vous estimez que vos données n’ont pas été traitées correctement, vous pouvez introduire une réclamation auprès de l’Agence espagnole de protection des données (aepd.es) ou de l’autorité de votre pays (en France, la CNIL).

## Mineurs

Selfree ne s’adresse pas aux moins de 14 ans. Si vous avez moins de 14 ans, ne nous envoyez pas de données personnelles.

## Sécurité

Le site utilise une connexion chiffrée (HTTPS). Seul le personnel autorisé accède au panneau d’administration, avec mot de passe et droits selon le rôle, et la base de données est sauvegardée.

## Modifications

Si notre façon de traiter les données change, nous mettrons à jour cette page et la date ci-dessous.

*Dernière mise à jour : 18 décembre 2026.*`,
  },
};

// ───────────────────────────── Cookies ─────────────────────────────

export const COOKIES: Record<Locale, Page> = {
  es: {
    title: "Política de cookies",
    description: "Qué cookies usa Selfree, para qué sirven y cómo cambiar tu elección.",
    body: `## Qué son las cookies

Las cookies son pequeños archivos que una web guarda en tu navegador. Selfree también usa el almacenamiento local del navegador (localStorage), que funciona de forma parecida.

## Cookies técnicas (siempre activas)

Son necesarias para que la web funcione y no requieren tu consentimiento.

| Nombre | Para qué | Duración |
|---|---|---|
| selfora_lang | Recordar tu idioma | 1 año |
| selfree_market | Recordar el país de compra que eliges (tiendas y productos) | 1 año |
| selfora_consent y selfora_consent_v1 (localStorage) | Recordar tu elección sobre las cookies | 6 meses (la de localStorage, hasta que la borres) |
| selfora_admin | Sesión del panel de administración (solo personal autorizado) | 8 horas |

## Cookies opcionales (solo con tu consentimiento)

Solo se cargan si están activadas en la web y si las aceptas en el aviso de cookies:

| Servicio | Para qué | Proveedor |
|---|---|---|
| Analítica (Plausible o Google Analytics 4) | Medir el uso de la web de forma agregada | Plausible Insights OÜ (Estonia) o Google Ireland Ltd. |
| Publicidad (Google AdSense) | Mostrar anuncios | Google Ireland Ltd. |

## Estadísticas sin cookies

Las visitas y los clics en enlaces de tiendas se cuentan en nuestro servidor sin cookies. Guardamos la página, el idioma, el país de compra, la web de procedencia y el tipo de dispositivo, con un identificador diario irreversible que no permite reconocerte de un día para otro. No guardamos tu IP.

## Cookies de otras webs

Cuando pulsas un enlace a una tienda, como Amazon, esa tienda puede instalar sus propias cookies en su web, por ejemplo para atribuir la compra al enlace de afiliado. Las gestiona la tienda según su política de cookies.

## Cómo cambiar tu elección

Borra las cookies y los datos de este sitio en tu navegador: el aviso de cookies volverá a aparecer y podrás elegir otra vez. También puedes bloquear las cookies desde la configuración de tu navegador; si bloqueas las técnicas, puede que la web no recuerde tu idioma ni tu país.

*Última actualización: 18 de diciembre de 2026.*`,
  },
  en: {
    title: "Cookie policy",
    description: "Which cookies Selfree uses, what they are for and how to change your choice.",
    body: `## What cookies are

Cookies are small files a website stores in your browser. Selfree also uses the browser's local storage (localStorage), which works in a similar way.

## Essential cookies (always on)

They are needed for the site to work and do not require your consent.

| Name | Purpose | Duration |
|---|---|---|
| selfora_lang | Remember your language | 1 year |
| selfree_market | Remember the shopping country you choose (stores and products) | 1 year |
| selfora_consent and selfora_consent_v1 (localStorage) | Remember your cookie choice | 6 months (the localStorage one, until you delete it) |
| selfora_admin | Admin panel session (authorised staff only) | 8 hours |

## Optional cookies (only with your consent)

They only load if they are enabled on the site and you accept them in the cookie notice:

| Service | Purpose | Provider |
|---|---|---|
| Analytics (Plausible or Google Analytics 4) | Measure site use in aggregate | Plausible Insights OÜ (Estonia) or Google Ireland Ltd. |
| Advertising (Google AdSense) | Show ads | Google Ireland Ltd. |

## Statistics without cookies

Visits and clicks on store links are counted on our server without cookies. We store the page, language, shopping country, referring site and device type, with a non-reversible daily identifier that cannot recognise you from one day to the next. We do not store your IP.

## Cookies from other websites

When you click a link to a store such as Amazon, that store may set its own cookies on its website, for example to credit the purchase to the affiliate link. The store manages them under its own cookie policy.

## How to change your choice

Delete the cookies and site data for this site in your browser: the cookie notice will appear again and you can choose again. You can also block cookies in your browser settings; if you block the essential ones, the site may not remember your language or country.

*Last updated: 18 December 2026.*`,
  },
  de: {
    title: "Cookie-Richtlinie",
    description: "Welche Cookies Selfree verwendet, wozu sie dienen und wie du deine Wahl änderst.",
    body: `## Was Cookies sind

Cookies sind kleine Dateien, die eine Website in deinem Browser speichert. Selfree nutzt außerdem den lokalen Speicher des Browsers (localStorage), der ähnlich funktioniert.

## Notwendige Cookies (immer aktiv)

Sie sind für den Betrieb der Website nötig und brauchen keine Einwilligung.

| Name | Zweck | Dauer |
|---|---|---|
| selfora_lang | Deine Sprache speichern | 1 Jahr |
| selfree_market | Das gewählte Einkaufsland speichern (Shops und Produkte) | 1 Jahr |
| selfora_consent und selfora_consent_v1 (localStorage) | Deine Cookie-Auswahl speichern | 6 Monate (der localStorage-Eintrag, bis du ihn löschst) |
| selfora_admin | Sitzung im Verwaltungsbereich (nur befugtes Personal) | 8 Stunden |

## Optionale Cookies (nur mit deiner Einwilligung)

Sie werden nur geladen, wenn sie auf der Website aktiviert sind und du sie im Cookie-Hinweis akzeptierst:

| Dienst | Zweck | Anbieter |
|---|---|---|
| Analyse (Plausible oder Google Analytics 4) | Nutzung der Website zusammengefasst messen | Plausible Insights OÜ (Estland) oder Google Ireland Ltd. |
| Werbung (Google AdSense) | Anzeigen einblenden | Google Ireland Ltd. |

## Statistik ohne Cookies

Besuche und Klicks auf Shop-Links zählen wir auf unserem Server ohne Cookies. Wir speichern Seite, Sprache, Einkaufsland, verweisende Website und Gerätetyp mit einer nicht umkehrbaren Tageskennung, die dich nicht von einem Tag zum nächsten wiedererkennt. Deine IP speichern wir nicht.

## Cookies anderer Websites

Wenn du einen Link zu einem Shop wie Amazon anklickst, kann dieser Shop auf seiner Website eigene Cookies setzen, zum Beispiel um den Kauf dem Affiliate-Link zuzuordnen. Diese verwaltet der Shop nach seiner eigenen Cookie-Richtlinie.

## So änderst du deine Wahl

Lösche in deinem Browser die Cookies und Website-Daten dieser Seite: Der Cookie-Hinweis erscheint dann erneut und du kannst neu wählen. Du kannst Cookies auch in den Browser-Einstellungen blockieren; blockierst du die notwendigen, merkt sich die Website eventuell weder Sprache noch Land.

*Zuletzt aktualisiert: 18. Dezember 2026.*`,
  },
  fr: {
    title: "Politique de cookies",
    description: "Quels cookies Selfree utilise, à quoi ils servent et comment modifier votre choix.",
    body: `## Qu’est-ce qu’un cookie

Un cookie est un petit fichier qu’un site enregistre dans votre navigateur. Selfree utilise aussi le stockage local du navigateur (localStorage), qui fonctionne de façon similaire.

## Cookies techniques (toujours actifs)

Ils sont nécessaires au fonctionnement du site et ne demandent pas votre consentement.

| Nom | Finalité | Durée |
|---|---|---|
| selfora_lang | Mémoriser votre langue | 1 an |
| selfree_market | Mémoriser le pays d’achat choisi (marchands et produits) | 1 an |
| selfora_consent et selfora_consent_v1 (localStorage) | Mémoriser votre choix sur les cookies | 6 mois (celui du localStorage, jusqu’à ce que vous l’effaciez) |
| selfora_admin | Session du panneau d’administration (personnel autorisé uniquement) | 8 heures |

## Cookies facultatifs (uniquement avec votre consentement)

Ils ne se chargent que s’ils sont activés sur le site et si vous les acceptez dans le bandeau cookies :

| Service | Finalité | Prestataire |
|---|---|---|
| Mesure d’audience (Plausible ou Google Analytics 4) | Mesurer l’utilisation du site de façon agrégée | Plausible Insights OÜ (Estonie) ou Google Ireland Ltd. |
| Publicité (Google AdSense) | Afficher des annonces | Google Ireland Ltd. |

## Statistiques sans cookies

Les visites et les clics sur les liens marchands sont comptés sur notre serveur sans cookies. Nous enregistrons la page, la langue, le pays d’achat, le site de provenance et le type d’appareil, avec un identifiant quotidien irréversible qui ne permet pas de vous reconnaître d’un jour à l’autre. Nous n’enregistrons pas votre IP.

## Cookies d’autres sites

Lorsque vous cliquez sur le lien d’un marchand comme Amazon, ce marchand peut déposer ses propres cookies sur son site, par exemple pour attribuer l’achat au lien d’affiliation. Il les gère selon sa propre politique de cookies.

## Modifier votre choix

Effacez les cookies et les données de ce site dans votre navigateur : le bandeau cookies réapparaîtra et vous pourrez choisir à nouveau. Vous pouvez aussi bloquer les cookies dans les paramètres du navigateur ; si vous bloquez les cookies techniques, le site risque de ne plus mémoriser votre langue ni votre pays.

*Dernière mise à jour : 18 décembre 2026.*`,
  },
};
