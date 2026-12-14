"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
	filterArchiveProjects,
	type ArchiveCategoryOption,
	type ArchiveProject,
} from "@/lib/archive-filter";
import { Link } from "@/lib/navigation";
import type { Category } from "@/lib/project-presentation";

export type { ArchiveProject, ArchiveCategoryOption };

export function ProjectArchive({
	projects,
	categories,
	locale,
	showcase,
}: {
	projects: ArchiveProject[];
	categories: ArchiveCategoryOption[];
	locale: string;
	showcase?: ReactNode;
}) {
	const [category, setCategory] = useState<Category | "all">("all");
	const [query, setQuery] = useState("");
	const searchRef = useRef<HTMLInputElement>(null);
	const en = locale === "en";

	useEffect(() => {
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
				return;
			}
			const target = event.target as HTMLElement | null;
			if (
				target &&
				(target.tagName === "INPUT" ||
					target.tagName === "TEXTAREA" ||
					target.tagName === "SELECT" ||
					target.isContentEditable)
			) {
				return;
			}
			event.preventDefault();
			searchRef.current?.focus();
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, []);

	const showShowcase = category === "all" && query.trim() === "";

	const filtered = useMemo(
		() => filterArchiveProjects(projects, category, query),
		[projects, category, query],
	);

	const resetFilters = () => {
		setCategory("all");
		setQuery("");
		searchRef.current?.focus();
	};

	return (
		<div className="page-width">
			{showShowcase && showcase}

			<div className="project-toolbar">
				<label htmlFor="project-archive-search" className="search-wrap">
					<span className="sr-only">
						{en ? "Search projects" : "Rechercher un projet"}
					</span>
					<Search size={15} className="search-icon" aria-hidden="true" />
					<input
						id="project-archive-search"
						name="q"
						ref={searchRef}
						type="text"
						inputMode="search"
						className="project-search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === "Escape") {
								if (query) {
									e.preventDefault();
									setQuery("");
								} else {
									e.currentTarget.blur();
								}
							}
						}}
						placeholder={
							en ? "A project, a technology…" : "Un projet, une technologie…"
						}
					/>
					{query ? (
						<button
							type="button"
							className="search-clear"
							onClick={() => {
								setQuery("");
								searchRef.current?.focus();
							}}
							aria-label={en ? "Clear search" : "Effacer la recherche"}
						>
							<X size={14} aria-hidden="true" />
						</button>
					) : (
						<kbd className="search-kbd" aria-hidden="true">
							/
						</kbd>
					)}
				</label>
				<div
					className="filter-row"
					role="group"
					aria-label={en ? "Project category" : "Catégorie de projet"}
				>
					<button
						type="button"
						className="filter-button"
						aria-pressed={category === "all"}
						onClick={() => setCategory("all")}
					>
						<span>{en ? "All" : "Tout"}</span>
						<span className="filter-count">{projects.length}</span>
					</button>
					{categories.map((option) => (
						<button
							type="button"
							key={option.key}
							className="filter-button"
							aria-pressed={category === option.key}
							onClick={() => setCategory(option.key)}
						>
							<span>{option.label}</span>
							<span className="filter-count">{option.count}</span>
						</button>
					))}
				</div>
			</div>

			<p className="results-summary" role="status" aria-live="polite">
				<span className="font-mono tabular-nums">{filtered.length}</span>{" "}
				{en
					? filtered.length === 1
						? "project"
						: "projects"
					: filtered.length === 1
						? "projet"
						: "projets"}
			</p>

			<div>
				{filtered.map((project, index) => (
					<article key={project.slug} className="project-row">
						<span className="row-number" aria-hidden="true">
							{String(index + 1).padStart(2, "0")}
						</span>
						<div>
							<div className="row-context">
								<span>{project.contextLabel}</span>
								{project.status === "in-progress" && (
									<span className="row-status">
										{" / "}
										{en ? "In development" : "En cours"}
									</span>
								)}
							</div>
							<h2 className="m-0">
								<Link href={`/projets/${project.slug}`} className="row-title">
									{project.title}
								</Link>
							</h2>
							<p className="row-description">{project.description}</p>
							<p className="row-stack">{project.techStack.join(" · ")}</p>
						</div>
						<ArrowUpRight className="row-arrow" size={18} aria-hidden="true" />
					</article>
				))}
			</div>

			{!filtered.length && (
				<div className="empty-results">
					<p>
						{en
							? "No projects match these filters."
							: "Aucun projet ne correspond à ces filtres."}
					</p>
					<button
						type="button"
						className="button-secondary"
						onClick={resetFilters}
					>
						{en ? "Clear filters" : "Réinitialiser les filtres"}
					</button>
				</div>
			)}

			<div className="archive-bottom">
				<Link href="/contact" className="text-link">
					{en ? "Discuss a project" : "Échanger sur un projet"}
					<ArrowUpRight size={15} aria-hidden="true" />
				</Link>
			</div>
		</div>
	);
}
