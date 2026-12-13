import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function findExistingFile(basePath) {
	const candidates = [
		basePath,
		`${basePath}.ts`,
		`${basePath}.tsx`,
		`${basePath}.mts`,
		`${basePath}.mjs`,
		`${basePath}.js`,
		path.join(basePath, "index.ts"),
		path.join(basePath, "index.tsx"),
	];
	for (const candidate of candidates) {
		if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
			return candidate;
		}
	}
	return null;
}

export async function resolve(specifier, context, nextResolve) {
	if (specifier.startsWith("@/")) {
		const target = findExistingFile(path.join(ROOT, specifier.slice(2)));
		if (target) {
			return { shortCircuit: true, url: pathToFileURL(target).href };
		}
	}
	if (
		(specifier.startsWith("./") || specifier.startsWith("../")) &&
		context.parentURL?.startsWith("file:")
	) {
		const parentDir = path.dirname(fileURLToPath(context.parentURL));
		const target = findExistingFile(path.resolve(parentDir, specifier));
		if (target) {
			return { shortCircuit: true, url: pathToFileURL(target).href };
		}
	}
	return nextResolve(specifier, context);
}
