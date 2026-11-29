// "Visa i kompendiet" (lib/compendiumAnchor.js): en fråga pekar på stället i
// Läs där svaret förklaras, med `anchor: "<kapitel-id>#<id>"`. Id:t är en
// rubriks slug eller en markör {#id} i kapiteltexten.
import { test } from "node:test";
import assert from "node:assert/strict";
import { courses } from "../src/data/index.js";
import { anchorFor, anchorIdsIn, compendiumTarget, parseAnchor, slugify, stripMarkers } from "../src/lib/compendiumAnchor.js";

test("rubrikernas id: samma slug som Läs ritar", () => {
  assert.equal(slugify("Data center security model"), "data-center-security-model");
  assert.equal(slugify("Security is a feeling vs. security is a reality"), "security-is-a-feeling-vs-security-is-a-reality");
  assert.equal(slugify("Vad privacy betyder"), "vad-privacy-betyder");
  assert.deepEqual(
    anchorIdsIn("## Zero trust\n\nText {#zt-cirkel}\n\n### **RBAC** och ABAC\n\n| A | B {#rad} |"),
    ["zero-trust", "zt-cirkel", "rbac-och-abac", "rad"],
  );
});

test("markörerna syns inte och anchors tolkas", () => {
  assert.equal(stripMarkers("Kryptering i datalagret. {#kryptering}"), "Kryptering i datalagret.");
  assert.deepEqual(parseAnchor("fo2#zero-trust"), { chapterId: "fo2", id: "zero-trust" });
  // Bara kapitlet: kapitlets början, utan markering.
  assert.deepEqual(parseAnchor("bok3"), { chapterId: "bok3", id: null });
  for (const bad of ["#x", "fo2#", "", "fo 2", null, undefined]) assert.equal(parseAnchor(bad), null);
});

test("en tentafråga utan egen anchor pekar dit dess variant pekar", () => {
  const course = {
    views: ["las"],
    chapters: [{ id: "k1" }],
    questions: [{ id: "v1", variantOf: "t1", anchor: "k1#svaret" }, { id: "v2", variantOf: "t1", anchor: "k1#annat" }],
  };
  assert.deepEqual(anchorFor(course, { id: "t1" }), { chapterId: "k1", id: "svaret" });
  assert.equal(anchorFor(course, { id: "t2" }), null);
  assert.deepEqual(compendiumTarget(course, { id: "x", anchor: "k1#egen" }), { chapterId: "k1", id: "egen" });
  // Utan Läs eller utan kapitlet: ingen knapp.
  assert.equal(compendiumTarget({ ...course, views: ["moduler"] }, { id: "t1" }), null);
  assert.equal(compendiumTarget(course, { id: "x", anchor: "k9#egen" }), null);
});

// Säkerhet (29 nov 2026): alla frågor i Öva och alla förra årets
// tentafrågor har ett ställe i Läs, och ingen pekar bara på kapitlets början.
test("sakerhet: varje fråga och tentafråga har ett ställe i Läs", () => {
  const course = courses.find((item) => item.id === "sakerhet");
  const chapterOf = Object.fromEntries(course.topics.map((topic) => [topic.id, topic.chapter]));
  for (const question of course.questions) {
    const target = compendiumTarget(course, question);
    assert.ok(target, `${question.id}: ingen anchor`);
    assert.equal(target.chapterId, chapterOf[question.topic], `${question.id}: pekar på ett annat kapitel än frågans`);
    assert.ok(target.id, `${question.id}: bara kapitlets början`);
  }
  assert.equal(course.examBank.length, 26);
  for (const question of course.examBank) {
    const target = compendiumTarget(course, question);
    assert.ok(target?.id, `${question.id}: inget ställe (egen anchor eller via en variant)`);
  }
});

// Alla delkurser: varje anchor som finns pekar på ett id som finns i
// kapitlet, och inget kapitel har två likadana id:n.
for (const course of courses) {
  const chapters = new Map((course.chapters || []).map((chapter) => [chapter.id, chapter]));
  // Frågorna i Öva och tentafrågornas egna anchors (examBank).
  const withAnchor = [...(course.questions || []), ...(course.examBank || [])].filter((question) => question.anchor);
  if (withAnchor.length === 0) continue;

  test(`${course.id}: varje anchor finns i sitt kapitel`, () => {
    const ids = new Map([...chapters].map(([id, chapter]) => [id, new Set(anchorIdsIn(chapter.body))]));
    for (const question of withAnchor) {
      const anchor = parseAnchor(question.anchor);
      assert.ok(anchor, `${question.id}: ${question.anchor}`);
      assert.ok(chapters.has(anchor.chapterId), `${question.id}: kapitlet ${anchor.chapterId} finns inte`);
      if (anchor.id === null) continue;
      assert.ok(ids.get(anchor.chapterId).has(anchor.id), `${question.id}: ${question.anchor} finns inte i kapitlet`);
    }
  });

  test(`${course.id}: inga dubbla id:n och inga trasiga markörer i kapitlen`, () => {
    for (const chapter of chapters.values()) {
      const ids = anchorIdsIn(chapter.body);
      const seen = new Set();
      for (const id of ids) {
        assert.ok(!seen.has(id), `${chapter.id}: id:t ${id} finns två gånger`);
        seen.add(id);
      }
      // En markör som inte följer formen syns som text i Läs.
      for (const match of String(chapter.body || "").matchAll(/\{#[^}]*\}/g)) {
        assert.match(match[0], /^\{#[a-z0-9åäö-]+\}$/, `${chapter.id}: ${match[0]}`);
      }
      // Markörer hör inte hemma i rubriker (rubriken har redan ett id).
      for (const line of String(chapter.body || "").split("\n")) {
        if (/^#{1,6}\s/.test(line.trim())) assert.doesNotMatch(line, /\{#/, `${chapter.id}: markör i rubrik`);
      }
    }
  });
}
