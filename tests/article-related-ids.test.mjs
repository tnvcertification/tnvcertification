import assert from "node:assert/strict";
import test from "node:test";
import { getPublishedArticles, getPreviousArticles, getRelatedArticlesByIds } from "../src/data/articles.ts";

const makeArticle = (id, slug, effectiveDate) => ({
  id: String(id),
  slug,
  title: `Article ${id}`,
  intro: `Intro ${id}`,
  metaDescription: `Meta ${id}`,
  pubDate: new Date(effectiveDate),
  updatedDate: new Date(effectiveDate),
  effectiveDate: new Date(effectiveDate),
  lang: "id",
  translationKey: `key-${id}`,
  featuredImage: { src: `/images/${slug}.webp`, alt: `Alt ${id}` },
  categoryIds: [],
  categories: [],
  body: "",
});

test("getRelatedArticlesByIds matches explicit IDs, excludes self, ignores missing IDs, and keeps order", () => {
  const articles = [
    makeArticle(300, "newest", "2026-12-20T00:00:00Z"),
    makeArticle(200, "middle", "2026-12-19T00:00:00Z"),
    makeArticle(100, "oldest", "2026-12-18T00:00:00Z"),
  ];
  const result = getRelatedArticlesByIds(articles, [100, 300, 200, 999], 300);
  assert.deepEqual(result.map((a) => a.id), ["200", "100"]);
  assert.deepEqual(getRelatedArticlesByIds(articles, undefined, 300), []);
  assert.deepEqual(getRelatedArticlesByIds(articles, [], 300), []);
});

test("getPreviousArticles returns the five nearest lower numeric IDs in descending order", () => {
  const articles = [
    makeArticle(10, "ten", "2026-12-10T00:00:00Z"),
    makeArticle(14, "fourteen", "2026-12-14T00:00:00Z"),
    makeArticle(12, "twelve", "2026-12-12T00:00:00Z"),
    makeArticle(8, "eight", "2026-12-08T00:00:00Z"),
    makeArticle(13, "thirteen", "2026-12-13T00:00:00Z"),
    makeArticle(11, "eleven", "2026-12-11T00:00:00Z"),
    makeArticle(9, "nine", "2026-12-09T00:00:00Z"),
    makeArticle(15, "current", "2026-12-15T00:00:00Z"),
  ];
  assert.deepEqual(getPreviousArticles(articles, 15).map((article) => article.id), ["14", "13", "12", "11", "10"]);
  assert.deepEqual(getPreviousArticles(articles, 9).map((article) => article.id), ["8"]);
  assert.deepEqual(getPreviousArticles(articles, 1), []);
});

test("previous articles remain language-scoped when called with the matching language collection", () => {
  const idArticles = [makeArticle(10, "id-ten", "2026-12-10T00:00:00Z"), makeArticle(14, "id-fourteen", "2026-12-14T00:00:00Z")];
  const enArticles = [makeArticle(11, "en-eleven", "2026-12-11T00:00:00Z"), makeArticle(13, "en-thirteen", "2026-12-13T00:00:00Z")];
  assert.deepEqual(getPreviousArticles(idArticles, 15).map((article) => article.slug), ["id-fourteen", "id-ten"]);
  assert.deepEqual(getPreviousArticles(enArticles, 15).map((article) => article.slug), ["en-thirteen", "en-eleven"]);
});

test("all 6 CSMS articles resolve bidirectional relatedArticleIds cleanly with unique slugs", () => {
  const idArticles = getPublishedArticles("id");
  const enArticles = getPublishedArticles("en");

  // Confirm no duplicate slugs within either language
  assert.equal(new Set(idArticles.map((a) => a.slug)).size, idArticles.length, "duplicate ID article slug");
  assert.equal(new Set(enArticles.map((a) => a.slug)).size, enArticles.length, "duplicate EN article slug");

  const idExpected = {
    "18": ["20", "2026122001"],
    "20": ["18", "2026122001"],
    "2026122001": ["18", "20"],
  };
  for (const [id, expectedIds] of Object.entries(idExpected)) {
    const entry = idArticles.find((a) => a.id === id);
    assert.ok(entry, `missing ID CSMS article ${id}`);
    const related = getRelatedArticlesByIds(idArticles, entry.relatedArticleIds, entry.id);
    assert.deepEqual(
      related.map((a) => a.id).sort(),
      expectedIds.slice().sort(),
      `ID article ${id}: unexpected related articles`,
    );
  }

  const enExpected = {
    "19": ["21", "2026122002"],
    "21": ["19", "2026122002"],
    "2026122002": ["19", "21"],
  };
  for (const [id, expectedIds] of Object.entries(enExpected)) {
    const entry = enArticles.find((a) => a.id === id);
    assert.ok(entry, `missing EN CSMS article ${id}`);
    const related = getRelatedArticlesByIds(enArticles, entry.relatedArticleIds, entry.id);
    assert.deepEqual(
      related.map((a) => a.id).sort(),
      expectedIds.slice().sort(),
      `EN article ${id}: unexpected related articles`,
    );
  }
});
