import { useMemo } from "react";
import { overallStats, topicStats, focusTopic } from "../lib/progress.js";
import WeekAtAGlance from "../components/schedule/WeekAtAGlance.jsx";
import StatTile from "../components/StatTile.jsx";
import ModuleProgressTable from "../components/ModuleProgressTable.jsx";

export default function Home({
  course,
  courses,
  answers,
  exams,
  readChapters = {},
  sqlProgress = {},
  navigate,
  onSelectCourse,
}) {
  const views = course.views || [];
  const sqlExercises = course.sqlExercises || [];
  const sqlSolved = sqlExercises.filter((item) => sqlProgress[item.id]).length;
  const chapters = course.chapters || [];
  const readCount = chapters.filter((chapter) => readChapters[chapter.id]).length;
  const readingHint =
    chapters.length === 0
      ? "Kapiteltexten är inte inlagd ännu"
      : `${readCount} av ${chapters.length} kapitel lästa`;

  const overall = useMemo(() => overallStats(course, answers), [course, answers]);
  const perTopic = useMemo(() => topicStats(course, answers), [course, answers]);
  const focus = useMemo(() => focusTopic(perTopic), [perTopic]);
  const latestExam = exams.find((exam) => exam.courseId === course.id);
  const hasStatus = sqlExercises.length > 0 || course.questions.length > 0;
  // Öva utan egna frågor är läget Tentafrågor (Säkerhet tills kapitlen finns).
  const examOnlyPractice = course.questions.length === 0 && course.examBank.length > 0;
  // Verksamhetsarkitektur: modultabellen (Öva-frågor och förklarakort per
  // modul) i stället för de allmänna siffrorna.
  const byModule = (course.explainCards || []).length > 0;
  // Ämnena syns bara i Läs → Begrepp (Verksamhetsarkitektur har ingen Läs
  // sedan fliken Moduler, 2026-11-22).
  const showsTopics =
    views.includes("las") && (!course.readingSegments || course.readingSegments.includes("begrepp"));

  return (
    <div className="space-y-8">
      <WeekAtAGlance navigate={navigate} onSelectCourse={onSelectCourse} />

      <section>
        <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-brass">
          SYSB23 · Delkurs
        </p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl">{course.name}</h1>
        {course.homeSteps ? (
          // Tre steg i stället för introt (Verksamhetsarkitektur).
          <ol className="mt-3 max-w-reading list-decimal space-y-1.5 pl-6 text-[17px] leading-relaxed text-ink/80">
            {course.homeSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        ) : (
        <p className="mt-3 max-w-reading text-[17px] leading-relaxed text-ink/80">
          {course.homeIntro ?? (views.includes("sql")
            ? "Läs kompendiet om designprocessen, relationsmodellen och normalisering, öva förståelsefrågor på föreläsningarna, och skriv riktig SQL mot kursens sjukhusdatabas med automatisk rättning."
            : "Öva flervalsfrågor med förklaringar till varje alternativ, simulera tentans poängsystem med minuspoäng, och träna essäsvar mot en checklista. Allt innehåll kommer ur kurslitteraturen och gamla tentor.")}
        </p>
        )}
        <p className="tabular mt-2 text-[15px] text-ink/65">
          {[
            (course.moduler || []).length > 0
              ? `${course.moduler.length} moduler`
              : course.chapters.length > 0 && `${course.chapters.length} kapitel`,
            course.questions.length > 0 && `${course.questions.length} frågor`,
            (course.explainCards || []).length > 0 && `${course.explainCards.length} förklarakort`,
            showsTopics && course.topics.length > 0 && `${course.topics.length} ämnen`,
            views.includes("essa") && course.essays.length > 0 && `${course.essays.length} ${course.essayUnit ?? "essäfrågor"}`,
            views.includes("tenta") && (course.mockExams || []).length > 0 && `${course.mockExams.length} provtentor`,
            sqlExercises.length > 0 && `${sqlExercises.length} SQL-övningar`,
            course.examBank.length > 0 && `${course.examBank.length} tentafrågor`,
            course.choiceExams.length > 0 && `${course.choiceExams.length} ${course.choiceExamUnit ?? "gamla tentor"}`,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
        {course.examNote && !views.includes("las") && (
          // Tentans format. Delkurser med Läs visar det där; utan Läs
          // (Verksamhetsarkitektur) står det här.
          <p className="mt-3 max-w-reading rounded-lg border border-brass/40 px-4 py-3 text-[15px] leading-relaxed text-ink/85">
            {course.examNote.text}
          </p>
        )}
      </section>

      <section className="card p-5 sm:p-6">
        {/* Statusrutorna läser Öva-frågorna (eller SQL). En delkurs utan
            sådana (Säkerhet: bara tentafrågor) visar bara genvägarna — inga
            poäng utanför fliken Tenta. */}
        <h2 className="font-display text-xl">
          {byModule ? "Hur långt du har kommit" : hasStatus ? "Var står du?" : "Plugga"}
        </h2>
        {byModule && (
          <div className="mt-3">
            <ModuleProgressTable course={course} answers={answers} navigate={navigate} />
          </div>
        )}
        {hasStatus && !byModule && (
        <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {sqlExercises.length > 0 ? (
            <>
              <StatTile
                label="Lösta övningar"
                value={`${sqlSolved}/${sqlExercises.length}`}
                tip="sqlLosta"
              />
              <StatTile
                label="Med hjälp"
                value={
                  sqlExercises.filter(
                    (item) => sqlProgress[item.id] === "solved-with-help",
                  ).length
                }
              />
            </>
          ) : (
            <>
              <StatTile label="Besvarade frågor" value={overall.answered} tip="svar" />
              <StatTile
                label="Träffsäkerhet"
                value={overall.accuracy === null ? "—" : `${overall.accuracy} %`}
                tip="traffsakerhet"
              />
              <StatTile
                label="Klara frågor"
                value={`${overall.done}/${overall.total}`}
                tip="klaraFragor"
              />
              <StatTile
                label="Senaste prov"
                value={latestExam ? `${latestExam.grade}` : "—"}
                tip="senasteProv"
              />
            </>
          )}
        </dl>
        )}
        {course.questions.length > 0 && !byModule && (
        <p className="mt-4 text-[15px] text-ink/70">
          {focus ? (
            <>
              Svagaste {course.practiceBy === "chapter" ? "kapitlet" : "ämnet"} just nu:{" "}
              <span className="font-medium text-ink">{focus.name}</span> (
              <span className="tabular">{focus.accuracy} %</span> rätt).
            </>
          ) : (
            `Svara på minst fem frågor i ett ${course.practiceBy === "chapter" ? "kapitel" : "ämne"} så pekar sidan ut vad du bör fokusera på.`
          )}
        </p>
        )}
        {/* Genvägarna byggs ur delkursens lägen, i manifestets ordning. */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {views.includes("moduler") && (course.moduler || []).length > 0 && (
            <Shortcut
              title="Gå igenom modulerna"
              hint={`Lärarens ${course.moduler.length} moduler med frågorna på sidan`}
              onClick={() => navigate("moduler")}
            />
          )}
          {views.includes("las") && (
            <Shortcut
              title="Läs kompendiet"
              hint={readingHint}
              onClick={() => navigate("las", { segment: "kompendium" })}
            />
          )}
          {views.includes("sql") && (
            <Shortcut
              title="SQL-verkstad"
              hint={`${sqlSolved} av ${sqlExercises.length} övningar lösta`}
              onClick={() => navigate("sql")}
            />
          )}
          {views.includes("las") && course.map && (
            <Shortcut
              title="Se kartan"
              hint="Hela delkursen i en modell, och hur den blir en essä"
              onClick={() => navigate("las", { segment: "karta" })}
            />
          )}
          {views.includes("ova") && (
            <Shortcut
              title={examOnlyPractice ? "Öva tentafrågorna" : "Öva frågor"}
              hint={
                examOnlyPractice
                  ? `${course.examBank.length} frågor från gamla tentor, med facit`
                  : "En fråga i taget med facit"
              }
              onClick={() => navigate("ova")}
            />
          )}
          {views.includes("tenta") && (course.mockExams || []).length > 0 && (
            <Shortcut
              title="Gör provtentorna"
              hint={`${course.mockExams.length} provtentor`}
              onClick={() => navigate("tenta")}
            />
          )}
          {views.includes("tenta") && course.choiceExams.length > 0 && (
            <Shortcut
              title={course.choiceExams.some((exam) => exam.fixed) ? "Skriv en provtenta" : "Skriv en gammal tenta"}
              hint={
                course.choiceExams.some((exam) => exam.fixed)
                  ? `${course.choiceExams.length} ${course.choiceExamUnit ?? "provtentor"} i årets format, den mest sannolika först`
                  : `${course.choiceExams.length} tentor med tentans poäng och avdrag`
              }
              onClick={() => navigate("tenta")}
            />
          )}
          {views.includes("uppgifter") && course.assignments.length > 0 && (
            <Shortcut
              title="Inlämningsuppgifter"
              hint={`${course.assignments.length} uppgifter med krav och deadline`}
              onClick={() => navigate("uppgifter")}
            />
          )}
          {views.includes("prov") && (
            <Shortcut
              title="Gör ett prov"
              hint="10 frågor med tentans poäng"
              onClick={() => navigate("prov")}
            />
          )}
        </div>
      </section>

      <div
        className={
          views.includes("prov")
            ? "grid gap-8 lg:grid-cols-2 lg:items-start"
            : ""
        }
      >
      <section>
        <h2 className="font-display text-xl">Övriga delkurser</h2>
        <p className="mt-1 text-[15px] text-ink/65">
          Du byter delkurs i väljaren högst upp på sidan.
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {courses
            .filter((item) => item.id !== course.id)
            .map((item) => (
              <li key={item.id}>
                <span className="chip text-ink/65">
                  {item.name}
                  <span className="ml-2 text-xs text-ink/65">
                    {item.status === "aktiv" ? "klar att öva" : "kommer under terminen"}
                  </span>
                </span>
              </li>
            ))}
        </ul>
      </section>

      {views.includes("prov") && (
      <section className="card border-brass/40 p-5">
        <h2 className="font-display text-lg">Så räknas tentan</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/80">
          HT25-formatet: 11 flervalsfrågor à 5 p, där ett felaktigt svar ger −1 p och
          en obesvarad fråga 0 p, plus 3 essäfrågor à 15 p utan minuspoäng och med
          max 300 ord var. Max 100 p.
          Betygsgränserna går vid 50, 55, 65, 75 och 85 procent. Att hoppa över en
          fråga du inte kan är alltså värt en poäng — träna på det i Prov-läget.
        </p>
      </section>
      )}
      </div>
    </div>
  );
}

// Genvägar är navigering, inte val — därför ingen fylld yta som kan
// förväxlas med "vald".
function Shortcut({ title, hint, onClick }) {
  return (
    <button type="button" onClick={onClick} className="card-action group p-4">
      <span className="flex items-center justify-between gap-2">
        <span className="font-medium text-pine">{title}</span>
        <span
          aria-hidden="true"
          className="text-pine transition-transform duration-150 group-hover:translate-x-0.5"
        >
          →
        </span>
      </span>
      <span className="mt-0.5 block text-sm text-ink/65">{hint}</span>
    </button>
  );
}

