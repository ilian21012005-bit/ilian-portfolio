import assert from "node:assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { describe, it } from "node:test";
import { ADDITIONAL_PROJECTS } from "@/lib/additional-projects";
import { CONTACT } from "@/lib/contact";
import { PRESENTATION, presentationFor } from "@/lib/project-presentation";
import { PROJECTS, getProject, requireProject } from "@/lib/projects";
import {
	evaluateContrastPairs,
	loadPaletteFromCss,
} from "../scripts/check-palettes.mjs";

const ROOT = process.cwd();
const require = createRequire(import.meta.url);

function walkFiles(dir: string, ext: string): string[] {
	const out: string[] = [];
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const full = path.join(dir, entry.name);
		if (entry.isDirectory()) {
			out.push(...walkFiles(full, ext));
		} else if (entry.name.endsWith(ext)) {
			out.push(full);
		}
	}
	return out;
}

function flattenObject(
	obj: Record<string, unknown>,
	prefix = "",
): Map<string, string> {
	const map = new Map<string, string>();
	for (const [k, v] of Object.entries(obj)) {
		const next = prefix ? `${prefix}.${k}` : k;
		if (v && typeof v === "object" && !Array.isArray(v)) {
			for (const [ck, cv] of flattenObject(v as Record<string, unknown>, next)) {
				map.set(ck, cv);
			}
		} else {
			map.set(next, String(v ?? ""));
		}
	}
	return map;
}

