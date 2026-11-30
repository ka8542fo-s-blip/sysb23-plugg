import { useEffect, useMemo, useState } from "react";
import SegmentedControl from "../components/SegmentedControl.jsx";
import ChapterList from "../components/knowledge/ChapterList.jsx";
import ChapterView from "../components/knowledge/ChapterView.jsx";
import ConceptCards from "../components/knowledge/ConceptCards.jsx";
import Glossary from "../components/knowledge/Glossary.jsx";
import SearchResults from "../components/knowledge/SearchResults.jsx";
import { searchKnowledge } from "../lib/knowledgeSearch.js";
import { chapterPracticeGroups, groupsForTopics, practicedGroupIds } from "../lib/practiceAxis.js";
import { KEYS, load, save } from "../lib/storage.js";
import { compendiumIn, useLanguage } from "../lib/courseLanguage.js";
import { readingSegments } from "../lib/mapState.js";
import Karta from "../components/karta/Karta.jsx";

// Karta finns bara i delkurser med `map` (Säkerhet) och står då först.
const SEGMENTS = [
  { id: "karta", label: "Karta" },
  { id: "kompendium", label: "Kompendium" },
  { id: "begrepp", label: "Begrepp" },
  { id: "ordlista", label: "Ordlista" },
];

// Kunskapsnavet: läsning, begrepp och ordlista på ett ställe, med en
// gemensam sökning ovanför segmenten.
export default function KnowledgeHub({ course, params, navigate, readChapters, onToggleRead }) {
  const chapters = course.chapters || [];
  const glossary = course.glossary || [];
  // Kompendiet i det valda språket (Säkerhet: svenska eller engelska).
  // Begrepp och Ordlista använder alltid de svenska kapitlen.
  const { lang } = useLanguage();
  const compendium = useMemo(() => compendiumIn(course, lang), [course, lang]);
  // "Öva på detta"-knapparna visas bara där det finns frågor. Öva grupperar
  // per ämne eller per kapitel (practiceAxis); knappen förväljer gruppen.
  const practicableGroups = useMemo(() => practicedGroupIds(course), [course]);
  const practicableTopics = useMemo(
    () =>
      new Set(
        (course.topics || [])
          .filter((topic) =>
            groupsForTopics(course, [topic.id]).some((id) => practicableGroups.has(id)),
          )
          .map((topic) => topic.id),
      ),
    [course, practicableGroups],
  );

  const [segmentState, setSegment] = useState(() => {
    const saved = load(KEYS.readSegment, "kompendium");
    return SEGMENTS.some((item) => item.id === saved) ? saved : "kompendium";
  });
  // `course.readingSegments` begränsar Läs (Verksamhetsarkitektur: bara
  // Kompendium). Då döljs växeln, sökningen gäller bara kompendiet och det
  // sparade valet för de andra delkurserna rörs inte.
  const allowedSegments = readingSegments(course);
  const onlyCompendium = allowedSegments.length === 1 && allowedSegments[0] === "kompendium";
  const segment = allowedSegments.includes(segmentState) ? segmentState : "kompendium";
  const [chapterId, setChapterId] = useState(null);
  const [openTopicId, setOpenTopicId] = useState(null);
  const [highlightTerm, setHighlightTerm] = useState(null);
  // "Visa i kompendiet" (lib/compendiumAnchor.js): stället i ett kapitel.
  const [anchor, setAnchor] = useState(null);
  // Ingång till kartan: { concept | station | recipe, nonce }.
  const [mapParams, setMapParams] = useState(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!onlyCompendium) save(KEYS.readSegment, segmentState);
  }, [segmentState, onlyCompendium]);

  // Navigering hit utifrån (t.ex. "Fortsätt läsa" på Hem eller en
  // korsreferens) styr segment och position.
  useEffect(() => {
    if (!params) return;
    if (params.segment) setSegment(params.segment);
    // Explicit null betyder innehållsförteckningen, inte "lämna som det är".
    if (params.chapterId !== undefined) setChapterId(params.chapterId);
    if (params.topicId) setOpenTopicId(params.topicId);
    if (params.term) setHighlightTerm(params.term);
    setAnchor(params.anchor && params.chapterId ? { chapterId: params.chapterId, id: params.anchor, key: params.nonce } : null);
    if (params.anchor) setQuery("");
    if (params.segment === "karta") {
      setMapParams(params.concept || params.station || params.recipe ? params : null);
      setQuery("");
    }
  }, [params]);

  const results = useMemo(
    () =>
      searchKnowledge({
        query,
        chapters: compendium.chapters,
        topics: onlyCompendium ? [] : course.topics,
        glossary: onlyCompendium ? [] : glossary,
        map: course.map,
      }),
    [query, compendium.chapters, course.topics, glossary, onlyCompendium, course.map],
  );

  function openChapter(id) {
    setSegment("kompendium");
    setChapterId(id);
    setQuery("");
    window.scrollTo({ top: 0 });
  }

  function openTopic(topicId) {
    setSegment("begrepp");
    setOpenTopicId(topicId);
    setQuery("");
    window.scrollTo({ top: 0 });
  }

  // En träff i kartan: begreppet öppnas på kartan (eller i dess textvy).
  function openMapConcept(conceptId) {
    setSegment("karta");
    setMapParams({ concept: conceptId, nonce: Date.now() });
    setQuery("");
    window.scrollTo({ top: 0 });
  }

  function openTerm(term) {
    setSegment("ordlista");
    setHighlightTerm(term);
    setQuery("");
    window.scrollTo({ top: 0 });
  }

  function practice(topicIds) {
    navigate("ova", { topics: topicIds, nonce: Date.now() });
  }

  // Sammanfattningen (BPM) öppnas i samma läsvy men är inget kapitel: den
  // står först i bläddringsordningen, så "Nästa" tar en till kapitel 1.
  const summary = compendium.summary;
  const readingOrder = summary ? [summary, ...compendium.chapters] : compendium.chapters;
  const index = readingOrder.findIndex((chapter) => chapter.id === chapterId);
  const current = index === -1 ? null : readingOrder[index];

  function step(delta) {
    const next = readingOrder[index + delta];
    if (next) openChapter(next.id);
  }

  const counts = { kompendium: chapters.length || undefined, begrepp: course.topics.length, ordlista: glossary.length || undefined };
  const segmentsWithCounts = SEGMENTS.filter((item) => allowedSegments.includes(item.id)).map((item) => ({ ...item, count: counts[item.id] }));

  return (
    <div className="space-y-6">
      {/* Under läsning är kapitlet sidans rubrik — inledningen skulle bara
          konkurrera med den. */}
      {!(segment === "kompendium" && current) && segment !== "karta" && (
        <section>
          <h1 className="font-display text-2xl">Läs</h1>
          <p className="mt-1 max-w-reading text-[15px] text-ink/70">
            {onlyCompendium
              ? "En sida per modul."
              : "Kompendiet bygger förståelsen, begreppskorten repeterar den och ordlistan slår upp ett ord mitt i en övning. Sökningen nedan letar i alla tre samtidigt."}
          </p>
        </section>
      )}

      <div className="max-w-3xl">
        <label htmlFor="navsok" className="sr-only">
          {onlyCompendium ? "Sök i kompendiet" : "Sök i kompendium, begrepp och ordlista"}
        </label>
        <input
          id="navsok"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={onlyCompendium ? "Sök i kompendiet …" : "Sök i allt — t.ex. satisfiering, alignment, Brundtland…"}
          className="w-full rounded-lg border border-line bg-surface px-4 py-3 text-[15px]"
        />
      </div>

      {results ? (
        <SearchResults
          results={results}
          onOpenChapter={openChapter}
          onOpenTopic={openTopic}
          onOpenTerm={openTerm}
          onOpenMapConcept={openMapConcept}
        />
      ) : (
        <>
          {!onlyCompendium && (
            <div className="max-w-3xl">
              <SegmentedControl
                label="Välj läge"
                segments={segmentsWithCounts}
                value={segment}
                onChange={(next) => {
                  setSegment(next);
                  window.scrollTo({ top: 0 });
                }}
              />
            </div>
          )}

          {segment === "karta" && course.map && <Karta course={course} navigate={navigate} params={mapParams} />}

          {segment === "kompendium" &&
            (current ? (
              <ChapterView
                chapter={current}
                number={current.summary ? null : current.number ?? compendium.chapters.indexOf(current) + 1}
                total={chapters.length}
                isFirst={index === 0}
                isLast={index === readingOrder.length - 1}
                course={course}
                isRead={Boolean(readChapters[current.id])}
                onToggleRead={onToggleRead}
                onOpenTopic={openTopic}
                onPractice={() => practice(chapterPracticeGroups(course, current))}
                canPractice={chapterPracticeGroups(course, current).some((id) =>
                  practicableGroups.has(id),
                )}
                onBack={() => setChapterId(null)}
                onPrev={() => step(-1)}
                onNext={() => step(1)}
                onOpenView={navigate}
                anchor={anchor?.chapterId === current.id ? anchor : null}
              />
            ) : (
              <ChapterList
                chapters={compendium.chapters}
                summary={summary}
                readChapters={readChapters}
                currentId={chapterId}
                onOpen={openChapter}
                intro={compendium.intro}
                examNote={compendium.examNote}
                topics={course.topics}
                lang={compendium.lang}
              />
            ))}

          {segment === "begrepp" && (
            <ConceptCards
              course={course}
              chapters={chapters}
              openTopicId={openTopicId}
              onOpenChapter={openChapter}
              onPractice={(topicIds) => practice(groupsForTopics(course, topicIds))}
              practicableTopics={practicableTopics}
            />
          )}

          {segment === "ordlista" && (
            <Glossary
              glossary={glossary}
              chapters={chapters}
              onOpenChapter={openChapter}
              highlightTerm={highlightTerm}
            />
          )}
        </>
      )}
    </div>
  );
}
