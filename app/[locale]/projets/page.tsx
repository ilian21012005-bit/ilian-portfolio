import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/PageHeader";
import { PageLayout } from "@/components/PageLayout";
import { ProjectArchive } from "@/components/ProjectArchive";
import { ProjectDiagram, hasProjectDiagram } from "@/components/ProjectDiagram";
import {
	countByCategory,
	type ArchiveCategoryOption,
	type ArchiveProject,
} from "@/lib/archive-filter";
import { Link } from "@/lib/navigation";
import {
	CATEGORIES,
	presentationFor,
	type Category,
} from "@/lib/project-presentation";
import { PROJECTS, loc, resolveProject } from "@/lib/projects";
import { pageMetadata } from "@/lib/site";

const SHOWCASE_SLUGS = [
	"vaultdesk",
	"snapvault",
	"karu",
	"career-copilot-fr",
];

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const en = locale === "en";
	return pageMetadata(
		locale,
		"/projets",
		en ? "Projects" : "Projets",
		en
			? "Professional experience, coursework and personal projects in systems, networks, security and software."
			: "Expérience en entreprise, travaux d’études et projets personnels en systèmes, réseaux, sécurité et développement.",
	);
}

export default async function ProjetsPage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);
	const en = locale === "en";
	const priority = [
		"lab-gns3-data-tricks",
		"vaultdesk",
		"snapvault",
		"analyse-attaques-mitre",
		"continuite-supervision",
		"lab-active-directory",
		"serveur-bots-fedora",
		"career-copilot-fr",
		"karu",
	];
	const ordered = [...PROJECTS].sort((a, b) => {
		const rank = (slug: string) => {
			const i = priority.indexOf(slug);
			return i < 0 ? priority.length : i;
		};
		return rank(a.slug) - rank(b.slug);
	});

	const resolvedOrdered = ordered.map((project) =>
		resolveProject(project, locale),
	);
	const mediaBySlug = new Map(
		resolvedOrdered.map((resolved) => [resolved.slug, resolved.media]),
	);

	const archiveProjects: ArchiveProject[] = resolvedOrdered.map((resolved) => {
		const info = presentationFor(resolved.slug);
		return {
			slug: resolved.slug,
			title: resolved.title,
			description: resolved.description,
			techStack: resolved.techStack,
			status: resolved.status,
			category: info.category,
			categoryLabel: loc(CATEGORIES[info.category], locale),
			contextLabel: loc(info.context, locale),
		};
	});

	const categoryKeys = Object.keys(CATEGORIES) as Category[];
	const counts = countByCategory(archiveProjects, categoryKeys);
	const categoryOptions: ArchiveCategoryOption[] = categoryKeys.map((key) => ({
		key,
		label: loc(CATEGORIES[key], locale),
		count: counts[key],
	}));

	const showcaseProjects = SHOWCASE_SLUGS.map((slug) =>
		archiveProjects.find((project) => project.slug === slug),
	).filter((project): project is ArchiveProject => Boolean(project));

	const showcase =
		showcaseProjects.length > 0 ? (
			<section
				className="bento-showcase"
				aria-label={en ? "Featured selection" : "Sélection phare"}
			>
				<div className="showcase-header">
					<div>
						<p className="section-label">
							{en ? "Featured · Highlights" : "Vitrine · Sélection phare"}
						</p>
						<h2>{en ? "Four flagship dossiers" : "Quatre dossiers clés"}</h2>
					</div>
				</div>
				<div className="bento-work-grid">
					{showcaseProjects.map((project, index) => {
						const info = presentationFor(project.slug);
						const media = mediaBySlug.get(project.slug)?.[0];
						const isDiagram = hasProjectDiagram(project.slug);
						return (
							<article key={project.slug} className="bento-card">
								{(media || isDiagram) && (
									<Link
										href={`/projets/${project.slug}`}
										className="bento-visual"
										tabIndex={-1}
										aria-hidden="true"
									>
										{media ? (
											<>
												<Image
													src={media.src}
													alt=""
													width={media.width}
													height={media.height}
													sizes="(max-width: 768px) 100vw, 45vw"
												/>
												<span className="bento-badge">
													{en ? "Screenshot" : "Capture"}
												</span>
											</>
										) : (
											<>
												<ProjectDiagram
													slug={project.slug}
													locale={locale}
													compact
												/>
												<span className="bento-badge">
													{en ? "Diagram" : "Schéma"}
												</span>
											</>
										)}
									</Link>
								)}
								<div className="bento-body">
									<div className="bento-meta">
										<p className="case-context">{project.contextLabel}</p>
										<span className="bento-num" aria-hidden="true">
											{String(index + 1).padStart(2, "0")}
										</span>
									</div>
									<h3>
										<Link href={`/projets/${project.slug}`}>
											{project.title}
										</Link>
									</h3>
									<p className="bento-outcome">{loc(info.outcome, locale)}</p>
									<div className="bento-footer">
										<p className="bento-stack">
											{project.techStack.slice(0, 3).join(" · ")}
										</p>
										<Link
											href={`/projets/${project.slug}`}
											className="bento-arrow"
											aria-label={`${project.title} — ${en ? "View dossier" : "Voir la fiche"}`}
										>
											{en ? "Dossier" : "Fiche"}
											<ArrowUpRight size={13} aria-hidden="true" />
										</Link>
									</div>
								</div>
							</article>
						);
					})}
				</div>
			</section>
		) : null;

	return (
		<PageLayout>
			<PageHeader
				locale={locale}
				kicker={
					en
						? `Archive · ${PROJECTS.length} dossiers`
						: `Archive · ${PROJECTS.length} réalisations`
				}
				title={en ? "Projects" : "Projets"}
				subtitle={
					en
						? "Professional experience, coursework and personal projects. Each case explains the context, my contribution and the technical decisions."
						: "Expérience en entreprise, travaux d’études et projets personnels. Pour chaque réalisation : le contexte, ma contribution et les choix techniques."
				}
			/>
			<ProjectArchive
				locale={locale}
				projects={archiveProjects}
				categories={categoryOptions}
				showcase={showcase}
			/>
		</PageLayout>
	);
}
