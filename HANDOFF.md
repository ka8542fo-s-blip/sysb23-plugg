# Överlämning — SYSB23 Plugg

Du tar över en avslutad arbetsperiod (senaste svepet 2026-09-08). Allt nedan
är byggt, testat i webbläsare och driftsatt; verifiera inget i onödan. Läs
avsnitten "Regler", "Ogranskat", "Frågor till Björn" och "Medvetet inte
byggt" innan du rör innehåll.

## Vad projektet är

Pluggsida för kursen SYSB23 (Lunds universitet, Ekonomihögskolan). Vite +
React 18 + Tailwind, ren SPA utan backend. All progress i `localStorage`
under prefixet `sysb23:`. All UI-text på svenska.

- **Repo:** https://github.com/ka8542fo-s-blip/sysb23-plugg (publikt; `gh` är inloggad som ka8542fo-s-blip)
- **Live:** https://ka8542fo-s-blip.github.io/sysb23-plugg/ — varje push till `main`
  bygger och publicerar via `.github/workflows/deploy.yml` (~40 s). Vänta in
  körningen med `gh run watch` och verifiera live efter varje push.
- **Dev-server:** `preview_start {name: "sysb23-plugg"}` (`.claude/launch.json`), port 5173.
- **Test:** `npm test` = 859 fall (node:test, `scripts/*.test.mjs`), alla gröna 2026-11-30.
- **Kursmaterialet ligger lokalt, aldrig i repot:** decken i
  `~/Desktop/Skola/SKOLA T3/___Lectures_export` (nya HT26-decken Fö1, Fö2–3,
  Fö4, Fö5, Fö7). **Fö6 finns i HT2026-version sedan 2026-09-30:**
  `06-normalization-and-normal-forms-new.pdf` (152 bilder, Beamer, bara
  Björn; användaren flyttar den dit — låg först i
  `~/Downloads/___Lectures_export (1)/`). Gamla `06-normal-forms-normalization.pdf`
  är ersatt och ska inte användas som källa. Övningshäftet ligger bredvid, i
  `~/Desktop/Skola/SKOLA T3/sysb23-database-exercises.pdf` (inte i exportmappen),
  extentorna i `~/Desktop/Skola/SKOLA T3/Previous_e_ams_export` (omtentan
  24 okt 2025, uppsamlingen 25 maj 2026; ordinarie 16 sep 2025 finns som
  riktig export i `~/Downloads/`, filen i exportmappen är en trasig
  Inspera-laddningssida på 35 KB). Läs PDF:er med pdf-parse i scratchpad;
  understrykningar i häftets facit syns bara om sidorna renderas som bilder
  (`render.swift` i scratchpad gjorde det). Promptfilerna
  `CC-prompt-stor-uppdatering-tentan.md`, `CC-prompt-modellverkstad.md` och
  `cc-prompt-fo4-ht2026-uppdatering.md` är gitignorerade eftersom de återger
  Björns material; övriga prompt-md-filer ligger publikt (användaren informerad).

## Arkitekturen — manifestet styr allt

`src/data/index.js` är sanningen. Varje delkurs har `views` (vilka flikar den
får; Hem och Schema är globala), sitt innehåll och `readingIntro`/`examNote`.
Navigation, Hem-genvägar, statistik och "Plugga till denna tenta" läser
manifestet — inga delkursvillkor utspridda i koden. **id ≠ nummer** för
kapitel: allt UI läser `chapter.number`.

## Vad sajten innehåller

| Delkurs | Status | Har |
|---|---|---|
| strategi | komplett | 11 kapitel (kap `digital` = nr 9 ur Weavers föreläsning 1; kap9/kap10 är nr 10/11), 14 ämnen, 124 termer, 71 frågor (designregler i filens kommentar, mätskript `scripts/check-fragebank.mjs`), 4 essäer, `practiceBy: "chapter"`. Tillägg 2026-09-09 ur Weavers föreläsning 2: kapitel 2 value creation/value capture, kapitel 6 stuck in the middle + omskrivet RBV-avsnitt med VRIO och de tre imitationshindren + nya avsnitt "Dynamiska förmågor" (Teece: sensing/seizing/transforming) och "Sex sätt att nå uthållig konkurrensfördel" + omskrivet Mintzberg-avsnitt med Waters fem termer och Honda/Netflix, kapitel 8 hållbarhetens tidslinje (CSRD) och "Tre termer att hålla isär: CSR, TBL och ESG" (internt/externt är det som prövas). Sju frågor str-q67…73, sju ordlistetermer, essächecklistan för lärande organisation har de tre godtagbara perspektiven |
| databaser | komplett mot tentan | se nedan |
| process | aktiv (2026-09-29) | se "Processorienterad verksamhetsutveckling (BPM)" nedan |
| sakerhet | aktiv (2026-11-13, utbyggd 22, 24, 25 och 30 nov) | Karta (egen flik: helhetsmodell på en zoombar yta med essärecept, 30 nov), Läs (sammanfattning med lärarens poäng och fokus, tre föreläsningar, 16 bokkapitel, ordlista), Öva (tentans tre flervalsdelar: Gamla tentor, Föreläsningarna, Bokkapitlen), Essä (lärarens exempel + 9 scenarioessäer), Tenta (fem fasta provtentor i årets format, Provtenta 1 mest sannolik, 30 nov), Uppgifter — se "Säkerhet i informationssystem" nedan |
| arkitektur | aktiv (2026-11-13) | Lärarens tre moduldokument på svenska (22 nov): Moduler (12 moduler med frågorna på sidan), Öva (136 frågor + 53 förklarakort), Statistik — se "Verksamhetsarkitektur" nedan |

**Databaser** (`views: las, sql, modell, tenta, ova, statistik`; Prov medvetet borta):

- **Läs:** 11 kapitel i `data/databaser/reading.js` — id/nummer: kap1=1
  (grunder, med "Så ser tentan ut"), kap2=2, kap3=3, kap4=4, kap5=5,
  svaga=6 (svaga entiteter, Crow's Foot, "Att läsa påståenden ur ett
  diagram" med tre genomgångar), kap6=7 (transformation, sex regler),
  kap7=8 (normalformer med tentans två former), kap8=9 (fysisk design med
  tentans instruktioner för uppgift 2), kap9=10 (SQL: att resonera fram en
  fråga, byggt baklänges från uppgift 4), kap10=11 (applikationsutveckling:
  Java och JDBC, 2026-10-08, ur Fö8–9 efter Björns besked att HT26-tentan
  har en Java-fråga; ämnet `applikation` med `examWeight: "låg"`; sedan
  2026-10-26 bygger "Så kan det komma på tentan" och "Mallen för en
  DAO-metod" på Björns exempeltenta). 13 ämnen
  i `topics.js`, 125 ordlistetermer, 14 SVG-figurer (`components/knowledge/diagrams/`,
  `[[diagram:namn]]` som ensamt stycke; namnen i `ids.js` är ett API mot
  reading.js, låst av `scripts/diagram-ids.test.mjs`).
- **Öva:** 73 frågor i `questions.js`, fördelade 4/4/5/7/7/7/5/10/7/9/8 på
  kapitel 1–11 (omviktat mot tentan 2026-09-07; kapitel 11:s dbq-63…70
  tillagda 2026-10-08), former: vanliga, med
  `diagram` (ett av sajtens diagram som underlag) och med `context`
  (förformaterat block). Två frågor parkerade i `questions-pending.js`
  (db1-12, db1-14 — Fö1-mekanik utanför kapitlen). Balanstestet
  `scripts/fragebank-balans.test.mjs`: 4–10 per kapitel, spridning ≤ 1,25
  utom `LENGTH_FLAGGED` (db4-12, 14, 26 med skäl), positioner, kvot
  0,9–1,1, unikt längst ≤ 25 %, giltiga diagram-id, under hälften "Ja" per
  diagram. Öva utan pass: se "Vyer och särdrag".
- **SQL-sidan (omgjord 2026-11-02):** fyra lägen i `views/SqlWorkshop.jsx`:
  Ämnen, Tentanivå, Slump och Fritt läge. Ämnen och Tentanivå är samma form,
  sektioner med uppgifter (`lib/sqlTracks.js`), och visas som en översikt
  (`TrackOverview`) eller en öppen uppgift (`TaskView`). Ingen lång lista:
  uppgifterna är numrerade rutor (`TaskTile`, samma form som Tentafrågor i
  Öva), Nästa går över sektionsgränserna, och uppgiften hamnar överst vid
  byte. `TaskCard` är samma kort i Ämnen, Tentanivå och Slump. Inget skriver
  över svaret: Visa lösning visar facit under svaret, bara Nollställ tömmer
  rutan (Rensa finns kvar i Fritt läge). `HelpRail` är spalten med Tabeller och
  Genomgång, på smal skärm utfällbara knappar. Senaste uppgift, öppen eller
  översikt (`sqlOppen`), vald hjälpflik (`sqlHjalp`) och pågående slumpövning
  (`sqlSlumpUppgift`) sparas.
- **Tentanivå (2026-11-02, `sqlExamBank.js`):** 50 frågor i tentans form.
  Sektionerna går från join och gruppering till sammansatta frågor, sedan
  tentornas egna uppgift 4 (id `sql-tenta:<tentaId>`, gamla `{ code, solved }`
  migreras av `loadSqlProgress`), Reader/Book/HasRead (sql-54…62) och
  överkurs. tn-01…38 körs på tentans tabeller med fler rader (`BANK_TABLES`)
  och på dolda ändrade värden (`BANK_CONTROL`), så att inskrivna värden inte
  går igenom. `sql-exam-bank.test.mjs` kör facit, `also` (andra rätta svar)
  och `traps` (fel som inte får gå igenom). Rättas av `gradeTask4`, som nu
  räknar AVG(kolumn) i heltal som SQL Server (`integerAvg`) och godtar
  decimalsnitt med CAST. Alla frågor ligger i `course.sqlExercises`, så
  bockar, Hem och Statistik fungerar som vanligt.
- **Typkontrollen (2026-11-02, `lib/tsqlTypes.js`):** SQLite säger inget när
  text möter tal (text är alltid större), så `WHERE Code >= 2` släppte igenom
  alla rader och kunde bli rättat som rätt. `checkConversions` läser frågan till
  uttryck, tar typerna ur tabelldefinitionerna (`PRAGMA table_info`) och går
  igenom de faktiska värdena: går något värde inte att göra om stoppas frågan
  med plats och SQL Servers felmeddelande. Körs i `checkExercise` och
  `gradeTask4`, efter att frågan har gått att köra, och i Fritt läge som
  varning. Bara det säkra flaggas: okänd tabell eller funktion ger inget besked.
  Täcker inte värden som räknas fram (SUBSTRING, LEFT, sammanslagning), CASE-grenar
  med blandade typer, UNION mellan text och tal, SUM på text eller tilldelning i
  SET och VALUES. `sql-conversions.test.mjs` kör alla referenslösningar och
  kontrollerar att de har lästs till slutet. Samma tolkning stoppar text i
  dubbla citattecken (2026-11-03): `WHERE StudentNo = "S1"` är ett namn i SQL
  Server (Invalid column name, i VALUES Msg 128), medan SQLite gör om ett namn
  som inte finns till text. Ett namn som finns i frågans tabeller, eller ett
  alias i ORDER BY, flaggas inte.
- **SQL Server-regler (2026-11-02, utökade 2026-11-03, `lib/tsql.js`):** det
  SQL Server stoppar men SQLite kör ger `{ raw, line, message }`: SQL Servers
  felmeddelande och "SQL Server skulle stoppa frågan på rad N (…): …".
  `checkTsqlRules` (utan tabellerna): kolumn utanför GROUP BY i SELECT, HAVING
  (Msg 8121) och ORDER BY (8127); alias från SELECT i WHERE, GROUP BY och
  HAVING (207; inte ett alias som också är kolumnnamn eller definieras av en
  delfråga, WITH eller CREATE TABLE i samma fråga); JOIN utan ON; delfråga i
  FROM utan alias; ORDER BY utan TOP i underfråga, delfråga, WITH och vy
  (1033); LIMIT; SQLite-funktioner som IFNULL, SUBSTR, LENGTH, GROUP_CONCAT,
  INSTR och MAX(a, b) (195/174); `==`; värde där ett villkor krävs, som
  `HAVING COUNT(*)` och `WHERE Grade` (4145); SELECT DISTINCT sorterad på
  något utanför SELECT (145). Syntaxfelen går först, och av dem det första i
  texten. Med tabellerna: `checkScalarSubqueries` (512, också korrelerade
  underfrågor och underfrågor i SELECT), `checkDivisionByZero` (8134) och
  `checkIdentityInsert` (544, och 213 utan kolumnlista; bara DML-övningar).
  Det som beror på raderna avgörs med en kontrollfråga på de rader där SQL
  Server säkert räknar ut uttrycket: frågan på översta nivån (inte en vy, inte
  EXCEPT/INTERSECT, inte med TOP), där de andra villkoren i WHERE är sanna, och
  aldrig inuti CASE, IIF, COALESCE, ISNULL, NULLIF, IN-lista, BETWEEN eller
  OR. En form som en regel inte känner igen släpps igenom. Fritt läge
  (`checkFreeQuery` i `sqlCheck.js`) kör frågan och visar det som varning,
  också GROUP BY-regeln, som förut stoppade där; bara det motorn inte kan köra
  (`raw: null`) stoppas. Giltig T-SQL som SQLite saknar skrivs om i
  `toSqlite`: TOP i en underfråga, ALL/ANY, CONVERT, N'text', dbo.Tabell,
  COUNT_BIG, (fråga) EXCEPT (fråga) och avslutande GO, och sedan 2026-11-11
  LEFT/RIGHT (`SUBSTR(x, 1, n)` och `SUBSTR(x, -(n), n)`), YEAR/MONTH/DAY och
  DATEPART (`CAST(STRFTIME(…) AS INTEGER)`), DATEDIFF för day, month och year
  (skiften mellan datumen som SQL Server räknar, inte tid), schemat i
  `[dbo].[Tabell]`, kolumnlistan i `(SELECT …) AS t (a, b)` och INSERT utan
  kolumnlista i en tabell med IDENTITY. Omskrivningarna ligger i
  `rewriteFunctions`, `rewriteDerivedColumns` och `listColumnsWithoutIdentity`
  och bygger sina tokens med `tokenize`, så att `+` intill dem fortfarande
  känns igen som text eller tal. Kolumnlistan läggs under en tom rad med
  namnen (SQLite tar namnen från första raden) med `COLLATE NOCASE`, annars
  blev text i den jämförd skiftlägeskänsligt. INSERT-omskrivningen behöver
  tabellens kolumner: `toSqlite(sql, tableInfoFrom(run))`, där `run` är SQLite
  mot databasen (checkExercise och Fritt läge skickar den), och tabeller som
  samma körning skapar kommer ur CREATE TABLE. + slår ihop text bara
  när ingen sida är ett tal: `'5' + 1` är 6 som i SQL Server, och tentans
  textkolumner (StudentNo, Name, Address, Code) räknas som text.
  `WITH TIES`, `APPLY`, `Antal = COUNT(*)` och DATEDIFF/DATEPART med en annan
  datumdel än year, month och day går inte att köra och ger ett eget besked. Tentans frågor godtar kolumner i annan ordning, och avrundade
  decimaler (±0,05) godtas överallt. `sql-server-rules.test.mjs` har varje
  regel med flaggat fall och närmaste giltiga form, och kör alla
  referenslösningar (övningar, Tentanivå med `also`, slumpgeneratorn) genom
  alla regler, och ett svep av giltiga elevformer som varken får flaggas
  eller ge fel i SQLite. Jämförelse mellan text och ett funktionsresultat
  (`LEFT(Name, 1) = 'a'`, SUBSTRING, LOWER) är skiftlägeskänslig, eftersom
  SQLite bara låter kolumnerna vara NOCASE; SQL Server är okänsligt. Giltig
  T-SQL som motorn fortfarande inte kör (provat 2026-11-11, "no such function"
  eller syntaxfel): DATEADD, DATENAME, EOMONTH, CEILING, STR, STUFF, SPACE,
  PATINDEX, ISNUMERIC, ISDATE, TRY_CAST, TRY_CONVERT, CHOOSE, DATALENGTH,
  TRANSLATE, NEWID, TOP n PERCENT, OFFSET … FETCH, SELECT … INTO, DECLARE,
  WITH (NOLOCK), tabellkonstruktorn `(VALUES …) AS v (a, b)` och
  `PRIMARY KEY IDENTITY` på samma kolumn (IDENTITY först går).
- **SQL-editorns indrag (2026-11-02):** `lib/sqlIndent.js` (ren logik,
  `scripts/sql-indent.test.mjs`), `SqlEditor.jsx` och `FormatButton.jsx`.
  Fyra blanksteg per steg; JOIN och AND/OR ett steg in, satsord och ")"
  hoppar till sin nivå när ordet är färdigskrivet (blanksteg, "(" eller
  Enter) och rör bara den egna raden. Ändringar går via `execCommand`, så
  att Ctrl/Cmd + Z fungerar. Formatera ändrar bara blanktecken, behåller
  radbrytningar inuti en sats och lämnar annat än SELECT/WITH orört. Fliken
  Tenta har `auto={false}`: bara Tab/Shift+Tab, som på Inspera. Stilen är
  tentafacits: kodstandarden säger inget om indrag i frågor, tentorna saknar
  facit och häftet har ingen SQL. Föreläsning 2-3 har JOIN i vänsterkanten
  och tre blanksteg; vill man följa den ändras JOIN-regeln på två ställen
  i `sqlIndent.js` (`targetIndent` och `formatStatement`).
- **Kodrutornas kortkommandon (2026-11-06, användarkrav):** som i VS Code,
  ⌘ på Mac och Ctrl annars (`lib/keys.js`; Ctrl på Mac lämnas åt textfältets
  egna Ctrl+A och Ctrl+K). **⌘A** markerar bara rutans text: textfältet gör
  det självt, och ett klick i SchemaEditors ram (rubrikraden, radnumren) ger
  textfältet fokus, ett radnummer markerar sin rad. I Java-flikens
  skrivskyddade kodblock (`CodeBlock.jsx`) markerar ⌘A bara koden. De ljusa
  facit-`<pre>` i SQL, DDL och Tenta har det inte. **⌘K ⌘F** (F med eller
  utan ⌘, inom två sekunder; annan tangent avbryter) formaterar hela rutan
  i ett ångringsbart steg, och markören följer med (`lib/textEdit.js`,
  `formatField`). Det finns i SQL (`formatSql`, samma som Formatera, som
  nu också behåller markören), Java (`formatJava`) och DDL i Modellera
  (`formatDdl`). Det finns inte i fliken Tentas rutor, som är som på
  Inspera, och inte i notationsrutorna i Modellera (övningstentornas
  Java-ruta har det). Java (2026-11-15): `tidyJava` lägger först ut koden
  som VS Code:s Java-formaterare — { sist på raden, } på egen rad, } else /
  } catch / } finally ihop, en sats per rad, mellanrum runt operatorer (inte
  i generiska typer), efter komma och if/for/while/try/catch, högst en tom
  rad och ingen direkt efter { eller före }; en radbrytning efter
  //-kommentar tas aldrig bort. Bara blanktecken ändras, så markören följer
  med via `mapOffset`. Sedan räknas indraget om. `lib/codeIndent.js`
  ändrar i DDL bara blanktecken i radernas början och slut: lösningsförslagens
  stil (fyra per {, åtta efter "(" sist på raden, åtta för fortsatt sats,
  fyra för if/else utan klamrar, try-huvudets andra resurs under den
  första), strängar, textblock och kommentarstext orörda. DDL behåller det
  steg man skriver med (två som mallen, fyra som facit). Tester:
  `scripts/code-indent.test.mjs` (alla Java-lösningar och allt DDL-facit
  återskapas ur platt och slumpat indrag).
- **SQL-verkstad:** 53 övningar i 9 ämnen (`sqlExercises.js`), i
  genomgångens ordning (`order` per nivå). Nivå 9 (id n9) ligger över tentans
  nivå. Nivån `tenta` (sql-54…62, Reader/Book/HasRead(Rating) i
  `hospitalSeed.js`) visas i Tentanivå. T-SQL först, översatt till SQLite
  (`lib/tsql.js`).
- **Modellera:** fyra flikar som tentans modelleringsuppgifter.
  *Läsa diagram* (uppgift 1): `statementExercises.js`, fyra uppgifter, en
  per diagram i kapitel 6 (föreningen, biblioteket, rederiet), tio
  påståenden var med under hälften sanna, plus häftets uppgift 3
  (`stmt-haftet3`, 12 påståenden, 7 sanna enligt häftets facit, undantagen
  från tentaformens gränser i `statements.test.mjs`; figuren är modell-
  figuren `stmt-haftet3`, `Statements.jsx` ritar via `ExerciseFigure`), tentans poängregel i
  `lib/statementScore.js` (+5/−3/0, alla och endast de sanna = 25, summan
  golvad vid 0), per påstående skäl; klar när markeringen är exakt rätt.
  *ER-diagram till schema*: `modelExercises.js`, häftets 4–9 plus egen
  uppgift 10 (kedjade svaga entiteter), rättaren `lib/modelCheck.js`
  (mängdjämförelse, FK på vad de refererar, namn =
  anmärkning, facit som alternativ), live-vy i häftets form
  (`SchemaView.jsx`), figurer i `components/model/` (Chen + Crow's Foot i
  Visual Paradigm-stil; entitetsruta pine, nyckel brass, relationslinjer
  och N-märke i delkursens koboltblå — användarkrav 2026-09-09 på tydligare
  färger). **Inmatningsformen (2026-09-09, användarkrav):** föreläsningens
  blockform som Björn skriver den — `Teacher(`, attributen ett per rad,
  `CK₁ = {…}`, `PK = CK₁`, `FK (…) REF T(…)`, avslutande `)` på egen rad;
  släpande komman och tabbar tillåtna, små siffror ₀–₉ = vanliga, `PK1 =
  CK1` och `FK` utan kolon tillåtna, `{a, b)` tolereras. `unfoldBlocks` i
  modelCheck.js vecklar ut blocken med originalradnummer i felen;
  enradsformen fungerar fortfarande.
  *ER-diagram till DDL* (2026-10-05, tentans uppgift 2): `ddlExercises.js`,
  häftets 18–22 (18 omritad i Chen från häftets UML) plus E1–E4 på
  befintliga figurer (förening = kapitel 9:s facit, bibliotek, rederi,
  Festival). Vy `views/DdlModeling.jsx`, rättare `lib/ddlCheck.js`: egen
  parser för CREATE TABLE-delmängden (inte tsql.js/sql.js — IDENTITY och
  PK-constrainten försvinner i toSqliteDdl, SQLite är slappare och
  felraderna skulle peka på omskriven kod). Jämför struktur: tabeller via
  namn/alias (skiftläge, _, å/ä/ö fälls) eller kolumnöverlapp, FK-kolumner
  via måltabell (unära par som multimängd), PK och UNIQUE som mängder.
  Tabellordningen bedöms inte (2026-10-29, användarbeslut): häftets egna
  facit 18–20 står i en ordning som inte går att köra. En FK mot en tabell
  längre ner ger bara ett tips (`tips` i parseDdl/checkDdl, visas också vid
  Rätt). REFERENCES mot en kolumn som inte finns i måltabellen är däremot
  ett fel (`kind: "referens"`, rättningen fortsätter, Tenta drar 2 p).
  Stavfel i reserverade ord (CREAT, CONSTRANT) ger "X är felstavat — skriv
  Y". **Syntaxfel stoppar inte rättningen (2026-11-16, uppdrag
  `cc-ddl-rattning-tolerant.md`):** parsern noterar varje fel med radnummer
  i `syntax` och fortsätter som om det saknade fanns — tabell utan ");" före
  nästa CREATE TABLE avslutas där, saknat kommatecken mellan rader sätts in,
  kolumnlista utan ")" stängs, ";" för mycket eller i stället för "," hoppas
  över, stavfel och PK/FK/UQ/REF läses som det avsedda ordet; annat hoppas
  över till nästa rad i tabellen. Kolumner i constraints som inte finns, FK
  med fel antal kolumner och två IDENTITY räknas också som syntaxfel.
  "parse-error" bara när ingen tabell med kolumner gick att läsa
  (`NOTHING_PARSED`). Med syntaxfel blir status högst "partial"; Modellera
  säger "Rätt i sak, men koden går inte att köra som den står" och markerar
  inte uppgiften klar. Facit i appen är strukturdata, och toDdl() sorterar alltid refererade
  tabeller först, så appens facit kan inte visa häftets ordning.
  Facit är strukturdata (kind entity/weak/junction/multivalued, surrogate,
  columns, fks med notNull/rel/tag, unique, oneToOneUnique), `folded` =
  relationer som blir FK-kolumner (förklarar en överflödig tabell),
  `composites`. Fel bär regeltaggar (surrogat, naturlig nyckel, svag
  entitet, total deltagande, 1:N, M:N, unär, flervärt) plus tabellens
  "varför". Facit skrivs ut av `toDdl` i tentans form, refererade tabeller
  först. Tester: `ddl-check.test.mjs`. **Häftets facitavvikelser:** 19
  saknar komma i C (efter BID) och R4 (efter DID) — rättat; 21:s 1:1 R3
  har ingen UNIQUE på C.DID — sajtens facit har den, svar utan godtas
  med en anmärkning (oneToOneUnique); 18–22 skapar refererande tabeller före refererade (kör inte i
  den ordningen). Häftets facittext ligger inte i repot.
  Kodrutan `SchemaEditor.jsx` (prop `subscripts={false}` i DDL-fliken): mörk
  yta (ink/paper-tokens), radnummer, Tab/Shift+Tab indrag, Enter behåller
  indraget och drar in efter "(", knappar ₁–₄ och Option/Alt + siffra (även Ctrl + siffra) sätter in
  små siffror; etiketten säger ⌥ Option på Mac. Facit visas efter Rätta även vid tolkningsfel. OBS:
  browserpanelens `key`-verktyg når inte Reacts onKeyDown — testa
  tangenterna med dispatchade KeyboardEvent i javascript_tool. *Normalisering till 3NF* (ombyggd 2026-09-30 till rit- och analysyta):
  `normalizeExercises.js` har 64 poster — häftets 10 (16 relationer,
  `nfOnly`: bara normalform, ingen nedbrytning), 11–13 (38) och 10 egna
  (`exercise: "egen"`, en fälla var i `trap`, visas efter Rätta/Visa
  facit). **FD-motorn** `lib/fd.js` körs i appen och i testerna: `closure`,
  `allCandidateKeys` (alla), `prime`/`nonPrime`, `isSuperkey`,
  `highestNF` → 1|2|3 + `violations` ({fd, index, type partial|transitive,
  attr, ck, via}) valda bland de GIVNA beroendena (härlett partiellt bara
  om inget givet visar 2NF-brottet), `isLossless` (exakt tablåprov) +
  `losslessSteps` (Fö6:s test två delar i taget som förklaring),
  `isDependencyPreserving`/`dependencyReport` (closure av unionen av
  lokala beroenden, inte "samma relation"), `projectFds`, `relationNF`.
  `lib/normalize.js` bygger motiveringstexterna och faciträttningen av
  nedbrytningen ovanpå den (oförändrad princip: annan nedbrytning än
  facits godtas inte, eftersom övernormaliseringar klarar lossless och DP).
  **Ritytan** `components/fd/FdCanvas.jsx`: eget SVG + pointer events,
  värld 640×420, ruta 46 (`lib/fdDiagram.js`: modell, geometri — pilar åt
  båda hållen ritas som två raka parallella pilar ±7 från mittlinjen, en
  pil som skulle gå genom en annan ruta böjs —, träffprov,
  `compareDrawing` mot givna beroenden som par (vänsterled, attribut),
  `arrowTypes`, autolayout `layoutFromFds`). Verktyg Flytta/Pil;
  hylla + "Lägg ut alla"; pil via handtagsprick eller tryck källa → mål;
  grupp = sammansatt determinant (shift-klick/ram + G/Gruppera, eller
  släpp en ruta på en annan: mittpunkten inom målrutan → ny grupp, inom en
  grupps ram → läggs till; dra ut en ruta ur gruppens ram som den var vid
  dragstart → lyfts ut, en grupp med en ruta kvar upplöses och dess pilar
  flyttas till rutan; `dropOutcome`/`applyDrop`/`leaveGroup`/`joinGroup`
  i `fdDiagram.js`, markering "Släpp: gruppera" + streckad inre ram under
  dragningen; ångra-historiken `historyReducer` ligger också där); Delete,
  ⌘Z/⇧⌘Z, piltangenter, Tab, bokstavstangent sätter bokstav på markerad
  ruta. Inget frihandsläge (borttaget 2026-10-03 med `lib/strokes.js` och
  dess tester). Bokstäver: chips + tangent, ingen handskriftsigenkänning
  (se "Medvetet inte byggt"). "Rita från
  FD:erna" syns först när en pil ritats eller efter "Visa ritahjälp".
  "Kontrollera ritningen": saknade pilar streckade, fel röda. Efter Rätta:
  partiell pil röd med P, transitiv brass med T, legend under. Pilar ser
  alltid likadana ut: en ny pil markeras inte, och en pil du själv klickar
  på får bara en svag kontur (halo) — ingen annan färg eller tjocklek;
  färg kommer bara från Rätta (och från "Kontrollera ritningen", som
  markerar felaktiga pilar röda). "Lägg ut alla" på en tom yta ger ett
  kompakt rutnät (högst tre per rad). Smal yta
  (< 520 px, mätt direkt + resize + ResizeObserver, som inte avfyras i en
  dold flik): kvadratisk vy zoomad mot innehållet. Testa i browserpanelen
  med syntetiska PointerEvent på `svg[data-fd-surface]` (världskoordinater
  → klient via `getScreenCTM()`). Ritningen i
  `sysb23:fdritning:<id>`, svaren i `sysb23:fdsvar:<id>` (svar sparade av
  den återställda 85850cf, med `v: 2`, `step` och `done`, laddas som de är;
  de extra fälten ignoreras — kontrollerat i webbläsaren). **Svarspanelen**
  `FdAnswer.jsx` + rättning `lib/fdGrade.js`: CK (mängd av mängder), PA/NP
  per attribut, NF, motivering (rättas på valt beroende + attribut + typ;
  alla korrekta brytande godtas; engelsk mallmening ur dina egna CK,
  redigerbar), nedbrytning mot facit. **Återkopplingen på nedbrytningen
  (2026-10-08) är klartext** (`lib/decompFeedback.js`), utifrån de tre
  reglerna Kasper lärt sig: en tabell per pilstart med allt den pekar
  direkt på; slå ihop tabeller vars nycklar bestämmer varandra; hela
  kandidatnyckeln i någon tabell, annars nyckeltabell. Rubrik "Rätt" /
  "Nästan – 1 sak att ändra" / "Fel – N saker att ändra", en rad per
  relation (matchad mot facit på attributmängd + PK, inte namn; vald
  facitvariant = den flest relationer stämmer med), sedan det som saknas.
  Feltyper: kedja kvar, del av nyckeln bestämmer, saknad tabell, saknad
  nyckeltabell, övernormaliserat (samma nyckel / nycklar som bestämmer
  varandra), onödig tabell, fel PK, attribut i fel tabell (också när
  stegets tabell redan finns), tabell som saknar attribut, R redan i 3NF,
  okänt attribut, nyckeltabell utan hela nyckeln (12:9, med spurious
  tuples), överflödig tabell med samma nyckel som en annan (13:9). Säger återkopplingen "inget att ändra" fast facit inte
  stämmer läggs facitjämförelsens skäl till som rader (`fdGrade.js`).
  Lossless, DP, closure och NF per tabell ligger i hopfällda "Visa
  detaljer" ("join" i stället för ⋈). Ingen text nämner rättningstekniken.
  Klar = alla fält rätt. **Slumpuppgifter (2026-10-09):** kortet
  "Slumpuppgifter" i sidokolumnen genererar en ny relation
  (`lib/fdGenerator.js`, frö → samma uppgift, mulberry32): 3–6 attribut
  A…, 1–4 beroenden utan överflöd, vald normalform (Valfri = jämnt slumpad
  mellan 1NF/2NF/3NF, annars blir nästan alla 1NF), facit syntetiserat med
  de tre reglerna och alla lokala kandidatnycklar som PK-alternativ;
  uppgiften lämnas bara ut om facit klarar samma prov som häftets
  (`facitIsSound`). Id `norm-slump-<frö>`, `exercise: "slump"`; aktuell
  uppgift i `sysb23:normalisering:slump-aktuell` ({ seed, target }),
  antal lösta i `…:slump-losta` (räknas inte i uppgiftslistans framsteg).
  Ny slumpuppgift tar bort den förras ritning och svar. Efter rättning:
  "Ny slumpuppgift →". Under rättningsrutan: "Nästa: 10:3 →"
  (nästa uppgift i listan, runt om; scrollar upp till uppgiften).
  Öppen flik och Modelleras underflik överlever en omladdning (2026-10-07,
  `sysb23:flik` och `sysb23:modellFlik`; saknar delkursen fliken blir det Hem).
  Facit skrivs (2026-10-07, Kaspers form) med relationen på en rad och
  sänkt siffra, R₁(A, C), sedan CK₁, CK₂ … (kandidatnycklarna räknade ur
  de projicerade beroendena, PK först) och PK = CK₁. Samma
  `toBlockNotation` skriver facit i ER-diagram till schema. Parsern godtar
  alla former.
  Bredvid nedbrytningsrutan visas ritningen i miniatyr (2026-10-07,
  `components/fd/FdMini.jsx`, skrivskyddad, beskuren runt innehållet);
  FdCanvas skickar varje ändring via `onDiagramChange` till Normalizing.
  Rättnings- och facitrutan kan fällas ihop (2026-10-07, "Dölj"/"Visa" i
  rubrikraden) till en rad: "Delvis rätt – 3 av 4 delar" (`partsSummary` i
  fdGrade.js) respektive "Facit – CK {…} · 2NF". Läget sparas per ruta i
  `sysb23:normalisering:rattning-ihopfalld` och `…:facit-ihopfalld`, gäller
  alla uppgifter och behålls när man rättar igen. Definitionspanelen
  `FdDefinitions.jsx` i sidokolumnen. Framsteg för
  alla tre: `sysb23:modell:<id>` = "solved", nollställs bara via knapp.
  Tester: `model-check`, `model-figures`, `normalize`, `fd`, `fd-drawing`,
  `fd-grade`, `decomp-feedback`, `fd-generator`, `statements`.
