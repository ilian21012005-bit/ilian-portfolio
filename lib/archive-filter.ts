import type { Category } from "./project-presentation";

export type ArchiveProject = {
	slug: string;
	title: string;
	description: string;
	techStack: string[];
	status?: "in-progress" | "done";
	category: Category;
	categoryLabel: string;
	contextLabel: string;
};

export type ArchiveCategoryOption = {
	key: Category;
	label: string;
	count: number;
};

export function normalizeSearchText(value: string): string {
	return value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.toLowerCase();
}

export function filterArchiveProjects(
	projects: readonly ArchiveProject[],
	category: Category | "all",
	query: string,
): ArchiveProject[] {
	const normalizedQuery = normalizeSearchText(query.trim());
	return projects.filter((project) => {
		if (category !== "all" && project.category !== category) {
			return false;
		}
		if (!normalizedQuery) {
			return true;
		}
		const haystack = normalizeSearchText(
			[
				project.title,
				project.description,
				...project.techStack,
				project.categoryLabel,
			].join(" "),
		);
		return haystack.includes(normalizedQuery);
	});
}

export function countByCategory(
	projects: readonly Pick<ArchiveProject, "category">[],
	categories: readonly Category[],
): Record<Category, number> {
	const counts = Object.fromEntries(
		categories.map((key) => [key, 0]),
	) as Record<Category, number>;
	for (const project of projects) {
		if (project.category in counts) {
			counts[project.category] += 1;
		}
	}
	return counts;
}
