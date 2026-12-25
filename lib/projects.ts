import { ADDITIONAL_PROJECTS } from "./additional-projects";

type ProjectLinks = {
	repo?: string;
	demo?: string;
};

export type Localized<T = string> = { fr: T; en: T };

export function loc<T>(value: Localized<T>, locale: string): T {
	return locale.startsWith("en") ? value.en : value.fr;
}

export type ProjectMedia = {
	src: string;
	alt: Localized;
	caption: Localized;
	width: number;
	height: number;
};

export type ResolvedProjectMedia = {
	src: string;
	alt: string;
	caption: string;
	width: number;
	height: number;
};

export type Project = {
	slug: string;
	title: Localized;
	description: Localized;
	techStack: string[];
	status?: "in-progress" | "done";
	links?: ProjectLinks;
	highlights?: Localized<string[]>;
	architectureBullets?: Localized<string[]>;
	roleBullets?: Localized<string[]>;
	learnedBullets?: Localized<string[]>;
	media?: ProjectMedia[];
};

export type ResolvedProject = {
	slug: string;
	title: string;
	description: string;
	techStack: string[];
	status?: "in-progress" | "done";
	links?: ProjectLinks;
	highlights?: string[];
	architectureBullets?: string[];
	roleBullets?: string[];
	learnedBullets?: string[];
	media?: ResolvedProjectMedia[];
};

export function resolveProject(
	project: Project,
	locale: string,
): ResolvedProject {
	return {
		slug: project.slug,
		title: loc(project.title, locale),
		description: loc(project.description, locale),
		techStack: project.techStack,
		status: project.status,
		links: project.links,
		highlights: project.highlights
			? loc(project.highlights, locale)
			: undefined,
		architectureBullets: project.architectureBullets
			? loc(project.architectureBullets, locale)
			: undefined,
		roleBullets: project.roleBullets
			? loc(project.roleBullets, locale)
			: undefined,
		learnedBullets: project.learnedBullets
			? loc(project.learnedBullets, locale)
			: undefined,
		media: project.media?.map((item) => ({
			src: item.src,
			alt: loc(item.alt, locale),
			caption: loc(item.caption, locale),
			width: item.width,
			height: item.height,
		})),
	};
}