- **Java** (2026-10-26, vy `java` direkt efter SQL, `views/JavaWorkshop.jsx`):
  tentans Java/JDBC-uppgift. `data/databaser/javaTasks.js` har Björns två
  exempeluppgifter ordagrant (java-ex-1 DELETE med två villkor, java-ex-2
  SELECT till ArrayList<Product>) och tjugotvå egna i samma form (java-ov-1…22; 1–14:
  DELETE på naturlig nyckel, UPDATE `Salary = Salary + ?` med antal rader,
  INSERT av ett Product-objekt utan surrogatnyckel, COUNT(*) → int, exists
  → boolean på en ny Book-tabell, findBy → objekt eller null, SELECT som
  mappar en del av kolumnerna, två villkor + ORDER BY DESC till lista,
  INSERT från fyra parametrar, UPDATE `Price = ?` som svarar boolean,
  UPDATE där SET-värdet kommer före WHERE-värdet (11), samma parameter i
  två luckor (12), UPDATE av fyra kolumner från ett objekt → boolean (13)
  och INSERT av en ArrayList<Product> i en loop, markerad "svårare" (14)).
  java-ov-14 använder `check.loop` (schemat i javaTasks.js): elementets
  variabel heter som i uppgiften oavsett namn eller indexloop; rättaren
  kräver executeUpdate() i loopen, en räknare (+=, x = x + …, ++) som
  returneras efter loopen och getConnection/prepareStatement före loopen.
  `scripts/java/verify-solutions.mjs` tar nu också en ArrayList-parameter
  (en array av objekt i cases.mjs).
  Övning 15–22 (2026-11-15) är på samma nivå som 1–13, efter Kaspers besked
  att 14 är överkurs: DELETE → boolean (Book), INSERT med fem parametrar
  och två setInt (Book), DELETE → int (Product), UPDATE av avdelning →
  boolean, exists och COUNT(*) på Employee, findBy som returnerar new Book
  i if och annars null, och en lista med strikt < och ORDER BY Price ASC.
  java-ov-14 har `hard: true`; knappen "Slumpa uppgift" (`lib/javaPick.js`,
  test i java-pick.test.mjs) hoppar över sådana och den öppna uppgiften och
  väljer i första hand bland de som inte är klara, annars bland alla.
  Inget automatiskt hopp efter rättning.
  Facit är den kortaste korrekta formen i Björns stil (2026-11-14): return
  direkt när värdet kommer ur ett anrop (`return resultSet.next();` i
  java-ov-5, `resultSet.next();` + `return resultSet.getInt(…)` för COUNT(*)
  i java-ov-4). Hjälpvariabel före try bara för lista, objekt-eller-null och
  räknaren i en loop. Rättaren godkänner båda formerna; testet "facit är
  den korta formen" i java-check.test.mjs kör den långa mot samma regler.
  java-ov-10 använder `result.kind: "updated"` (2026-11-14): svaret prövas
  för 0 och 1 ändrade rader, så `> 0`, `>= 1`, `!= 0`, en variabel och
  if/return true/return false godkänns. En tredje övning, save(Product),
  lades inte till: den finns redan som java-ov-3 (saveProduct).
  UPDATE fick ett fast belopp i stället för procent: en form som går att
  rätta entydigt och som kursens eget exempel använder. Uppgiftstexten är
  `blocks` (stycken och kodblock i tentans ordning); `check` beskriver
  rättningen som data (schemat står i filens huvud). Rättaren
  `lib/javaCheck.js` tolkar Java-delmängden och SQL-strängen och rättar
  tio regler för sig (signatur, SQL, injektion, PreparedStatement,
  set-anrop, exekvering, resurser, ResultSet, returvärde, undantag) med
  ok/fail/note/na och ett varför; poäng visas inte. Toleranser: fria
  variabelnamn, SQL i flera literaler, semikolon eller inte, villkor i
  valfri ordning, setters i stället för konstruktor, alias eller getInt(1).
  Mildare än uppdraget: SELECT * och extra kolumner, while där högst en
  rad kan komma, catch som kastar vidare, andra parameternamn, en
  hjälpmetod, close() i finally och COUNT(1) ger kommentar, inte fel
  (utom java-ov-7 med `selectOnly`); extra ORDER BY-kolumner efter de
  krävda godtas. Kompileringsfel (saknat semikolon, felstavat namn) listas
  i `errors` men sänker inte regelstatus; uppgiften blir då inte klar.
  Varje fel har `kind`: "syntax" (tolkens fel) eller "compile" (namn och
  typer). Sedan 2026-11-16 stoppar obalanserade klamrar och öppna strängar
  inte rättningen: `repairBalance` tar bort en } för mycket (`extraBrace`
  väljer den som passar sämst med indraget), sätter in en ) som saknas före
  ; och det som aldrig stängs vid slutet; en sträng stängs vid radens slut
  och en öppen /* tar resten. "parse-error" bara för tomt, bara kommentarer
  eller ingen metod. `JavaResult` visar syntaxfelen som egen punkt.
  Lösningsförslaget visas under svaret, inte bredvid: sidans maxbredd gav
  bara cirka 45 av tentans 76 tecken per rad i två kolumner. Kodrutan är
  SchemaEditor med `smartIndent` (fyra blanksteg, indrag efter { och (,
  utdrag av } och ), try-huvudets andra rad), ⌘K ⌘F (`formatJava`, se
  Kodrutornas kortkommandon) och Java-färgning som lager under textarean
  (`components/java/highlight.jsx`, testad i Chrome).
  Tester: `scripts/java-check.test.mjs` (alla tio lösningar rätt, minst ett
  fel svar per regel). Riktig körning utanför npm test: `scripts/java/`
  (`H2_JAR=… node scripts/java/verify-solutions.mjs`, JDK och h2-jar
  krävs, se README där): alla tio kompileras och körs mot H2 i
  MSSQLServer-läge, 100 kontroller (villkor, gränsvärden, tomma resultat,
  injektion, ordning, stängda resurser även vid SQLException). Ny uppgift
  = ett objekt i javaTasks.js plus testfall i `scripts/java/cases.mjs`.
  Uppbyggnad (2026-11-15) som BPMN-övningar: menyn till vänster är klistrad
  och rullar för sig, ihopfälld till siffror från början (`javaMeny`,
  "smal" förvalt) med Slumpa-knapp; utfälld har den framsteg, knappen
  Slumpa en uppgift, listan och Nollställ alla. Efter Rätt visas Nästa
  uppgift (listans ordning) och Slumpa en uppgift; ett läge I ordning /
  Slumpa fanns en kort tid och togs bort (två slumpknappar förvirrade). Uppgiften och svaret står under varandra i en kolumn;
  att ställa dem bredvid varandra provades och togs bort (för trångt).
  Mobilen: slumpknapp och genväg till listan överst, menyn under uppgiften.
- **Tenta** (2026-10-09): de tre HT25-tentorna med exakt deras uppgifter
  (`data/databaser/oldExams.js`, vy `views/DbExam.jsx`, poäng
  `lib/examGrade.js`, test `scripts/old-exams.test.mjs`). Startsidan visar
  senaste resultat per tenta och uppgift; i en tenta fyra flikar, Rätta per
  uppgift, "Ändra svaret" låser upp, summa "x av 100" (orättat = 0), "Börja
  om" med bekräftelse. Betyg bredvid summan (`GRADE_LIMITS` i oldExams.js,
  tentornas skala A 85/B 75/C 65/D 55/E 50/U), märkt att det gäller om alla
  uppgifter rättats. Ingen tid, ingen regeltext. Svaren i
  `sysb23:tenta:<id>`. **1:1 i DDL (2026-10-09):** facit har UNIQUE på den
  främmande nyckeln (kursens regel: FK:n ska också vara kandidatnyckel).
  `oneToOneUnique: [{ cols, rel }]` i facit skriver ut UNIQUE, godtar svar
  utan den och ger då en anmärkning — inget avdrag, eftersom häftets 21
  saknar den. Gäller uppsamlingens R5 och Modelleras ddl-21 (R3), som
  tidigare godtog båda utan UNIQUE i facit och utan kommentar (fältet
  `optionalUnique` är borttaget 2026-10-09).
  Uppgift 1: `scoreStatements` (oförändrad — den följde
  redan regeln: +5/−3, golv 0, tak 25, exakt rätt = 25 oavsett antal sanna;
  följd av taket: med sex sanna kostar en felmarkering inget, 27 → 25).
  Uppgift 2: `checkDdl` + uppskattade avdrag (`DDL_DEDUCTIONS`: tabell 5, pk
  3, fk 3, unique 2, notnull 2, surrogat 2, överflödig 3, kolumn 1 — kolumn
  är tillagd, fanns inte i uppdraget); varje fel i ddlCheck bär nu `kind`.
  Syntaxfel (2026-11-16): 1 p styck, högst `SYNTAX_MAX` = 3 p för uppgiften
  (`syntaxDeductions`), resten rättas; 0 bara när inget gick att tolka.
  Vyn visar varje syntaxfel som egen rad med avdraget och att avdraget är
  en uppskattning (`SyntaxList`, `ParseErrorText` i DbExam). Samma avdrag
  i övningstentornas uppgift 2 (`scoreDdlShare`) och 5 (`scoreJavaShare`,
  bara `kind: "syntax"`, inte namn- och typfel).
  Uppgift 3a–e: `claim` per påstående avgörs av FD-motorn (`claimTruth`),
  +2/−1/0; 3f–g: FdAnswer (ny flagga `showDiagram={false}`) + `gradeAnswer`,
  uppskattat 2 p NF+motivering (1 p om NF rätt men motivering fel) och 3 p
  nedbrytning (lossless, beroendebevarande, 3NF utan övernormalisering; 3 p
  direkt om facit), i 3NF-fallet 3 p för att inte dela upp. Uppgift 3 golvas
  vid 0. Uppgift 4: sql.js + tsql som verkstaden, rätt resultat 30 p,
  annars 0 + checklista med självbedömd poäng 0–30; godtar SQL Servers
  resultat (`expected`, AVG över INT trunkerat) eller facitfrågans
  SQLite-resultat; uppsamlingen (tomt resultat på tentans data) rättas även
  mot kontrolldata där S4 är 26 år. Diagrammen omritade i
  `modelFigures.jsx` (`tenta-250916-1` … `tenta-260525-2`).
- **Rita beroendediagram i tentornas uppgift 3** (2026-11-15): hopfälld ruta
  `components/fd/ExamFdDrawing.jsx` (`<details>`, stängd från början, "Ritning
  sparad" när den är hopfälld och har rutor) med samma `FdCanvas` som
  Normalisering. Ligger efter regeltexten före 3a–e (R) och, i HT25-tentorna,
  efter texten i 3f och 3g före svarspanelen. Övningstentorna har en ruta, eftersom
  3f/3g gäller samma R. Nyckel `sysb23:fdritning:tenta:<tentaId>:<R|3f|3g>`
  (`examFdKey`); "Börja om" kör `clearExamFdDrawings(tentaId)`. FdCanvas fick
  två props: `storageKey` (annars `fdritning:<item.id>` som förut) och
  `examMode`, som döljer ritkontrollen och "Rita från FD:erna"/"Visa
  ritahjälp" (de visar facit) och begränsar ytan till 640 px (skala 1:1, rutorna
  växte annars med tentans breda spalt); `graded` är alltid false, så ingen rättning
  och poängen är oförändrade. Test `scripts/exam-fd-drawing.test.mjs`.
- **Övningstentor (egna)** (2026-11-15, uppdrag `cc-ovningstentor-databaser.md`):
  egen grupp under HT25-tentorna i Tenta. Data `data/databaser/practiceExams.js`,
  vy `views/PracticeExam.jsx` (DbExam öppnar den; Task1, Task4, TaskHead,
  GradeBar och ScoreBox exporteras från DbExam och tar `max`), test
  `scripts/practice-exams.test.mjs`. Fem uppgifter à 20 p, inget betyg (inga
  gränser för årets form). Poäng (`lib/examGrade.js`): 1 = +5/−3, golv 0, max 20
  (`scoreStatements(…, max)`); 2 = `scoreDdlShare`, andel uppfyllda regler × 20
  nedåt, regler per facittabell = PK + kolumner + 2 per FK (nyckel och
  NULL-regel) + UNIQUE, överflödig tabell/fel REFERENCES = en fälld regel;
  3a–e +2/−1/0 golv 0; 3f = 2 p automatiskt för normalformen + 0–3 p
  självbedömd motivering mot `fg.checklist` (5 p direkt om R är i 3NF);
  3g = 5 eller 0 (`fields.decomposition.ok`, i 3NF-fallet: ingen
  nedbrytning); 3f och 3g gäller samma R (`task3.fg`) och besvaras i en
  FdAnswer-panel; 4 = `gradeTask4(…, 20)`, 20 eller 0, ingen självbedömning;
  5 = `scoreJavaShare`, uppfyllda regler (utom "gäller inte") × 20 nedåt.
  Svar i `sysb23:tenta:<id>`. Diagram i `modelFigures.jsx`: uppgift 1 har
  domäner (`ovn1-1` gym, `ovn2-1` teater, `ovn3-1` skidort med kedja av svaga
  entiteter), uppgift 2 är abstrakt med bokstäver som på HT25 (`ovn1-2`,
  `ovn2-2`, `ovn3-2`: A–D, A1…, R1–R4, R3a; bytt 2026-11-15 från
  veterinärklinik, flygbolag och byggföretag, med samma struktur). Varje tenta har egen data i Student/Course/HasStudied.
  Tenta 1: U4 join genom HasStudied + GROUP BY + HAVING, U5 UPDATE
  (`replaceInstructor`), 1NF. Tenta 2: U4 mängddifferens (NOT EXISTS; NOT IN
  och EXCEPT godtas, S6 utan kurser fångar inre join), U5 lista
  (`findMoviesReleasedAfter`), 2NF. Tenta 3: U4 skalär delfråga mot AVG med
  kontrolldata (Ida 60 år) mot inskrivet medelvärde, U5 ett objekt
  (`findVehicleByRegistrationNo`), R redan i 3NF med två kandidatnycklar.
- **Statistik**, **Schema (Pluggkalender)** och **Hem** som för Strategi.

## Regler (följ dem)

**Innehållsregeln:** ändra aldrig fakta, definitioner eller schemadata på
eget initiativ — kursmaterialet är sanningen, och innehållet är extraherat
ordagrant där det är definitioner (normalformerna, Chens
entity-definition, identifier, partial identifier, value set,
femfrågetabellen, Crow's Foot-listan). Inför inga termer utanför kursen:
**ingen BCNF, ingen FLOAT** (decket säger exakta
mot approximativa numeriska typer). "Spurious tuples" är kursvokabulär
sedan 2026-09-30 — nya Fö6 använder termen (lossy-exemplen, sammanfattningen);
spärren gällde gamla materialet och är borttagen ur regeln och grep-gaten. Lossless join definieras som att
naturlig join ger tillbaka originalet för varje population som uppfyller
beroendena; testet för två delar (gemensamma attribut bestämmer en hel
del) och dependency preservation (lokala beroenden medför tillsammans alla
ursprungliga) följer nya Fö6.
Sakfel rapporteras, rättas inte utan beslut. Grep-gate som ska ge noll i
`reading.js`/`topics.js`:
`mandatory participation|non-mandatory|\bUML\b|\bEER\b|specialis|generalis|disjoint|overlapping|\bStudent|\bCourse|\bUniversity|\bOffer|\bTeacher|HasStudied|\bGrade\b|\bmentor|lärare|BCNF|FLOAT`
(SQL-verkstadens Student/Course/HasStudied är SQL-föreläsningens egna och
ska vara kvar där).

**Inga slidehänvisningar i det läsaren ser** (användarkrav 2026-09-07):
inte i kapiteltext, kärnpunkter, fallgropar, ordlista, lektioner eller
uppgiftstexter. De hör hemma i `sources`/`source`, i HANDOFF och i
redovisningar. Svept 2026-09-08: enda kvarvarande "slides" i läsartext är
tentans hjälpmedelsregel (utskrivna slides tillåtna), som är ett faktum om
tentan. Läs decken som en föreläsning, inte som en specifikation — frågan
är vad Björn ville få fram; extentorna visar vad som betyder något.

**Dataregeln:** `topics.js` äger alla korta punkter (`keyPoints`,
`pitfalls`), `reading.js` äger löptexten och ordlistan; kapitelavsluten
renderas ur `primaryTopics` via `lib/topicLookup.js`. Ändra alltid båda
tillsammans. Kärnpunkternas form: en punkt = ett begrepp, "Begrepp:
förklaring", `LeadIn.jsx` fetar inledningen före första kolonet (högst 48
tecken).

**Fö4-konventioner (kap4–6):** total/partial participation (aldrig
mandatory), identifying relationship, partial identifier, cardinality
ratio; ratio-etiketter anger endast maxima och läses tvärs över,
deltagandelinjer vid egen ände, "exakt en" = 1 plus dubbel linje. Exempel
Employee/Project/ProjectTask/Assignment. UML och EER är ute ur kursen.

**Frågeregler:** inga ändringar av stam eller alternativ utan mandat; nya
frågor `reviewed: false`; längsta alternativ bör vara en distraktor;
undvik kategoriska distraktorer; `LENGTH_FLAGGED` kräver skäl.

**Design ("Läsesalen"):** fylld pine-yta = valt tillstånd + vyns enda
huvudåtgärd; allt klickbart har hover; inga nya färger (delkursfärgerna är
en validerad helhet); Fraunces rubriker, Inter brödtext och frågetext
(frågekortet är Inter medium 18/20 px — Fraunces blev tung över flera
rader); små rubriker (≤ text-xl) följer textstorleken i Fraunces optiska
storlek, stora har "opsz" 100; desktop ≥1024 px
har 17 px-rot med px-omskrivningar sist i `index.css`; mobil intakt.
Färger bara via tokens, aldrig `white`, hex eller `rgba(…)` i komponenter —
annars lyser de i mörkt läge (`theme.test.mjs` stoppar det).

**Commit:** svenska meddelanden med imperativ rubrik och varför-stycke,
trailer `Co-Authored-By: Claude Opus 5 <noreply@anthropic.com>`, push,
`gh run watch`, verifiera live. DOM-verifiering i browserpanelen
(skärmdumpar kan vara tomma), rensa testdata i localStorage, ta bort
`__STUB_IDAG`-stubbar efter tidstest.

## Tentaformatet (det viktigaste vi vet)

Tre HT25-tentor lästa (ordinarie 16 sep 2025, omtentan 24 okt 2025,
uppsamlingen 25 maj 2026): exakt samma fyra uppgifter och viktning. Fem
timmar, 100 p, Inspera, hjälpmedel utskrivna slides + boken. A 85/B 75/
C 65/D 55/E 50. 1) Läsa Chen-diagram, 25 p: 10–12 påståenden, +5/−3 per
markering, 0 blankt, 25 vid alla och endast de sanna (4–6 sanna); fem
påståendetyper plus flerstegspåståenden och ordinarie tentans "identifieras
endast av kombinationen av 1. …, 2. samt …, 3. samt …" över en kedja av
svaga entiteter. 2) DDL från ER, 25 p: alla kolumner INTEGER, reserverade
ord utskrivna, inga constraintnamn krävs, IDENTITY(1,1) på vanliga och
svaga entiteter men inte kopplingstabeller, indenterat. 3) Normalformer,
20 p: 3a–e sant/falskt à 2 p (−1 fel, 0 blankt) om R + scheman (2NF,
beroendebevarande, lossless, >1 kandidatnyckel, alla i 3NF,
primärattribut/kandidatnyckel i delrelation); 3f–g à 5 p högsta normalform
med motivering ur definitionerna, normalisera till 3NF, övernormalisering
ger avdrag, och ett 3g där rätt svar är att inte göra något. 4) En
SQL-fråga, 30 p: Student/Course/HasStudied, join + aggregat + GROUP BY/
HAVING, "X men inte Y", skalär underfråga, och ordinarie tentans jämförelse
mot ett aggregat ur en underfråga ("högre än snittbetyget på kurs C1").
Inte förekommit: application development (listas i kursintroduktionen) —
men HT26 har en Java-fråga. Björns exempeltenta (2026-jdbc-example-handout.pdf
i ~/Downloads, två uppgifter med lösningsförslag) visar formen: skriv en
hel DAO-instansmetod för hand, signatur och kropp, utan SQL-injektion
(PreparedStatement med ?), med alla resurser stängda även vid Exception
(try-with-resources för Connection och PreparedStatement, ett inre för
ResultSet), `throws SQLException`, korrekt indenterat. Poängen och om det
finns andra Java-frågeformer är okända; kapitel 1, 11 och sammanfattningen
säger det. Inte heller: logisk modell som eget svar, relationsalgebra, Crow's Foot som produktion.
Kap 1 har "Så ser tentan ut" med gränserna: 3a–e svara alltid; uppgift 1
markera vid mer än ungefär 40 % säkerhet (brytpunkt 3/8).

## Ogranskat (mot kursmaterialet)

- **Säkerhet (22 nov 2026):** allt är ogranskat av Kasper —
  sammanfattningen, föreläsnings- och bokkapitlen, ordlistan, Öva-frågorna
  med varianterna (`reviewed: false`), övningsessäerna (lärarens exempel
  och sex egna scenarioessäer, 25 nov) och provtentans regler. Bokkapitlen är skrivna av underagenter och granskade
  av Claude mot bokens text; osäkerheterna står i varje fils `notes`.
- **Verksamhetsarkitektur (2026-11-13):** allt är ogranskat av Kasper —
  kapitlen och sammanfattningen, de 217 Öva-frågornas förklaringar
  (`reviewed: false`), essächecklistorna och placeringsfacit (se
  "Verksamhetsarkitektur").
- **Fliken Tenta (2026-10-09):** Kasper har granskat facit för uppgift 1,
  3a–g och 4 mot tentorna (`reviewed: true` per uppgift). DDL-facit i
  uppgift 2 är ogranskat (`reviewed: false`) tills han gjort uppgiften själv;
  de sex omritade diagrammen är kontrollerade mot tentorna. Granskat men
  noterat: Osäkert: ordinarie 1.1 ("måste
  svara chef för minst en annan anställd" — dubbel linje vid chef_för, men
  diagrammet hindrar inte självreferens; satt sant), ordinarie 1.6 ("en bil
  har en unik kombination av namn och id" — två separata identifierare,
  kombinationen unik men inte minimal; satt sant), omtentan 3f (E står i
  både R2(A, D, E) och R3(B, E, F) för att bevara A → E och B → E), omtentan
  3g (R2(C, D, E, F) med CK C och E, inte två relationer), ordinarie uppgift 4 (tolkat som betyget på C1 högre än snittet på C1).
  Poängen för uppgift 2 och 3f–g är uppskattningar.

- **Öva:** 45 av 73 frågor bär `reviewed: false` — dbq-01…12 (kapitel
  1–3, skrivna mot kapiteltexten 2026-09-05), dbq-65 och dbq-70 (kapitel 11,
  omskrivna efter Kaspers granskning 2026-10-08; dbq-63, 64, 66–69 granskade) och dbq-33…62 (de 30 nya från
  omviktningen 2026-09-07, inklusive diagram- och context-frågorna och de
  fyra SQL-frågorna db1-11/13/15/16). Flaggan syns inte i UI.
- **Kapitel 11 (applikationsutveckling, 2026-10-08):** skrivet mot Fö8–9,
  inte granskat av användaren. Kodexemplen följer föreläsningens men är
  förenklade: anslutningssträngen har en dokumentations-IP (192.0.2.10) och
  `password=...` i stället för deckets uppgifter, och `save()` använder
  `getEmployeeNumber()` genomgående (decket blandar `getEmpNo()` och
  `getEmployeeNumber()`). Tentaavsnitten om Java (kap 1, kap 11,
  sammanfattningen och topics.js) skrevs om 2026-10-26 mot exempeltentan
  och är inte granskade av användaren.
- **Java-fliken:** de åtta egna övningarna (java-ov-1…8) är verifierade
  i H2 och av rättaren men inte granskade av användaren. java-ov-9…22
  (2026-11-14 och -15) är kompilerade med javac och rättade, och har testfall i
  `scripts/java/cases.mjs`, men är inte körda i H2 (ingen h2-jar fanns).
- **SQL-verkstaden:** sql-54…62 (tentaspåret), facit verifierade i motorn
  men uppgiftstexterna ogranskade. sql-62 är den nya med aggregat som
  jämförelsevärde (resultat B1 med 3 läsare, B2 med 2).
- **Tentanivå (2026-11-02):** tn-01…38 i `sqlExamBank.js`, facit och fällor
  provkörda men `reviewed: false` tills Kasper läst dem. Stilen på SQL-indrag
  följer tentafacit, inte föreläsningen (se SQL-editorns indrag).
- **Modellera / Läsa diagram:** alla fyra påståendeuppgifterna
  (`reviewed: false` i datat) — de tre egna skrivna mot sajtens diagram;
  häftets uppgift 3 har sant/falskt ur häftets facit men egna skäl, och
  den omritade figuren `stmt-haftet3` är ogranskad mot förlagan.
- **Modellera / ER-diagram till DDL:** E1–E4 (`reviewed: false`, egna
  facit), de fem omritade figurerna `ddl-18…22` mot häftets sidor 5–9, och
  tolkningen av B:s sammansatta UML-nyckel i 18 som Chen-identifieraren BK.
- **Kapitel 6, genomgång 3** (rederiet) och figuren `pastaenden-rederi`,
  kapitel 8:s tillägg 2026-09-08 (kandidatnyckel i 3e-regeln, "När rätt
  svar är att inte göra något" — exemplet är verifierat i FD-motorn: fyra
  enkla kandidatnycklar, 3NF) och kapitel 10 är skrivna mot decken men
  inte granskade av användaren.
- **Normaliseringens rit- och analysyta (2026-09-30):** de tio egna
  uppgifterna (fällorna och `trap`-texterna), definitionspanelen, kapitel
  8:s omskrivna dependency preservation-stycke (nya Fö6:s exempel) och
  sant/falskt-styckena om beroendebevarande och lossless join, ordlistans
  lossless join, och kapitel 8:s tillägg efter nya Fö6 (anomalierna,
  höljesavsnittet med exemplet, spurious tuples, ordlistans nya termer
  insättningsanomali, spurious tuples, nyckelsökning i fem steg, den nya
  definitionen av funktionellt beroende),
  kärnpunkten och fallgropsraden om beroendebevarande i `topics.js`, tre
  nya ordlistetermer (hölje, superkey, trivialt beroende) och förklaringarna
  (inte alternativen) i dbq-48, som lärde ut "samma relation" som krav.
  Häftets uppgift 10 är avläst och kontrollerad mot sidan som bild.
- **Granskade:** kapitel 7–9 mot Fö5/Fö6/Fö7 + häftet (2026-09-05; Fö6 då
  den gamla decken — kapitel 8 kontrollerat mot nya Fö6 2026-09-30, se
  nedan),
  kapitel 2, 3, 7 omskrivna mot nya Fö5 (2026-09-07). Kapitel 1–6 väntar
  på användarens granskning.

## Frågor till Björn (öppna)

Inga öppna frågor just nu.

Avgjort 2026-10-08 (Björn på föreläsningen om fysisk design: surrogatnycklar "finns bara på fysisk nivå"): kapitel 3, kapitel 9, nyckelpunkterna och ordlistan säger att surrogatnycklar hör till fysisk design och att den logiska modellen använder ER-modellens identifierare som kandidatnycklar. Björn om DEFAULT: krävs inte på tentan, felskrivet ger avdrag — tipset står i kapitel 9:s tentaavsnitt.

Känt men inte en fråga: Fö5:s sammanfattning av normaliseringssteget
("every non-trivial determinant is a key") är BCNF-liknande; kursen
använder 2NF/3NF-definitionerna och sajten följer dem. Fö5:s DDL-exempel
har naturliga nycklar som PRIMARY KEY och namngivna constraints; tentan
kräver surrogatnycklar och inte namn — kapitel 9 följer tentan.

## Medvetet inte byggt, och varför

- **Prov-fliken för Databaser:** tentan är konstruktionsbaserad, inte
  flerval. Öva prövar förståelse av läsmaterialet utan poäng. Tas tillbaka
  bara om tentaformatet visar sig vara flerval.
- **Automatisk "annan giltig nedbrytning" i normaliseringen:** FD-motorn
  prövar lossless och beroendebevarande för din nedbrytning och visar det
  (sedan 2026-09-30), men övernormaliseringar klarar nästan alltid båda
  proven och ger ändå avdrag på tentan. Facit är därför enda måttet för
  rätt/fel; härledda PK-alternativ (`pkAlso`) är tillagda där relationen
  har fler kandidatnycklar än facit strukit under, efter häftets eget
  mönster i 11:7 och 11:11.
- **Frihandsläge och handskriftsigenkänning:** frihandsläget (penna med
  geometrisk streckklassning) byggdes 2026-09-30 och togs bort 2026-10-03.
  $P-igenkänning av bokstäver valdes bort redan från början: 82,5 % träff
  bland sju bokstäver, 91 % bland fyra, 95,7 % bland två på syntetiska
  streck, och en felgissning sätter fel attribut utan att synas.
- **Guidat stegflöde och drag-gester (provat och valt bort av Kasper,
  2026-10-03):** 85850cf byggde om normaliseringen till ett steg öppet åt
  gången (rita, CK, PA/NP, NF, motivering, nedbrytning, med kontroll och
  facit per steg och motiveringen vald genom att trycka på en pil) och en
  rityta utan verktyg och hylla där snabbt drag låda→låda gav pil och
  håll-in/markera + drag grupperade. Kasper föredrog den tidigare vyn med
  alla fält samtidigt; 85850cf är återställd med `git revert` (12f8e29).
  Koden (`lib/fdGesture.js`, `lib/fdSteps.js`, `FdSteps.jsx`) finns kvar i
  historiken om idén tas upp igen.
- **Tunga ritbibliotek (tldraw, Excalidraw):** tldraw kräver licens eller
  vattenmärke, båda är stora; ritytan är eget SVG.
- **Spaced repetition, poäng, streaks och pass i Öva:** användarbeslut —
  tillståndet är per fråga, klar = två rätt i rad, ingen viktad slump,
  inget svårighetsfilter, ingen dagsintervall.
- **"Markera alla sanna" som frågetyp i Öva:** byggd i Modellera i
  stället (Läsa diagram), eftersom uppgiften rättas som helhet med poäng
  och kräver ett helt diagram — det är en verkstadsform, inte en
  kvizzfråga. Öva har kvar diagramfrågor i flervalsform.
- **Björns bilder i repot:** alla diagram är ritade om med sajtens
  primitiver; kursmaterialet publiceras aldrig.
- **Synk av progress mellan enheter:** ingen backend, medvetet.
- **Generalisering/specialisering i kapitel 7:** ute ur kursen sedan nya
  Fö4; nya Fö5 har inte heller med det.

## Vyer och särdrag

- **Hem** — WeekAtAGlance (nedräkning + kompakt veckorad, innevarande
  vecka måndag–söndag, öppen dag alltid idag vid laddning och midnatt),
  statusrutor, genvägar ur `views`.
- **Läs (KnowledgeHub)** — Kompendium/Begrepp/Ordlista + sökning. Ordlistan
  per kapitel som standard. Databaser har `examArea`-etikett per kapitel;
  filtret "Visa bara tentarelevanta kapitel" döljer sig när alla kapitel
  är relevanta. Läsprogress i kapitel och procent; `{lästid}` i intron
  räknas ur `readingMinutes` (`lib/readingTime.js`). Tangentbord J/K/N/P/
  Esc. Uppläsning (`lib/useReadAloud.js`): styckvis, markerar stycke utan
  autoscroll, `data-tts-skip` undantar menyer, figurer och kodblock,
  flytande pill med paus/stopp/hastighet, klickbara stycken. Tabeller
  läses rad för rad (sedan 2026-11-29): varje rad i `tbody` är ett eget
  block, läst som "Rubrik: cell. Rubrik: cell." med thead som rubriker;
  rubrikraden läses inte för sig, tomma celler hoppas över, första
  kolumnen läses utan rubrik när rubriken är tom eller "#" eller cellen
  börjar med ett nummer ("1. Asset identification. Vad man gör: …"), och
  en tabell utan rubrikrad läses cell för cell. Raden markeras med färg i
  cellerna och ett streck i vänsterkanten (`tr.tts-aktuell` i index.css). Databaser och
  Processorienterad spelar förgenererat ljud (se nedan), Strategi läser med
  Web Speech. Inget röstval (borttaget 2026-10-13); Web Speech tar den
  naturligaste svenska rösten automatiskt.
- **Uppdateringsnotis** (`components/UpdateBanner.jsx`, `lib/versionCheck.js`,
  `data/changelog.js`) — bygget skriver `version.json` med commitens SHA och
  de senaste raderna ur nyhetslistan `src/data/changelog.js`. Appen hämtar
  filen var 5:e minut, vid synlig flik och fokus, och visar "Nytt på sidan:
  …" överst i headern för de rader som är nyare än versionen den kör (högst
  två, sedan "+N till"). En ny SHA utan ny rad, som schemakontrollens
  dagliga stämpel, ger ingen notis. **Regel:** varje ändring som märks för
  den som pluggar får en kort rad i `changelog.js` i samma commit (nyast
  först, id + 1, högst 70 tecken; låst i `version-check.test.mjs`). Aldrig i
  dev, aldrig automatisk omladdning.
- **Lyssna härifrån** (`ChapterView`) — en rund ▶ nere till höger när den
  vanliga lyssnaknappen har skrollats ur bild; startar i första stycket som
  syns under headern (`tts.playFromVisible`). Döljs på smala skärmar när man
  skrollar nedåt och kommer tillbaka vid uppskroll eller efter 0,7 s.
- **Tillbaka till kapitlet** (Öva) — knappen på frågekortet öppnar frågans
  kapitel (`chapterForQuestion`), och tillbakalänken "← Tillbaka till
  frågan" serverar samma fråga igen (`params.questionId`).
- **Visa i kompendiet** (2026-11-29, Säkerhet; `lib/compendiumAnchor.js`)
  — efter svaret i Öva (också Tentafrågor) och efter inlämning i Tenta,
  vid varje fråga. Öppnar Läs › kapitlet, scrollar till stället där svaret
  förklaras och markerar det (`useAnchorJump` i `ChapterView.jsx`,
  `.kompendium-traff` i `index.css`: bakgrunden tonar bort på 6 s, kanten
  till vänster står kvar till 6,5 s). Ett stycke som slutar med kolon
  markeras med listan eller tabellen under; en rubrik med allt fram till
  nästa rubrik på samma nivå; en tabellcell med hela raden. Tillbakalänken
  "← Tillbaka till frågan" (App:s `backLink` med `floating: true`) flyter
  också nere till vänster när den högst upp är ur bild
  (`FloatingBackLink.jsx`). Öva får tillbaka frågan med svaret (samma
  `questionId`/`scope`/`nonce` som Tillbaka till kapitlet), Tenta landar i
  samma tenta och fråga eftersom de redan sparas. Tillbakalänken sparas
  inte: laddar man om i Läs är den borta, men frågan och svaret står kvar
  i Öva och Tenta. Före svaret visar Öva som förut "Tillbaka till
  kapitlet".
  **Datan:** `anchor: "<kapitel-id>#<id>"` på frågan. Id:t är en rubriks
  slug (`slugify`, samma som Läs) eller en markör `{#id}` sist i ett
  stycke, en punkt eller första tabellcellen; Läs ritar den som id och
  visar den inte, sökningen tar bort den. Bara `"<kapitel-id>"` öppnar
  kapitlets början utan markering (används inte i Säkerhet). En tentafråga
  i examBank pekar dit dess första variant med anchor pekar, om den inte
  har en egen `anchor`. **Ny delkurs:** ge frågorna `anchor` och lägg
  markörer i kapiteltexten där svaren står; knapparna kommer av sig själva
  i delkurser med Läs (Moduler i Verksamhetsarkitektur stöds inte ännu).
  `scripts/kompendie-anchor.test.mjs` kontrollerar för alla delkurser att
  varje anchor finns i sitt kapitel, att inga id:n är dubbla och att
  markörerna har rätt form; Säkerhet har dessutom ett krav på att alla
  frågor och tentafrågor har ett ställe i rätt kapitel.
- **Tentaprioritet** (Strategi, `lib/examPriority.js`) — `examPriority`
  karna/essa/bakgrund per ämne, `examEvidence` bara där repot dokumenterar
  underlaget. Informerar, styr inte.
- **Öva** — "Öva utan pass": tillstånd per fråga i `sysb23:answers`
  (`{ seen, correct, wrong, last, lastAt, recent }`), klar = två senaste
  rätt (`lib/practiceQueue.js: isDone`), "Fortsätt öva" serverar fel som
  senaste svar först, sedan obesvarade, sedan de med ett rätt; karens
  COOLDOWN = 8 serverade frågor (`settings.practiceRecent`), viker när kön
  är kortare. Översikt först ("klara per kapitel/totalt"), nollställning
  per delkurs. **Krav** (2026-11-11, användarkrav, `settings.practiceRequire`
  per delkurs): Inlärning (ovan) eller Genomgång, ett eget varv där ett rätt
  räcker och fel kommer tillbaka tills det blivit rätt (`passAnswers`,
  `recordPass`, sparat i `sysb23:ovaGenomgang`, egen karens
  `practiceRecent["<kurs>:pass"]`). Svaren i Genomgång bokförs också i
  `answers`, men varvet nollställs för sig och rör aldrig inlärningens
  status. Statusraden över frågan (klara, kvar, att göra om) visas i båda.
  Tester: `scripts/practice-pass.test.mjs`. Gruppering via `lib/practiceAxis.js` (`practiceBy:
  "chapter"` = Öva speglar Läs). QuestionCard renderar `diagram` och
  `context`; chipen "Ogranskad" är borttagen. Tentafokus (kärnämnen först)
  togs bort 2026-10-22: det gjorde inget i BPM, där alla ämnen är kärna,
  och fick det att se ut som om ett tentaläge redan fanns. I Strategi
  (9 av 14 ämnen kärna) lade det kärnfrågorna först och försvann utan
  ersättning; Kärna-märkningen i Läs finns kvar.
- **Tentafrågor i Öva** (2026-10-22, BPM) — växeln Alla frågor/Tentafrågor
  överst i Öva, ingen egen flik (användarens val). Läget visar bara gamla
  tentors flervalsdelar ur `course.pastExams` (`data/process/pastExams.js`:
  tentorna i tentans ordning, del → `question`, `task` eller `essay`, med
  nummer och poäng). Medlemskap läses aldrig ur `source`: bpm-q33, q35,
  q43 och q53 nämner tentan där utan att vara tentafrågor. BPM: 28 delar,
  14 per HT25-tenta — 25 `bpm-t` ur banken plus kp-3c, kp-om13 och kp-om15
  ur BPMN-övningar (via `taskToQuestion`, "Inget av övriga alternativ" märkt
  `last` så att blandningen inte avslöjar det). 3(b), 3(d) och omtenta 16
  räknas via bankens t24, t23 och t25; kp-tvillingarna är bara länken "Kör
  diagrammet i BPMN-övningar" (`run`, `params.taskId` i ProcessRun).
  Essäerna räknas inte utan länkas till Essä (`params.essayId`). **Svaren
  räknas för sig** (användarbeslut 2026-10-22): `sysb23:tentafragor` i
  samma form som `answers`, egen karens `practiceRecent["<kurs>:tenta"]`,
  ingen `onSeen`. Läget rör alltså inte Alla frågor, Statistik, Hem eller
  BPMN-övningarnas bockar, och Prov-svar räknas inte i läget. Översikten
  (`components/practice/PastExamOverview.jsx`) har ett block per tenta med
  rutnät över tentans nummer (✓ klar, ✕ senast fel, • ett rätt); klick på
  en ruta öppnar just den frågan. Ordning: tentans (standard) eller
  blandat, per delkurs. Strategi har inget läge (användarbeslut: bara BPM;
  HT25:s elva flerval finns inte ordagrant i banken), Databaser inte heller
  (dess tentor är konstruktionsuppgifter i fliken Tenta). Ny tenta = ett
  objekt i `pastExams.js`; testet `past-exams.test.mjs` håller numren i
  takt med bpm-t-frågornas källor. 13 av de 25 bpm-t-frågorna är
  `reviewed: false`; översikten säger att tentorna saknar facit.
  **Utökat 2026-11-13 (för Säkerhet, gäller alla):** Tentafrågor har Krav
  (Inlärning/Genomgång) och statusraden som Alla frågor, med egna fack
  under `"<kurs>:tenta"` (se Lagringsnycklar); ett svar i Genomgång räknas
  också i `tentafragor`, som i Alla frågor. En del kan peka på
  `course.examBank` (tentafrågor utan kapitel) när frågan inte finns i
  `questions`; en delkurs utan `questions` får bara Tentafrågor, utan växel.
  En fråga som står på flera tentor delar status (posterna har frågans id);
  kön och toppsiffran räknar unika (`uniqueItems`), rutnätet visar alla, och
  etiketten listar alla ställen ("Ordinarie 4 · Omtenta 4 · Uppsamling 1").
  `correct` får vara en lista (flera rätta; `shuffleQuestion` ger
  `accepted`). Poängraden visar avdraget när delen har `penalty`
  (`pointsLabel`). BPM:s etiketter, siffror och svar är oförändrade.
- **Prov** (Strategi) — HT25-format sedan 2026-09-17: 11 frågor à 5 p, −1/0, betyget räknas på 55 flervalspoäng (essäerna 3 à 15 p, max 300 ord, ligger utanför), balanserad dragning, deadline-timer,
  lever i App-state (försvinner vid omladdning, avsiktligt).
- **SQL** — sql.js/WASM, färsk databas per körning. T-SQL först:
  `lib/tsql.js` översätter (TOP → LIMIT, ISNULL/SUBSTRING/LEN/GETDATE,
  `+` → `||` vid text, IDENTITY → AUTOINCREMENT, hakparenteser, GO),
  `checkTsqlRules` stoppar GROUP BY-brott. Seeden i T-SQL, `sqliteSeed()`
  (COLLATE NOCASE). Rättning `lib/sqlCheck.js`: radordning ignoreras utom
  `ordered`, dubbletter räknas, formkrav ger "Nästan." (semikolon, `names`,
  `requires`). `note`-fältet renderas under uppgiften (T-SQL-skillnader: AVG
  över INT, TOP, +). Slumpövningar (`lib/sqlGenerator.js`, 20 familjer,
  varje kandidat körs innan den visas). Schemapanel med InfoTips ur
  `schemaGlossary.js`. WASM kopieras av `scripts/copy-sql-wasm.mjs`.
- **Modellera** — se ovan. Layout som verkstaden: uppgiftslista (Läsa
  diagram, ER och DDL: rader; normalisering: sifferknappar per häftesuppgift
  10–13 och E1–E10, definitionspanelen under listan),
  underlag, inmatning, Rätta, resultatpanel, facit efter rättning.
- **Schema (Pluggkalender)** — data i `src/data/schedule.js` (TimeEdit
  2026-08-30), passlista ovanför tentaöversikten (2026-09-07), Lista/
  Kalender (`schemaVy`), månadskalender i Google-stil med dagdialog,
  varningsperioder i brass, tentaanmälan (`examreg:<examId>`, deadline
  alltid härledd = tentadatum − 7 dagar), `lib/dates.js` Europe/Stockholm,
  `lib/useToday.js` reaktivt datum. "Plugga till denna tenta" byter delkurs
  och går till första vyn i `views`.
- **Tentaöversikt** (`ExamTimeline.jsx`) — vertikal tidslinje med glapp,
  ≤ 7 dagar = "Tätt", ordinarie/omtentor via chip.
- **Statistik** — InfoTips ur `data/statTerms.js`, måste följa beräkningarna.

## Schemabevakning (GitHub Actions)

`.github/workflows/schema-check.yml` **varje dag 05:00 UTC** + manuellt:
hämtar `TIMEEDIT_URL` (repovariabel), kör parserns test, normaliserar via
`scripts/timeedit-parse.mjs` och jämför kommande pass med
`schedule.sessions`.
- **Skillnader:** ett öppet issue `schemabevakning`, tilldelat ägaren.
  Samma rapport igen ger ingen ny notis; ändrad rapport kommenteras.
- **Kontrollen misslyckas** (TimeEdit nere, ny länk/format, testfel): ett
  issue `schemabevakning-fel`, tilldelat ägaren, som stängs automatiskt när
  en körning lyckas. Manuell körning med `testa_larm` simulerar ett fel.
- **`lastChecked` stämplas bara när schemat stämmer** med TimeEdit (inte
  vid skillnader). Sajten (`components/schedule/ScheduleTrust.jsx`, i
  Schema och på Hem) visar en röd varning när stämpeln är äldre än två
  dagar — alltså om bevakningen slutat fungera eller skillnader ligger
  oinförda. Daglig stämpel = daglig commit + deploy, vilket också håller
  repot aktivt (GitHub pausar schemalagda körningar efter 60 dagar utan
  aktivitet).
- **Handskrivna delar** (veckoöversikt, tentalista, delkursernas datum)
  låses av `scripts/schedule-consistency.test.mjs`; deploy kör `npm test`,
  så ett schema som inte hänger ihop publiceras inte. Veckoöversikten
  räknar pass som startar i veckan, utan omexaminationer (titel med
  omtent, omexamination eller om-redovisning, som om-redovisningen
  18 jan 2027). De räknas inte heller in i delkursens slutdatum.
- Bevakningen körde 2026-09-14–28 aldrig jämförelsen (teststeget körde alla
  tester utan `npm ci` och föll på sql.js); lagat 2026-09-29, då fem
  ändringar fördes in.

## Sammanfattningarna i Läs (BPM och Databaser, 2026-10-21)

- **Vad:** kursen på en sida, för Processorienterad
  (`src/data/process/summary.js`, figurer S.1–S.4 i
  `components/figures/processSummaryFigures.jsx`) och för Databaser
  (`src/data/databaser/summary.js`, figurer S.1–S.3 i
  `databaserSummaryFigures.jsx`: kurskartan, tre regler genom kedjan och
  beslutsvägen i uppgift 3). Kasper tyckte att kapitlen var röriga; en
  sammanfattning är kartan man läser först.
- **Inget kapitel:** den står som ett brett kort, "Sammanfattning", ovanför
  kapitellistan i Läs (ChapterList), utan nummer. Den räknas inte i "X av 11
  kapitel lästa", finns inte i Öva och inte i sökningen. Kursmanifestet bär
  den som `summary`; `course.chapters` är orört, så kapitelnummer,
  hänvisningar ("kapitel 7") och deras ljud är oförändrade. Läsvyn är
  densamma (ChapterView, rubriken "Läs först"), och i bläddringsordningen
  står den före kapitel 1. Allt detta är generellt: en delkurs får en
  sammanfattning genom att exportera `summary` ur sin reading.js och sätta
  den i manifestet (Strategi har ingen).
- **Regel:** inget nytt i sak. Allt ska redan stå i kapitlen, och varje
  avsnitt slutar med "Mer: kapitel N" (det visade numret — i Databaser är
  Svaga entiteter kapitel 6 och Java kapitel 11). Båda är faktagranskade mot
  kapitlen. Ändras ett kapitel så att en sammanfattning blir fel, rättas
  sammanfattningen.
- **Tester:** `practice-axis.test.mjs` låser för båda delkurserna att
  sammanfattningen inte är ett kapitel och inte en Öva-grupp;
  `diagram-ids.test.mjs` räknar deras figurer som S.n.
- **Ljud:** genererat som för kapitlen (`tts-generate.mjs <delkurs>
  sammanfattning`). Tabellerna läses inte upp, som i alla kapitel.
  Skriptet har ingen `--confirm`-flagga; spärren är månadstaket
  (`MONTHLY_CAP`).

## Ljust och mörkt tema (2026-10-20)

- **Val:** Tema i headern, bredvid delkursväljaren: Auto (följer enheten,
  standard), Ljust eller Mörkt. Sparas som `sysb23:tema`.
- **Tokens:** färgerna står som RGB-kanaler i `index.css` (`--pine-rgb:
  31 78 69`), och `--pine` m.fl. byggs av dem. `:root[data-theme="dark"]`
  skriver bara om kanalerna. Tailwind läser kanalerna
  (`rgb(var(--pine-rgb) / <alpha-value>)`), så `text-ink/70` och alla andra
  klasser byter med temat. Det ljusa temat har exakt de gamla värdena.
- **Nya tokens:** `surface` (kort och fält, var `bg-white`), `brass-text`,
  `wrong-dark`, `line-strong`, `shade` (skuggor och dialogslöja), `code` och
  `code-ink` (schemaeditorn, mörk i båda temana) och `solid`/`on-solid`
  (stora fyllda ytor i figurerna: djupgrön i mörkt läge i stället för mint).
- **Text på fylld yta:** `text-paper`, inte `text-white`. Fylld pine är mint
  i mörkt läge och bär då mörk text; samma klass fungerar i båda temana.
- **Figurerna:** `SURFACE`, `SOLID`, `ON_FILL`, `LINE_STRONG` och toningar
  som `rgb(var(--pine-rgb) / 0.07)` i `conceptFigures.jsx`; BPMN, ER, VP och
  FD använder `var(--surface)` för formernas fyllning.
- **Delkursfärgerna i mörkt:** samma kulör och mättnad, ljushet +0,16 i
  OKLCH. Minsta paravstånd är oförändrat (0,160 mot 0,159), minst 4:1 mot
  ytan. Justera aldrig en enskild färg.
- **Ingen vit blixt:** skriptet i `index.html` sätter `data-theme` och
  `theme-color` före första ritningen; `lib/theme.js` och `lib/useTheme.js`
  tar över sedan (lyssnar på enhetens läge, och läser om när fliken blir
  synlig). `theme.test.mjs` låser att skriptet och koden är i takt, att varje
  kanal har ett mörkt värde, kontrasterna (brödtext 13:1, pine 8,6:1, rätt/fel
  minst 6,2:1) och att komponenterna inte hårdkodar färger.

## Begreppsfigurer i kompendierna (2026-10-14)

- **Vad:** lärobokslika figurer (lager, steg, cykler, matriser, skalor,
  jämförelser, hierarkier) i Databaser och Processorienterad, högst tre per
  kapitel. Strategi har inga. Byggstenarna finns i
  `components/figures/conceptFigures.jsx`, ritningarna i
  `databaserFigures.jsx` och `processFigures.jsx`, och figurnummer,
  figurtext, källrad, `<title>` och `<desc>` i `conceptFigureMeta.js` (ren JS).
- **Två format:** varje figur ritas brett (640 enheter, från 640 px) och
  smalt (340 enheter, mobil), så att texten aldrig blir mindre än cirka
  12 px. Textbredden uppskattas per tecken (kalibrerat mot Inter i Chrome)
  och radbryts; relationer i understrykningsnotation ritas med `textLength`.
- **Inbäddning:** `[[diagram:namn]]` som ER-figurerna; namnen kommer in i
  `DIAGRAM_IDS` via meta-filen. `diagram-ids.test.mjs` låser att varje
  figur står i rätt delkurs och kapitel och att numren följer kapitlets
  nummer och ordningen i texten (`Figur 8.2` = andra figuren i kapitel 8).
- **Uppläsningen:** hela figuren är `data-tts-skip`, så blocken och ljudet
  påverkas inte. Kapiteltexten är oförändrad utöver platshållarna.
- **Antal:** 14 i Databaser (inga i kapitel 4, 5 och Svaga; ternära relationer
  är borttagna ur nya F5 och får ingen figur) och 19 i Processorienterad
  (inga i BPM kapitel 7).
  BPM kapitel 11 ritar händelserna med sajtens BPMN-former (`EventShape`,
  `ActivityShape` i `components/bpmn/BpmnDiagram.jsx`), så att de ser ut som
  i BPMN-övningarna. Källraden märker egna modeller ("Egen illustration",
  eller "egen tolkning" där kursens modell har kompletterats).
- **Kontroll:** skärmbilder i 1200 och 375 px med Playwright mot
  installerade Chrome (skriptet ligger utanför repot; mappen
  `figure-check/` ignoreras). Skriptet mäter verklig textbredd mot
  `data-maxw` på varje tspan, text utanför ramen och textstorlek under 12 px.

## Förgenererat uppläsningsljud (Google Chirp 3 HD, 2026-10-13)

- **Vilka delkurser:** `ttsAudio: true` i `src/data/index.js` — Databaser
  och Processorienterad. Strategi har inget förgenererat ljud (Kaspers
  beslut) och läses med Web Speech; `useReadAloud` slår inte ens upp
  manifestet där, eftersom rubriker som "Kärnan i korthet" och "Kapitel 1
  av 11" har samma hash i alla delkurser.
- **Nyckel per block:** `lib/ttsBlocks.js` (delas av webbläsaren och
  skripten): blocken är h1–h3, p, li, blockquote och tabellrader i
  läskolumnen (`data-tts-root`), utan `data-tts-skip`; texten normaliseras (trim,
  blanksteg kollapsade) och nyckeln är SHA-1:s första 12 hextecken, i ren
  JS så att första ljudet startar synkront i klicket (Safari). Ändras ett
  stycke läses det med Web Speech tills ljudet genereras om. Tabellraderna
  (2026-11-29) har inget genererat ljud och läses med Web Speech även i
  Databaser och BPM; alla tidigare block och deras ljud är oförändrade
  (kontrollerat med tts-extract före och efter). Ljudet genererades inte om.
- **Spelaren:** finns hashen i `public/audio/manifest.json` spelas
  `public/audio/<hash>.mp3` med `<audio>` (playbackRate = hastighetsvalet,
  byts direkt), nästa fil förladdas; går filen inte att spela läses blocket
  med Web Speech.
- **Generering** (Node, `.env.local`: `GOOGLE_TTS_API_KEY`, skickas som
  header): `node scripts/tts-extract.mjs [delkurs] [kapitel]` renderar
  riktiga ChapterView via Vites SSR + jsdom och skriver `tts/blocks/`.
  `node scripts/tts-generate.mjs <delkurs> [kapitel]` genererar med rösten
  `sv-SE-Chirp3-HD-Charon` (vald efter röstprov), ren text (SSML är
  förhandsversion för Chirp 3 HD), MP3 32 kbit/s, block över 4 500 byte
  delas på meningsgräns (gränsen är 5 000 byte per anrop), fyra anrop
  parallellt. Befintliga filer hoppas över; manifestet skrivs om ur
  katalogen. Vägrar delkurser utan `ttsAudio` och röster som inte är
  `sv-SE-Chirp3-HD-*`. `voices` listar rösterna, `samples` gör röstprov.
- **Kostnadsspärr:** tecknen bokförs per kalendermånad i `tts/usage.json`
  innan varje anrop; skriptet vägrar om månaden skulle passera 900 000.
  `tts/` (logg, prov, block) och `.env.local` committas aldrig.
- **Inte byggt:** rensning av filer vars text har ändrats (de ligger kvar
  i `public/audio` och i manifestet tills någon tar bort dem).

## Kompendiet på engelska (Säkerhet, 2026-11-29)

Tentan i Säkerhet är helt på engelska, så KOMPENDIET går att läsa på
engelska. Bara kompendiet och bara Säkerhet: allt annat (flikarna och
gränssnittet, Öva, Begrepp, Ordlistan, Essä, Tenta, Uppgifter, Hem, Schema)
är alltid svenska. (Kasper ändrade omfånget 29 nov: först byggdes engelska
även för Öva-förklaringar, ordlista, ämnen, tentafrågor, essäer och
etiketter; det togs bort samma dag och finns bara i git-historiken,
commit 36eb36f–55059a1.)

- **Växeln** (`components/LanguageToggle.jsx`): 🇸🇪 Svenska [brytare]
  English 🇬🇧, i Läs › Kompendium: överst i översikten och vid kapitlet
  bredvid "Lyssna på kapitlet". Inte i sidhuvudet. Syns bara i delkurser
  med `en` i manifestet. Valet sparas per delkurs i `sysb23:sprak` och
  gäller tills man byter; App håller det i `LanguageContext`.
- **Vad som byts** (`lib/courseLanguage.js`, `compendiumIn(course, lang)`):
  sammanfattningens och kapitlens `title`, `lead` och `body` (med
  tabeller), kompendiets intro (`readingIntro`, lästiden på engelska) och
  tentainfo-rutan (`examNote`). KnowledgeHub använder det för översikten,
  kapitelvyn och sökningens kapiteldel. Sedan 30 nov (Kaspers önskan)
  också rutorna under kapitlet: på engelska heter de Key points och Watch
  out for och visar kapitlets `boxes` (`{ [ämnesId]: { keyPoints,
  pitfalls } }`, samma punkter i samma ordning som ämnets svenska;
  ChapterView). Etiketter, kapitlens `label`, Begrepp (som visar samma
  ämnens keyPoints och pitfalls) och Ordlistan är svenska.
- **Texterna** ligger i `src/data/sakerhet/en/`, en fil per kapitel
  (`fo1.js`, `bok4.js` …) med `chapter = { id, title, lead, body, boxes }`;
  `summary.js` har också `intro` och `examNote`. `en/index.js` samlar dem.
- **Ankarna:** en engelsk rubrik bär den svenska rubrikens id som markör,
  `## The core {#kärnan}` (`headingId` i compendiumAnchor.js), och
  styckemarkörerna står på samma ställen. "Visa i kompendiet" landar
  därför rätt oavsett språk.
- **Uppläsningen** läser varje stycke med rösten för sitt språk: närmaste
  `lang`-attribut (ChapterView sätter `lang="en"` på titel, ingress och
  kapiteltext). Engelska: amerikansk engelska, Edges neurala röster Ava,
  Andrew, Emma och Brian först (`lib/ttsVoices.js`), sedan förbättrade och
  beprövade lokala röster (Samantha …), Googles nätverksröst sist; macOS
  skämtröster (Albert, Bubblor …) aldrig. Rutorna under kapitlet läses på
  kapitlets språk. Förgenererat ljud bara för svenska stycken.
- **Översättningen** gjordes kapitel för kapitel av underagenter med
  originalformuleringarna ur bilderna och boken, och granskades av en
  annan underagent (bokkapitlen) eller av Claude (sammanfattningen och
  föreläsningarna) mot den svenska texten stycke för stycke, inte av
  Kasper. Språknivån: tydlig läroboksengelska med korta meningar, bokens
  och föreläsningarnas termer exakt, ingen ny sakinformation.
  Svenskspecifika noter är anpassade ("Trillion är biljon" blev "A
  trillion is a thousand billion") och svenska ord i parentes efter
  engelska termer borttagna.
- **Testet** `scripts/sakerhet-engelska.test.mjs` jämför varje engelsk fil
  med den svenska: samma ankare, rubriker, stycken, punkter och
  tabellrader, samma tal (medvetna avvikelser i `NUMBER_EXCEPTIONS`), inga
  svenska rester, och att hela kompendiet och inget annat finns. Rutorna:
  samma ämnen, samma antal punkter, ledordet före kolon där det svenska
  har ett (som LeadIn fetar), samma tal och ingen svenska.
  `course-language.test.mjs` testar mekanismen.
- **Ändras en svensk kapiteltext eller ett ämnes keyPoints/pitfalls** ska
  den engelska ändras i samma commit;
  testet fångar ändrade ankare, block, tabellrader och tal, men inte en
  ändrad mening.
- **En annan delkurs** får ett engelskt kompendium med en `en/`-mapp i
  samma form, ett `en`-fält i manifestet och ett test som
  `sakerhet-engelska`.

## Lagringsnycklar

`answers`, `tentafragor` (Tentafrågor i Öva, samma form som `answers`),
`exams`, `essays`, `settings` (bl.a. `practiceRecent` — per delkurs och
`"<kurs>:tenta"` —, `practiceOrder`, `practiceTopics`, `practiceScope`,
`practiceExams`, `practiceExamOrder`, och för Säkerhets delar
`practicePart`, `practiceOldMode`, `practicePartTopics["<kurs>:<del>"]`), `lasSegment`, `delkurs`, `schemaVy`,
`upplasningstakt`, `sprak` (kompendiets språk per delkurs, Säkerhet), `karta` (fliken Karta i Säkerhet: läge, vy, tråd, NIST, begrepp, panel), `sqlSlump`, `sqlLage`, `sqlOppen`, `sqlHjalp`,
`sqlSlumpUppgift`, `bpmnUppgift` (senast öppna BPMN-uppgiften), `bpmnOrdning`
("ordning" | "slump"), `ovaGenomgang` (Genomgång i Öva per delkurs: avbetade
frågor och fel att göra om; nollställs bara med "Börja om genomgången"),
`ovaFraga` (öppen fråga i Öva per delkurs: id, läge,
alternativens ordning, val, rättad; släpps av "Klar för nu" och byte av
urval), `read:<kurs>:<kapitel>` (också `read:<kurs>:sammanfattning`, som
laddas om sedan 2026-11-13), `essaVald` (vald essä per delkurs),
`zachmanLage`, `zachmanUppgift`, `zachmanRubriker` (Zachman-vyn; svaren i
`svar:<id>`, klar i `modell:<id>`), `fordjupningLage` ("docx" | "arkiv"), `tentaArkiv` (vald tenta i
arkitekturens Tenta). Kraven per läge (2026-11-13):
`settings.practiceRequire` och `ovaGenomgang` har nycklarna `"<kurs>"` (Alla
frågor) och `"<kurs>:tenta"` (Tentafrågor), karensen `"<kurs>"`,
`"<kurs>:pass"`, `"<kurs>:tenta"` och `"<kurs>:tenta:pass"`. `tentaOppen`
(öppen tenta i Säkerhets Tenta-flik, per delkurs),
`sql:<övningsId>` (= "solved" | "solved-with-help"), `svar:<uppgiftsId>` (eget svar i
Modellera, SQL-verkstaden och BPMN-övningar, `lib/useDrafts.js`; `svar:sql-fritt`
för SQL:s fria läge; tas bort av "Nollställ uppgiften"), `java:<uppgiftsId>`
(`{ draft, status }`, status "solved"), `javaUppgift` (senast öppna
Java-uppgiften), `modell:<uppgiftsId>`
(= "solved"; mod-, norm-, stmt-, ddl- och kp-id; listorna står i
`data/progressLists.js`, som App läser in och `progress-lists.test.mjs`
vaktar), `examreg:<examId>`, `tenta:<tentaId>`
(fliken Tenta: Databaser `tenta-250916` … = svar, rättade uppgifter och
senaste poäng; Säkerhet `sak-ht25-ord` … = `{ choices, current,
submittedAt }`, provtentorna `sak-prov-<frö>` = `{ choices, texts, checks,
current, submittedAt }` — essätexter och bockar ingår —, tas bort av
"Börja om"), `provtentor:<kurs>` (dragna provtentor i Säkerhets Tenta,
hela definitionen så att de överlever nya frågor; "Ta bort" rensar också
`tenta:<id>`). "Nollställ min
data" i Statistik rensar allt. Progress är per webbläsare och domän.

## Kända egenheter (inte buggar)

- Provet försvinner vid omladdning — avsiktligt.
- Kapitlet `kap6` (nr 7) har inga egna ordlistetermer; gruppen utelämnas
  korrekt i kapitelsorterad ordlista.
- hp-talen i `schedule.js` summerar till 20, inte 30 — flaggat, orört.
- `DELETE FROM Patient` stoppas av FK i fritt läge — korrekt.
- Skärmdumpar i browserpanelen kan vara eftersläpande/tomma; DOM gäller.
- Sajtens facit avviker medvetet från övningshäftet i 12:9 och 13:9 –
  häftet har fel (användarbeslut 2026-10-08). 12:9: häftets R4(B, D)
  innehåller inte nyckeln {A, D} och är inte lossless; facit har R4(A, D),
  och R4(B, D) underkänns med förklaring. 13:9: häftets R1(A, B, C) är
  överflödig ({A, B} → C följer av {A, B} → D och D → C) och har samma
  nyckel som R2; facit är R1(A, B, D), R2(D, C), och häftets tre tabeller
  underkänns med förklaring. Testsviten prövar varje nedbrytningsfacit:
  3NF, lossless, beroendebevarande, ingen överflödig relation, ingen nyckel
  två gånger, inga nycklar som bestämmer varandra — 12:9 och 13:9 var de
  enda som föll. 11:8 saknar understrykningar i häftets facit (PK härledd
  {A, B}, C, D); 11:2 är inget tryckfel (B ↔ C ger två giltiga PK-val).
- Gamla Fö6 och YouTube-videon "Lossless Join and Dependency Preservation"
  lär ut samma-relation-regeln; nya Fö6 använder implikationsdefinitionen —
  sajten följer nya Fö6.
- Kapitel 8 följer nya Fö6 sedan 2026-09-30 (decken är facit för
  kapitlet): tre anomalier (update, insertion, deletion) med gemensam
  orsak, avsnittet "Hölje, superkey och alla kandidatnycklar" före
  normalformerna (closure-algoritmen, superkey, CK = minimal superkey, de
  fem stegen, genomräknat exempel = egen uppgift 4 med CK {A, B} och
  {A, C}), spurious tuples i lossless-stycket, ordlistans "Atomärt värde"
  med deckens innebörd (ett enda värde, får ha komponenter), och
  definitionen av functional dependency (två tuples med samma X har samma
  Y; determinant/dependent attribute; affärsregel för varje tillåten
  population; pilen riktad; determinant behöver inte vara nyckel;
  högersidan delbar, vänstersidan inte). **Kapitel 8 är klart mot nya Fö6
  (2026-09-30).**

## Essächecklistornas form (2026-09-18, lärarbesked)

Läraren premierar "relevanta argument och resonemang som kan göra kopplingar
till kursmaterialet". Alla sex checklistor i `strategi/essays.js` följer
därför samma fyra steg: **Vad det är / Varför det spelar roll / Konkret /
Koppling**, som grupper `{ heading, points: [...] }` med två till fyra
punkter var. Steg 4 namnger alltid ett annat kursområde — paradoxen och RBV
(e1), mjuka styrmedel och dubbelkretslärande (e2), RBV/VRIO (e3), Ittner &
Larcker plus BSC/TBL (e4), strategin och transparenstestet (e5),
målmodellerna satisfiering/intressent/kassaflöde (e6). Slutraden "Max 300
ord. Fyra stycken, ett per rubrik. Punkt 4 är den som höjer betyget."
renderas av `views/Essays.jsx` (konstanten `CLOSING`) i --brass, lika för
alla essäer, liksom rubrikerna. Kryssrutorna indexeras löpande över
grupperna, och `checked` kapas till antalet punkter så att gammal sparad
data inte kan ge fler kryss än punkter. Testet
`scripts/essa-struktur.test.mjs` låser rubrikerna, punktantalet och att steg
4 namnger ett område. Faktainnehållet är oförändrat utom två saker:
transparenstestet (kapitel 7) tillagt i e5:s steg 4 på användarens begäran,
och de två "Med 300 ord: …"-punkterna i e5/e6 borttagna eftersom slutraden
och `outline` säger samma sak.

## HT25-tentan för Strategi (2025-10-14, inlagd 2026-09-17)

11 flervalsfrågor à 5 p (−1 fel, 0 blankt) + 3 essäer à 15 p, max 300 ord
var; betygsskalan oförändrad. Prov, Hem och kapitel 11:s tentataktik säger
HT25-formatet. Essä-vyn har ordräknare "Ord: X/300" (röd över 300) och
raden om 300-ordsgränsen. Sex essäer: str-e5 (BSC:s fyra perspektiv plus
andra perspektiv) och str-e6 (rimlig vinst/avkastning: ROE/ROCE, bransch,
risk, jämförelsealternativ, satisfiering, intressenter) nya; str-e3 har
HT25:s lydelse och är märkt "HT24 och HT25 — återkommer". Tre delar som
tidigare ströks som "ej testade" är tillbaka: strategi/taktik (kap 2),
funktionsorganisationens för- och nackdel (kap 5), ROE/ROCE och vad som är
bra avkastning (kap 4), med kärnpunkter i vision, organisation,
effektivitet och bsc samt frågorna str-q81–83 (79–80 var tagna av quiz F2).
Spridningsgränsen i `check-fragebank.mjs` höjd från 1,25 till 1,50.

## Noterat om Strategis frågebank (2026-09-09)

Banken har 71 frågor, inte 73 som tilläggsprompten räknade med: str-q55 och
str-q56 ströks tidigare på användarens begäran som dubbletter i kapitel 3
("Vad är egentligen företagets mål?"). Numreringen går till 73 med två
luckor. De sju nya frågorna är inklistrade ordagrant. Positionsbalansen
föll först (21/24/15/11 mot bandet 12–23 för n = 71), eftersom ingen av de
nya frågorna hade rätt svar på plats D och fyra hade det på plats B; rätt
svar i str-q70 och str-q71 flyttades därför till plats D genom att byta
plats med alternativet på den platsen — samma texter, ny ordning. Mätning
efteråt: unikt längst 19/71 (27 %), längdkvot 1,01, positioner 21/22/15/13,
största spridning 1,24 (str-q70). Alla inom gränserna.

## Processorienterad verksamhetsutveckling (BPM), byggd 2026-09-29

Underlag: `cc-prompt-bpm-delkurs.md` och `bpm-diagram-i-text.md`
(gitignorerade, återger tentor och Weavers material) och planen som
Kasper godkände. Källorna ligger i
`~/Desktop/Skola/SKOLA T3/course_files_export/` (`02_Lectures` F1–F3,
`03_Readings` artiklarna, `04_Labs-and-Exercises/bpmn-dmn-module`
genomgången och häftet, `07_Assessments` HT24/HT25-tentorna). Jeston och
Silver finns inte; Silvers *Method and Style* (2:a uppl., inte kursboken)
ligger i `SKOLA T1`. Kaspers projektdokument ligger direkt i
`~/Desktop/Skola/SKOLA T3/`: `lpm-text-kampik-2025.txt` (SAP
Signavio-bloggen som tentan kallar "Kampik et al. (2025)"),
`bpmn-naming-conventions.txt`, `why-llms-struggle-with-bpmn.txt`,
`kursoversikt.txt`.

`views: las, ova, bpmn, prov, essa, statistik`.

- **Tentan (HT25, båda tentorna samma form):** 2 essäer à 15 p (aldrig
  BPMN), 10 BPM-flerval à 5 p (4 alternativ), 4 BPMN-flerval à 3–7 p
  (4–6 alternativ), −1 fel, 0 blankt, inga hjälpmedel. **Gissningsregeln
  räknad om:** väntevärdet är positivt bara när poängen ≥ antalet
  alternativ — BPM-frågorna +0,5; 3(b) +0,4; 7 p/6 alt +0,33; 5 p/6 alt
  och 3 p/4 alt 0; **3(d) 4 p/6 alt −0,17**. Kapitel 1 och BPMN-övningar
  (per fråga) säger det.
- **Läs:** 11 kapitel i `data/process/reading.js` (kap1–kap11 = nr 1–11),
  15 ämnen i `topics.js`, 141 ordlistetermer. Alla ämnen `karna`; `essa`
  på automatisera, ramverk, foundations, manniskor (HT25:s fyra
  essäfrågor), enablement (process asset, Weavers betoning) och sedan F4
  launch och understand (Weaver: Foundations, Enablement och Launch "kanske
  de viktiga", Understand och Innovate "väldigt viktiga"), låst i
  `exam-priority.test.mjs`. Det Weaver tonar ned (husets delar, stegen i
  Foundations/Enablement/Launch, PSM) står under rubriker märkta
  "(bakgrund)" i kapiteltexten; varje fas börjar med syfte och output. Alla fem
  föreläsningarna är inlagda (2026-10-12); inga kapitel är längre märkta
  preliminära. Kap 4, 7, 8 och 9 är omskrivna mot F4, kap 9 och 10 mot F5
  (se nedan). OBS: `sources` visas i kapitelhuvudet — håll dem korta. Kap 9:s LPM-avsnitt är skrivet mot LPM-texten
  (2026-09-29). Kap 10:s namngivning följer Canvas-konventionerna
  (message flow = substantiv, message start = "Received …", aktivitet =
  verb–objekt, XOR = fråga med "?" och Yes/No, sluthändelse =
  sluttillstånd); genomgången skriver "Receive loan application", texten
  säger det och rekommenderar "Received". Egna diagram följer
  konventionerna; tentans och häftets diagram är ritade som förlagan.
  Kap 1 har raden att rätt svar var ensamt längst i 14 av 20 HT25-BPM-
  frågor (omtentans 12 delad förstaplats), räknat ur de ordagranna
  frågorna.
- **Öva:** 90 frågor i `questions.js`, 5–10 per kapitel (kap 7–10 har 10, kap 11 nio). `bpm-t01…t22` =
  HT25-tentornas flervalsfrågor nära ordagrant (i `LENGTH_FLAGGED` med
  skälet "tentafråga ordagrant", räknas inte i balansmåtten — på tentan
  var rätt svar längst i ungefär tre fall av fyra). `bpm-q01…q49` egna (q48 = gateway-namngivning, q49 = OR-join-fallet på genomgången s. 37–38; q46 = terminate end-fallet s. 35–36),
  ingen med HT24 som källa (test i `fragebank-balans.test.mjs`); q18
  (Leadership), q30 (Realize) och q32 (appreciative inquiry, rätt svar
  omskrivet efter F4) tillbaka från parkeringen 2026-10-12 och nya
  `bpm-q50…q61` (F4: riskjämförelsen, quick wins, Process Worth Matrix,
  rotorsaker, processbeslut, baseline, Realize som tråd och livscykel,
  Sustainability, process mining, Green BPM-hindren) och efter F5
  `bpm-q80`, `q82`, `q86`, `q88`, `q89` (ISO, modellspråkets fyra
  komponenter, rabattexemplet med business rule task, AI-förordningen art. 86,
  Trelleborg; q86 ersatte q85 om execution properties 2026-10-13).
  Parkerade i `questions-pending.js`: q16 (F-gruppernas namn) och F5:s
  q81, q83, q84, q85, q87 — kapitel 10 nådde taket tio frågor; Method and
  Style och business rule task prövas i BPMN-övningar i stället. t19 och
  q59 har `group: "green-bpm"`,
  `bpm-q25` flaggad (rollnamn). **Canvas-quizzen (2026-10-12):** Weavers två
  quiz (BPM och BPMN) är HT25-tentornas frågor. De tolv är invävda, inte
  dubblerade: nio fanns som t04, t05, t09, t10, t11, t16, t19, t21, t22 och
  har fått quizzets ordalydelse (skiljetecken, "och och" i t10, två
  alternativ i t21). Körfrågorna 3(d), 3(b) och omtenta 16 är nya som
  `bpm-t23…t25` i kap 11. De visar BPMN-övningarnas diagram via `bpmnDiagram`
  (ht25-3d, ht25-3b, ht25-om16) med stammens inledning i `lead`, och de
  behåller Weavers fem–sex alternativ i hans ordning. "Inget av övriga
  alternativ" har `last: true` och står kvar sist när `shuffleQuestion`
  blandar. De tolv har "Canvas-quiz (Weaver) HT26" i källan och
  `reviewed: true` (svaren är kontrollerade); övriga är `reviewed: false`.
  t23–t25 står i `LENGTH_FLAGGED` med skälet "Weavers ordagranna
  alternativ (Canvas-quiz)". Testet tillåter 2–6 alternativ bara för
  flaggade frågor, och positionsmåttet räknar frågorna med fyra. Balanstestet
  `fragebank-balans.test.mjs` är tabelldrivet per delkurs: Databaser
  oförändrad, BPM med Strategis gränser (spridning 1,5, unikt längst
  < 35 %). Mätt: 30 %, kvot 1,08.
- **Essä:** 6 i `essays.js`: HT25:s fyra med exakt lydelse + två egna
  (top-down/bottom-up, BPR mot BPM). `essa-struktur.test.mjs` täcker båda
  delkurserna.
- **BPMN-övningarnas diagram (2026-10-22):** menyn kan fällas ihop till en
  list med siffror (valet sparas som `sysb23:bpmnMeny`, bara bred skärm;
  mobilen visar alltid hela listan). Diagrammen har zoomknappar (−, +,
  Anpassa; stegen i `lib/diagramZoom.js`) och får i Anpassa växa till 150 %;
  zoomat större än rutan scrollar de och går att dra med musen. Allt är
  opt-in i `BpmnDiagram` (`zoomable`, `maxScale`) — kompendiet och Öva ritar
  som förut, högst 100 %. Mätt vid 1 280 px: minsta skala 0,63 → 0,83 med
  ihopfälld meny, median 1,02 → 1,33.
- **BPMN-symboler (2026-10-22):** knappen ◇ BPMN-symboler i
  BPMN-övningarnas rubrikrad öppnar `components/bpmn/BpmnLegend.jsx`, en
  ruta med alla former (36 st: händelser, boundary events, aktiviteter,
  gateways, flöden och banor) ritade med samma `ActivityShape`,
  `EventShape` och `GatewayShape` som diagrammen, plus kapitel 11:s nio
  körregler. Texterna följer kapitel 10–11. Knappen döljs på
  elementfrågor ("Känna igen ett element") tills man har svarat, så att
  rutan inte avslöjar svaret. Esc, klick utanför och ✕ stänger; fokus
  stannar i rutan och går tillbaka till knappen.
- **BPMN-övningar** (vy `bpmn`, `views/ProcessRun.jsx`; hette BPMN-övningar till 2026-10-13): 28 uppgifter i
  `bpmnTasks.js` — HT25:s fem körfrågor, elementfrågan (omtenta 13), sju
  varianter, efter F5 en elementfråga om business rule task (`kp-f5-brt`)
  och två uppgifter av typen `kind: "stil"` på Silvers Method and
  Style-exempel (`kp-f5-ms-1` dålig men korrekt BPMN, `kp-f5-ms-2` bra
  BPMN; diagrammen `f5-ms-bad`/`f5-ms-good` visas men körs inte), 11 uppgifter på fem egna diagram (boundary events, OR,
  terminate, loop, event subprocess med timer) och häftets 1.1 (Bouquet
  delivery, sluttillstånd) och 1.3 (Handle critical issue). Diagrammen är
  data i `bpmnDiagrams.js` (noder med `cx/cy`, flöden, pooler, barnvyer)
  som både ritas (`components/bpmn/BpmnDiagram.jsx`) och körs
  (`lib/bpmnSim.js`, tokensimulator: throw direkt, catch väntar,
  event-based gateway, AND/XOR/OR med OR-join via nåbarhet, boundary,
  error end → error boundary, event subprocess, terminate, okontrollerad
  merge; tid i minuter på väggklocka). **`bpmn-sim.test.mjs` kräver att
  simulatorn ger det handskrivna facit för varje uppgift** — alla stämmer
  — plus konstruktionstester och ett överlappstest för ritningarna.
  Menyn (2026-11-11, användarkrav): status "N av 28 klara · M kvar" med
  stapel, uppgifterna grupperade efter frågetyp (`GROUPS`, numren är
  platsen i datat), I ordning/Slumpa för Nästa uppgift (slumpat = en olöst
  som inte är den öppna, när alla är lösta vilken som helst), knappen
  Slumpa en uppgift och Nollställ alla uppgifter (✓ och valda svar, efter
  bekräftelse). Öppen uppgift och ordning sparas.
  Framsteg i `sysb23:modell:<kp-id>` = "solved". Sidhänvisningar i
  `source` visas inte i vyn.
- **Prov:** `course.exam` i manifestet anger sektioner (`lib/examPlan.js`);
  utan fält gäller Strategis format (11 × 5, oförändrat, låst i
  `exam-plan.test.mjs`). BPM: 10 BPM-frågor à 5 p (ej ämnena bpmn/
  handelser), 1 BPMN-begreppsfråga à 3 p, 3 körfrågor med tentans poäng,
  högst en per diagram → max 65–74 p. Bankens körfrågor (`bpmnDiagram`,
  t23–t25) dras inte i frågesektionerna. `scoreExam` tar `points` per post;
  sparade prov har `max`, Statistik läser det.
- **Gjorda avvikelser från prompten (godkända i planen):** Läs committades
  som en helhet (1a+1b), eftersom ämnen och ordlista pekar på alla kapitel.
  Kapitel 11:s genomgångar är text, inte renderade diagram (diagrammen
  finns i BPMN-övningar). Häftets 1.2 har ingen körfråga (linjär med AND
  och en månadstimer, prövar inget nytt).

- **HT24 bort och Weavers transkript in (2026-09-30):** Weaver säger på
  F1 att den förra lärarens tentor (HT24) kan strunta i; hans egna HT25
  ligger som övningsquiz på Canvas. HT24 är inte längre källa för Öva eller
  kap 1–9 (BPMN-kapitlen nämner HT24 för några elementnamn). Kap 1–9 har
  fått Weavers förklaringar och exempel ur F1–F3-transkripten (drivers och
  triggers, process-led, framgångspallen, CPO, TOM, execution void,
  process asset, end-to-end, Google Maps, BPR/AI, RPA/UiPath, rädslan,
  process mining). Transkripten ligger i
  `~/Desktop/Skola/SKOLA T3/BPM_transkript/` och committas aldrig.

- **Granskning 2026-09-29** (tre granskare + egen kontroll mot bilderna,
  Kaspers beslut): rättade sakfel i kap 1, 3, 4, 6, 8, 10, 11 och e1/e3/e4,
  Jeston-påståenden utan källa i kap 7–8 uppmjukade till "enligt tentans
  svarsalternativ".
  **Nära dubbletter** har `group` i questions.js (red-wine: t12/t14,
  essentials: q17/q33); `lib/examPlan.js`
  drar högst en per grupp (test i `exam-plan.test.mjs`). **Default flow**
  (`default: true` på ett flöde) stöds i simulatorn och ritas med
  snedstreck; `egen-or` följer nu Silvers exempel, vilket ändrade facit:
  kp-egen-or-2 ABDE → ABE, kp-egen-or-3 ABCDE → ABCE (or-1 oförändrad ADE).

### F4 inlagd (2026-10-12)

Källor: bilderna `04a_SYSB23_BPM_HT26.pdf` (56) och `04b_SYSB23_BPM_HT26.pdf`
(23) i `~/Downloads`, transkripten 13 och 14 i `BPM_transkript/`. Weaver
säger inget om tentan i F4. Han betonar Understand och Innovate, metrics
och baseline, rotorsaker, Process Worth Matrix, quick wins, lösningarnas
risk, Realize som livscykel, att Sustainability inte är miljö, essentials och
60 %, och process mining; han rusar igenom Develop och Implement, stegen och
huset, och kallar cloud "inte riktigt hit", EPC inaktuellt, Green BPM "lite
skakig" och hinner inte agentisk AI — det står som bakgrund i texten.
Kasper beslutade: **Process Worth Matrix** hör till Understand steg 8 och
nämns i Launch bara som F3:s verktyg för processvalet; **essentials** är
"bedrock" (berggrund), inte F2:s framgångspall; **appreciative inquiry**
bara med bildens mening (Weaver säger inget). Kapitlen skrevs av ett
arbetsflöde (utkast, källgranskning, regelgranskning, rättning, kortning,
fullständighetskritik) och är ogranskade av Kasper. Bildernas egna
småfel: två bilder heter "steg 10" (quick wins och rapporten), och Develop
steg 3 har People-stegets RACI-text.

### F5 inlagd (2026-10-12)

Källa: `~/Desktop/Skola/SKOLA T3/course_files_export/02_Lectures/05_BPMN_SYSB23_BPM_HT26 BPMN.pdf`
(38 bilder). **Transkriptet** (videorna F5 del 1 "BPMN bakgrund" och del 2
"BPMN och DMN", uppladdade 13 okt, nr 15–16 i `BPM_transkript/`) är avstämt
2026-10-13. Weaver säger inget om tentan. Han tonar ned körbar BPMN ("vi går
inte in på detta i den här kursen alls", nu under "Hur modellen körs
(bakgrund)" i kap 10), CMMN ("kan vi strunta i"), DMN ("bara en liten detalj")
och FEEL ("ska ni inte kunna"). Inlagt i kap 9–10, märkt "enligt Weaver":
Work Simplification Conference, BPMN 1.0 utan XML, pizzaexemplet som dåligt
BPMN-exempel, Green BPM och prestation, akuten och styrkortet i heuristikerna,
stilguiden, AI som missar BPMN-fel, att det dåliga exemplet inte går att köra,
RPA som task automation mot process orchestration, orkestreringens exempel,
DMN-gränsens exempel och defer to human, spänningen Jeston mot process
mining, offentlig sektor och ADM, GDPR-exemplet, AI-förordningens
utbildningsexempel och tidplan, och Trelleborg enligt Weaver. Gruppuppgiftens
råd (AI-genererat case, hierarki, export) är inte inbyggda. examPriority är
oförändrad. q85 (execution properties, som kursen inte tar upp) är
parkerad och q86 (rabattexemplet, som Weaver betonar) inne i Öva (Kaspers
beslut). Nyckelpunkterna för bpmn och framtid är justerade efter videon, och
ordlistan har fått ADM och task automation/process orchestration. **Öppet:**
artikel 86 i AI-förordningen anges gälla
från 2 aug 2026, men högriskreglerna kan ha skjutits upp (omnibus); stäm av
mot EUR-Lex.
Byggt: kap 10 fick BPMN:s historik och ISO (2013), Silvers fördelar och
begränsningar med heuristikerna för när BPMN inte passar, modellspråkets
fyra komponenter (Dumas et al.), Method and Style med exemplet dålig mot
bra, visuell mot körbar BPMN och DMN med rabattexemplet och DMN:s gräns;
namngivningsstycket noterar att F5:s Silver-exempel också skriver
"Receive application". Kap 9 fick avsnittet om förklarbarhet (GDPR art. 15
och 22, AI-förordningen med art. 86, Trelleborg) som nu bär 3(a), och
process minings fyra användningsområden (F4 räknade tre). **Sakfel i
F5:** bilden säger att UML och DMN inte är ISO-standarder; DMN stämmer, men
UML är ISO/IEC 19501 (2005) och 19505 (2012). Kasper beslutade att bara
DMN nämns och att ingen fråga prövar UML-delen. "Things to avoid in the
BPMN assignment" gäller gruppuppgiften och är inte inbyggt.

### Facit och osäkerheter (BPM)

- **3(c):** tentans ritning motsäger sig själv — den kollapsade markören
  har streckad startcirkel (non-interrupting), barnvyn heldragen. Sajten
  ritar båda streckade. Premissen "Message B skickas 10 min efter A"
  krockar med "throw sker direkt" (genomgången) och tolkas som en
  fördröjning i scenariot; den gör att interrupting-fallet ger rena
  A, E, F (distraktorn).
- **Artikelstöd:** 2(e) Green BPM stöds delvis av Houy (s. 76, 78, 90),
  omtenta 8 (RPA via UI) av Rosemann s. 421 och Reijers s. 4 men inte
  kontrasten "inte robust integration".
- **HT24 (den förra lärarens, används inte sedan 2026-09-30):** omtentan
  har samma frågor utom 23, 27, 50 men **omkastade alternativ** —
  positionssvar gäller bara ordinarien. Avvikande
  bedömningar mot promptens facit: 4 och 38 ska vara ×; 6 = Foundations
  (inte Evaluation; F3 säger att Foundations säkerställer linjeringen
  mellan strategi, processledning och processer — ingen Öva-fråga, × står
  kvar); 36 = bara poolalternativet; 33 sänkt till T; 37 och
  45 höjda till S.
- **TOM** har sju komponenter; bildens lista har sex, figuren sju
  (process architecture). **Sustainability** i 7FE betyder konkurrensfördel,
  inte hållbarhet (Weaver uttryckligen).

## Säkerhet i informationssystem, byggd 2026-11-13

Underlag: `cc-prompt-sakerhet-delkurs.md` (gitignorerad, återger tentorna)
och planen Kasper godkände. Tentorna ligger i
`~/Downloads/course_files_export.zip` (`07_Assessments/Previous exams/`,
tre PDF:er) och lästes direkt ur zippen; de committas aldrig. Lärare
Miranda Kajtazi; kurslitteratur Stallings & Brown, *Computer Security*
(5:e uppl.; Kasper har 2:a, kapitel 1–12 och 14–24 har samma nummer).
Föreläsningsbilder, läsanvisning och schema för delkursen fanns inte.

`views: las, ova, essa, tenta, uppgifter` sedan 22 nov (se "Årets tenta:
Läs, Öva, Essä och provtentor" nedan; punkterna här beskriver grunden från
13 nov). **Kaspers beslut:** samma upplägg som BPM — Öva med Tentafrågor och
en separat Tenta-flik, ingen växel inne i en flik.

- **Tentaformatet (alla tre HT25-tentorna):** digital, 20 flervalsfrågor,
  4 alternativ (sak-03 och sak-26 har 3), 100 p, inga hjälpmedel. Fel svar
  ger avdrag som står i frågan ("Correct answer gives X points, incorrect
  answer gives -Y point"), obesvarad 0. Betyg A 85, B 75, C 65, D 55, E 50
  (`lib/gradeScale.js`, samma skala som Databaser). Inspera blandar
  alternativen: ordningen skiljer sig mellan tentorna. 26 unika frågor,
  **14** på alla tre (prompten sa 17; sak-01, 02, 03 och 05 saknas i
  uppsamlingen). Ordinarie 25 nov 2025, omtenta 14 jan 2026, uppsamling 18
  maj 2026. Kommande: 3 dec 2026 08–13 MA 10, omtenta 14 jan 2027 Sparta (samma
  upplägg och rättning som ordinarien, lärarens tillägg 25 nov).
- **Data:** `data/sakerhet/examBank.js` (sak-01…26 i Övas frågeform,
  ordagrant ur PDF:erna, radbrytningar ihopslagna, kontrollerat med skript
  2026-11-13; enda undantaget är stavfelet i sak-23, se nedan; förklaringar ur promptens B3, `reviewed` saknas — ogranskat
  av Kasper), `pastExams.js` (tentorna i BPM:s form; varje del byggs ur
  banken med `points`, `penalty` och tentans alternativordning `order`;
  plus `ANSWER_RULE`/`ANSWER_TABLE`), `assignments.js`. Banken ligger i
  `course.examBank`, inte i `questions` (Öva-frågor kräver ett kapitel).
- **De fyra specialfallen:** sak-16 (publik nyckel) ger 6 p — frågetexten
  säger 5 men Totalpoäng är 6, och bara så blir summan 100 (`note` visas
  efter svar). sak-23 (blind SQL injection) visas sedan 29 nov 2026 med
  rättad stavning, "blind" i stället för tentans "bling" (Kaspers önskan);
  allt annat i frågan är ordagrant, `note` nämner stavfelet och
  `sakerhet-tenta.test.mjs` vaktar stavningen. Den har två identiska rätta
  alternativ, det ena med punkt — båda rätt (`correct: [2, 3]`). sak-24 och sak-26 har ingen avdragsrad: 0 vid fel.
  sak-03 och sak-26 har tre alternativ.
- **Motsägelse i tentorna:** inledningen säger att fråga 1–3 inte har
  avdrag. Det stämmer på ordinarien och omtentan (sak-01–03), men
  uppsamlingens fråga 1 (sak-04, −1) och 3 (sak-20, −4) anger avdrag i
  frågan. Sajten följer frågans egen rad (poäng och avdrag följer frågan,
  inte platsen). Promptens B3 listar alternativen i en ordning som inte är
  någon enskild tentas (RTO-frågan står i uppsamlingens ordning).
- **Öva:** Tentafrågor (se Vyer och särdrag): 3 × 20 rutor, toppen
  räknar 26. Alternativen blandas. Sedan 22 nov finns kapitelfrågorna i
  `questions`; sedan 29 nov är Öva indelad efter tentans delar (se "Öva
  efter tentans delar" nedan) och det gamla läget Tentafrågor heter Gamla
  tentor › Ordagranna. Banken är tentans egna frågor och har inget kapitel.
- **Tenta** (`views/ChoiceExam.jsx`, `lib/choiceExam.js`; App väljer den när
  `course.choiceExams` finns, annars DbExam): översikten har "När lönar det
  sig att svara?" och ett kort per tenta (Inte påbörjad / Påbörjad /
  Inlämnad · X av 100 · betyg). I en tenta: sidopanel med rutnät, Lämna in
  (bekräftelse med antal obesvarade) och Nollställ (bekräftelse; den enda
  vägen att tömma en tenta); en fråga i taget i QuestionCard med tentans
  alternativordning, fritt att byta och rensa svar, 1–4 och ← →. Facit,
  poäng per fråga och förklaringar först efter inlämning. Summan golvas
  inte. Sparas i `tenta:<id>` och rör aldrig `tentafragor`. **Sedan 30 nov
  visar fliken de fem provtentorna** (se "Provtentor i Tenta" nedan);
  förra årets tre tentor ligger kvar i `pastExams` för Öva och deras sparade
  svar (`tenta:sak-ht25-*`) rörs inte.
- **Uppgifter** (`views/Assignments.jsx`): Hugging Face Ethical Reflection
  (deadline 16 dec 2026 23:59) och Field-Based Information Security Strategy
  (deadline "Se Canvas"). Deadlinen ligger inte i schemat (bevakningen
  jämför `sessions` med TimeEdit).
- **Hem/Schema:** introt ur `homeIntro`, statusrutorna döljs utan
  Öva-frågor (inga poäng utanför Tenta), genvägar till Öva, Tenta och
  Uppgifter. `contentId: "sakerhet"` ger "Plugga till denna tenta" (öppnar
  Öva) och readiness "klarat X av 26 tentafrågor, lämnat in N av 3".
- **Tester:** `scripts/sakerhet-tenta.test.mjs` (tentorna 20 frågor/100 p,
  ordningen B4, ett rätt utom sak-23, permutationerna, specialfallen och
  1–3-regeln, tabellen mot banken, 26 unika, poängräkningen och betygen,
  uppgifterna).
- **Saknas (13 nov):** läsanvisning (vilka Stallings-kapitel), länkarna
  till Hugging Face-uppgiftens rapport och videor, och om Ansvarsfull
  verksamhetsutveckling (etik, GDPR, AI-förordningen) tentas tillsammans
  med säkerhet i år — förra årets tentor har inga sådana frågor.
  Föreläsningarna och ordlistan kom 22 nov (nedan).

### Årets tenta: Läs, Öva, Essä och provtentor (22 nov 2026)

Underlag: `cc-prompt-sakerhet-las-ova-essa.md` och mappen
`kursmaterial-sakerhet/` (båda gitignorerade: avskrifter av Fö1 och Fö2,
Fö2:s och gästföreläsningens bilder som PDF, boken som text i tre delar,
tentorna). **Committa aldrig något därifrån.** Repot är publikt och boken
upphovsrättsskyddad: allt är omskrivet med egna ord, högst en kort fras
citeras där ordalydelsen är poängen (bokens definition av IT security
management). Byggt i worktreen `.claude/worktrees/sakerhet` medan
arkitektur-sessionen arbetade i sin; rebase mot `origin/main` före varje
push, changelog-id efter det högsta på origin.

- **Årets format, lärarens anslag på Canvas 24 nov 2026** (underlag
  `cc-prompt-sakerhet-tentainfo.md`, gitignorerad): 20 frågor, 100 p.
  2 essäer à 15 p (högst 700 ord, bedöms på djup och argumentation), 5
  frågor som liknar förra årets à 3 p, 5 från föreläsningsbilderna och
  relaterat material à 3 p, 8 från bokens kapitel à 5 p. De 18 slutna:
  rätt ger frågans poäng, fel −1, blankt 0. **Betygsgränserna är inte
  angivna**; sajten räknar med förra årets (A 85, B 75, C 65, D 55, E 50,
  `lib/gradeScale.js`) och säger att de inte är bekräftade
  (`yearExam.gradeNote`). Alla 155+ frågor har fyra alternativ, så en ren
  gissning ger i snitt 0 p på 3-poängsfrågorna och +0,5 på 5-poängsfrågorna
  — det är svarsregeln i Tenta och i sammanfattningen. Läraren betonar att
  boken är huvudlitteraturen och att föreläsnings- och gästföreläsningsbilderna
  är viktigt material. "Relaterat material" kan betyda lärarens egen
  forskning (Kajtazi m.fl.); den används inte.
- **Lärarens tillägg 25 nov 2026:** omtentan i januari har samma upplägg
  och rättning. Essäfrågorna är reflekterande scenariofrågor; lärarens
  exempel (ordagrant, essä 1 i Essä och i sammanfattningen): "How do you
  envision a digital transition in a company that has to migrate and
  integrate data with new platforms, by focusing on the security
  perspectives and issues that might arise."
- **Lärarens fokusämnen** (samma anslag), som `focus` på kapitlen med
  lärarens formulering: Introduction to Buffer Overflow (kap. 10), IT
  Security Management and Risk Assessment (14), Physical security control
  types (16), Security policy in an organisation (14.2, 15, 17), Understand
  types of network attacks (7, 8), Function of firewall (9), Malicious
  Software / Types of malware (6), Access control mechanisms (4), Public key
  in Cryptography / Encryption (2). `focus` (valfritt, generellt) ger
  taggen "Lärarens fokus" i kapitellistan (`FocusTag` i
  `ChapterList.jsx`) och raden "Läraren pekar ut inför tentan: …" i
  kapitlets huvud; provtentan drar sina fokusfrågor ur samma fält
  (`focusChapterIds` i `lib/yearExam.js`). Fokuskapitlen har 9–10 frågor
  var (15 nya 24 nov, riktade mot lärarens ämnen). Läraren skrev "10.1
  Introduction to Buffer Overflow"; i 5:e upplagan heter 10.1 "Stack
  Overflows", så kapitel 10 tolkar fokus som 10.1 plus försvaren i 10.2.
- **Saknas:** bilderna från gästföreläsarna Pelle Hafström (Tetra Pak) och
  Boris Berberovic. Läggs till som föreläsningskapitel när de kommer (se
  "Ny föreläsning").
- **Läs:** Sammanfattning (`summary.js`, "Läs först": poängtabellen,
  rättningen, svarsregeln, fokuslistan, hur delkursen hänger ihop, hur
  sajten används), Föreläsning 1 (`fo1`),
  Föreläsning 2 (`fo2`), Gästföreläsning (`alm`, Erik Alm, Truesec), sedan
  bokkapitlen i bokens ordning. Ordlistan är föreläsningarnas termer plus
  bokkapitlens (`glossary`, unika termer, testat).
- **Kapitlens nya fält (generella, valfria):** `label` ersätter "Kapitel N"
  i Läs, Ordlistan och begreppskorten ("Föreläsning 2", "Bokens kapitel
  4"); Öva skriver "label – titel" (tankstreck, eftersom bokkapitlens
  titlar har kolon). `kind` ("forelasning" | "bok") styr provtentans
  pooler, `examArea` taggen "Föreläsningsfrågor"/"Bokfrågor". Id:n är
  stabila, så läst-status och svar överlever att kapitel stoppas in.
- **Bokkapitlen:** ett per fil, `data/sakerhet/bok/bokN.js`, med
  `chapter`, `topic`, `glossary`, `questions` och `notes`
  (källanteckningar med sidor och osäkerheter — läs dem vid granskning,
  de visas inte). `bok/index.js` listar dem i bokens ordning;
  `reading.js`, `topics.js` och `questions.js` lägger dem efter
  föreläsningarna. **Nytt bokkapitel = en fil i `bok/` och en rad i
  `bok/index.js`.** Kapitelvalet följer förra årets tentor: prioritet 1
  (1, 4, 6, 9) och 2 (2, 3, 5, 7, 8) täcker begreppen i de 26 frågorna,
  prioritet 3 (13, 14, 15, 16, 17, 19) resten av det som ligger nära
  föreläsningarna. Alla tre prioriteterna är byggda (15 bokkapitel, 22
  nov), och kapitel 10 (buffer overflow) kom till 24 nov eftersom läraren
  pekade ut det; kapitel 11, 12, 18 och 20–24 är inte med. Utkasten skrevs av
  underagenter mot bokens text och granskades av Claude mot boken, inte
  av Kasper (`reviewed: false`). Uppdragsbeskrivningen för underagenterna
  ligger i `kursmaterial-sakerhet/bokkapitel-brief.md` och
  `p3-tillagg.md` (gitignorerade); ett nytt kapitel kan skrivas efter dem.
- **Ny föreläsning:** ett kapitel i `reading.js` med `kind:
  "forelasning"`, `label` och `examArea: FO`, en rad i `ORDER` och
  `CHAPTER_TOPICS`, ett ämne i `topics.js` (`lectureTopics`) och frågor i
  `questions.js` (`lectureQuestions`).
- **Öva-frågorna:** engelsk stam och engelska alternativ som på tentan,
  svenska förklaringar per alternativ (utan "Rätt:", panelen säger det).
  `LENGTH_FLAGGED` i `questions.js` (plus bokkapitlens `flagged`) med skäl:
  sak-fo1-01 är lärarens fråga ordagrant, sak-fo2-08 konsekvensskalans
  steg. Balanstestet har en Säkerhetsrad.
- **Varianter av de 26:** `variantOf: "sak-XX"` och `source` i klartext
  ("Variant av en tentafråga från förra året (…)"), i kapitlet som lär ut
  begreppet. Fö2: 04, 05, 06, 07, 25. Gästföreläsningen: 12, 21, 22.
  Bok 1: 19, 20. Bok 2: 08, 16, 17. Bok 3: 02. Bok 4: 13, 14. Bok 5: 01,
  23. Bok 6: 09, 11. Bok 7: 18. Bok 8: 15. Bok 9: 03, 10, 26. Bok 10: 22
  (andra varianten, varför buffer overflow inte är en webbsårbarhet). Bok
  13: 24. Bok 16: 06 (andra varianten). Bok 17: 05 (andra varianten). Alla 26
  har alltså minst en variant. Testet i `sakerhet-las.test.mjs`
  kontrollerar att varje `variantOf` finns i examBank.
- **Essä (25 nov):** `essays.js`, sju essäer, alla reflekterande
  scenariofrågor på engelska som lärarens. Essä 1 (`sak-e8`) är lärarens
  exempel ordagrant (`TEACHER_EXAMPLE`, `group: "Lärarens exempel"`, visas
  som etikett). De andra sex är egna övningsessäer i samma stil (`context`
  börjar "Egen övningsessä i samma stil som lärarens exempel."):
  molnmigrering (`sak-e9`), generativ AI (`sak-e10`), distansarbete
  (`sak-e11`), företagsfusion (`sak-e12`), en ny e-handelsplattform utan
  riskbedömning (`sak-e6`, kap. 14) och en säkerhetspolicy i ett växande
  företag (`sak-e7`, kap. 14/15/17). De fem föreläsningsessäerna (`sak-e1`–
  `e5`) är borttagna; ingen hade sparat något i dem i Kaspers Chrome.
  Checklistorna följer **lärarens krav, inte Strategis fyra steg**, sex
  rubriker (`CHECKLIST_HEADINGS`): Risker som uppstår / Varför de uppstår /
  Vad man gör åt dem / Kursbegrepp (bok och föreläsning) / Eget resonemang
  / Motargument eller begränsning, 2–3 punkter var och **15 punkter per
  essä**, så en ibockad punkt är 1 p i provtentan (testat i
  `sakerhet-las.test.mjs`). AI-förordningen finns bara i inlämningsuppgiften,
  inte i boken eller på bilderna; essän om generativ AI säger det.
  `essayWordLimit: 700` och en egen `essayClosing` (annars visar Essä
  Strategis slutrad om 300 ord och fyra steg); `essa-teman.test.mjs`
  vaktar båda.
- **Föreläsning 4, digital etik (29 nov, Kajtazis bilder 25 nov 2026):**
  kapitlet `fo4` (efter gästföreläsningen, datumordning) med historiken,
  huvudtanken (shift in ethical inquiry), sex fall, fyra principer, EU AI
  Act / OECD / IEEE och AREA, ur `kursmaterial-sakerhet/fo4-kajtazi-
  digital-ethics.pdf` (35 sidor, inget utöver bilderna). Ämnet `etik`
  (examWeight låg), 12 frågor `sak-fo4-01–12` (fyra flaggade i
  LENGTH_FLAGGED: epoker, principernas och AREA-stegens namn), 12 nya
  ordlistetermer (Surveillance capitalism fanns redan under fo1 och fick en
  mening om föreläsning 4), essän `sak-e13` (AI som övervakar anställdas
  e-post, säkerhet och etik, AREA som struktur) och engelska i
  `en/fo4.js`. **Osäkert om den ingår i salstentan:** kursplanen har en
  egen delkurs, Ansvarsfull verksamhetsutveckling (1 hp, seminarium), som
  startade samma dag, och läraren nämnde inte etik bland fokusämnena;
  Canvas lägger den ändå som "Fourth Lecture". Kapitlet visar det i en ruta
  överst, och provtentan drar högst en fråga ur fo4
  (`maxPerChapter: { fo4: 1 }` i manifestets yearExam, `spread` i
  lib/yearExam.js). COMPAS kallas både riskbedömning i rättsväsendet och
  predictive policing på bilderna; ingen fråga hänger på skillnaden.
- **Incidenthanteringens första steg (29 nov):** Föreläsning 2 och
  förra årets tentafråga (sak-05 i examBank, svaret "Detection and
  analysis") räknar Detection and Analysis som första steget, och det står
  kvar. En mening vid `#incidentstegen` (svenska och engelska), i
  ordlistan och i fallgropen i `risk-privacy` säger att NIST SP 800-61
  rev. 2 också har Preparation, före incidenten. Ändra inte svaret.
- **Kartan (30 nov, `cc-prompt-sakerhet-kartan.md` och
  `-kartan-tradar.md`):** egen flik, **Karta**, mellan Tenta och Uppgifter
  (`karta` i `views` och `map` i manifestet; bara Säkerhet). Byggdes först
  som ett segment i Läs och flyttades samma kväll: Läs har Kompendium,
  Begrepp och Ordlista som förut, och ett sparat `lasSegment: "karta"`
  faller tillbaka på Kompendium. Kasper ville ha en enda modell
  som visar hur allt hänger ihop och som blir skelettet i vilken essä som
  helst: övergripande förståelse, inte detaljer till flervalsdelen.
  - **Innehållet** är `data/sakerhet/karta.js`: `CORE` (kärnmeningen),
    `LINK` (sambandet hot–sårbarhet–tillgång–risk–kontroll), `STATIONS`
    (sju: 1 Världen, 2 Tillgångarna och målen, 3 Hoten, 4 Risken, 5
    Skyddet med bokens tre kontrollklasser som kolumner, 6 När det ändå
    händer, 7 Styrning och ansvar som grund under alla; varje station med
    frågan den svarar på, raden "I essän", en engelsk startmening och
    exemplets rad), `CONCEPTS` (54, med `short` för kartan, `text` för
    panelen och `chapter` + `anchor` till kompendiet), `THREADS` (åtta röda
    trådar: hot → mål som hotas → skydd → om det ändå händer), `NIST`
    (gästföreläsningens funktioner över stationerna) och `RECIPE`
    (essäreceptet: lärarens sex krav ur `CHECKLIST_HEADINGS`, essäns sex
    delar med ordförslag som summerar till 700, fem frågor, sex spänningar
    med ställe i kompendiet, lärarens exempelfråga station för station).
    Skrivet av en underagent efter Kaspers modell och kontrollerat
    påstående för påstående mot kompendiet och boken; **`CHANGES` sist i
    filen listar de 26 ställen där källan gick före uppdragstexten** (t.ex.
    least privilege och separation of duties under Teknik och säker kod och
    patchning under Människor och rutiner, enligt bokens Table 15.1 och
    15.3; ransomware hotar också integrity; ISO 27002 i station 5 och
    27001 i station 7; trådceller utan stöd i kompendiet omskrivna).
    Ogranskat av Kasper.
  - **Ytan** (`components/karta/`, `lib/mapView.js`, `lib/mapLayout.js`):
    världen är HTML som flyttas och skalas med en CSS-transform; pilar,
    loopen tillbaka (6 → 4, Plan-Do-Check-Act) och trådarnas stygn är SVG.
    Semantisk zoom: varje station har en utzoomad yta (nummer, namn,
    fråga; ritad så att hela kartan går att läsa på en skärm) och en
    detaljyta (begreppen med enradsförklaring och "I essän"), ritad
    `DETAIL` gånger större och krympt till rutan; MapCanvas byter yta vid
    `DETAIL_AT` (grunden vid `BASE_DETAIL_AT`). Vyn ligger i en ref och
    skrivs direkt till transformen, så att en gest inte ritar om trädet.
    Hjulet zoomar mot pekaren, drag panorerar, nyp på pekskärm, piltangenter
    / + / − / 0, knapparna − + Visa allt och Helskärm (en fast yta över
    fönstret, Esc lämnar). Klick på en station zoomar dit, till läsbar text
    (minst 85 % av `DETAIL`): ryms inte hela stationen på höjden står dess
    överkant överst, där "I essän" ligger, och resten når man genom att dra.
    Stationernas höjd bestäms av den med flest begrepp (Hoten, åtta). Klick på ett
    begrepp öppnar panelen (förklaring, station, trådar, "Läs i
    kompendiet" med vägen tillbaka till kartan). `lib/diagramZoom.js`
    passade inte (fasta steg för BPMN); inga nya beroenden.
  - **Röda trådar** (omskrivna 30 nov, `cc-prompt-sakerhet-kartan-tradar.md`):
    varje tråd är en berättelse i fyra steg som följer stationerna 3 → 2 →
    5 → 6 (`THREAD_STEPS`: Vad händer? / Vad står på spel? / Hur skyddar vi
    oss? / Om det ändå händer?), med hela meningar för en nybörjare och
    raden "Passar i en essä om" (`essayFit`). **Stegen har inga egna
    nummer**: varje steg inleds med stationens bricka, så att siffran alltid
    betyder var på kartan man är (Kasper blandade ihop stegnummer och
    stationsnummer). I skyddet står kolumnen på station 5 inom parentes, med
    kartans indelning (bokens tabeller), inte uppdragstextens. Texterna är
    Kaspers, kontrollerade mot kompendiet; nio ändringar står i `CHANGES`
    (bl.a. struket utan stöd: "kontot spärras och lösenordet byts", "byt
    nycklar och lösenord", "det måste stå i avtalet"). Listan
    (`ThreadPicker`) visar namnet och första meningen ur "Vad händer?"
    (`firstSentence`); den valda trådens berättelse är `ThreadStory`, och
    ett klick på ett steg går till stationen. På kartan visar stationerna
    stegets fråga och första mening (Skyddet, som är bred, hela texten),
    tråden tänder sina begrepp och tonar ned resten, och stygnen under
    banan har pilar som visar riktningen; tråden börjar i ringen på station
    3. **NIST-lagret** är mässingsfärgade etiketter över stationerna.
  - **Som text** (`MapText`): samma innehåll som en läsbar sida, med
    hopplänkar till stationerna, trådarna och receptet. Sökningen i Läs
    hittar kartans begrepp (gruppen Kartan) och öppnar dem i fliken Karta.
  - **Essäreceptet** (`EssayRecipe`): i kartans sidopanel, sist i textvyn,
    och bredvid svaret i Essä (knappen "Visa essäreceptet" på varje essä
    och rutan "Kartan och essäreceptet" överst; samma kolumn som
    checklistan). Från Essä går "Öppna kartan" och stationernas etiketter
    till kartan med "Tillbaka till essän"; utkastet ligger i `essays` som
    förut.
  - **Fliken och sidan (30 nov):** flikknappen är den enda med egen accent
    (Kaspers önskan: den ska kännas exklusiv, som det mest värdefulla på
    sidan, men inte skrika). Första versionen var en platt mässingsyta och
    blev "bara gul"; nu är den **svart och guld** (`.nav-karta` i
    `index.css`): ovald papper med svag guldton, en tunn ram som går från
    ljust guld till brons, texten i rubriktypsnittet i mässing och en
    liten kompassros; vald en mörk platta (`--karta-plate-*`, mörk i båda
    temana, varm brons i det mörka) med samma ram i full styrka, en tunn
    inre linje som på en skylt, guldtext (`--karta-on-rgb`) och ett svagt
    guldsken. Bakgrunden är lager: glansen, plattan och ramen
    (border-box). Vid hovring drar glansen över knappen en gång; ingen
    annan animation. Kontrasten i båda temana, också under glansen, vaktas
    av testet, liksom att plattan är mörk. Sidan är lugn: en rad med namnet,
    kärnmeningen (som därför inte längre står på ytan) och kontrollerna
    (Karta/Som text, −, +, Visa allt, Helskärm), och under den fyller ytan
    fönstret (`useFillHeight` i `Karta.jsx`; `<main>` har full bredd för
    den här vyn). Trådar, essärecept och NIST-lagret ligger i
    `MapSidePanel`: hopfälld från början som en smal list med tre knappar,
    utfälld en panel med flikarna Trådar och Essärecept; på en smal skärm
    ligger listen under kartan och panelen kommer upp underifrån. Inget
    stående tips; tipset för pekskärm visas bara på pekskärm och går att
    stänga. Ingångarna pekar på fliken: Essä (`navigate("karta", …)` med
    "Tillbaka till essän"), Hem, sökningen i Läs (gruppen Kartan) och
    "Läs i kompendiet" med vägen tillbaka till kartan.
  - **Sparas** i `sysb23:karta` per delkurs (`lib/mapState.js`): läget
    (karta/text), vyn som mittpunkt och skala (null = Visa allt), vald
    tråd, NIST-lagret, öppet begrepp, panelens flik (null = hopfälld), om
    tipset för pekskärm är stängt och om receptet står öppet i Essä. `v`
    är layoutens version: lägen sparade före flytten (v 1) får vyn
    flyttad 66 enheter uppåt, eftersom kärnmeningen lämnade ytan, och
    `recipe: true` blir panelens flik Essärecept.
  - **Stationernas kulörer** är `--st-<id>` i `index.css` (ljust och
    mörkt), samma i kartan, panelen, textvyn och receptet; rött är
    trådarna. Loopens text ("Lär av det och börja om (Plan-Do-Check-Act)")
    står i `MapWorld.jsx`.
  - **Ändras en text i kompendiet** så att ett ankare försvinner faller
    `sakerhet-karta.test.mjs`. Testet vaktar också att stationerna,
    trådarna, NIST och receptet hänger ihop, geometrin för zoom och
    layout, och att de andra delkursernas Läs och Essä är som förut.
  - **Verifieringsfälla:** nivåbytet och nedtoningen är CSS-övergångar. I
    en dold webbläsarruta står de still, så `getComputedStyle` och
    skärmbilder kan visa det gamla läget fast tillståndet är rätt.
- **Öva efter tentans delar (29 nov):** `practiceParts: true` i
  manifestet (bara Säkerhet; kräver `yearExam`). Överst tre rutor i
  tentans ordning, Gamla tentor (5 × 3 p), Föreläsningarna (5 × 3 p) och
  Bokkapitlen (8 × 5 p), med antal frågor i delen och "klara · rätt
  senast" (`components/practice/PartPicker.jsx`), poängregeln en gång och
  en diskret länk "Blanda alla tre delarna". Indelningen är `examPartOf` i
  `lib/yearExam.js`, samma funktion som provtentans pooler, så de kan inte
  bli oense (`sakerhet-ova-delar.test.mjs`): `variantOf` → Gamla tentor,
  annars kapitlets `kind`. Gamla tentor har två lägen, Varianter (29
  frågor, ingen kapitelfiltrering, "Visa originalfrågan" efter svaret) och
  Ordagranna (förra årets 26, det gamla Tentafrågor med egen lagring i
  `tentafragor`). Föreläsningarna och Bokkapitlen filtrerar på kapitel,
  bokkapitlen med "fokus" på lärarens kapitel och knappen "Bara
  fokuskapitlen". Kortets huvud: "Bokfråga · Kapitel 4 Access control · 5
  p på tentan" (`partLabel`). Essäerna finns bara i Essä. Lagring och
  migrering i `lib/practiceParts.js`: `practicePart`, `practiceOldMode`
  och kapitelfiltret per del; det gamla `practiceScope` "tenta" blir
  Ordagranna, "alla" blir blandat. Svaren, genomgången och den öppna
  frågan är desamma som förut. "Börja om genomgången" och "Nollställ" i en
  del rör bara den delens frågor. Länkar in i Öva ("Öva på detta
  kapitel", Begrepp) landar i delen kapitlen hör till; "Visa i
  kompendiet" och tillbaka behåller delen och läget. Alla andra
  delkursers Öva renderar byte för byte som förut.
- **Visa i kompendiet (29 nov):** alla 179 frågor har `anchor` (se "Visa
  i kompendiet" under Vyer och särdrag). Kopplingarna föreslogs av fyra
  underagenter, en kapitelgrupp var, och kontrollerades av Claude fråga för
  fråga mot texten på stället (inte av Kasper). Ingen fråga pekar bara på
  kapitlets början. Tentafrågorna ärver variantens ställe utom fem med egen
  `anchor` i examBank, där varianten frågar om något annat: sak-02
  (smartkort + fingeravtryck, inte raden om det som inte är MFA), sak-06
  (meningen om att kryptering inte är en fysisk kontroll), sak-10 (att
  hålla obehöriga ute, inte brandväggens begränsningar), sak-11 (raden
  File infector, inte Boot sector infector) och sak-16 (att den publika
  nyckeln är känd av alla). Ändras en variant: kontrollera att
  tentafrågan fortfarande landar rätt. Svar som står på flera tabellrader
  (till exempel objectives/strategies/policy i kap. 14) markerar den första
  raden; de andra står direkt under.
- **Provtentor i Tenta (30 nov, `cc-prompt-sakerhet-nya-tentor.md`):**
  fliken Tenta är fem fasta provtentor i årets format,
  `data/sakerhet/provtentor/` (`index.js` bygger tentorna i
  `pastExams`-form; frågorna i `del1.js` varianter, `del2.js`
  föreläsningar, `del3a.js` och `del3b.js` bok). Manifestet:
  `choiceExams` = provtentorna, `choiceExamQuestions` = deras 90 egna
  frågor (inte i Öva; `writtenParts` letar också där), `choiceExamUnit:
  "provtentor"` (räknare, Hem, readiness). Provtenta 1 är den mest
  sannolika tentan, 2 den näst mest och så vidare; **bedömningen står i
  `BEDOMNING` i `index.js`** (varianterna efter hur många av förra årets
  tre tentor grundfrågan fanns på, lärarens nio fokusformuleringar sju per
  tenta med det mest centrala först, föreläsning 4 högst en per tenta och
  ingen i 1–2, tio essäer utan upprepning med lärarens exempel i 1 och
  föreläsning 4-essän i 5). Varje tenta: 5 varianter (3 p), 5
  föreläsningsfrågor (3 p), 8 bokfrågor (5 p, 7 ur fokuskapitlen, 1 ur ett
  övrigt kapitel, olika per tenta) och 2 essäer (15 p), −1 för fel, 100 p.
  Frågorna (`sak-ptN-MM`, tenta N, plats MM) skrevs 30 nov av fyra
  underagenter mot boken och bilderna (`kursmaterial-sakerhet/`) efter en
  platstabell, och granskades av fyra andra som inte skrev dem (en per
  fil) mot boken, bilderna och lärarens svar. Granskningen ändrade 17
  frågor: en dubblett mellan tentorna (RBAC-scenariot i 1 och 2), en
  föreläsningsfråga för nära lärarens exempelfråga (bytt mot siffran för
  generativ AI), stammar som gav bort svaret eller uteslöt en distraktor
  (Diffie–Hellman, combined approach, brandväggens filtreringstyper),
  distraktorer som gick att försvara (Excel-viruset, policy mot planer)
  och förklaringar. `NOTES` i delfilerna är källkontrollen per fråga med
  sida och rad; citaten där är förkortade till sökfraser (repot är
  publikt). Fält utöver Övas: `exam`,
  `part`, `chapter`, `focus` (lärarens formulering), `why` (varför den
  troligen kommer, visas efter inlämningen) och `lengthFlag` där
  alternativen är namn. Alternativen visas i frågans egen ordning.
  Rättningen är som förut: `generated` gör att ChoiceExam räknar årets
  format (`yearExamResult`, essäerna i totalen, `gradeNote`); efter
  inlämningen poäng per del 1–4. Tidtagningen räknar tiden med tentan
  öppen och fliken synlig (`elapsed` i `tenta:<id>`) mot 5 timmar
  (08–13). De slumpade provtentorna och förra årets tentor visas inte
  längre; `provtentor:sakerhet` och `tenta:sak-ht25-*` ligger kvar orörda.
  `drawYearExam` och `withYearPoints` finns kvar i `lib/yearExam.js` med
  sina tester men används inte av vyn; `yearExamPools`/`examPartOf` används
  av Övas delar. Två nya essäer till provtentorna: `sak-e14` (ransomware,
  kap. 6 och 17) och `sak-e15` (eget serverrum, kap. 16 och 9). Test:
  `sakerhet-provtentor.test.mjs`.
- **Invändningar mot underlaget:** RTO och pentest finns inte i boken
  (varianterna ligger i Fö2 och gästföreläsningen). Tentans formulering om
  virtual firewall står i bokens kapitel 12, inte 9; kapitel 9 har
  varianten med sin kortare definition. Fö2-bilden kallar Excel-virus
  file infector, boken och tentans distraktor säger macro virus — sajten
  följer boken och påpekar skillnaden. Avskriftens "SASN = Security
  Architecture for Smart Networks" står så på bilden; i boken är SASN13
  Standards Australia/New Zealands riskhandbok — kapitlet återger bilden
  och nämner boken. Man-in-the-middle (sak-08) förklaras först i bokens
  kapitel 21 (Diffie–Hellman), som inte är med; varianten och ett stycke
  ligger i kapitel 2 vid nyckelutbytet, dit kapitel 21 hänvisar för
  skyddet (signaturer och certifikat). Mantrap: bokens fyrlagermodell
  (kapitel 5) lägger den under physical security, alltså själva
  datacentret, Fö2-bilden under site security. Båda står på båda ställena
  (Fö2-kapitlet, dess fallgrop och fråga sak-fo2-04, och bokkapitel 5 med
  en fallgrop), så att frågan går att klara oavsett källa (Kaspers beslut
  22 nov). Detailed Risk Approach i Fö2 är bokens detailed risk analysis
  (kapitel 14). Stegen i Plan-Do-Check-Act saknas i bokens textfil;
  kapitel 14 återger dem, och frågan där bygger bara på Do, som kapitel 15
  bekräftar.
- **Klartext:** "förra årets tentor" i stället för HT25 i allt synligt;
  `sakerhet-las.test.mjs` letar efter HT25/UF/docx/interna id i synlig
  text.
- **Tester:** `sakerhet-las.test.mjs` (kapitlens kind/label/examArea, ett
  ämne, frågor och termer per kapitel, unika termer, giltiga varianter,
  manifestet, essäerna med lärarens fem kriterier, klartext),
  `sakerhet-provtenta.test.mjs` (lärarens poäng och 100 totalt, poolerna,
  5/5/8/2, 7 bokfrågor ur fokuskapitlen, numrering 1–20, samma frö ger
  samma tenta, −1 för fel, essäpoängen, uppdatering av gamla provtentor),
  Säkerhetsraden i `fragebank-balans.test.mjs`, etiketterna i
  `practice-axis.test.mjs`.

## Verksamhetsarkitektur, byggd 2026-11-13

Underlag: `cc-prompt-arkitektur-delkurs.md` (gitignorerad, återger tentorna
och lärarens material) och planen Kasper godkände. Källorna ligger i
`kursmaterial-arkitektur/` i huvudmappen (gitignorerad, committas aldrig):
tre modul-PDF:er (modul 1–4, 5–8, 9–12), föreläsningsbilderna
(`forelasningar.pptx`, 104 bilder; Zachman-affischerna är `ppt/media/image7.png`
2003 och `image8.png` version 3.0 — upphovsrättsskyddade, aldrig i repot),
UF:s docx-råmaterial, kursinformationen, kursens upplägg och de tre
HT25-tentorna. Lärare Umberto Fiaccadori (UF). Byggt i en egen worktree
parallellt med Säkerhet-sessionen; rebasat mot main före varje push.

`views: moduler, ova, essa, statistik` (sedan 22 nov, Essä sedan 23 nov, se
nedan). Ingen
Prov: HT26-tentans poäng och minuspoäng är okända, och ett Prov med påhittad
poäng är sämre än inget.

**Fliken Essä med elva essäteman (Kaspers beslut 23 nov;
`cc-arkitektur-essa.md` i huvudmappen, gitignorerad).**

- **Tentans format** (lärarens besked 23 nov, via Kasper): 30 flervalsfrågor
  à 2 p (60 p, inga minuspoäng) och 3 essäfrågor, 40 p, troligen bland
  modulernas essäfrågor, cirka 200 ord per svar och max 500. Essäfrågorna
  har flera dimensioner: lärarens modellsvar är korta, men ett bra svar
  visar mer förståelse, med fokus på problem och effekt. Formatet står i
  `examNote`, som Hem visar eftersom delkursen saknar Läs.
- **Vyn** är samma `Essays.jsx` som i de andra delkurserna, med fält som
  bara arkitektur sätter: `essayWordTarget` (200), `essayWordLimit` (500),
  `essayClosing`, `essayIntro` och `essayUnit` i manifestet, och per essä
  `modelAnswerLabel`, `modelAnswerLang` ("sv") och `ufAnswers` (den
  hopfällda sektionen "Lärarens korta svar"). Essäer med `title` och utan
  `chapter` visar titeln på knappen, en bock när de är genomgångna, samt
  Markera som genomgången och Nästa fråga. Utan fälten ser vyn ut som förut
  (Strategi, Process och Säkerhet; `essa-teman.test.mjs` vaktar det).
- **Temaindelningen** står i `data/arkitektur/essaTeman.js` (`TEMAN`): 11
  teman och 37 frågor. Det är alla essä-, fall-, scenario- och tankefrågor
  i modulerna, inte kortsvaren, och varje fråga står i exakt ett tema.
  `context` ("Läraren frågar om detta i …") och `ufAnswers` byggs ur
  modulfilerna, så att lärarens svar aldrig skrivs två gånger. Bara skrivna
  teman (de med `modelAnswer`) visas. Lagringen är `essayState` per tema-id
  (`ea-tema-N`). Statistik visar "Essäteman genomgångna x av n".
- **Regler för de utvecklade modellsvaren:**
  - 200–300 ord (testet tillåter 180–320), löpande text i stycken,
    lättläst svenska och termer enligt ordlistan.
  - Fakta och exempel bara ur lärarens material, i samma prioritetsordning
    som omskrivningen av modulerna. Resonemanget om problem och effekt är
    tillåtet, men det får inte föra in nya fakta.
  - Svaret bygger på flera moduler där det är naturligt, och huvudpoängen i
    lärarens modellsvar för varje fråga i temat finns med. `tackning`
    pekar ut en mening per fråga som står ordagrant i svaret.
  - Tentafrågan är lärarens bredaste fråga i temat plus 2–3
    utvecklingsfrågor (a, b, c), varav en om problem och effekt med
    Arkitektens test som mönster.
  - Varje omgång granskas mot källorna av en separat agent som inte sett
    arbetet.
- **Doktrin och skyddsräcken** är lärarens muntliga betoning (föreläsningen
  23 nov, via Kasper) och står inte i hans dokument. Ta inte bort dem som
  "utanför materialet".
  - "Doktrin" om principer (ett mer bestående värde som enterprisen står
    bakom, även när annat förändras) står i modul 8:s text och i tema 8.
  - "Skyddsräcken" om guardrails (gränser för vad som är tillåtet, som
    bygger på principerna) står i modul 9 och i modul 7:s tillagda block.
  - Båda står bara på svenska. `en` är orört, och ingen fråga kräver orden,
    så `tackning.js` berörs inte.
- **Prioriteringen** (Kaspers beslut 26 nov, `cc-arkitektur-essa-prioritet.md`):
  knapparna står i tre grupper efter `prioritet`, och "Prioritera först" är
  tema 4, 7, 8, 3 och 6, de fem temana med en av modul 12:s stora essäer
  (`storEssa`, etiketten "Stor essä · modul 12"). Läraren skrev dem inför
  examinationen och de knyter ihop flera moduler, som tentans essäer med
  flera dimensioner. Sedan kommer 9, 10 och 11, som har modul 12:s scenarier,
  och sist 1, 2 och 5, som bara gäller en modul var. `ORDNING` i `essaTeman.js` ger ordningen
  inom gruppen; vyn grupperar bara när essäerna har `prioritet`.
- `arkitekturEssays` (lärarens 53 frågor som essäer, `essays.js`) ligger
  kvar i repot men visas inte.
- **Läge:** alla elva teman är skrivna och granskade (23 nov). Omgång 1 var
  vyn, tema 4, 7 och 8, doktrin, Hem och Statistik; omgång 2 tema 1–3, 5, 6
  och 9–11. Svaren har 256–299 ord.

**Fliken Moduler, allt på svenska (Kaspers beslut 22 nov, plan godkänd;
`cc-arkitektur-moduler.md` i huvudmappen, gitignorerad).** Läraren har sagt
att tentan är på svenska. Fliken Moduler visar hans tre moduldokument
uppifrån och ned, översatta: text, sedan frågorna som hör till, sedan nästa
text, som i PDF:erna. `views: moduler, ova, statistik`; Läs och Tenta är
borta ur menyn men vyerna, datat och lagringen finns kvar (sparad flik
leder till Hem). Grundregeln från 21 nov gäller: innehållet kommer från de
tre PDF:erna; Word-dokumentet är bara underlag för förklaringar och nämns
aldrig på sidan.

- **Data:** `data/arkitektur/moduler/m01–m12.js`, en fil per modul med
  blocken i PDF:ens ordning (`text`, `fraga`, `fritext`, `exempel`).
  Modulfilerna har bara svenskan för frågor och modellsvar;
  `modulerView.js` hämtar det engelska originalet (`en`) och facit ur
  `questions.js`/`essays.js`, så att det engelska aldrig kan glida isär och
  facit aldrig skrivs två gånger. Textblocken har både `sv` och `en`.
  Lärarens inledning (`INLEDNING` i m01.js) står överst i fliken.
- **Ordlistan** (`ordlista.js`, låst i `moduler.test.mjs`): `TERMER` står
  kvar på engelska (svensk böjning som capabilityn, enterprisen godtas),
  `FASTA` översättningar (scope → avgränsning, implementation →
  implementering, methodology → metodik …), `ABSOLUTA` ord (always → alltid,
  only → endast …) och `TERM_UNDANTAG` där ordet inte används som term.
- **Förklaringar:** varje flervals- och sant/falskt-fråga har en svensk,
  högst cirka tre meningar. Lärarens egen "Explanation" översatt där den
  finns (17), annars belagd i Word-dokumentets svar eller lärotext för
  modulen eller i modulens egen text. Tre granskningsagenter jämförde
  översättningen mot PDF:erna (22 nov) och rättade överdrifter.
- **Lagring (allt delas med Öva):** svar och status i `sysb23:answers` med
  samma id; valt alternativ i `svar:<frågeId>` (`{ choice }`); fritexten i
  `svar:<kortId>` (`{ text, seeded, shown }`, samma som förklarakorten);
  vald modul i `modulVald`, inledningen utfälld i `modulInledning`. Ett
  valt alternativ visas bara om frågan har ett svar i answers
  (`chosenOption`), så att Övas nollställning också nollställer Moduler.
- **Gör om modulen** (med bekräftelse) tar bort modulens status och val
  och döljer modellsvaren; texten står kvar.
- **Besvarat i Öva** syns i Moduler ("Besvarad i Öva", "Bedömd i Öva:
  Kunde"). Övas "Tillbaka till modulen" går till Moduler när delkursen
  saknar Läs (`readView` i Practice.jsx).
- **Framsteg:** Moduler visar "x av y besvarade" (svar eller bedömning sedan
  senaste Gör om). Statistik visar frågor klara (två rätt i rad, som Öva)
  och fritextfrågor Kunde (senaste bedömningen).
- **Öva** (`modulerQuestions`, `modulerCards`, `modulerChapters`): samma
  frågor på svenska, modulordning 1–12, alternativen blandas som förut.
  Modul 7:s fråga 20–22 och essä 24 och 27 står i modul 7 (Kaspers beslut).
  53 förklarakort, ett per fritextfråga, i den modul där läraren har
  frågan; Kaspers mappning från 14 nov gäller inte längre. Sju kort har nya
  id (de var ihopslagna); `lib/splitCards.js` lät dem ärva det ihopslagna
  kortets status en gång (flaggan `kortdelning`).
- **Kvar men dolt:** `ufView.js`/`ufText.js` (Läs på engelska), provtentorna,
  `explainMap.js`/`explainCards.js` (de 46 ihopslagna korten).
- **Utseendet (Kaspers designbeslut 22 nov; `cc-arkitektur-moduler-design.md`
  i huvudmappen, gitignorerad).** Bara layout och form, innehållet är
  detsamma.
  - **Layout:** på datorn står modullistan i en fast sidospalt, grupperad
    under lärarens tre föreläsningar (`FORELASNINGAR`). Varje rad har
    nummer (bock när modulen är klar), titel och en tunn framstegsstapel,
    och modul 12 har etiketten "Börja här". Innehållet har en centrerad
    läsbredd (44rem). I mobilen är listan en rad rullande kort överst.
  - **Modulens början:** ett kort med etiketterna Modul N och Föreläsning N,
    titeln och en ingress, framstegsstapel och "x av y besvarade · z rätt".
    Knapparna är "Fortsätt där du var" (första obesvarade frågan,
    `firstOpenId`) och "Gör om modulen". Där finns också omkopplaren "Visa
    engelskt original", som ersätter alla "Visa på engelska" och sparas i
    `modulEngelska`.
  - **Ingressen** (`moduler/ingress.js`) är en mening ur lärarens egen text:
    kärnbudskapets första mening i modul 1 och 5, annars den mening ur
    motsvarande avsnitt som bäst sammanfattar modulen. Testet kräver att den
    står ordagrant i blocket, på både sv och en. Samma gäller inledningens
    förhandsvisning ("Börja alltså med …"). Inledningen är hopfälld som
    standard.
  - **Rytmen:** `groupSections` i `lib/moduler.js` delar modulen i
    textavsnitt och frågepaneler. Lärandemålen står i en ljus ruta och
    kärnavsnitten vid en kantlinje. Frågorna står i en tonad panel med
    lärarens rubrik och etiketten "Testa dig själv · typ · antal".
    Frågekorten har nummerbricka och typ, och brickan blir grön eller röd
    efter svar. Förklaringen står i en mjuk ruta. Fritextkorten har en
    mässingskant. Testet kräver att inget block försvinner eller byter
    plats.
  - **Modulens slut:** ett kort med "Du har svarat på x av y, z rätt." och
    knapparna Nästa modul, Öva modul N i Öva och Gör om modulen.
- **Inget facit innan man svarat (Kaspers beslut 23 nov).** Lärarens två
  exempel i modul 1:s inledning visade svaret direkt. De är samma frågor
  som fråga 6 och 9 och står nu som block av slaget `upprepning`
  (`av: "ea-m1-6"` / `"ea-e1-9"`). `modulerView.js` ger blocket en kopia av
  frågans kort, med samma id och därmed samma svar, text och status.
  Exemplets text ur PDF:en ligger kvar i `kalla` men följer aldrig med till
  vyn. Eftersom blockslaget är eget räknas frågan en gång i framsteg, Öva
  och Statistik. "Så, då börjar det ☺" är ett eget textblock.
  `moduler.test.mjs` underkänner text- och exempelblock som innehåller
  "Svar:", "Answer:", "Modellsvar", "Model answer", "Rätt svar" eller
  "Correct answer" (skiftlägeskänsligt, eftersom lärarens "Det finns inte
  nödvändigtvis ett enda rätt svar" inte är facit). Testet kontrollerar
  också att `kalla` har samma fråga och facit som fråga 6 och 9.
- **Texten lär ut det frågorna prövar (Kaspers beslut 23 nov;
  `cc-arkitektur-omskrivning.md` i huvudmappen, gitignorerad).** De svenska
  textblocken (`sv` i `kind: "text"`) är sedan 23 nov en omskrivning, inte
  en översättning: klar svenska, och texten före varje frågepanel räcker för
  att svara på panelens frågor. `en` är lärarens original och visas
  oförändrat med "Visa engelskt original". Frågor, alternativ, facit,
  förklaringar, modellsvar, id, blockordning och lagring är orörda.
  - **Källor, i prioritetsordning:** modulens egen text, lärarens modellsvar,
    Explanation och rätta alternativ i samma modul, hans text i andra
    moduler, och sist Word-dokumentet (med egna ord, sparsamt, nämns aldrig
    på sidan). Bara lärarens egna exempel. Nyansorden ("kan", "i första
    hand", "inte nödvändigtvis", "relativt stabila", "normalt") står kvar
    exakt, och definitionerna ligger nära hans ordalydelse.
  - **Täckningen** står i `moduler/tackning.js` (bara för testerna): för
    varje fråga och fritextfråga meningen i texten som bär svaret och dess
    källa. `moduler.test.mjs` kräver att meningen står ordagrant (utan
    markdown) i ett textblock före frågan i samma modul (modul 12 får peka
    på modul 1–11), att varje fråga i de omskrivna modulerna (`OMSKRIVNA`)
    har täckning eller står i `SAKNAS_GODKANDA`, och att textblocken inte
    nämner frågenummer.
  - **Tillagt block** (`tillagd: true`, id `mN-tillagg-N`, bara `sv`) får
    bara läggas in när en frågepanel prövar ett ämne som modulens text inte
    rör alls; det står direkt före panelens rubrik och visar inget original.
  - **Kontroll per föreläsning:** ett blindtest (en agent som bara ser
    texten och frågorna utan facit svarar och citerar meningen som avgör)
    och en trohetsgranskning (en agent jämför texten med PDF:erna och
    Word-dokumentet). Modul 1–4: 45 av 45 frågor gick att svara på ur
    texten. Modul 5–8: alla 47 slutna frågor och 13 av 15 fritextfrågor
    helt; de två tunna stärktes. Modul 9–12: alla 82 frågor. Granskningarnas
    nyansfel rättades.
  - **Hopblandade modellsvar:** några av lärarens modellsvar är klippta
    och ihopklistrade fel redan i PDF:en. I den svenska versionen
    (`modelAnswer` i modulfilen) står meningarna i rätt ordning, utan
    dubbletter och fragment, och engelskan i `essays.js` är orörd. Varje
    rättelse har en kommentar i modulfilen: `ea-e8-8`, `ea-e9-9`,
    `ea-e10-9` och `ea-e12-essay-3`. Ett avbrutet fragment fick bara
    fullbordas med lärarens egen mening ur ett närliggande svar; text som
    klistrats in ur ett annat svar togs bort. En genomsökning av alla tre
    PDF:erna (upprepade ordföljder) hittade inga fler; de inklistrade
    svarsalternativen (`ea-m5-1b` B, `ea-m5-5` E, `ea-m11-2` D, `ea-m11-4` B)
    var rensade sedan tidigare.
  - **Modul 11** (fallet): under Studentuppgift står det som behövs för
    analysen (mål före teknik, fragmenterad kundinformation, baseline,
    target och transition, big bang, ett tillvägagångssätt).
  - **Modul 12** är bara språkligt omskriven, och vart och ett av de tio
    begreppen har fått högst en förtydligande mening. Dess frågor täcks av
    text i modul 1–11; några meningar lades därför till i modul 3, 7, 8
    och 9 (källan står i tackning.js).
  - Reglerna gäller också framtida ändringar i textblocken.

**Bara lärarens tre moduldokument (Kaspers beslut 21 nov, plan godkänd;
gäller fortfarande; Läs och Tenta nedan är dolda sedan 22 nov;
`cc-arkitektur-bara-uf.md` i huvudmappen, gitignorerad).** Tentan bygger i
princip på `modul-1-4.pdf`, `modul-5-8.pdf` och `modul-9-12.pdf`.
**Grundregel:** står något inte i de tre PDF:erna visas det inte. Inget är
raderat ur repot; datat och lagringen finns kvar. Det som visas väljs i
`data/arkitektur/ufView.js`.

- **Öva** (samma Practice som Process: krav, Fortsätt öva, kapitelväljare,
  Blandat/Kapitel för kapitel, nollställning; ingen Tentafrågor-växel, det
  finns inga tentor från läraren) har 136 frågor (`ufQuestions`):
  - de 135 modulfrågorna och exempelfrågan i modul 1:s inledning
    (`ea-m1-ex`, `example: true`, inte i provtentorna)
  - förklaring bara där läraren har en egen "Explanation": 17 frågor,
    `explanationUf`, ordagrant på engelska; övriga visar rätt svar och
    de svenska förklaringarna ligger kvar men visas inte
  - ingen svårighetsgrad och källan utan våra noter
  - `ea-m4-5` alt. E avbrutet som i PDF:en
  - `ea-m12-3` som i PDF:en: tre alternativ, C avbrutet, svaret C belagt
    av lärarens svar på fråga 20 (Kaspers OK i planen)
  - fyra alternativ med inklistrad text står rensade (bara PDF-ord)
- **Förklarakorten:** 46 (Zachman-essän borta ur `explainMap.js`), bara
  lärarens modellsvar (inget kärnsvar). Fråga 9 i modul 1 har också
  exempelsvaret ur inledningen (`extraModelAnswers` i essays.js).
- **Läs:** lärarens egen text (`ufText.js`), en sida per modul i ordningen
  12, 1–11, och hans inledning överst (`UF_INTRO`).
  - Varje sida har lärandemål, kärnbudskap, förklarande text och listor;
    frågorna finns i Öva.
  - `cardOnly` i ChapterView döljer ämnesrutor, Kärnan i korthet, Se upp
    för och Läs mer.
  - Kärnsvaren, Start här, Håll isär, Zachman-rutan, rutnätet, ordlistan
    och examNote finns kvar i `cards.js`/`reading.js` men visas inte.
- **Tenta:** bara rubrik, provtentor och knappar.
  - Provtenta 1 har Essay 2 i stället för Zachman-essän. Gammal text på 1a
    flyttas till `1a@ea-e-zachman` (`migrateMockState`), och val utanför
    ett alternativ släpps.
  - Fritexten jämförs bara med modellsvaret; checklistan visas inte, men
    sparade bockar finns kvar.
- **Hem:** en mening om var allt kommer ifrån.
- **Statistik** som förut, med 136 frågor och 46 kort.
- **Borta ur manifestet:** `levels`, `practiceBlocks`, `examArchive`,
  `extraQuestions`, `examNote`, `glossary`, `essayIntro`, `homeSteps` och
  `mockExamNote`.
- **Ordagrantkontrollen** mot PDF:erna körs lokalt med pdftotext, eftersom
  kursmaterialet aldrig committas. Senast 21 nov: allt ordagrant utom de
  två rensade alternativen och radbrytningarna "decision-making" och
  "trade-offs".
- **Förhandsvisningen:** `preview_start` läser huvudmappens
  `.claude/launch.json` och kör huvudmappens kod. Ändringar i worktreen
  kontrollerades därför på den publicerade sidan efter push.

**Enkel och tentafokuserad (Kaspers omgörning 14 nov, plan godkänd).**
Fyra flikar: Läs, Öva, Tenta och Statistik. Essä, Zachman och Fördjupning
är dolda men finns kvar i repot (vyer, data, test) och i lagringen; det man
sparat där rörs inte. Inget är raderat. Avsnitten längre ned (Tre nivåer,
Klartext med flera) beskriver tidigare lägen; datat de nämner används
fortfarande.

- **Läs** visar bara Kompendium (`readingSegments: ["kompendium"]` i
  manifestet, läses i `KnowledgeHub.jsx`; växeln döljs, sökningen gäller
  bara kapitlen och det sparade segmentet för andra delkurser rörs inte).
  - **Modul 12 = Start här** (`cards.js` `START_HERE`): tentaformatet
    ordagrant ur kursinformationen (`FORMAT_QUOTES`), 0 p för fel på
    sant/falskt på alla tre tentorna förra året ("svara alltid"), att
    salstentorna är fem timmar oavsett innehåll (dra inga slutsatser av
    tiden någonstans), de tio begreppen, arkitektens test och fällorna.
    Fällornas siffror (`TRAPS`: 49 påståenden utan de sex "Zachman or
    TOGAF"-raderna, 29 falska, alla 18 med absoluta ord falska, 11 andra
    falska; `ABSOLUTE_WORDS`) räknas ur frågebanken i `fallor.test.mjs`.
  - **Modul 1–11** börjar med Kärnsvaret (`KARNSVAR`: 80–120 ord, svenska
    med engelska termer, ett av lärarens exempel; `source` = de modellsvar
    det bygger på, visas som "Bygger på lärarens modellsvar till …").
    Bara modellsvaren och modultexten används. Modul 5 har inget exempel i
    modultexten (`noExample`), så kärnsvaret citerar lärarens TOGAF-mening.
    Sedan "Håll isär" och "Lärarens exempel" (`CARDS`); ett exempel står
    aldrig två gånger på ett kort, så avsnittet saknas där modulen bara har
    exemplet i kärnsvaret (modul 1, 3, 4, 5, 6, 9). De elva kärnsvaren
    klistrades in för Kaspers granskning efter commit 1.
  - **Läs mer** börjar med det som stod på korten förut (`LEARNING`:
    lärandemålen ordagrant, "Kärnan", modul 11:s uppgift), sedan modultexten.
  - **Modul 4** har Zachmans rutnät som visning (`chapter.widget =
    "zachman-grid"`, `components/zachman/ZachmanFramework.jsx`, utflyttat ur
    `Zachman.jsx`) och under det `CARD_AFTER.kap4`: regeln (kolumnen = frågan
    modellen svarar på, raden = perspektiv och detaljnivå) och tre lösta
    placeringar (Java R5K2, arbetsflödesmodell R2K4, verksamhetsregler R3K6;
    samma facit som placeringsuppgifterna). Zachman-rutan länkar till Öva
    modul 4.
- **Öva**: modulens frågor (135) och **förklarakorten** (47) i samma kö.
  - `explainMap.js`: Kaspers mappning av de 54 fritextfrågorna till modul
    1–11, sju dubbletter ihopslagna; e12-32 (trade-offs) flyttad till modul 8
    (planen). Kort-id `ea-f-<första essä-id utan ea->`, får aldrig ändras.
  - `explainCards.js` bygger korten (`kind: "forklara"`, `options` Kunde /
    Kunde inte, `correct: 0`, `fixedOrder`) och de ligger i manifestets
    `explainCards`, inte i `questions`; App ger Practice `questions +
    explainCards`. Provtentorna och frågeräkningen bygger på de 135.
  - `components/ExplainCard.jsx`: frågan (sammanslagna kort visar alla
    lydelser och källor), textfält, "Visa svar" med kärnsvaret och
    modellsvaren ordagrant (Zachman-essän har inget modellsvar: checklistan),
    sedan Kunde/Kunde inte (`grade` i Practice, samma `answers`, varv och
    krav). Siffertangenterna gör inget på korten.
  - Texten sparas i `svar:<kortId>` som `{ text, seeded }`. Första gången
    fylls den från Essä-utkasten (`sysb23:essays`), aldrig igen.
    **Undantag från regeln i CLAUDE.md (Kaspers beslut):** Nollställ i Öva
    tar bort status men behåller förklarakortens text.
  - Memorera under modul 4 (`practiceBlocks: { kap4: "zachman-minne" }`,
    Practice-propen `extraBlocks`, `ZachmanMemoryBlock`); samma lagring som
    i Zachman-fliken.
  - Zachman-essän: Finkelstein och artiklarna strukna, märkt "från
    tidigare tentor" (`levelNote`).
- **Tenta**: tre provtentor (`data/arkitektur/mockExams.js`, logik
  `lib/mockExam.js`, vy `views/MockExam.jsx`). Egen vy i stället för
  ChoiceExam, som bygger på Säkerhets poäng och betyg (avvikelse från
  planen, samma upplägg).
  - Uppgift 1 fritext: (Zachman-essän, Scenario 1), (Essay 3, Scenario 2),
    (Essay 4, Final challenge). Uppgift 2 flerval inklusive Zachman or
    TOGAF, uppgift 3 sant/falskt.
  - De 135 delas per modul och typ med fast frö, tur och ordning med
    roterande start: 46/49/46 frågor, högst en frågas skillnad per modul och
    typ. Alternativen blandas med fröet `<provtenta>:<fråga>` (låst).
  - Svar, text, bockar, öppen fråga och inlämning sparas i
    `tenta:<ea-prov-N>` (samma nyckelform som Säkerhet), öppen provtenta i
    `tentaOppen`. Rör aldrig Öva. Efter Lämna in: rätt/fel med förklaring,
    "x av y rätt" per uppgift, fel och obesvarade per modul med länk till
    Öva, fritexten bredvid checklistan (bockar sparas) och modellsvaret.
    Inga poäng, inget betyg. Nollställ med bekräftelse.
- **Hem**: `homeSteps` (tre steg) i stället för `homeIntro` (finns kvar),
  och `components/ModuleProgressTable.jsx` (`moduleProgress` i
  `lib/levels.js`) i stället för "Var står du?".
- **Statistik**: egen gren när `mockExams` finns: modultabellen,
  provtentornas resultat och Nollställ min data. Nivåkortet visas inte
  (`levelStats` och dess test finns kvar).
- **Tester:** `fallor`, `explain-map`, `mock-exams`, `module-cards`
  (Start här, kärnsvaren, Läs mer, modul 4), `levels` (modultabellen, Hem),
  `exam-archive` (arkivet kvar men dolt), `klartext`.

**Tre nivåer (Kaspers beställning 13 nov kväll, plan godkänd).** UF har
sagt att tentan bygger på modulerna. Allt är kvar men indelat:

| Nivå | Vad | Var | Så förklaras den på sidan |
|---|---|---|---|
| Modulerna | ordningen 12, 1–11 (UF i modul 1: börja med 12) | Läs (12 modulkort), Öva (135 modulfrågor), Essä (53) | — |
| Zachman utöver modul 4 | det UF:s moduler inte frågar om Zachman | rutan "Zachman kommer troligen på tentan" i modul 4-kortet, fliken "Zachman (modul 4)", Zachman-essän | `ZACHMAN_WHY` i `cards.js`: alla tre tentor förra året hade en stor Zachman-uppgift, ramverket finns i årets bilder; "vår bedömning, inte något läraren har sagt" |
| Fördjupning | allt annat | fliken Fördjupning: "Fler frågor" (82 ur UF:s Word-dokument) och "Förra årets tentor" (HT25-arkivet) | `FORDJUPNING_WHY`: extra material utanför modulerna |

**Klartext (Kasper 14 nov):** kursare som aldrig sett sajten ska förstå allt.
I det som visas heter UF "läraren", HT25 "förra årets tentor", docx
"Word-dokumentet", och nivånamnen Kärna/Troligt används inte; varje del
förklaras med en mening. `klartext.test.mjs` stoppar UF, HT25/HT26, docx,
råmaterial, Troligt och Kärna i arkitekturens visade data. Kod, kommentarer
och HANDOFF får använda förkortningarna. Prioritetsetiketterna (Kärna/Essä)
och Snabbspåret i Läs är borta för arkitektur (ingen `examPriority`):
allt är modulerna, så de sa ingenting. Essäetiketterna heter "Fråga 29"
under kapitelrubriken (inte "12: 29"); en fråga ur en annan modul får
"(modul 7)".

- **Kaspers svar:** tolv modulkort (beställningen sa 13; sammanfattningen
  är sammanslagen med modul 12), essä genomgången = knappen "Markera som
  genomgången" (`done` i essäns läge), "Lärarens fördjupade fallfrågor"
  (först "UF:s …") = modul 12:s scenarier 1–5 + Final challenge.
- **Läs:** modulkorten ligger i `data/arkitektur/cards.js` (UF:s lärandemål
  ordagrant, modul 11: "Student task"; kärnan; Håll isär; högst ~300 ord,
  test `module-cards.test.mjs`). ChapterView visar generellt `card`, en
  `likely`-ruta och kapiteltexten under "Läs mer" (stängd, inte uppläst
  förrän den öppnas). `summary.js` står kvar men arkitektur har inget
  sammanfattningskort; dess avsnitt "Det tentan skiljer på" och "Zachman i
  korthet" ligger sist under modul 12:s "Läs mer". HT25-texten ur kapitel 4
  ligger i Zachman-rutans utfällning "Så såg Zachman-uppgifterna ut förra
  året" (`moreLabel`). Modultexterna nämner inte de gamla tentorna (test).
- **Öva:** `questions` = 135 modulfrågor, `extraQuestions` = 82 docx (nytt
  fält i noContent). Fördjupning kör `Practice` med delkurs-id
  `arkitektur:fordjupning`, så kö, öppen fråga, urval och genomgång är
  åtskilda; svaren ligger i samma `answers` med samma id:n.
- **Statistik** har kortet "Hur långt du har kommit" med de tre delarna
  (`lib/levels.js` `levelStats`; Zachman-id:na i manifestets
  `levels.troligtTaskIds`, test `levels.test.mjs`). Fördjupnings Öva-panel
  heter "Fler frågor" (`Practice` fick propen `title`).
- **Fliken Tentan togs bort 14 nov** (Kasper: "bara bloat"). Den hade
  nedräkning, staplar, modultabell och svaga punkter; inget sparades i den,
  så ingen data försvann. Sparad flik `tentan` landar på Hem.

**Tidigare samma dag:** HT25 nedtonat i texterna (examNote, Hem,
kapitel 4, Zachman- och Essä-introt).

- **Tentaformatet.** HT26 (kursinformationen): sant/falskt, flerval och
  "någondera essäfråga", ser ut som modulerna; modulfrågor kan komma liksom
  andra av liknande art kopplade till litteraturen. HT25 (tre tentor à 100 p,
  inga hjälpmedel, A 85/B 75/C 65/D 55/E 50): uppgift 1 Zachman-essä 30 p
  (okt och dec: minst 15 p för godkänt), placering 20 p (okt: 10 objekt;
  dec: 10 à 2 p, två celler ok om motiverat; maj: uppgift 2–8 flerval med
  cellkoder, 6 × 3 + 2 p) och artiklar 50 p sant/falskt (25 × 2, 16 × 3 + 2,
  11 × 4 + 2 × 3), fel = 0 p. examNote säger vad vi vet och inte mer.
- **Läs:** 12 kapitel, kapitel N = modul N med UF:s engelska titlar
  (`data/arkitektur/reading.js`), visade i ordningen 12, 1–11 som kort med
  ”Läs mer” (se Tre nivåer ovan); sammanfattningen bygger på modul 12 (de tio
  begreppen ordagrant) och ligger sedan nivåindelningen under modul 12:s
  ”Läs mer”, 12 ämnen (`topics.js`, alla `karna`, `essa` på
  zachman, praktik och integration; Zachman har `examEvidence.note`), 78
  ordlistetermer på engelska. Arkitektens fem roller står i kapitel 3.
  Kapitel 4 (Zachman) är längst: principerna, kolumner med UF:s
  universitetsexempel, raderna i båda affischversionerna, 2003-affischens
  36 celler och hur man placerar en modell. `[[vy:zachman|…]]` i ett stycke
  blir en knapp till vyn (generell mekanik i ChapterView, ritas bara om vyn
  finns); kapitel 4 länkar sedan nivåindelningen via Zachman-rutan i stället.
  Fastabellen (Phase A–H) i kapitel 5 kommer ur docx:en, eftersom modulen
  räknar upp faserna utan bokstäver och Öva har docx-frågor om dem.
  Bakgrund enligt prompten: arkitektursprintar och backlog (kap 9) och
  teknikadoption/radar (kap 10) är märkta "(bakgrund)".
- **Öva — undantag från cirka sex frågor per kapitel:** UF säger att tentan
  "till många delar överensstämmer med modulernas frågor", så alla hans
  modulfrågor finns med, nära ordagrant: 80 flerval, 49 sant/falskt och
  fråga 34:s tabell som sex parfrågor (135), plus 82 frågor ur
  docx-råmaterialet med svar i filen och som inte är dubbletter (217;
  `data/arkitektur/questions.js`, genererad av parsers i scratchpad). Per
  kapitel 13/9/9/12/24/16/22/19/23/17/18/35. Docx-frågorna har
  `secondary: true` och serverades först efter modulfrågorna i kön
  (`lib/practiceQueue.js`, finns kvar); sedan nivåindelningen ligger de i
  `extraQuestions` och övas i Fördjupning, så Öva har 135 frågor (per
  kapitel i Läs-ordning 34/8/9/9/8/10/10/17/10/8/8/4). Sant/falskt och parfrågor har
  `fixedOrder` (True före False), liksom "All of the above"; övriga flerval
  blandas, eftersom rätt svar i modulerna är B eller C i 84 % och aldrig E.
  Alla i `LENGTH_FLAGGED` ("UF:s modulfråga ordagrant" respektive docx);
  balanstestet har eget spann (4–34 för de 135) och mäter ingen längdbalans. Alla har
  en svensk förklaring: UF:s "Explanation" översatt där den finns, annars
  med stöd bara i modultexten (skrivna av tre agenter mot källorna, inga
  invändningar mot facit). `reviewed: false` på allt.
- **Lagade frågor (noterat i `source`):** modul 5 fråga 1 variant alt. B och
  fråga 5 alt. E, modul 11 fråga 2 alt. D och fråga 4 alt. B hade inklistrad
  text; modul 4 fråga 5 alt. E var avbrutet ("project-management") och är
  kompletterat ur docx:en ("…framework."); modul 12 fråga 3 är avbruten
  efter alternativ C i PDF:en och har fått alternativ och svar D ur docx:ens
  "The Zachman Question". Modul 7 fråga 20–22 (sant/falskt) och essäerna 24
  och 27 hör till kapitel 8 (Kaspers beslut, UF:s not i modul 8), med modul 7
  som källa. Modul 11 saknar fråga 5 och har två nummer 8.
- **Essä:** 54 poster (`essays.js`): UF:s 53 kortsvars-, essä- och
  fallfrågor med modellsvar, sedan nivåindelningen i ordningen 12, 1–11
  (inom en modul PDF-ordning); scenarierna 1–5 och slututmaningen i modul 12
  har `group: "UF:s fördjupade fallfrågor"` och visas under egen rubrik.
  Knappen ”Markera som genomgången” sparar `done` i essäns läge (bock i
  förteckningen, räknas i Tentan och Statistik, ”Nollställ essän” tar bort
  den). Zachman-essän (`level: "troligt"`, med `ZACHMAN_WHY` som förklaring) står efter modul 4:s frågor
  (okt/dec-lydelsen, majs i kontexten, checklista ur kapitel 4; ingen
  särskild prioritet sedan Kaspers beslut ovan — `pinned`/`priority` finns
  kvar i Essays.jsx för andra delkurser).
  Modellsvaret är facit: checklistan bryter ner det (inte Strategis
  fyrstegsform), och modellsvaret står ordagrant under en utfällning.
  Felinklistrade modellsvar (8:8, 9:9, 10:9, 12 Essay 3) visas ordagrant;
  checklistorna bygger på de begripliga delarna. Essä-vyn fick generellt
  `essayWordLimit` (null = inget ordtak) och `essayIntro` i manifestet,
  förteckning per kapitel när essäerna har `chapter`, sparad vald essä och
  "Nollställ essän" (tar bort utkast och bockar). Strategi och BPM oförändrade.
- **Zachman-vyn** (fliken ”Zachman (modul 4)”, överst ”Varför en egen flik?” och vad lägena gör; `views/Zachman.jsx`, data `data/arkitektur/zachman.js`,
  rättning `lib/zachman.js`): Ramverket (eget 6×6-rutnät, rad/kolumn/cell
  visar perspektiv i båda versionerna, frågeord med UF:s exempel, celltyp med
  begreppspar och 3.0-namn), Memorera (12 fält, tolerant rättning: svenska
  eller engelska, 2003- eller 3.0-namn), Placera (14 placeringsobjekt från
  okt/dec — de sex gemensamma är samma uppgift —, majtentans 7 flerval med
  kryssrutor där rätt är exakt facitalternativet, 36 omvända frågor). Upp
  till två celler och en motivering; rätt/delvis/fel; facit, godtagbara
  alternativ och motivering, och vid T "Inget officiellt facit – tolkning
  utifrån ramverket." 57 uppgifter + memoreringen i `zachmanTasks`
  (progressLists).
- **Placeringsfacit (inget officiellt facit finns).** S (säkra mot
  affischen): Java R5K2, gränssnittets arkitektur R3K4, arbetsflödesmodell
  R2K4, verksamhetsregler R3K6, processmodell R2K2, logistiknätverk R2K3,
  lista över affärshändelser R1K5 (affischen säger List of Cycles; "händelser"
  ur UF:s När-genomgång), alla 36 omvända. T (tolkning): organisationsdiagram
  R2K4/R1K4, befintligt nätverk R4K3/R5K3, relationsscheman R3K1/R4K1,
  uppdateringsbeslut R2K5/R4K5, mjukvarusystem R3K3/R4K3, ansvarsroller
  R3K4/R2K4, ekonomisystem R3K3/R2K3 och alla sju majfrågor. **Avvikelser
  från promptens B5 (planen, godkänd):** uppdateringsbeslut R2K5 före R4K5
  (R4K5 är Control Structure, exekveringsstyrning), ansvarsroller R2K4 i
  stället för R4K4 (Presentation Architecture), mjukvarusystem godtar även
  R4K3; majs uppgift 5 har kvar facit men R2K6 motiveras som MEANS (regler
  står först på rad 3). B4.3:s "arbetsflöden" i K2: UF nämner arbetsflöden
  under både Hur och Vem; affischen har Work Flow Model i K4.
- **HT25-arkivet** (sedan nivåindelningen i fliken Fördjupning; tidigare fliken Tenta) (`views/ExamArchive.jsx`, data `examArchive.js`; App valde den
  när `course.examArchive` finns, efter Säkerhets `choiceExams`): de tre
  tentorna i tentans ordning, fördelningen Zachman 50 / artiklar 50, uppgift
  1 → Essä, uppgift 2 och maj 2–8 → Zachman. **Artikelfrågorna står
  ordagrant utan facit** ("Artikeln ingår inte i HT26-materialet – facit
  saknas."), inga svarsknappar, räknas inte. Tentornas egenheter står kvar
  (okt: uppgift 5 = 10, position 25 heter "Uppgift 27"; dec: uppgift 3 har
  två påståenden; maj 4 säger "tillhör ordern" om planen). Plan sa
  vynyckeln `tentor`; Säkerhet hann göra `tenta` delkursstyrd, så samma
  nyckel används med ett eget fält.
- **Generellt i samma arbete:** sammanfattningens Läst-markering laddas nu
  om (gällde även BPM och Databaser); förklaringspanelen ritar inget tomt
  stycke; `examEvidence.note`.
- **Tester:** `zachman.test.mjs` (giltiga celler, majfrågornas alternativ och
  20 p, 36 omvända, grupperna, rättningen, memoreringen, framstegen),
  `exam-archive.test.mjs` (100 p, 50/50, länkarna, inget facit),
  `shuffle.test.mjs` (`fixedOrder`), arkitekturblock i `fragebank-balans`,
  `essa-struktur`, `practice-queue` (`secondary`), `exam-priority`,
  `practice-axis` och `reading-time`. Nivåindelningen: `module-cards.test.mjs`
  (lärandemål, högst cirka 300 ord, inget HT25 i modultexterna, Zachman-rutan)
  och `levels.test.mjs` (Statistiks kort), `klartext.test.mjs` (inga
  interna förkortningar i det som visas).
- **Noterat i källorna:** en föreläsningsbild säger att en process beskriver
  "what the organization does"; modulerna säger "how" (kapitel 7 nämner
  det). Bild 11 namnger en bok ("The TOGAF Standard, 10th Edition –
  Enterprise Agility & Digital Transformation"), men prompten säger att
  kursboken inte är namngiven; den används inte som källa. Modulerna saknar
  avsnittet "Key concepts" som mallen nämner; ordlistan bygger på de tio
  begreppen, lärandemålen och kärnförklaringarna.
- **Saknas (B6):** kursboken (bilderna visar TOGAF 10 Foundation Study Guide
  och ArchiMate 3.0 Pocket Guide; HT25:s litteraturlista har bara Finkelstein
  2015 som referenslitteratur), HT26-tentans poäng och minuspoäng,
  artiklarna i HT25-tentorna (ingår inte i år) och officiellt facit till
  placeringsuppgifterna. F3:s tid och sal stämmer med TimeEdit
  (schemabevakningen 2026-11-13: 23 nov 14–16, EC1:Crafoordsalen).

## Nästa steg

- Användarens granskning av det ogranskade (listan ovan), i första hand
  Öva-frågorna dbq-33…62 och påståendeuppgifterna.
- **BPM:** F5-transkriptet är avstämt och Canvas-quizzarna invävda. Öppet:
  artikel 86:s datum (se "F5 inlagd"). Kasper granskar själv,
  BPMN-övningar och kapitel 11 först.
- **Säkerhet:** Kasper granskar kapitlen, frågorna och varianterna
  (`reviewed: false`; bokkapitlens `notes` listar osäkerheterna),
  facit i examBank och scenarioessäernas checklistor (25 nov). 16 bokkapitel är byggda (de 15 planerade plus
  kapitel 10); fler kan läggas till som en fil var i `bok/` (briefen i
  `kursmaterial-sakerhet/`). Poängen, avdraget och 700 ord är lärarens
  (24 nov). Anger läraren betygsgränser: ändra `lib/gradeScale.js` eller
  lägg en egen skala för provtentan, och ta bort `gradeNote` och raden om
  gränserna i sammanfattningen. Gästföreläsarna Pelle Hafströms och Boris
  Berberovics bilder saknas: ett kapitel per föreläsning när de kommer (se
  "Ny föreläsning").
- **Verksamhetsarkitektur:** Kasper granskar översättningen i Moduler
  (`moduler/m01–m12.js`) och förklaringarna. Skillnaderna mellan
  Word-dokumentet och PDF:erna redovisades i rapporterna 22 nov; PDF:en
  gäller. När läraren lägger ut en svensk version av modulerna: jämför
  hans översättning med vår och ta hans termer. Är HT26-tentans poäng
  kända kan Prov byggas.
