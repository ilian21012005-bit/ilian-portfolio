import assert from "node:assert/strict";
import { describe, it } from "node:test";
import fc from "fast-check";
import {
	countByCategory,
	filterArchiveProjects,
	normalizeSearchText,
	type ArchiveProject,
} from "@/lib/archive-filter";
import { CATEGORIES, type Category } from "@/lib/project-presentation";
import { PROJECTS, loc, resolveProject } from "@/lib/projects";
import { localizedAlternates } from "@/lib/site";

const CATEGORY_KEYS = Object.keys(CATEGORIES) as Category[];

const ARCHIVE_PROJECT_ARB: fc.Arbitrary<ArchiveProject> = fc.record({
	slug: fc.stringMatching(/^[a-z0-9-]{3,16}$/),
	title: fc.string({ minLength: 1, maxLength: 40 }),
	description: fc.string({ minLength: 1, maxLength: 80 }),
	techStack: fc.array(fc.string({ minLength: 1, maxLength: 15 }), {
		minLength: 1,
		maxLength: 5,
	}),
	status: fc.constantFrom<"in-progress" | "done" | undefined>(
		"in-progress",
		"done",
		undefined,
	),
	category: fc.constantFrom(...CATEGORY_KEYS),
	categoryLabel: fc.constantFrom(
		"Systèmes & réseaux",
		"Cybersécurité",
		"Applications & outils",
		"Bots & automatisation",
		"Jeux & temps réel",
	),
	contextLabel: fc.string({ minLength: 1, maxLength: 30 }),
});

describe("archive-filter and i18n property tests", () => {
	it("normalizeSearchText is idempotent and diacritic/case invariant", () => {
		fc.assert(
			fc.property(fc.string({ maxLength: 80 }), (input) => {
				const once = normalizeSearchText(input);
				const twice = normalizeSearchText(once);
				assert.equal(twice, once);
				assert.equal(once, once.toLowerCase());
			}),
		);

		assert.equal(
			normalizeSearchText("Sécurité Réseau Événement"),
			normalizeSearchText("securite reseau evenement"),
		);
	});

	it("filterArchiveProjects preserves order, identity on empty filters, and monotonicity", () => {
		fc.assert(
			fc.property(
				fc.array(ARCHIVE_PROJECT_ARB, { maxLength: 25 }),
				fc.constantFrom<Category | "all">("all", ...CATEGORY_KEYS),
				fc.string({ maxLength: 20 }),
				fc.string({ maxLength: 10 }),
				(projects, category, baseQuery, extraQuery) => {
					const identity = filterArchiveProjects(projects, "all", "   ");
					assert.deepEqual(identity, projects);

					const res = filterArchiveProjects(projects, category, baseQuery);
					// Relative order & subset check by index progression.
					let cursor = 0;
					for (const item of res) {
						if (category !== "all") {
							assert.equal(item.category, category);
						}
						const idx = projects.indexOf(item, cursor);
						assert.ok(idx >= cursor);
						cursor = idx + 1;
					}

					// Narrowing from "all" to specific category shrinks or keeps result set.
					const allCat = filterArchiveProjects(projects, "all", baseQuery);
					assert.ok(res.length <= allCat.length);
					for (const item of res) {
						assert.ok(allCat.includes(item));
					}

					// Extending non-whitespace trimmed query shrinks or keeps result set.
					const trimmedBase = baseQuery.trim();
					const extended = `${trimmedBase}${extraQuery.trim()}`;
					if (trimmedBase.length > 0 && extended.includes(trimmedBase)) {
						const narrower = filterArchiveProjects(projects, category, extended);
						assert.ok(narrower.length <= res.length);
						for (const item of narrower) {
							assert.ok(res.includes(item));
						}
					}
				},
			),
			{ numRuns: 150 },
		);
	});

	it("countByCategory partitions projects cleanly across categories", () => {
		fc.assert(
			fc.property(fc.array(ARCHIVE_PROJECT_ARB, { maxLength: 30 }), (projects) => {
				const counts = countByCategory(projects, CATEGORY_KEYS);
				const total = Object.values(counts).reduce((acc, n) => acc + n, 0);
				assert.equal(total, projects.length);
			}),
		);
	});

	it("loc and resolveProject always pick matching locale branch", () => {
		fc.assert(
			fc.property(
				fc.string({ maxLength: 40 }),
				fc.string({ maxLength: 40 }),
				fc.constantFrom("fr", "en", "en-US", "fr-FR"),
				(frVal, enVal, locale) => {
					const picked = loc({ fr: frVal, en: enVal }, locale);
					assert.equal(picked, locale.startsWith("en") ? enVal : frVal);
				},
			),
		);

		for (const project of PROJECTS) {
			const fr = resolveProject(project, "fr");
			const en = resolveProject(project, "en");
			assert.equal(fr.title, project.title.fr);
			assert.equal(en.title, project.title.en);
			assert.equal(fr.slug, project.slug);
			assert.equal(en.slug, project.slug);
		}
	});

	it("localizedAlternates maintains canonical & fr/en/x-default invariants", () => {
		fc.assert(
			fc.property(
				fc.constantFrom("fr", "en"),
				fc.constantFrom("", "/projets", "/a-propos", "/contact", "/projets/karu"),
				(locale, subPath) => {
					const alt = localizedAlternates(locale, subPath);
					assert.ok(alt.canonical.endsWith(`/${locale}${subPath}`));
					assert.ok(alt.languages.fr.endsWith(`/fr${subPath}`));
					assert.ok(alt.languages.en.endsWith(`/en${subPath}`));
					assert.equal(alt.languages["x-default"], alt.languages.fr);
				},
			),
		);
	});
});