describe("portfolio finite-domain invariants and regression suite", () => {
	it("PROJECTS and PRESENTATION form a clean bijection with valid bilingual fields", () => {
		assert.ok(PROJECTS.length > 0);
		const slugs = PROJECTS.map((p) => p.slug);
		assert.equal(new Set(slugs).size, slugs.length, "Duplicate project slug");

		for (const slug of slugs) {
			assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
			assert.ok(slug in PRESENTATION, `Missing PRESENTATION entry for ${slug}`);
			const p = requireProject(slug);
			assert.ok(p.title.fr.trim().length > 0);
			assert.ok(p.title.en.trim().length > 0);
			assert.ok(p.description.fr.trim().length > 0);
			assert.ok(p.description.en.trim().length > 0);
			assert.ok(p.techStack.length > 0);

			const pres = presentationFor(slug);
			assert.ok(pres.context.fr.trim().length > 0);
			assert.ok(pres.context.en.trim().length > 0);
			assert.ok(pres.outcome.fr.trim().length > 0);
			assert.ok(pres.outcome.en.trim().length > 0);
		}

		for (const key of Object.keys(PRESENTATION)) {
			assert.ok(getProject(key), `Orphan PRESENTATION key: ${key}`);
		}

		assert.throws(() => requireProject("non-existent-slug-check"));
	});

	it("hardcoded slugs on home and projets pages exist in PROJECTS", () => {
		const homeSrc = fs.readFileSync(
			path.join(ROOT, "app", "[locale]", "page.tsx"),
			"utf8",
		);
		const projetsSrc = fs.readFileSync(
			path.join(ROOT, "app", "[locale]", "projets", "page.tsx"),
			"utf8",
		);

		for (const m of homeSrc.matchAll(/\/projets\/([a-z0-9-]+)/g)) {
			assert.ok(getProject(m[1]), `Home references unknown slug: ${m[1]}`);
		}
		const selectedBlock = homeSrc.match(/selectedSlugs\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? "";
		for (const m of selectedBlock.matchAll(/"([a-z0-9-]+)"/g)) {
			assert.ok(getProject(m[1]), `Home selectedSlugs unknown: ${m[1]}`);
		}
		const showcaseBlock =
			projetsSrc.match(/SHOWCASE_SLUGS\s*=\s*\[([\s\S]*?)\]/)?.[1] ?? "";
		for (const m of showcaseBlock.matchAll(/"([a-z0-9-]+)"/g)) {
			assert.ok(getProject(m[1]), `Showcase unknown slug: ${m[1]}`);
		}
	});

	it("next.config.js redirects are cycle-free and target valid routes or slugs", async () => {
		const nextConfig = require(path.join(ROOT, "next.config.js"));
		const redirects: Array<{ source: string; destination: string; permanent: boolean }> =
			await nextConfig.redirects();
		assert.ok(redirects.length > 0);

		const sources = new Set(redirects.map((r) => r.source));
		for (const r of redirects) {
			assert.notEqual(r.source, r.destination);
			assert.equal(sources.has(r.destination), false, `Redirect chain/cycle: ${r.destination}`);
			const slugMatch = r.destination.match(/^\/:locale\/projets\/([a-z0-9-]+)$/);
			if (slugMatch) {
				assert.ok(
					getProject(slugMatch[1]),
					`Redirect targets unknown slug: ${slugMatch[1]}`,
				);
			}
		}

		assert.ok(
			redirects.some(
				(r) =>
					r.source === "/:locale/projets/clip-buffer" &&
					r.destination === "/:locale/projets/karu" &&
					r.permanent === true,
			),
		);
		for (const legacySlug of ["bot-recherche-offres", "copilote-hellowork"]) {
			assert.ok(
				redirects.some(
					(r) =>
						r.source === `/:locale/projets/${legacySlug}` &&
						r.destination === "/:locale/projets/career-copilot-fr" &&
						r.permanent === true,
				),
				`Missing 308 redirect for ${legacySlug} -> career-copilot-fr`,
			);
		}
	});

	it("every project.media item exists in public/ with positive dimensions and bilingual alt/caption", () => {
		for (const project of PROJECTS) {
			if (!project.media) continue;
			for (const item of project.media) {
				const assetPath = path.join(ROOT, "public", item.src.replace(/^\//, ""));
				assert.ok(
					fs.existsSync(assetPath),
					`Missing media asset for ${project.slug}: ${item.src}`,
				);
				assert.ok(
					item.width > 0 && item.height > 0,
					`Invalid dimensions for ${project.slug} (${item.src}): ${item.width}x${item.height}`,
				);
				assert.ok(
					item.alt.fr.trim().length > 0 && item.alt.en.trim().length > 0,
					`Empty alt text for ${project.slug} (${item.src})`,
				);
				assert.ok(
					item.caption.fr.trim().length > 0 && item.caption.en.trim().length > 0,
					`Empty caption text for ${project.slug} (${item.src})`,
				);
			}
		}
	});

	it("CV PDFs and static images referenced in app/ exist under public/ (085ef51 regression)", () => {
		for (const cvPath of [CONTACT.cvUrl, CONTACT.cvUrlEn]) {
			assert.ok(
				fs.existsSync(path.join(ROOT, "public", cvPath.replace(/^\//, ""))),
				`Missing CV asset: ${cvPath}`,
			);
		}

		for (const tsx of walkFiles(path.join(ROOT, "app"), ".tsx")) {
			const content = fs.readFileSync(tsx, "utf8");
			for (const m of content.matchAll(/src="(\/project-images\/[^"]+)"/g)) {
				const assetPath = path.join(ROOT, "public", m[1].replace(/^\//, ""));
				assert.ok(fs.existsSync(assetPath), `Missing static image: ${m[1]}`);
			}
		}
	});

	it("palette tokens parsed directly from app/globals.css pass all 13 WCAG ratios (839efec/2955aea)", () => {
		const palette = loadPaletteFromCss();
		const results = evaluateContrastPairs(palette);
		assert.equal(results.length, 13);
		for (const r of results) {
			assert.ok(
				r.pass,
				`Contrast failure for ${r.label}: ${r.ratio.toFixed(2)}:1 < ${r.min}:1`,
			);
		}
	});

	it("messages/fr.json and messages/en.json have exact key parity and non-empty values", () => {
		const fr = flattenObject(
			JSON.parse(fs.readFileSync(path.join(ROOT, "messages", "fr.json"), "utf8")),
		);
		const en = flattenObject(
			JSON.parse(fs.readFileSync(path.join(ROOT, "messages", "en.json"), "utf8")),
		);
		assert.deepEqual([...fr.keys()].sort(), [...en.keys()].sort());
		for (const [k, v] of [...fr.entries(), ...en.entries()]) {
			assert.ok(v.trim().length > 0, `Empty translation value for ${k}`);
		}
	});

	it("Next 16 async params, root 404 fonts, Next 16 version, and Cursor removal hold (e6e84c4/c0d5092/411bc29)", () => {
		for (const tsx of walkFiles(path.join(ROOT, "app", "[locale]"), ".tsx")) {
			const content = fs.readFileSync(tsx, "utf8");
			if (content.includes("params:") || content.includes("params,")) {
				assert.match(
					content,
					/params:\s*Promise<\{/,
					`Expected Next 16 async Promise params in ${path.relative(ROOT, tsx)}`,
				);
			}
		}

		const rootNotFound = fs.readFileSync(
			path.join(ROOT, "app", "not-found.tsx"),
			"utf8",
		);
		const localeLayout = fs.readFileSync(
			path.join(ROOT, "app", "[locale]", "layout.tsx"),
			"utf8",
		);
		for (const fontName of [
			"Plus_Jakarta_Sans",
			"Instrument_Serif",
			"IBM_Plex_Mono",
		]) {
			assert.ok(rootNotFound.includes(fontName), `Missing ${fontName} in app/not-found.tsx`);
			assert.ok(localeLayout.includes(fontName), `Missing ${fontName} in app/[locale]/layout.tsx`);
		}

		const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
		assert.ok(String(pkg.dependencies.next).startsWith("16."));
		assert.equal(fs.existsSync(path.join(ROOT, ".cursor")), false);
	});

	it("public GitHub flagship repos carry valid repo links and accurate CaseStudy copy", () => {
		const expectedPublicRepos: Record<string, string> = {
			vaultdesk: "https://github.com/ilian21012005-bit/vaultdesk",
			snapvault: "https://github.com/ilian21012005-bit/snapvault",
			"career-copilot-fr":
				"https://github.com/ilian21012005-bit/career-copilot-fr",
			karu: "https://github.com/ilian21012005-bit/karu",
			"taskbar-clear": "https://github.com/ilian21012005-bit/taskbar-clear",
			"zero-strike": "https://github.com/ilian21012005-bit/ZeroStrike",
		};
		for (const [slug, url] of Object.entries(expectedPublicRepos)) {
			const project = requireProject(slug);
			assert.equal(
				project.links?.repo,
				url,
				`Expected public GitHub link for ${slug}`,
			);
		}

		const caseStudySrc = fs.readFileSync(
			path.join(ROOT, "components", "CaseStudy.tsx"),
			"utf8",
		);
		assert.equal(
			/dépôt reste privé|repository remains private|dépôt privé|private repository/i.test(
				caseStudySrc,
			),
			false,
			"CaseStudy.tsx must not describe public VaultDesk/SnapVault repos as private",
		);
		assert.equal(
			/\bDOCX\b/.test(caseStudySrc),
			false,
			"CaseStudy.tsx must reflect Typst PDF instead of legacy DOCX for career-copilot-fr",
		);
	});

	it("OG/Twitter root routes stay static-compatible and showcase links carry accessible labels", () => {
		for (const file of ["app/opengraph-image.tsx", "app/twitter-image.tsx"]) {
			const src = fs.readFileSync(path.join(ROOT, file), "utf8");
			assert.equal(
				src.includes('runtime = "edge"'),
				false,
				`${file} should not force edge runtime (disables static generation in Next 16)`,
			);
		}

		const projetsPageSrc = fs.readFileSync(
			path.join(ROOT, "app", "[locale]", "projets", "page.tsx"),
			"utf8",
		);
		assert.match(
			projetsPageSrc,
			/className="bento-arrow"[\s\S]*?aria-label=/,
			"Showcase Dossier/Fiche links on /projets must carry contextual aria-label (WCAG 2.4.4)",
		);
	});

	it("source files contain zero Windows user paths, zero plaintext FR mobile numbers, and zero private GitHub repo links", () => {
		const PRIVATE_REPOS = [
			"guess-the-like",
			"gym-qr",
			"server-bots",
			"demo-ik",
			"sites-commerces",
			"job-etudiant",
			"IUT",
			"agy-setup",
			"gns3-datatricks-site-to-site",
		];
		const windowsPathRe = /[A-Za-z]:\\Users\\/i;
		const frMobileRe = /(?<![\d.])(?:\+33[\s.-]?[67]|0[67])(?:[\s.-]?\d{2}){4}(?!\d)/;
		const privateRepoRe = new RegExp(
			`github\\.com/ilian21012005-bit/(?:${PRIVATE_REPOS.join("|")})(?:[/?#"'\\s)\\]]|$)`,
			"i",
		);

		const textExts = [".ts", ".tsx", ".mjs", ".js", ".json", ".css", ".md", ".txt"];
		const scanDirs = ["app", "components", "lib", "messages", "scripts"];
		const filesToScan: string[] = [];
		for (const dir of scanDirs) {
			const fullDir = path.join(ROOT, dir);
			if (!fs.existsSync(fullDir)) continue;
			for (const ext of textExts) {
				filesToScan.push(...walkFiles(fullDir, ext));
			}
		}
		for (const rootFile of ["README.md", "AGENTS.md", "next.config.js"]) {
			const full = path.join(ROOT, rootFile);
			if (fs.existsSync(full)) filesToScan.push(full);
		}

		for (const file of filesToScan) {
			const rel = path.relative(ROOT, file);
			const content = fs.readFileSync(file, "utf8");
			assert.equal(
				windowsPathRe.test(content),
				false,
				`Windows user path found in ${rel}`,
			);
			assert.equal(
				frMobileRe.test(content),
				false,
				`Plaintext French mobile number found in ${rel}`,
			);
			assert.equal(
				privateRepoRe.test(content),
				false,
				`Private GitHub repository link found in ${rel}`,
			);
		}

		for (const project of PROJECTS) {
			if (project.links?.repo) {
				assert.equal(
					privateRepoRe.test(project.links.repo),
					false,
					`Private repo link on ${project.slug}: ${project.links.repo}`,
				);
				assert.equal(
					/git\.iut-orsay\.fr/i.test(project.links.repo),
					false,
					`Auth-walled git.iut-orsay.fr link on ${project.slug}: ${project.links.repo}`,
				);
			}
		}

		const guessTheLike = requireProject("guess-the-like");
		assert.equal(guessTheLike.links?.repo, undefined);
		assert.match(guessTheLike.description.fr, /archivé/i);
		assert.match(guessTheLike.description.fr, /privé/i);
		assert.match(guessTheLike.description.en, /archived/i);
		assert.match(guessTheLike.description.en, /private/i);
	});

	it("all local media referenced in PROJECTS and ADDITIONAL_PROJECTS exist under public/ and weigh < 400 KiB", () => {
		const MAX_BYTES = 400 * 1024;
		const seen = new Set<string>();
		const allProjects = [...PROJECTS, ...ADDITIONAL_PROJECTS];
		for (const project of allProjects) {
			for (const item of project.media ?? []) {
				if (seen.has(item.src)) continue;
				seen.add(item.src);
				assert.ok(
					item.src.startsWith("/"),
					`Expected local public path for ${project.slug}: ${item.src}`,
				);
				const assetPath = path.join(ROOT, "public", item.src.replace(/^\//, ""));
				assert.ok(
					fs.existsSync(assetPath),
					`Missing media asset for ${project.slug}: ${item.src}`,
				);
				const size = fs.statSync(assetPath).size;
				assert.ok(
					size > 0 && size < MAX_BYTES,
					`Media asset ${item.src} (${project.slug}) size ${size} bytes must be > 0 and < ${MAX_BYTES} bytes (400 KiB)`,
				);
			}
		}
		assert.ok(seen.size > 0, "Expected at least one referenced local media asset");
	});
});
