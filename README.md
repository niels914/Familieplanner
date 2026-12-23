# Familieplanner

Een gezinsagenda voor het gezin Ahsmann: één kalender met alles wat er mee moet naar
school en de peuterspeelzaal, de contactgegevens van klasgenootjes en hun ouders,
een oppasoverzicht met uren en vergoeding, een breng- en haalschema, boodschappen en
het weekmenu. De schoolagenda van Matthijs komt automatisch uit Parro binnen, en elke
avond krijg je één melding met alles van morgen.

De app draait als PWA: open hem op je telefoon, zet hem op je beginscherm en hij
gedraagt zich als een gewone app.

---

## Wat zit erin

| Onderdeel | Wat het doet |
|---|---|
| **Vandaag** | Volgt de tijd: 's ochtends wat er vandaag mee moet, 's middags wat er nog komt, 's avonds morgen met wat er klaar moet staan. Daaronder één regel als er iets te regelen valt. |
| **Agenda** | Maandoverzicht met de items van de gekozen dag eronder, filterbaar per persoon, met weeknummers (ISO, zoals in Nederland). Op de telefoon rustig, zoals de iOS-agenda: dagcijfers met stipjes; vegen bladert een maand. Elk item kan een meeneem-lijstje en een eindtijd hebben. |
| **Nieuw** (middenknop) | Eén blad met de keuze *Agenda-item* of *Taak*. Typ *"Matthijs vrijdag gymtas mee"* of *"Niels niet thuis 18:00-22:00"* en de app maakt er het juiste item van. Een item kan voor meer dan één persoon zijn (*Niels en Irene uitje zaterdag*, of meerdere namen aantikken bij *Voor wie*); de eerste kleurt het item, en een uitje van allebei telt voor de signalering als *allebei weg*. |
| **Regelen** | Openstaande taken om te regelen of af te stemmen, gegroepeerd op urgentie. Daarnaast Boodschappen (invoer onderaan, met een snelkeuze van wat jullie vaak kopen) en Weekmenu. Zie ook *Signaleren* hieronder. |
| **Signaleren** | Zetten Niels en Irene in de agenda wanneer ze *niet thuis* of *later thuis* zijn, dan ziet de app zelf wanneer jullie allebei weg zijn zonder oppas. Dat komt bij Regelen, met keuzes: iemand blijft thuis, een oppas regelen (wordt een taak) of geen probleem. |
| **Vegen** | Op taken en boodschappen: naar rechts afronden, naar links weghalen, beide met ongedaan maken. |
| **Ongedaan maken** | Verwijderen gaat meteen; in de melding staat 8 seconden *Ongedaan maken*. Dat zet het precies terug, ook een hele reeks. |
| **Reeksen** | Zwemles elke dinsdag, of om de week, tot een einddatum. Elke keer is een eigen item: vink in het reeksoverzicht de lessen aan waarin met kleren gezwommen wordt en zet er in één keer "kleren om in te zwemmen" bij. Wijzigen of verwijderen kan voor één keer of voor deze en alle volgende. |
| **Mensen** | Contacten (klasgenootjes met adres en de telefoonnummers van de ouders, tikbaar om te bellen of te appen via WhatsApp) en Oppas (alle momenten met uren, tarief en wat er nog openstaat). |
| **Klaarzetten** | Wat er mee moet staat per persoon bij elkaar, met een dier en naam erboven. Zodra er iets is afgevinkt zie je "1 van 4 klaar"; is alles klaar, dan volgt een rustig vinkje. |
| **Avatars** | Elk gezinslid heeft een dier: Matthijs een olifant, Amélie een aap, Lotte een lieveheersbeestje, Irene een schildpad en Niels een uil. Ze staan bij items, taken, in het filter en bij het kiezen van een persoon (`src/components/Avatar.tsx`). |
| **Bonnetjes** | Via Gezin → Bonnetjes. Foto maken of een pdf kiezen; een foto alleen is genoeg, de rest vul je later aan (*Nog aanvullen*). Per bonnetje: winkel, datum, bedrag, van wie, garantie van de fabrikant (1, 2, 3, 5 jaar, een eigen aantal maanden of einddatum), retour t/m, serienummer en notitie. Zoeken, filteren op *Loopt*, *Bijna afgelopen*, *Verlopen*, delen via het deelmenu van de telefoon. Herinneringen gaan mee met de avondmelding en staan bij Regelen met *Geen klachten*: één keer 30 dagen voor het einde van de garantie bij een bedrag vanaf € 50 (aan of uit te zetten per bonnetje), en 3 dagen voor het einde van een retourtermijn die je zelf invult. De foto's staan in een privé-map in Supabase Storage (`bonnetjes`, wordt bij de eerste upload zelf aangemaakt) en zijn alleen te zien met de inlog. |
| **Paklijst** | Via Gezin → Paklijst. Een masterlijst met alles wat mee kan op vakantie. Per reis (kamperen, huisje of logeren) maakt de app daaruit een paklijst, met aantallen die meeschalen met het aantal nachten. Afvinken kan per persoon (*Verzamelen*) of per krat en plek in de auto (*Inladen*), met z'n tweeën tegelijk. De avond voor vertrek staat in de melding wat er nog niet is ingepakt; tikken opent die paklijst. |
| **Gezin** (knop rechtsboven) | Breng & haal (vast weekschema met afwijkingen), Paklijst, Bonnetjes en Instellingen. |
| **Feestdagen** | De Nederlandse feestdagen (Nieuwjaar, Goede Vrijdag, Pasen, Koningsdag, Bevrijdingsdag, Hemelvaart, Pinksteren, Kerst) en gezinsdagen (Moederdag, Vaderdag, Sinterklaasavond, Kerstavond, Oudejaarsavond) staan in de agenda en op Vandaag; gezinsdagen in een zachtere kleur. Ze worden uitgerekend (`shared/feestdagen.ts`, Pasen met een vaste rekenregel), dus er is geen koppeling en niets in de opslag, en het werkt voor elk jaar. In de avondmelding staat "Morgen is het Koningsdag". |
| **Verjaardagen** | Bij overige contacten. Met geboortejaar zie je hoe oud iemand wordt ("Opa Henk is jarig en wordt 76", ook bij Mensen). Drie weken vooraf komt er één herinnering in de avondmelding om een cadeau te regelen, met het cadeau-idee erbij; wie net is toegevoegd en binnen drie weken jarig is, krijgt die meteen. Wie op 29 februari jarig is, viert het in een gewoon jaar op 28 februari. |
| **Werkagenda** | De werkagenda van Niels komt anders binnen dan Gmail: alleen wat de randen van de dag raakt. Een afspraak komt binnen als hij er vóór 08:00 voor vertrekt of er na 18:00 van thuiskomt (beide instelbaar bij Instellingen). Reistijd komt uit een blok met als titel *rt* (of *reistijd*) vlak voor of na de afspraak; zonder zo'n blok maar met een fysieke locatie rekent de app 45 minuten per kant (instelbaar). Online (Teams, Zoom, een link) en thuis tellen niet als reizen. Titel, tijd en locatie komen letterlijk binnen; de beschrijving niet. Daarnaast maakt de app per dag een item *Niels weg om 07:15* (tot 08:30) of *Niels thuis om 19:30* (vanaf het normale thuisuur). Dat voedt de signalering van *allebei weg* en staat in de avondmelding. Hele dagen en alles in het midden van de dag worden niet opgeslagen. De regels staan in `shared/werkagenda.ts`. |
| **Gmail-agenda** | De agenda van Niels komt elk uur binnen, alleen lezen, met volledige titels (ook privé) en op zijn naam. Het zijn gewone items: meeneem-lijstje, notitie en soort (bijvoorbeeld *Niet thuis*) blijven van jullie en blijven bij een synchronisatie staan. |
| **Uitlezen** | Bij Nieuw kies je *Uitlezen uit foto of tekst*: een schermafbeelding van een mail (zwembad, BSO, kinderopvang), een kaartje voor de schouwburg (ook als pdf), een bon, of geplakte tekst. Een taalmodel (de API van Anthropic) haalt er afspraken, taken en bonnetjes uit, ook een wekelijkse reeks als zwemles. Je ziet eerst wat het vond en bewaart het via het gewone formulier; er komt niets automatisch in de agenda. Alleen wat je kiest of plakt gaat naar Anthropic en de planner bewaart het niet (een bon-foto alleen als je het bonnetje bewaart). Alles wat het model teruggeeft wordt gecontroleerd (`shared/lezen.ts`): een datum die niet bestaat of een onbekend kind valt weg. Hoogstens 40 keer per dag. |
| **Delen vanaf de iPhone** | Stuur een schermafbeelding, foto, pdf (tot 4 MB) of stuk tekst via het deelmenu naar de planner. Het staat dan klaar op Vandaag (*nog uit te lezen*), en met meldingen aan krijgt die telefoon een bericht dat Uitlezen meteen opent. Apple laat een webapp niet zelf in het deelmenu, dus dit loopt via een Opdracht die je per telefoon één keer maakt; de stappen staan bij Instellingen → *Delen vanaf de iPhone*. Elke telefoon krijgt een eigen sleutel waarmee je alleen iets kunt klaarzetten, niet lezen; intrekken kan daar ook. Er gaat pas iets naar Anthropic als je op *Lees uit* tikt. Na het uitlezen wordt het bestand binnen twee dagen gewist; wat blijft liggen verdwijnt na een week. |
| **Parro** | De schoolagenda wordt elke drie uur opgehaald. Jouw notities en meeneem-lijstjes bij een Parro-item blijven bij een synchronisatie staan. **Meeneem-suggesties:** staat er in een bericht "neem gymschoenen mee" of een kopje "Meenemen:" met een lijst, dan stelt de app die dingen voor onder het item, met *Meenemen* (zet het in het lijstje) en een kruisje (niet nodig). Nooit automatisch, en alleen voor Parro-items die nog niet voorbij zijn (`shared/suggesties.ts`). |
| **Snel en offline** | De laatste stand staat op het toestel en verschijnt meteen bij openen. Wijzigingen staan er direct, nog voor de server antwoordt; mislukt het, dan draait de app het terug en zegt waarom. Zonder verbinding kun je lezen. Schrijven niet. |
| **Herinnering** | Elke avond om 19:00 (instelbaar) één pushmelding met alles van morgen, inclusief wat er mee moet en je eigen notities. Aanzetten met één tik vanaf Vandaag; daarna komt er meteen een testbericht op alleen dat toestel. |

