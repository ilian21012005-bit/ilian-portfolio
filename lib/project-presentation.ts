import type { Localized } from "./projects";
export type Category =
	| "infrastructure"
	| "security"
	| "software"
	| "automation"
	| "games";
export type ProjectPresentation = {
	category: Category;
	context: Localized;
	outcome: Localized;
};
export const CATEGORIES: Record<Category, Localized> = {
	automation: { fr: "Bots & automatisation", en: "Bots & automation" },
	infrastructure: { fr: "Systèmes & réseaux", en: "Systems & networks" },
	security: { fr: "Cybersécurité", en: "Cybersecurity" },
	software: { fr: "Applications & outils", en: "Apps & tools" },
	games: { fr: "Jeux & temps réel", en: "Games & realtime" },
};
export const PRESENTATION: Record<string, ProjectPresentation> = {
	"copy-glitch": {
		category: "games",
		context: {
			fr: "Projet personnel · Prototype",
			en: "Personal project · Prototype",
		},
		outcome: {
			fr: "Un laboratoire Roblox, des règles isolées et une validation progressive.",
			en: "A Roblox laboratory with isolated rules and progressive validation.",
		},
	},
	vaultdesk: {
		category: "security",
		context: {
			fr: "Projet personnel · Open source (MIT)",
			en: "Personal project · Open source (MIT)",
		},
		outcome: {
			fr: "Coffre local chiffré sans cloud ni démon : AES-256-GCM, Argon2id, sous-clés HKDF-SHA256, SQLite FTS5 en RAM et parsing PDF isolé sous Bubblewrap.",
			en: "Local encrypted vault with no cloud or daemon: AES-256-GCM, Argon2id, HKDF-SHA256 subkeys, RAM-only SQLite FTS5 and Bubblewrap-sandboxed PDF parsing.",
		},
	},
	snapvault: {
		category: "infrastructure",
		context: {
			fr: "Projet personnel · Open source (MIT)",
			en: "Personal project · Open source (MIT)",
		},
		outcome: {
			fr: "Moteur de sauvegarde dédupliqué (Gear CDC, SHA-256, écritures atomiques, contrôle anti-bitrot) écrit uniquement avec la bibliothèque standard Python 3.12+.",
			en: "Deduplicated backup engine (Gear CDC, SHA-256, atomic writes, anti-bitrot scrub) built solely on the Python 3.12+ standard library.",
		},
	},
	"career-copilot-fr": {
		category: "automation",
		context: {
			fr: "Projet personnel · Open source (AGPL-3.0)",
			en: "Personal project · Open source (AGPL-3.0)",
		},
		outcome: {
			fr: "Trouver, classer et suivre ses candidatures de stage ou d’alternance en local, sans envoyer ses données à un tiers.",
			en: "Find, rank and track internship or apprenticeship applications locally, without sending personal data to third parties.",
		},
	},
	"sites-commerces": {
		category: "automation",
		context: { fr: "Projet personnel · I&K", en: "Personal project · I&K" },
		outcome: {
			fr: "Suivre la prospection de commerces locaux et présenter 8 exemples de sites vitrines rapides en ligne.",
			en: "Track local business prospecting and showcase 8 fast, accessible sample websites online.",
		},
	},
	"serveur-bots-fedora": {
		category: "infrastructure",
		context: {
			fr: "Infrastructure personnelle · Linux / Fedora",
			en: "Personal infrastructure · Linux / Fedora",
		},
		outcome: {
			fr: "Faire tourner, surveiller et sauvegarder des scripts automatisés sur un mini-serveur Linux accessible à distance sans port public.",
			en: "Run, monitor and back up automated scripts on a personal Linux server reachable remotely without opening public ports.",
		},
	},
	"lab-gns3-data-tricks": {
		category: "infrastructure",
		context: {
			fr: "Stage infrastructure & sécurité · Data-Tricks · 2026",
			en: "Infrastructure & security internship · Data-Tricks · 2026",
		},
		outcome: {
			fr: "Relier trois sites d’entreprise dans un réseau simulé tout en isolant les services sensibles (RH, administration).",
			en: "Connect three company sites in a simulated network while keeping sensitive departments (HR, admin) isolated.",
		},
	},
	"analyse-attaques-mitre": {
		category: "security",
		context: {
			fr: "UE Cybersécurité (R5B09) · BUT 3",
			en: "Cybersecurity coursework (R5B09) · Year 3",
		},
		outcome: {
			fr: "Analyse de captures PCAP sous Wireshark (scan ARP T1046, force brute FTP, backdoor vsFTPd), mapping MITRE ATT&CK et rédaction de règles Suricata.",
			en: "PCAP investigation in Wireshark (ARP sweep T1046, FTP brute force, vsFTPd backdoor), MITRE ATT&CK mapping and Suricata detection rules.",
		},
	},
	"lab-active-directory": {
		category: "infrastructure",
		context: {
			fr: "UE Services complexes (R5B06) · BUT 3",
			en: "Complex services lab (R5B06) · Year 3",
		},
		outcome: {
			fr: "Mettre en place un annuaire d’entreprise Windows pour gérer les comptes utilisateurs, les postes et les règles de sécurité.",
			en: "Set up a Windows enterprise directory to manage user accounts, workstations and security policies.",
		},
	},
	"continuite-supervision": {
		category: "infrastructure",
		context: {
			fr: "UE Continuité & supervision (R5B08) · BUT 3",
			en: "Continuity & monitoring lab (R5B08) · Year 3",
		},
		outcome: {
			fr: "Définition RTO/RPO et pile Prometheus / Grafana / Nagios avec alertes PromQL calibrées pour détecter une exfiltration avant chiffrement.",
			en: "RTO/RPO planning and Prometheus / Grafana / Nagios stack with PromQL alerts tuned to catch data exfiltration before encryption.",
		},
	},
	"lab-kubernetes-minikube": {
		category: "infrastructure",
		context: {
			fr: "UE Virtualisation avancée (R5A09) · BUT 3",
			en: "Advanced virtualization lab (R5A09) · Year 3",
		},
		outcome: {
			fr: "Déployer un service web en conteneurs et ajuster automatiquement le nombre d’instances selon la charge.",
			en: "Deploy a containerized web service and scale the number of running instances.",
		},
	},
	karu: {
		category: "software",
		context: {
			fr: "Projet personnel · Windows · Open source (MIT)",
			en: "Personal project · Windows · Open source (MIT)",
		},
		outcome: {
			fr: "Enregistrer les dernières minutes de jeu avec un raccourci.",
			en: "Save the last minutes of gameplay with a hotkey.",
		},
	},
	"taskbar-clear": {
		category: "software",
		context: {
			fr: "Projet personnel · Open source (MIT)",
			en: "Personal project · Open source (MIT)",
		},
		outcome: {
			fr: "Une barre des tâches transparente, sans processus résident.",
			en: "A transparent taskbar with no resident process.",
		},
	},
	"dreamshift-bureau": {
		category: "games",
		context: {
			fr: "Projet personnel · En développement",
			en: "Personal project · In development",
		},
		outcome: {
			fr: "Horreur coopérative sur Roblox, avec validation côté serveur.",
			en: "Cooperative Roblox horror with server-side validation.",
		},
	},
	"zero-strike": {
		category: "games",
		context: {
			fr: "Projet personnel · LAN · Open source (MIT)",
			en: "Personal project · LAN · Open source (MIT)",
		},
		outcome: {
			fr: "Le grand écran devient le terrain. Les téléphones, les manettes.",
			en: "The big screen is the arena. Phones are controllers.",
		},
	},
	"guess-the-like": {
		category: "games",
		context: {
			fr: "Projet personnel · Web (dépôt archivé, privé)",
			en: "Personal project · Web (archived private repo)",
		},
		outcome: {
			fr: "Un jeu de groupe synchronisé par WebSocket.",
			en: "A group game synchronized over WebSocket.",
		},
	},
	"enfer-au-paradis-sae-s5": {
		category: "games",
		context: { fr: "Projet d’équipe · SAE S5", en: "Team project · Year 3" },
		outcome: {
			fr: "Une aventure coopérative à deux joueurs (ou en solo hors ligne) à travers quatre mondes d’énigmes.",
			en: "A two-player co-op (or offline solo) puzzle adventure across four worlds.",
		},
	},
	"reseau-securise-entreprise": {
		category: "infrastructure",
		context: {
			fr: "Projet académique en équipe · BUT",
			en: "Academic team project · Coursework",
		},
		outcome: {
			fr: "Construire et vérifier une maquette complète de réseau d’entreprise avec outils d’analyse réseau.",
			en: "Build and test a simulated enterprise network with traffic inspection and C tooling.",
		},
	},
	"plateforme-universitaire-sae-s3": {
		category: "software",
		context: { fr: "Projet d’équipe · SAE S3", en: "Team project · Year 2" },
		outcome: {
			fr: "Une API pour relier application web et client Java.",
			en: "An API connecting the web app and Java client.",
		},
	},
	"application-medias-sae-s2": {
		category: "software",
		context: { fr: "Projet d’équipe · SAE S2", en: "Team project · Year 1" },
		outcome: {
			fr: "Gérer sa collection de films et de séries en Java.",
			en: "Managing a film and TV collection in Java.",
		},
	},
};
export function presentationFor(slug: string): ProjectPresentation {
	return (
		PRESENTATION[slug] || {
			category: "software",
			context: { fr: "Projet personnel", en: "Personal project" },
			outcome: {
				fr: "Conception et développement.",
				en: "Design and development.",
			},
		}
	);
}