export const PROJECTS: Project[] = [
	...ADDITIONAL_PROJECTS,
	{
		slug: "lab-gns3-data-tricks",
		title: {
			fr: "Lab GNS3 multi-sites (Data-Tricks)",
			en: "Multi-site GNS3 lab (Data-Tricks)",
		},
		description: {
			fr: "Stage infrastructure et sécurité en entreprise (fintech) : simulation d’un réseau reliant deux bureaux (France, Tunisie) et un serveur cloud. L’objectif était d’autoriser uniquement les échanges nécessaires, d’isoler les services sensibles (RH, administration) via des réseaux séparés (VLAN) et des tunnels chiffrés (VPN IPsec), puis de préparer l’inventaire matériel avec GLPI.",
			en: "Fintech infrastructure and security internship: simulation of a network connecting two offices (France, Tunisia) and a cloud server. The goal was to allow only necessary traffic, isolate sensitive departments (HR, admin) with separate networks (VLANs) and encrypted tunnels (IPsec VPN), and set up hardware inventory tracking with GLPI.",
		},
		techStack: [
			"GNS3",
			"MikroTik / RouterOS",
			"VLAN",
			"VPN IPsec",
			"Docker",
			"GLPI",
		],
		highlights: {
			fr: [
				"Topologie multi-sites : France, Tunisie et Cloud, simulée sous GNS3.",
				"Segmentation VLAN et isolation du VLAN Management et du RH (pratiques ANSSI).",
				"Tunnels VPN IPsec IKEv2 sur MikroTik CHR — 14 tests / 14 conformes.",
				"Lab GLPI sous Docker : procédure d’inventaire et d’agent.",
			],
			en: [
				"Multi-site topology: France, Tunisia and Cloud, simulated in GNS3.",
				"VLAN segmentation and isolation of the Management and HR VLANs (ANSSI practices).",
				"IPsec IKEv2 VPN tunnels on MikroTik CHR — 14 / 14 tests passed.",
				"GLPI lab on Docker: inventory and agent procedure.",
			],
		},
		architectureBullets: {
			fr: [
				"Sites interconnectés dans GNS3, pas un réseau plat unique.",
				"Filtrage par moindre privilège : chaque flux inter-VLAN et inter-sites est autorisé explicitement, sans chemin ouvert par défaut.",
				"Configurations RouterOS documentées et versionnées sous Git.",
			],
			en: [
				"Sites interconnected in GNS3, not one flat network.",
				"Least-privilege firewall rules: every inter-VLAN and inter-site flow is explicitly allowed, with no open path by default.",
				"RouterOS configurations documented and versioned in Git.",
			],
		},
		roleBullets: {
			fr: [
				"Conception et tests de la topologie, des VLAN et des tunnels.",
				"Documentation des configurations et des procédures (Draw.io, Git).",
				"Mise en place du lab GLPI et échanges en anglais.",
			],
			en: [
				"Design and tests of the topology, VLANs and tunnels.",
				"Documentation of configs and procedures (Draw.io, Git).",
				"GLPI lab setup and work in English.",
			],
		},
		learnedBullets: {
			fr: [
				"Un VPN qui « monte » ne suffit pas : il faut un plan de tests (les 14 contrôles).",
				"L’isolation RH / management se décide dans le plan d’adressage, pas après coup.",
			],
			en: [
				"A VPN that comes up is not enough: you need a test plan (the 14 checks).",
				"HR / management isolation is decided in the addressing plan, not afterwards.",
			],
		},
		media: [
			{
				src: "/project-images/lab-gns3.png",
				alt: {
					fr: "Capture GNS3 de la topologie réseau simulée reliant la France, la Tunisie et le cloud via Switch-WAN.",
					en: "GNS3 screenshot showing the simulated France, Tunisia and cloud network topology via Switch-WAN.",
				},
				caption: {
					fr: "Topologie multi-sites sous GNS3 (France, Tunisie, Cloud) · Juin 2026.",
					en: "Multi-site GNS3 topology (France, Tunisia, Cloud) · June 2026.",
				},
				width: 1320,
				height: 700,
			},
		],
	},
	{
		slug: "analyse-attaques-mitre",
		title: {
			fr: "Analyse d’attaques — MITRE, Wireshark, Suricata",
			en: "Attack analysis — MITRE, Wireshark, Suricata",
		},
		description: {
			fr: "Travaux pratiques de cybersécurité (BUT 3) : analyser des captures d’échanges réseau pour repérer des comportements suspects (scans, tentatives de mot de passe, prise de contrôle), classer chaque attaque selon le référentiel MITRE ATT&CK et rédiger des règles de détection Suricata ainsi que des mesures de protection.",
			en: "Cybersecurity coursework (Year 3): inspect captured network traffic to spot suspicious activity (scans, password brute force, remote control), classify each technique with MITRE ATT&CK, and write Suricata detection rules alongside hardening recommendations.",
		},
		techStack: ["Wireshark", "MITRE ATT&CK", "Suricata", "CTI", "pcap"],
		highlights: {
			fr: [
				"TP1 : mapping de techniques d’attaque avec ATT&CK Navigator.",
				"TP2 : lecture de captures — balayage ARP (T1046), force brute FTP, backdoor vsFTPd, bot IRC / flood ICMP.",
				"Distinction entre trafic légitime et anomalie par corrélation d’adresses, de ports et de contexte.",
				"TP3 : règles Suricata pour la détection d’intrusion.",
				"Indicateurs de compromission (hôte infecté, serveurs C2) et recommandations de durcissement (SFTP/FTPS, pare-feu, fail2ban).",
			],
			en: [
				"Lab 1: attack technique mapping with ATT&CK Navigator.",
				"Lab 2: packet reads — ARP sweep (T1046), FTP brute force, vsFTPd backdoor, IRC bot / ICMP flood.",
				"Distinguishing legitimate traffic from anomalies by correlating addresses, ports and context.",
				"Lab 3: Suricata rules for intrusion detection.",
				"IOCs (infected host, C2 servers) and hardening recommendations (SFTP/FTPS, firewall, fail2ban).",
			],
		},
		architectureBullets: {
			fr: [
				"Chaîne d’analyse : observation (pcap) → hypothèse → technique ATT&CK → action / durcissement.",
				"Couche détection : Suricata en complément de l’analyse manuelle Wireshark.",
			],
			en: [
				"Analysis chain: observe (pcap) → hypothesis → ATT&CK technique → action / hardening.",
				"Detection layer: Suricata alongside manual Wireshark analysis.",
			],
		},
		roleBullets: {
			fr: [
				"Comptes-rendus TP1–TP3 (ATT&CK, analyse de trafic, règles Suricata).",
				"Formalisation des IOC et des recommandations sans exposer les sujets de TP.",
			],
			en: [
				"Labs 1–3 write-ups (ATT&CK, traffic analysis, Suricata rules).",
				"IOC and recommendations formalized without publishing lab materials.",
			],
		},
		learnedBullets: {
			fr: [
				"Un signal technique (scan ou flood) ne prouve pas l’intention sans contexte d’usage ni corrélation temporelle.",
				"Le mapping ATT&CK sert à qualifier précisément une technique, pas à coller des étiquettes au hasard.",
			],
			en: [
				"A technical signal (scan or flood) does not prove intent without usage context and temporal correlation.",
				"ATT&CK mapping is for naming techniques precisely, not applying random labels.",
			],
		},
	},
	{
		slug: "lab-active-directory",
		title: {
			fr: "Lab Active Directory / LDAP",
			en: "Active Directory / LDAP lab",
		},
		status: "in-progress",
		description: {
			fr: "Lab d’administration système (BUT 3) : mise en place d’un annuaire centralisé Windows Server 2022 (Active Directory / LDAP) pour gérer les comptes utilisateurs, intégrer un poste Windows 11 au domaine et appliquer automatiquement des règles de sécurité (GPO). Suites prévues sur les accès avancés, Wi-Fi et VPN.",
			en: "System administration lab (Year 3): set up a centralized Windows Server 2022 directory (Active Directory / LDAP) to manage user accounts, join a Windows 11 workstation to the domain and enforce security policies (GPOs), with advanced access, Wi-Fi and VPN topics underway.",
		},
		techStack: [
			"Windows Server 2022",
			"Active Directory",
			"LDAP",
			"GPO",
			"DNS",
			"VirtualBox",
		],
		highlights: {
			fr: [
				"TP1 : topologie isolée (serveur + client), rôle AD DS, promotion DC, DNS intégré.",
				"Arborescence d’OU, groupes et comptes de test ; jointure du poste au domaine.",
				"GPO (mots de passe, partages, restrictions) et délégation — finalisation en cours (TP2).",
				"Cours associé : WLAN et VPN (complément réseau / accès).",
			],
			en: [
				"Lab 1: isolated topology (server + client), AD DS role, DC promotion, integrated DNS.",
				"OU tree, groups and test accounts; client domain join.",
				"GPOs (passwords, shares, restrictions) and delegation — finishing in lab 2.",
				"Related course topics: WLAN and VPN (network / access complement).",
			],
		},
		architectureBullets: {
			fr: [
				"Deux VM VirtualBox sur réseau interne de lab.",
				"Le serveur fait autorité sur l’annuaire et le DNS du domaine.",
				"Le poste client s’authentifie auprès de l’annuaire (LDAP / AD).",
			],
			en: [
				"Two VirtualBox VMs on an internal lab network.",
				"The server is authoritative for the directory and domain DNS.",
				"The client authenticates against the directory (LDAP / AD).",
			],
		},
		roleBullets: {
			fr: [
				"Conception de la topologie, adressage et résolution DNS.",
				"Installation AD DS, création de la forêt, jointure du client.",
				"Structuration des identités (OU, groupes, utilisateurs) avant durcissement GPO.",
			],
			en: [
				"Topology, addressing and DNS design.",
				"AD DS install, forest creation, client join.",
				"Identity structure (OUs, groups, users) before GPO hardening.",
			],
		},
		learnedBullets: {
			fr: [
				"Un domaine n’est pas « le login Windows » : il faut vérifier LDAP réellement (port, DNS, jointure).",
				"Les GPO et la délégation se pensent par OU, pas par machine isolée.",
			],
			en: [
				"A domain is not just “Windows login”: LDAP has to be checked for real (port, DNS, join).",
				"GPOs and delegation are thought per OU, not per isolated machine.",
			],
		},
	},
	{
		slug: "continuite-supervision",
		title: {
			fr: "Continuité de service & supervision",
			en: "Business continuity & monitoring",
		},
		description: {
			fr: "Projet d’analyse de risques et de supervision (BUT 3) : définir combien de temps et de données une entreprise peut se permettre de perdre en cas d’incident (RTO/RPO), puis déployer des sondes et tableaux de bord (Prometheus, Grafana, Nagios) capables de repérer une sortie massive de données avant un chiffrement malveillant.",
			en: "Risk analysis and monitoring coursework (Year 3): define recovery time and data-loss targets (RTO/RPO) for an organization, then build a monitoring stack (Prometheus, Grafana, Nagios) with CPU and outbound traffic alerts able to detect data theft before ransomware encryption.",
		},
		techStack: ["Prometheus", "Grafana", "Nagios", "node_exporter", "PromQL"],
		highlights: {
			fr: [
				"Cartographie d’actifs et risques (physique, matériel, cyber) avec priorisation.",
				"RTO / RPO et plan de traitement pour un scénario type entreprise.",
				"Dashboard Grafana (CPU, mémoire, disque, débit eth0) alimenté par Prometheus.",
				"Alertes : CPU utilisateur > 70 % et débit sortant élevé — utiles contre une copie nocturne de données.",
				"Constats : Nagios reste vert si les services répondent ; les métriques voient l’exfiltration.",
			],
			en: [
				"Asset and risk map (physical, hardware, cyber) with prioritization.",
				"RTO / RPO and treatment plan for an enterprise-style scenario.",
				"Grafana dashboard (CPU, memory, disk, eth0 throughput) fed by Prometheus.",
				"Alerts: user CPU > 70% and high egress — useful against overnight data copy.",
				"Finding: Nagios stays green if services reply; metrics see exfiltration.",
			],
		},
		architectureBullets: {
			fr: [
				"node_exporter → Prometheus (scraping + alert_rules) → Grafana (dashboards).",
				"Nagios en complément pour la disponibilité des services, pas le volume de trafic.",
			],
			en: [
				"node_exporter → Prometheus (scraping + alert_rules) → Grafana (dashboards).",
				"Nagios for service uptime, not traffic volume.",
			],
		},
		roleBullets: {
			fr: [
				"Rédaction du TP risques et du module supervision (binôme).",
				"Écriture des règles d’alerte et validation sous charge (stress-ng).",
			],
			en: [
				"Risk lab and monitoring module write-ups (pair work).",
				"Alert rules and load validation (stress-ng).",
			],
		},
		learnedBullets: {
			fr: [
				"La disponibilité ≠ l’absence d’attaque : il faut regarder le débit et le disque.",
				"Un délai for: 1m évite les fausses alertes sur un pic de deux secondes.",
			],
			en: [
				"Uptime ≠ no attack: watch bandwidth and disk.",
				"A for: 1m delay avoids false alerts on a two-second spike.",
			],
		},
	},
	{
		slug: "lab-kubernetes-minikube",
		title: {
			fr: "Lab Kubernetes (Minikube)",
			en: "Kubernetes lab (Minikube)",
		},
		description: {
			fr: "Travaux pratiques de conteneurisation (BUT 3) : déployer un serveur web nginx dans un cluster Kubernetes local (Minikube), l’exposer sur le réseau et augmenter ou réduire le nombre de copies actives (pods) selon le besoin.",
			en: "Container orchestration lab (Year 3): deploy an nginx web server on a local Kubernetes cluster (Minikube), expose it via NodePort and scale the number of running copies (pods).",
		},
		techStack: ["Kubernetes", "Minikube", "Docker", "kubectl", "nginx"],
		highlights: {
			fr: [
				"Cluster Minikube local : Deployment, ReplicaSet et Pod pour une image nginx versionnée.",
				"Exposition NodePort et mise à l’échelle à plusieurs replicas.",
				"Lecture claire de la chaîne objet Kubernetes (create deployment → ReplicaSet → Pod).",
			],
			en: [
				"Local Minikube cluster: Deployment, ReplicaSet and Pod for a pinned nginx image.",
				"NodePort exposure and scale to multiple replicas.",
				"Clear read of the Kubernetes object chain (create deployment → ReplicaSet → Pod).",
			],
		},
		roleBullets: {
			fr: [
				"Compte-rendu TP2 Kubernetes (découverte cluster, exposition, mise à l’échelle).",
			],
			en: ["Lab 2 Kubernetes write-up (cluster discovery, expose, scale)."],
		},
		learnedBullets: {
			fr: [
				"Un Deployment ne lance pas « juste un conteneur » : ReplicaSet et Pod sont la mécanique réelle.",
				"Figer le tag d’image évite les surprises entre lab et production.",
			],
			en: [
				"A Deployment does not “just start a container”: ReplicaSet and Pod are the real machinery.",
				"Pinning the image tag avoids surprises between lab and production.",
			],
		},
	},
	{
		slug: "enfer-au-paradis-sae-s5",
		title: {
			fr: "SoulClimb — De l’Enfer au Paradis (SAE S5)",
			en: "SoulClimb — From Hell to Paradise (SAE S5)",
		},
		status: "done",
		description: {
			fr: "Jeu d’aventure et d’énigmes coopératif à 2 joueurs (également jouable en solo hors ligne) développé en équipe sous Unity 6 : les joueurs traversent quatre royaumes (Enfer, Puits des Chaînes, Purgatoire, Paradis) en résolvant des épreuves synchronisées via Netcode et Unity Relay.",
			en: "Team-built 2-player co-op puzzle adventure (also playable offline solo) built with Unity 6: players progress across four realms (Hell, Chain Pit, Purgatory, Paradise) solving synchronized challenges over Netcode and Unity Relay.",
		},
		techStack: [
			"Unity 6000.5",
			"URP 17.6 Forward+",
			"C#",
			"Netcode for GameObjects",
			"Unity Relay",
		],
		highlights: {
			fr: [
				"Quatre royaumes enchaînés par portails et énigmes : Enfer, Puits des Chaînes, Purgatoire et Paradis.",
				"Multijoueur coopératif à 2 joueurs via Netcode for GameObjects et Unity Relay sans ouverture de port.",
				"Mode Solo hors ligne disponible pour jouer et tester les salles d’énigmes sans connexion.",
				"Rendu URP 17.6 Forward+ et build Windows autonome distribué avec somme de contrôle SHA-256.",
			],
			en: [
				"Four realms linked by portals and puzzles: Hell, Chain Pit, Purgatory and Paradise.",
				"2-player co-op multiplayer over Netcode for GameObjects and Unity Relay with no port forwarding.",
				"Offline Solo mode available to play and test puzzle rooms without a network connection.",
				"URP 17.6 Forward+ rendering and standalone Windows build shipped with a SHA-256 checksum.",
			],
		},
		architectureBullets: {
			fr: [
				"Transport réseau abstrait entre session Netcode + Unity Relay (2 joueurs) et boucle locale Solo hors ligne.",
				"Scènes et salles d’énigmes modulaires synchronisant joueurs, mécanismes coopératifs et transitions de royaume.",
				"Chaîne de livraison Windows autonome vérifiable par empreinte SHA-256 et dépôt GitLab IUT avec Git LFS.",
			],
			en: [
				"Network layer abstracted between a Netcode + Unity Relay session (2 players) and an offline Solo loop.",
				"Modular scenes and puzzle rooms synchronizing players, co-op mechanics and realm transitions.",
				"Standalone Windows release pipeline verifiable by SHA-256 checksum and IUT GitLab repository with Git LFS.",
			],
		},
		roleBullets: {
			fr: [
				"Contributions gameplay, réseau et outillage Editor selon les branches de l’équipe.",
				"Travail collaboratif versionné sur GitLab IUT (Git LFS, vérifications avant push) — accès restreint (authentification IUT requise, non public).",
			],
			en: [
				"Gameplay, networking and Editor tooling contributions across team branches.",
				"Versioned team collaboration on IUT GitLab (Git LFS, pre-push checks) — restricted access (IUT login required, not public).",
			],
		},
		learnedBullets: {
			fr: [
				"Prévoir un mode Solo hors ligne dès l’architecture accélère les tests des énigmes sans attendre un deuxième client.",
				"Une distribution Windows autonome gagne à inclure une somme SHA-256 pour contrôler l’intégrité du package.",
			],
			en: [
				"Supporting an offline Solo mode early speeds up puzzle testing without requiring a second client.",
				"A standalone Windows build benefits from a SHA-256 checksum to verify package integrity.",
			],
		},
		media: [
			{
				src: "/project-images/soulclimb-hell.webp",
				alt: {
					fr: "Capture en jeu de SoulClimb dans le royaume de l’Enfer.",
					en: "In-game screenshot of SoulClimb in the Hell realm.",
				},
				caption: {
					fr: "SoulClimb · Royaume de l’Enfer (Unity 6000.5 / URP 17.6).",
					en: "SoulClimb · Hell realm (Unity 6000.5 / URP 17.6).",
				},
				width: 1280,
				height: 720,
			},
			{
				src: "/project-images/soulclimb-purgatory.webp",
				alt: {
					fr: "Vue d’ensemble du royaume du Purgatoire dans SoulClimb.",
					en: "Overview of the Purgatory realm in SoulClimb.",
				},
				caption: {
					fr: "SoulClimb · Vue d’ensemble du Purgatoire.",
					en: "SoulClimb · Purgatory realm overview.",
				},
				width: 1280,
				height: 720,
			},
			{
				src: "/project-images/soulclimb-paradise.webp",
				alt: {
					fr: "Vue d’ensemble du royaume du Paradis dans SoulClimb.",
					en: "Overview of the Paradise realm in SoulClimb.",
				},
				caption: {
					fr: "SoulClimb · Vue d’ensemble du Paradis.",
					en: "SoulClimb · Paradise realm overview.",
				},
				width: 1280,
				height: 720,
			},
		],
	},
	{
		slug: "reseau-securise-entreprise",
		title: {
			fr: "Réseau sécurisé entreprise",
			en: "Secure enterprise network",
		},
		description: {
			fr: "Projet académique en équipe (BUT) : simulation d’un réseau d’entreprise sous Marionnet, inspection du trafic avec Wireshark et programmation réseau en C.",
			en: "Academic team project (BUT): simulation of an enterprise network in Marionnet, traffic inspection with Wireshark and network programming in C.",
		},
		techStack: ["C", "Wireshark", "Marionnet", "Réseau"],
		highlights: {
			fr: [
				"Modélisation d’une topologie d’entreprise simulée sous Marionnet (environnement académique isolé).",
				"Capture et inspection du trafic avec Wireshark pour valider le routage et les services.",
				"Développement de composants réseau en C dans le cadre du travail d’équipe.",
			],
			en: [
				"Modeled a simulated enterprise topology in Marionnet (isolated academic environment).",
				"Captured and inspected traffic with Wireshark to verify routing and services.",
				"Developed C network components as part of the team deliverables.",
			],
		},
		architectureBullets: {
			fr: [
				"Maquette réseau virtuelle sous Marionnet, isolée de tout réseau de production.",
				"Vérification des flux par captures Wireshark et tests fonctionnels en environnement simulé.",
			],
			en: [
				"Virtual network testbed in Marionnet, isolated from any production network.",
				"Traffic verification via Wireshark captures and functional tests in the simulated environment.",
			],
		},
		roleBullets: {
			fr: [
				"Contribution au déploiement de la maquette Marionnet, aux captures Wireshark et aux tests en équipe.",
				"Portée académique : les sujets et livrables de cours ne sont pas publiés publiquement.",
			],
			en: [
				"Contributed to Marionnet testbed deployment, Wireshark captures and team testing.",
				"Academic scope: coursework materials and deliverables are not publicly hosted.",
			],
		},
	},
	{
		slug: "taskbar-clear",
		title: { fr: "TaskbarClear", en: "TaskbarClear" },
		description: {
			fr: "Barre des tâches Windows 11 vraiment transparente : DLL dans Explorer, aucun processus résident. Alternative légère aux outils trop lourds.",
			en: "A truly transparent Windows 11 taskbar: a DLL in Explorer, no resident process. A light alternative to heavier tools.",
		},
		techStack: ["C++", "Win32", "XAML", "Windows 11", "Explorer"],
		links: {
			repo: "https://github.com/ilian21012005-bit/taskbar-clear",
		},
		highlights: {
			fr: [
				"Injection one-shot au logon / déverrouillage (~200 ms), aucun service résident en arrière-plan.",
				"Cible uniquement le fond et la bordure de la barre (BackgroundFill / BackgroundStroke) sur Windows 11 22H2–25H2.",
				"Release v1.4.2 publiée sur GitHub (MIT, archive win-x64, sommes SHA-256 et attestation de provenance build), sans télémétrie ni accès réseau.",
			],
			en: [
				"One-shot injection at logon / unlock (~200 ms), with no resident background service.",
				"Targets only the taskbar background and stroke (BackgroundFill / BackgroundStroke) on Windows 11 22H2–25H2.",
				"v1.4.2 published on GitHub Releases (MIT, win-x64 archive, SHA-256 checksums and build provenance attestation), with no telemetry or network access.",
			],
		},
		architectureBullets: {
			fr: [
				"Injecteur + DLL TAP pour agir sur l’arbre XAML d’Explorer.",
				"Périmètre volontairement étroit : un élément visuel, pas le shell entier.",
			],
			en: [
				"Injector + TAP DLL acting on Explorer’s XAML tree.",
				"Narrow scope on purpose: one visual element, not the whole shell.",
			],
		},
		roleBullets: {
			fr: [
				"Conception, implémentation native et documentation du dépôt public.",
			],
			en: ["Design, native implementation and public repo documentation."],
		},
		learnedBullets: {
			fr: [
				"Cibler uniquement BackgroundFill dans l’arbre XAML limite l’impact sur le reste d’Explorer.",
				"Sans service résident, le coût mémoire reste nul mais un redémarrage d’Explorer impose une réinjection.",
			],
			en: [
				"Targeting only BackgroundFill in the XAML tree limits impact on the rest of Explorer.",
				"Without a resident service, memory overhead stays zero, though an Explorer restart requires reinjection.",
			],
		},
		media: [
			{
				src: "/project-images/taskbar-clear.png",
				alt: {
					fr: "Bureau Windows 11 avec barre des tâches rendue transparente par TaskbarClear.",
					en: "Windows 11 desktop with the taskbar made transparent by TaskbarClear.",
				},
				caption: {
					fr: "TaskbarClear · Barre des tâches Windows 11 transparente sans processus résident.",
					en: "TaskbarClear · Transparent Windows 11 taskbar with no resident process.",
				},
				width: 1024,
				height: 576,
			},
		],
	},
	{
		slug: "zero-strike",
		title: { fr: "ZeroStrike", en: "ZeroStrike" },
		description: {
			fr: "Jeu de tir tactique LAN : grand écran Phaser 3, smartphones en manettes, jusqu’à 40 joueurs. Serveur Node.js autoritaire, Socket.io, classement SQLite. Docker et Render.",
			en: "Tactical LAN shooter: Phaser 3 big screen, phones as controllers, up to 40 players. Authoritative Node.js server, Socket.io, SQLite leaderboard. Docker and Render.",
		},
		techStack: ["Node.js", "Socket.io", "Phaser 3", "SQLite", "Docker"],
		links: {
			repo: "https://github.com/ilian21012005-bit/ZeroStrike",
			demo: "https://zerostrike.onrender.com/mobile/",
		},
		highlights: {
			fr: [
				"Serveur autoritaire (~60 TPS) : l’état de partie n’est pas décidé par le client.",
				"Hub LAN : écran principal et manettes mobiles.",
				"CORS, origines Socket.io, rate limiting, validation des entrées et 0 vulnérabilité en production (npm audit --omit=dev).",
				"Release v1.0.1 publiée sur GitHub (MIT + NOTICE.md, archive dist + CHECKSUMS.sha256) : −1 328 fichiers Kenney dupliqués purgés et assets WebP (−95,5 %).",
			],
			en: [
				"Authoritative server (~60 TPS): game state is not decided by the client.",
				"LAN hub: main display and mobile controllers.",
				"CORS, Socket.io origins, rate limiting, input validation and 0 production vulnerabilities (npm audit --omit=dev).",
				"v1.0.1 published on GitHub Releases (MIT + NOTICE.md, dist tarball + CHECKSUMS.sha256): 1,328 duplicate Kenney files removed and WebP assets (−95.5%).",
			],
		},
		architectureBullets: {
			fr: [
				"Séparation écran principal / contrôleur mobile / serveur (MVC côté Node.js).",
				"Persistance classement via SQLite (sql.js).",
			],
			en: [
				"Display / Mobile / Server split (MVC on Node.js).",
				"Leaderboard persistence via SQLite (sql.js).",
			],
		},
		roleBullets: {
			fr: [
				"Architecture réseau temps réel, flux salon/jeu, documentation technique et déploiement.",
			],
			en: [
				"Real-time network architecture, lobby/game flow, technical documentation and deployment.",
			],
		},
		learnedBullets: {
			fr: [
				"Séparer la boucle serveur autoritaire (~60 TPS) des contrôleurs mobiles évite les désynchronisations jusqu’à 40 joueurs.",
				"Le contrôle d’origine Socket.io, le rate limiting et la validation des entrées restent nécessaires même pour un jeu LAN.",
			],
			en: [
				"Separating the ~60 TPS authoritative server loop from mobile controllers prevents desync across up to 40 players.",
				"Socket.io origin checks, rate limiting and input validation remain necessary even for a LAN party game.",
			],
		},
		media: [
			{
				src: "/project-images/zerostrike-ingame.webp",
				alt: {
					fr: "Écran principal Phaser 3 de ZeroStrike pendant une partie en arène.",
					en: "ZeroStrike Phaser 3 main display during an active arena match.",
				},
				caption: {
					fr: "ZeroStrike · Écran principal Phaser 3 en partie.",
					en: "ZeroStrike · Phaser 3 main display in game.",
				},
				width: 1920,
				height: 1080,
			},
			{
				src: "/project-images/zerostrike-lobby.webp",
				alt: {
					fr: "Salon d’attente ZeroStrike affichant les joueurs connectés prêts à lancer la partie.",
					en: "ZeroStrike lobby screen showing connected players ready to start.",
				},
				caption: {
					fr: "ZeroStrike · Salon d’attente avec joueurs prêts.",
					en: "ZeroStrike · Lobby display with ready players.",
				},
				width: 1920,
				height: 1080,
			},
		],
	},
	{
		slug: "guess-the-like",
		title: { fr: "Guess The Like", en: "Guess The Like" },
		description: {
			fr: "Jeu multijoueur en temps réel : deviner qui a liké un TikTok. Node.js, PostgreSQL, WebSocket. Déployé sur Render (dépôt archivé, privé).",
			en: "Real-time multiplayer game: guess who liked a TikTok. Node.js, PostgreSQL, WebSocket. Deployed on Render (archived private repository).",
		},
		techStack: ["Node.js", "PostgreSQL", "WebSocket", "Playwright"],
		links: {
			demo: "https://guess-the-like-eu.onrender.com/",
		},
		highlights: {
			fr: [
				"Synchronisation d’état via WebSocket, serveur autoritaire.",
				"Récupération des likes déclenchée uniquement au lancement de partie.",
				"Secrets hors git, usage personnel / responsable des données.",
				"Dépôt archivé (privé) : le code source n’est plus publié publiquement.",
			],
			en: [
				"State sync over WebSocket, authoritative server.",
				"Likes are fetched only when a game starts.",
				"Secrets kept out of git, personal / responsible data use.",
				"Archived (private) repository: source code is no longer publicly available.",
			],
		},
		architectureBullets: {
			fr: [
				"Logique de partie côté serveur + persistance PostgreSQL.",
				"Automatisation navigateur (Playwright) sur une session utilisateur légitime.",
			],
			en: [
				"Game logic on the server + PostgreSQL persistence.",
				"Browser automation (Playwright) on a legitimate user session.",
			],
		},
		roleBullets: {
			fr: [
				"Conception client-serveur, flux salon / manches / score.",
				"Dépôt archivé (privé).",
			],
			en: [
				"Client-server design, lobby / rounds / scoring flow.",
				"Archived (private) repository.",
			],
		},
	},
	{
		slug: "plateforme-universitaire-sae-s3",
		title: {
			fr: "Plateforme universitaire (SAE S3)",
			en: "University platform (SAE S3)",
		},
		description: {
			fr: "Application web PHP (MVC) et desktop Java : constitution automatique de groupes TD/TP, rôles multiples, import CSV, API REST.",
			en: "PHP web app (MVC) and Java desktop: automatic TD/TP group building, multiple roles, CSV import, REST API.",
		},
		techStack: ["PHP", "Java", "MySQL", "API REST"],
		highlights: {
			fr: [
				"Contrôle d’accès multi-rôles via API REST.",
				"Moteur de contraintes pour les groupes.",
			],
			en: [
				"Multi-role access control via REST API.",
				"Constraint engine for group building.",
			],
		},
		architectureBullets: {
			fr: [
				"Architecture MVC côté PHP et base MySQL partagée avec l’application desktop Java via une API REST.",
				"Séparation entre la gestion des rôles, l’import CSV et le moteur de constitution des groupes.",
			],
			en: [
				"PHP MVC backend and MySQL database shared with the Java desktop app through a REST API.",
				"Separation between role-based access control, CSV import and the group-building engine.",
			],
		},
		roleBullets: {
			fr: [
				"Conception et raccordement web / desktop, cadrage des contraintes.",
				"Dépôt hébergé sur GitLab IUT : accès restreint (authentification IUT requise, non public).",
			],
			en: [
				"Web / desktop design and wiring, constraint scoping.",
				"Repository hosted on IUT GitLab: restricted access (IUT login required, not public).",
			],
		},
		learnedBullets: {
			fr: [
				"Un contrat REST explicite évite de dupliquer la logique métier entre le client Java et le serveur PHP.",
				"Les contraintes d’équilibrage de groupes gagnent à être validées dès l’import CSV.",
			],
			en: [
				"An explicit REST contract avoids duplicating business logic between the Java client and the PHP backend.",
				"Group-balancing constraints are easier to enforce when validated during CSV import.",
			],
		},
	},
	{
		slug: "application-medias-sae-s2",
		title: {
			fr: "Application médias (SAE S2)",
			en: "Media app (SAE S2)",
		},
		description: {
			fr: "Application type Letterboxd : collection films/séries, listes, notes. Java, Swing, UML, tests JUnit.",
			en: "Letterboxd-style app: films/series collection, lists, ratings. Java, Swing, UML, JUnit tests.",
		},
		techStack: ["Java", "Swing", "UML", "JUnit"],
		highlights: {
			fr: ["Conception OO (UML + patterns), IHM Swing, tests unitaires."],
			en: ["OO design (UML + patterns), Swing UI, unit tests."],
		},
		architectureBullets: {
			fr: [
				"Modèle objet issu de la conception UML, séparé de l’interface graphique Swing.",
				"Tests unitaires JUnit couvrant le modèle de collection, les listes et les notes.",
			],
			en: [
				"Object model derived from UML design, separated from the Swing graphical interface.",
				"JUnit unit tests covering the media collection, lists and ratings model.",
			],
		},
		roleBullets: {
			fr: [
				"Participation à la conception UML et à l’implémentation.",
				"Dépôt hébergé sur GitLab IUT : accès restreint (authentification IUT requise, non public).",
			],
			en: [
				"Work on the UML design and the implementation.",
				"Repository hosted on IUT GitLab: restricted access (IUT login required, not public).",
			],
		},
		learnedBullets: {
			fr: [
				"Découpler le modèle objet de Swing facilite l’écriture de tests JUnit sans dépendre de l’interface.",
				"Les diagrammes UML initiaux évoluent dès que l’implémentation confronte les cas limites des listes.",
			],
			en: [
				"Decoupling the object model from Swing makes JUnit tests straightforward without UI dependencies.",
				"Initial UML diagrams evolve once implementation uncovers edge cases in list management.",
			],
		},
	},
];

export function getProject(slug: string) {
	return PROJECTS.find((p) => p.slug === slug);
}

export function requireProject(slug: string): Project {
	const project = getProject(slug);
	if (!project) {
		throw new Error(`Unknown project slug: ${slug}`);
	}
	return project;
}
