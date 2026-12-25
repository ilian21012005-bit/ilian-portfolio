import type { Metadata } from "next";
import {
	IBM_Plex_Mono,
	Instrument_Serif,
	Plus_Jakarta_Sans,
} from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import "../globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { CONTACT } from "@/lib/contact";
import { SITE_URL } from "@/lib/site";

const sans = Plus_Jakarta_Sans({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-sans",
	display: "swap",
});

const serif = Instrument_Serif({
	subsets: ["latin"],
	weight: "400",
	style: ["normal", "italic"],
	variable: "--font-serif",
	display: "swap",
});

const mono = IBM_Plex_Mono({
	subsets: ["latin"],
	weight: ["400", "500"],
	variable: "--font-mono",
	display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
	return [{ locale: "fr" }, { locale: "en" }];
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const en = locale === "en";
	const title = en
		? "Ilian El Bouazzaoui Prieur — SOC, Systems & Network Intern"
		: "Ilian El Bouazzaoui Prieur — Stage SOC, Systèmes & Réseaux";
	const description = en
		? "Paris-Saclay CS student, former Data-Tricks infra & security intern. GNS3/IPsec, MITRE ATT&CK, Suricata & Grafana projects. Seeking Jan–May 2027 internship."
		: "BUT 3 Informatique (Paris-Saclay), ex-stagiaire infra/sécu chez Data-Tricks. Projets GNS3/IPsec, MITRE ATT&CK, Suricata, Grafana. Stage jan.–mai 2027.";

	return {
		metadataBase: new URL(SITE_URL),
		applicationName: "Ilian — Portfolio",
		title: {
			default: title,
			template: "%s | Ilian",
		},
		description,
		authors: [{ name: CONTACT.name }],
		creator: CONTACT.name,
		openGraph: {
			type: "website",
			siteName: "Ilian — Portfolio",
			title,
			description,
			url: `${SITE_URL}/${locale}`,
			locale: en ? "en_GB" : "fr_FR",
			images: [
				{
					url: `/${locale}/opengraph-image`,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [`/${locale}/twitter-image`],
		},
		robots: { index: true, follow: true },
	};
}

export default async function RootLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!["fr", "en"].includes(locale)) notFound();
	setRequestLocale(locale);
	const messages = await getMessages();
	const en = locale === "en";
	const person = {
		"@context": "https://schema.org",
		"@type": "Person",
		"@id": `${SITE_URL}/#person`,
		name: CONTACT.name,
		url: `${SITE_URL}/${locale}`,
		jobTitle: en
			? "Third-year Computer Science student — SOC, Systems & Network Intern candidate"
			: "Étudiant BUT 3 Informatique — Candidat stage SOC, Systèmes & Réseaux",
		description: en
			? "Third-year Computer Science student at Université Paris-Saclay (IUT d’Orsay) and former infrastructure & security intern at Data-Tricks (fintech). Seeking a 4-month internship (18 Jan – 14 May 2027) in Île-de-France."
			: "Étudiant en BUT 3 Informatique à l’Université Paris-Saclay (IUT d’Orsay) et ex-stagiaire infrastructure & sécurité chez Data-Tricks (fintech). À la recherche d’un stage de 4 mois (18 jan. – 14 mai 2027) en Île-de-France.",
		homeLocation: {
			"@type": "Place",
			name: "Île-de-France, France",
		},
		knowsLanguage: ["fr", "en"],
		sameAs: [CONTACT.githubUrl, CONTACT.linkedinUrl],
		affiliation: {
			"@type": "CollegeOrUniversity",
			name: "Université Paris-Saclay — IUT d’Orsay",
		},
		knowsAbout: [
			"VLAN",
			"IPsec IKEv2",
			"GNS3",
			"MikroTik RouterOS",
			"Active Directory",
			"Wireshark",
			"MITRE ATT&CK",
			"Suricata",
			"Prometheus",
			"Grafana",
			"Nagios",
			"GLPI",
			"Linux",
			"systemd",
			"Tailscale",
			"Windows Server",
			"AES-256-GCM",
			"Argon2id",
			"Python",
			"FastAPI",
			"SQLite",
			"C#",
			"C++",
			"Docker",
			"Kubernetes",
		],
	};

	return (
		<html lang={locale}>
			<body
				className={`${sans.variable} ${serif.variable} ${mono.variable} antialiased`}
			>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify(person).replace(/</g, "\\u003c"),
					}}
				/>
				<NextIntlClientProvider messages={{ Contact: messages.Contact }}>
					<a href="#main-content" className="skip-link">
						{locale === "en"
							? "Skip to main content"
							: "Aller au contenu principal"}
					</a>
					<Navbar />
					{children}
					<Footer locale={locale} />
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