---

## Installeren

### 1. Repository koppelen aan Netlify

Nieuwe site → *Import an existing project* → deze repository. Netlify leest
`netlify.toml` en hoeft verder niets ingesteld te krijgen:

- build: `npm run build`
- publish: `dist`
- functions: `netlify/functions`

### 2. Opslag in Supabase (EU)

De gegevens staan in een Supabase-database. Een EU-regio kies je bij het aanmaken
van het project en kun je daarna niet meer wijzigen, dus let daar nu op.

1. Maak een account op [supabase.com](https://supabase.com) en kies *New project*.
2. Kies bij **Region** een regio in de EU. *Central EU (Frankfurt)* is het dichtstbij.
   Londen en Zürich liggen buiten de EU.
3. Bewaar het databasewachtwoord in je wachtwoordmanager. De app zelf heeft het niet nodig.
4. Open in het project de **SQL Editor**, plak de inhoud van
   [`supabase/schema.sql`](supabase/schema.sql) en klik *Run*. Dat maakt de tabel en de
   beveiliging aan. Opnieuw uitvoeren kan geen kwaad.
5. Haal twee waarden op bij *Project Settings → API* en zet ze bij stap 3 in Netlify:
   - **Project URL** wordt `SUPABASE_URL`
   - de **geheime sleutel** wordt `SUPABASE_SERVICE_ROLE_KEY`. Dat is de `service_role`
     (of in het nieuwe scherm de *secret key*), **niet** de publieke `anon`/*publishable* sleutel.

> **De geheime sleutel geeft volledige toegang tot de database.** Hij staat alleen in de
> omgevingsvariabelen van Netlify, nooit in de code. De tabel heeft Row Level Security
> zonder policies, dus de publieke sleutel kan er niets uit lezen.

### 3. Omgevingsvariabelen instellen

Netlify → *Site configuration* → *Environment variables*. Zie ook `.env.example`.

| Variabele | Waarvoor |
|---|---|
| `SUPABASE_URL` | De project-URL uit stap 2. |
| `SUPABASE_SERVICE_ROLE_KEY` | De geheime sleutel uit stap 2. |
| `FAMILY_PASSWORD` | Het gedeelde wachtwoord waarmee jullie inloggen. |
| `SESSION_SECRET` | Lange willekeurige tekst waarmee de sessiecookie ondertekend wordt. |
| `PARRO_ICS_URL` | De iCal-link uit Parro. |
| `NIELS_ICS_URL` | Het geheime iCal-adres van Google Agenda (Niels). Leeg = niet gekoppeld. |
| `NIELS_WERK_ICS_URL` | Het iCal-adres van de werkagenda van Niels. Daar komen alleen de afspraken uit waarvoor hij vroeg weg is (voor 08:00) of laat thuiskomt (na 18:00), reistijd meegerekend; zie *Werkagenda* hieronder. Leeg = niet gekoppeld. |
| `IRENE_ICS_URL` | Idem voor Irene (Outlook of Hotmail): het gepubliceerde iCal-adres (ICS), met rechten *Alle details kunnen bekijken*. Leeg = niet gekoppeld. |
| `ANTHROPIC_API_KEY` | De API-sleutel van Anthropic, voor *Uitlezen uit foto of tekst*. Leeg = de knop staat er niet. |
| `ANTHROPIC_MODEL` | Optioneel: een andere modelnaam. Standaard `claude-sonnet-5-5`; kies bij een time-out een snellere, zoals `claude-haiku-4-5-20251001`. |
| `VAPID_PUBLIC_KEY` | Voor pushmeldingen. |
| `VAPID_PRIVATE_KEY` | Voor pushmeldingen. |
| `VAPID_SUBJECT` | `mailto:` plus je e-mailadres. |

`SESSION_SECRET` maak je zo:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

De push-sleutels maak je zo:

```bash
npm run vapid
```

> **De Parro-link is een wachtwoord.** Wie hem heeft, kan de volledige schoolagenda
> lezen. Zet hem daarom alleen in de omgevingsvariabelen — nooit in de code, nooit in
> een commit. Kun je hem niet meer terugvinden of is hij uitgelekt? Vraag in Parro een
> nieuwe link aan; de oude vervalt dan.

> **Dat geldt ook voor het geheime adres van Google Agenda.** Je vindt het onder
> *Instellingen voor mijn agenda* → *Agenda integreren* → *Geheim adres in iCal-indeling*.
> Is het uitgelekt, kies dan op dezelfde plek *Geheime link opnieuw instellen*; de oude
> vervalt, en je zet de nieuwe in Netlify.

### 4. Op je telefoon zetten

- **iPhone**: open de site in Safari → deelknop → *Zet op beginscherm*. Meldingen
  werken op iOS **alleen** vanaf het beginscherm, niet in de browser zelf.
- **Android**: Chrome biedt *App installeren* aan in het menu.

Daarna in de app: *huisje rechtsboven → Instellingen → Meldingen aanzetten*. Doe dat op elk toestel
apart; de melding gaat naar alle toestellen die je hebt aangemeld.

---

## Lokaal ontwikkelen

```bash
npm install
npm run dev        # via netlify dev, inclusief de functions
```

Zonder Netlify CLI werkt alleen de voorkant:

```bash
npm run dev:vite
```

Andere handige commando's:

```bash
npm test           # parsers, reeksen, herinnering, opslag, het databaseschema en kleurcontrast
npm run build      # typecheck + productiebuild
npm run test:e2e   # browsertest op telefoonformaat (eerst bouwen; zie hieronder)
npm run icons      # maakt de PWA-iconen opnieuw (de vijf dieren; vraagt Playwright)
npm run vapid      # maakt nieuwe push-sleutels
```

Wil je de app bekijken zonder Netlify:

```bash
npm run build && node tests/mock-server.mjs   # http://localhost:4173, wachtwoord: test
```

Die server draait de échte API-code uit `netlify/functions/api.ts`, met alleen de
opslag vervangen door geheugen (`tests/memory-store.ts`) en voorbeelddata uit
`tests/fixtures.mjs`. Wat daar werkt, werkt dus ook op Netlify — op de opslag na.

**De browsertest** (`tests/e2e.mjs`) opent de app op een telefoonformaat en controleert wat de
gewone tests niet kunnen: dat geen scherm breder wordt dan de telefoon (320, 360 en 390 px,
ook met een lange uitnodiging als beschrijving), verwijderen met ongedaan maken, vegen, de
snelkeuze bij boodschappen, de tijdkeuze per vijf minuten, *Meer opties* en bonnetjes (foto kiezen,
aanvullen, zoeken, verwijderen en de garantie bij Regelen). Hij start zelf een
testserver op poort 4180. Je hebt Playwright nodig (`npm i -g playwright`); een mislukte
controle zegt in gewone taal wat er niet klopt. Draai hem na elke wijziging aan het uiterlijk.

---

## Hoe het in elkaar zit

```
index.html            de PWA-schil
src/                  React-app (Vite, TypeScript)
  views/              de schermen
  components/         formulieren en herbruikbare onderdelen
  lib/                api-client, state, snelinvoer-parser
shared/               types, datumhulp, signalering en de opslagregels (rules.ts), gedeeld met de backend
netlify/functions/    api.ts (alle endpoints), sync-parro.ts, send-reminders.ts, purge-receipt-files.ts
netlify/lib/          opslag, sessie, iCalendar-parser, pushmeldingen
public/               service worker, manifest, iconen
supabase/             schema.sql: de tabel en de beveiliging
tests/                tests, plus een testserver om de app te bekijken
```

**Opslag.** De data staat in Supabase (Postgres). Elke soort gegevens is één rij in de
tabel `kv` met een jsonb-document; voor de gegevens van één gezin is dat ruim genoeg
en het houdt de app eenvoudig. Een versienummer voorkomt dat jij en Irene elkaars
wijziging overschrijven: slaan jullie tegelijk iets op, dan krijgt de tweede een
conflict en wordt zijn wijziging opnieuw toegepast op de verse gegevens. Dat
controleren en schrijven gebeurt in één databaseopdracht (`kv_write` in
`supabase/schema.sql`), dus er kan niets tussendoor komen.

De code is in drie lagen verdeeld: `netlify/lib/kv.ts` (logica, kent Supabase niet),
`netlify/lib/supabase-backend.ts` (de aanroepen) en `netlify/lib/store.ts` (koppelt
ze). De rest van de app kent alleen `read`, `update`, `overwrite` en `readAll`.

**Eén set regels voor opslaan.** Hoe een agenda-item of taak wordt bewaard (wat blijft staan,
wanneer een taak als afgerond telt) staat in `shared/rules.ts`. De server gebruikt het om
op te slaan en de app om het resultaat alvast te tonen terwijl het verzoek onderweg is, dus
wat je ziet kan niet afwijken van wat daarna bewaard wordt. Wijzig je zo'n regel, dan doe je
het op één plek, en `tests/rules.test.ts` laat zien of het nog klopt.

**Inloggen.** Eén gedeeld wachtwoord, vergeleken via een HMAC zodat de vergelijking
niets over de lengte verraadt. De sessie is een cookie die met `SESSION_SECRET`
ondertekend is en 90 dagen meegaat: HttpOnly, Secure, SameSite=Lax.

**Parro.** `netlify/lib/ics.ts` is een eigen, tolerante iCalendar-parser: regelvouwing,
`VALUE=DATE`, `TZID`, UTC-tijden, `RRULE` (FREQ, INTERVAL, COUNT, UNTIL, BYDAY) en
`EXDATE`. Datums worden vastgelegd als `YYYY-MM-DD` in Nederlandse tijd, zodat een
schooldag nooit door een tijdzone een dag opschuift. Items die uit de feed verdwijnen
worden opgeruimd — tenzij je er zelf een meeneem-lijstje aan hebt gehangen.

**Herinneringen.** `send-reminders.ts` draait elk uur en verstuurt alleen op het
ingestelde uur in `Europe/Amsterdam`. Daardoor hoeft er bij de overgang naar zomer- of
wintertijd niets aangepast te worden. Een dag wordt hoogstens één keer verstuurd.

---

## Privacy

In deze app staan gegevens van andere mensen: namen en telefoonnummers van ouders van
klasgenootjes, en van oppassen. Een paar dingen om in gedachten te houden:

- **Waar de data staat.** In Supabase, in de EU-regio die je bij het aanmaken van het
  project hebt gekozen. Dat geldt voor de opslag.
- **Waar de data langskomt.** De Netlify-functies die de data lezen en schrijven
  draaien standaard in de VS (Ohio). De gegevens staan dus in de EU, maar gaan bij
  gebruik wel even door een server in de VS. De regio van de functies aanpassen kan
  alleen op een betaald Netlify-plan (*Cloud compute → Functions → Region*). Voor een
  gezinsagenda is dit meestal acceptabel, maar je moet het weten.
- **Back-ups.** Het gratis Supabase-plan maakt geen back-ups. Een betaald plan (Pro)
  maakt dagelijks een back-up en bewaart die 7 dagen.
- **Pauzeren.** Supabase pauzeert gratis projecten die een week nauwelijks worden
  gebruikt. Door de geplande synchronisatie en herinnering is er elk uur activiteit,
  maar dat is niet gegarandeerd. Je kunt een gepauzeerd project binnen een jaar
  herstellen in het Supabase-dashboard.
- De app is alleen bereikbaar met het gezinswachtwoord. Kies een goed wachtwoord en
  deel het niet buiten het gezin.
- Verwijder contacten van klasgenootjes als de klas verandert en je ze niet meer nodig
  hebt. Bewaren wat je niet gebruikt is de makkelijkste manier om iets te laten
  uitlekken.
