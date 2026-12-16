import { test, expect } from "@playwright/test";
import { contactUrl, publicProjectLinks, publicProjectList, valueOf, type CaseText, type Project } from "../src/content/model";

const copy: CaseText = { title: "Test project", summary: "Test summary", problem: "Problem", solution: "Solution", contribution: "Contribution" };
const approved: Project = { slug: "test-project", publication: "approved-public", description: { approved: true, value: { en: copy, tr: copy } } };

test("publication filtering and optional field approval", () => {
  expect(publicProjectList([{ ...approved, publication: "pending" }, { ...approved, publication: "do-not-publish" }])).toEqual([]);
  expect(publicProjectList([approved])).toEqual([approved]);
  expect(valueOf({ approved: false, value: "Unreviewed fact" })).toBeUndefined();
  expect(() => publicProjectList([approved, approved])).toThrow(/unique/);
  expect(() => publicProjectList([{ ...approved, slug: "../private" }])).toThrow(/URL-safe/);
});

test("anonymous case studies exclude identifying fields", () => {
  expect(() => publicProjectList([{
    ...approved, publication: "approved-anonymous", client: { approved: true, value: "Test identity" },
  }])).toThrow(/identifying/);
});

test("link-only publication requires an approved link and label", () => {
  const entry: Project = {
    ...approved, publication: "approved-link-only",
    live: { approved: true, value: "https://example.com/project/" },
    linkLabel: { approved: true, value: { en: "Project", tr: "Proje" } },
  };
  expect(publicProjectList([entry])).toHaveLength(0);
  expect(publicProjectLinks([{ ...entry, linkLabel: undefined }])).toHaveLength(0);
  expect(publicProjectLinks([entry])).toEqual([{ label: { en: "Project", tr: "Proje" }, url: "https://example.com/project/" }]);
  expect(() => publicProjectLinks([{ ...entry, live: { approved: true, value: "javascript:alert(1)" } }])).toThrow(/HTTPS/);
  expect(contactUrl("mailto:owner@example.com")).toBe("mailto:owner@example.com");
});
