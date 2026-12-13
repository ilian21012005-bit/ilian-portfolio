import fs from "node:fs";
import path from "node:path";

const CSS_PATH = path.join(process.cwd(), "app", "globals.css");

export function extractRootTokens(cssText) {
	const rootMatch = cssText.match(/:root\s*\{([\s\S]*?)\}/);
	if (!rootMatch) {
		throw new Error("Bloc :root introuvable dans app/globals.css");
	}
	const tokens = new Map();
	for (const match of rootMatch[1].matchAll(
		/(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g,
	)) {
		tokens.set(match[1], match[2].toLowerCase());
	}
	return tokens;
}

const REQUIRED_TOKENS = {
	bg: "--background",
	surface: "--background-elevated",
	card: "--surface-card",
	fg: "--foreground",
	muted: "--muted",
	accent: "--accent",
	border: "--control-border",
	inkBg: "--ink-bg",
	inkSurface: "--ink-surface",
	inkFg: "--ink-fg",
	inkMuted: "--ink-muted",
	inkAccent: "--ink-accent",
};

export function loadPaletteFromCss(cssPath = CSS_PATH) {
	const tokens = extractRootTokens(fs.readFileSync(cssPath, "utf8"));
	const palette = {};
	for (const [key, cssVar] of Object.entries(REQUIRED_TOKENS)) {
		const value = tokens.get(cssVar);
		if (!value) {
			throw new Error(`Jeton CSS manquant dans :root : ${cssVar}`);
		}
		palette[key] = value;
	}
	return palette;
}

export const relativeLuminance = (hex) => {
	const c = hex
		.slice(1)
		.match(/../g)
		.map((x) => parseInt(x, 16) / 255)
		.map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
	return c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722;
};

export const contrastRatio = (a, b) => {
	const x = relativeLuminance(a);
	const y = relativeLuminance(b);
	return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

export function evaluateContrastPairs(p) {
	const tests = [
		["texte/fond", p.fg, p.bg, 4.5],
		["secondaire/fond", p.muted, p.bg, 4.5],
		["secondaire/surface", p.muted, p.surface, 4.5],
		["secondaire/carte", p.muted, p.card, 4.5],
		["accent/fond", p.accent, p.bg, 4.5],
		["accent/surface", p.accent, p.surface, 4.5],
		["bouton encre", p.bg, p.fg, 4.5],
		["bouton vermillon", p.bg, p.accent, 4.5],
		["bordure champ", p.border, p.bg, 3],
		["bordure sur surface", p.border, p.surface, 3],
		["carbone texte/fond", p.inkFg, p.inkBg, 4.5],
		["carbone secondaire/surface", p.inkMuted, p.inkSurface, 4.5],
		["carbone accent/surface", p.inkAccent, p.inkSurface, 4.5],
	];
	return tests.map(([label, a, b, min]) => {
		const ratio = contrastRatio(a, b);
		return { label, a, b, min, ratio, pass: ratio >= min };
	});
}

const isCli =
	typeof process !== "undefined" &&
	process.argv[1] &&
	path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));

if (isCli) {
	const p = loadPaletteFromCss();
	for (const result of evaluateContrastPairs(p)) {
		console.log(
			`editorialSwissTech: ${result.label} ${result.ratio.toFixed(2)}:1 ${result.pass ? "OK" : "ECHEC"}`,
		);
		if (!result.pass) process.exitCode = 1;
	}
}
