import type { Project } from "./projects";

export const ADDITIONAL_PROJECTS: Project[] = [
	{
		slug: "vaultdesk",
		title: { fr: "VaultDesk", en: "VaultDesk" },
		description: {
			fr: "Coffre-fort personnel open source (MIT) pour classer ses factures, suivre ses dépenses multi-devises et ses échéances (.ics) directement sur son ordinateur, sans service en ligne ni programme permanent en arrière-plan. Les données restent chiffrées sur le disque (AES-256-GCM, Argon2id) et ne sont manipulées qu’en mémoire vive pendant la session.",
			en: "Open-source (MIT) personal vault to organize invoices, track multi-currency expenses and export deadlines (.ics) directly on your computer, with no cloud service or background daemon. Data stays encrypted on disk (AES-256-GCM, Argon2id) and is only decrypted in memory while the session is open.",
		},
		techStack: [
			"Python 3.14+",
			"AES-256-GCM",
			"Argon2id",
			"SQLite FTS5",
			"Bubblewrap",
			"Starlette",
		],
		links: {
			repo: "https://github.com/ilian21012005-bit/vaultdesk",
		},
		highlights: {
			fr: [
				"Chiffrement AES-256-GCM, dérivation Argon2id et sous-clés HKDF-SHA256 séparées par domaine (k_db, k_blob, k_id, k_audit).",
				"Base de recherche SQLite FTS5 maintenue uniquement en mémoire vive (deserialize/serialize) : aucune donnée en clair écrite sur disque.",
				"Journal d’audit audit.jsonl protégé contre la modification (chaînage HMAC-SHA256), montants financiers exacts en centimes entiers (Decimal) et export calendrier .ics (RFC 5545) / CSV protégé contre l’injection de formules.",
				"Lecture des fichiers PDF dans un environnement isolé sans accès réseau ni fichiers hôtes (Bubblewrap / bwrap, prlimit, pdftotext).",
				"Interface locale sur 127.0.0.1 (Starlette) : lien d’ouverture à usage unique, cookies protégés (HttpOnly/SameSite=Strict), jeton CSRF en RAM, verrouillage instantané et CSP stricte.",
				"Sauvegarde portable chiffrée (.tar.gz + manifeste SHA-256) vérifiable en mémoire sans extraction sur disque, export web en streaming et restauration atomique via restore-backup.",
				"Release v0.3.0 publiée sur GitHub (wheel, sdist, CHECKSUMS.sha256) avec commandes CLI edit-doc, delete-doc et stats.",
			],
			en: [
				"AES-256-GCM encryption, Argon2id KDF and HKDF-SHA256 domain-separated subkeys (k_db, k_blob, k_id, k_audit).",
				"RAM-only SQLite FTS5 search index via deserialize/serialize: no plaintext database pages ever touch disk.",
				"Tamper-evident audit.jsonl log (HMAC-SHA256 chained), exact integer Money cents backed by Decimal, RFC 5545 .ics deadline export and formula-safe CSV ledger export.",
				"Untrusted PDF text extraction isolated without network or host filesystem access (Bubblewrap / bwrap, prlimit, pdftotext).",
				"Hardened local 127.0.0.1 Starlette UI: one-time launch URL, HttpOnly/SameSite=Strict cookies, RAM CSRF token, one-click session lock and strict CSP.",
				"Portable encrypted .tar.gz backup with SHA-256 manifest verified in memory without disk extraction, streaming web export and atomic restore via restore-backup.",
				"v0.3.0 published on GitHub Releases (wheel, sdist, CHECKSUMS.sha256) with edit-doc, delete-doc and stats CLI commands.",
			],
		},
		architectureBullets: {
			fr: [
				"Aucun programme qui tourne en fond : ouverture à la demande, déchiffrement en RAM, réécriture chiffrée atomique à la fermeture.",
				"Isolation stricte des sous-clés cryptographiques entre base SQLite, blobs, identifiants et journal d’audit.",
				"Exécution des parseurs PDF externes dans un espace restreint bwrap + prlimit sans accès réseau ni système de fichiers hôte.",
			],
			en: [
				"No background service: on-demand unlock, in-RAM SQLite session, atomic re-encryption on close.",
				"Strict cryptographic subkey separation across SQLite database, blobs, identifiers and audit log.",
				"External PDF parsing isolated inside bwrap + prlimit with no network or host filesystem access.",
			],
		},
		roleBullets: {
			fr: [
				"Conception complète du modèle cryptographique, du registre financier et de l’interface web locale.",
				"Intégration du bac à sable Bubblewrap et des contrôles d’intégrité des sauvegardes en mémoire.",
			],
			en: [
				"End-to-end design of the cryptographic layout, financial ledger and local web interface.",
				"Integration of Bubblewrap PDF sandboxing and in-memory backup verification.",
			],
		},
		learnedBullets: {
			fr: [
				"Séparer les sous-clés HKDF-SHA256 par usage simplifie la rotation et limite la portée d’un jeton ou journal.",
				"Vérifier une archive chiffrée en mémoire évite de laisser des fichiers temporaires sensibles en cas d’interruption.",
			],
			en: [
				"Separating HKDF-SHA256 subkeys by domain simplifies rotation and limits blast radius across logs and blobs.",
				"Verifying encrypted backup archives in memory avoids leaving sensitive temporary files behind on failure.",
			],
		},
		media: [
			{
				src: "/project-images/vaultdesk-dashboard.webp",
				alt: {
					fr: "Tableau de bord local VaultDesk affichant la recherche FTS5, les documents chiffrés, les échéances liées et le panneau d’édition des métadonnées sur données fictives.",
					en: "VaultDesk local dashboard showing FTS5 search, encrypted documents, linked deadlines and the metadata editor using synthetic demo data.",
				},
				caption: {
					fr: "VaultDesk v0.3.0 · Coffre chiffré local (données de démonstration fictives).",
					en: "VaultDesk v0.3.0 · Local encrypted vault (synthetic demo data).",
				},
				width: 1440,
				height: 900,
			},
			{
				src: "/project-images/vaultdesk-ledger.webp",
				alt: {
					fr: "Journal financier VaultDesk affichant la répartition par catégorie en centimes exacts (EUR), le formulaire d’écriture et l’historique fictif.",
					en: "VaultDesk financial ledger displaying exact-cent category breakdown (EUR), entry form and synthetic transaction history.",
				},
				caption: {
					fr: "VaultDesk v0.3.0 · Journal financier en centimes exacts (données de démonstration fictives).",
					en: "VaultDesk v0.3.0 · Exact-cent financial ledger (synthetic demo data).",
				},
				width: 1440,
				height: 1134,
			},
		],
	},
	{
		slug: "snapvault",
		title: { fr: "SnapVault", en: "SnapVault" },
		description: {
			fr: "Outil de sauvegarde local open source (MIT) conçu pour conserver l’historique de ses fichiers sans stocker deux fois les mêmes données et vérifier automatiquement qu’aucun fichier ne s’est dégradé avec le temps. Écrit en Python 3.12+ avec la seule bibliothèque standard, sans dépendance externe ni programme en arrière-plan.",
			en: "Open-source (MIT) local backup engine built to keep file history without storing duplicate data and automatically detect silent file corruption over time. Written in Python 3.12+ using only the standard library, with zero external dependencies or background daemons.",
		},
		techStack: [
			"Python 3.12+ (stdlib)",
			"CAS / Gear CDC",
			"SHA-256",
			"zlib",
			"CLI & Web UI",
		],
		links: {
			repo: "https://github.com/ilian21012005-bit/snapvault",
		},
		highlights: {
			fr: [
				"Bibliothèque standard Python 3.12+ uniquement : aucune installation tierce requise pour sauvegarder ou restaurer.",
				"Découpage intelligent par contenu (Gear CDC, 64 à 512 Kio) et compression zlib pour éviter les doublons entre sauvegardes.",
				"Écritures atomiques résistantes aux coupures de courant (tempfile, fsync, permissions 0600 et os.replace).",
				"Détection des fichiers corrompus (bitrot) par contrôle SHA-256 (commande verify) et diagnostic complet (doctor).",
				"Conservation sur plusieurs périodes (rétention GFS), restauration sécurisée, récupération d’un fichier isolé (restore-file), comparaison d’instantanés (diff CLI/API/UI) et filtrage .snapvaultignore.",
				"Release v0.3.0 publiée sur GitHub (wheel, sdist, CHECKSUMS.sha256) avec suite de tests de charge et benchmarks Gear CDC reproductibles.",
			],
			en: [
				"Python 3.12+ standard library only: zero third-party packages required to back up or restore.",
				"Bounded content-defined chunking (64-bit Gear CDC, 64–512 KiB) with zlib compression to deduplicate across snapshots.",
				"Atomic crash-safe object writes (tempfile, fsync, 0600 permissions and os.replace).",
				"Silent corruption (anti-bitrot) verify scrub against SHA-256 manifests plus repository doctor diagnostics.",
				"Multi-period retention pruning (GFS), safe path-validated restore, single-file recovery (restore-file), snapshot diff (CLI/API/Web UI) and .snapvaultignore filtering.",
				"v0.3.0 published on GitHub Releases (wheel, sdist, CHECKSUMS.sha256) with concurrency stress tests and reproducible Gear CDC benchmarks.",
			],
		},
		architectureBullets: {
			fr: [
				"Pipeline : parcours filtré (.snapvaultignore) → découpage Gear CDC → hachage SHA-256 + zlib → stockage CAS et manifeste immuable.",
				"Validation des chemins à la restauration pour bloquer toute sortie hors du répertoire cible.",
				"Interface de supervision locale (loopback) partagée avec les commandes CLI de vérification et de purge GFS.",
			],
			en: [
				"Pipeline: filtered walk (.snapvaultignore) → Gear CDC chunking → SHA-256 + zlib → CAS store and immutable manifest.",
				"Path canonicalization during restore to prevent directory traversal outside the target root.",
				"Loopback Web Dashboard alongside CLI commands for verification scrubs and GFS retention pruning.",
			],
		},
		roleBullets: {
			fr: [
				"Conception et implémentation complète du moteur CAS, des écritures atomiques et des outils CLI/web.",
			],
			en: [
				"Complete design and implementation of the CAS engine, atomic storage layer, CLI and web dashboard.",
			],
		},
		learnedBullets: {
			fr: [
				"Un moteur de sauvegarde restreint à la bibliothèque standard reste restaurable sur n’importe quelle machine Python 3.12+.",
				"L’écriture temporaire suivie de fsync et os.replace reste indispensable pour garantir l’absence d’objets tronqués.",
			],
			en: [
				"Keeping a backup engine strictly on the Python stdlib guarantees recovery on any minimal 3.12+ host.",
				"Temporary files with fsync and os.replace are essential to prevent half-written chunks after a crash.",
			],
		},
		media: [
			{
				src: "/project-images/snapvault-dashboard.webp",
				alt: {
					fr: "Tableau de bord web local SnapVault affichant les métriques de déduplication CAS, l’état anti-bitrot, le formulaire de sauvegarde et l’explorateur de fichiers d’un instantané de démonstration.",
					en: "SnapVault local web dashboard showing CAS deduplication metrics, anti-bitrot scrub status, backup form and snapshot file explorer on demo data.",
				},
				caption: {
					fr: "SnapVault v0.3.0 · Tableau de bord CAS et explorateur d’instantanés (données de démonstration).",
					en: "SnapVault v0.3.0 · CAS dashboard and snapshot explorer (demo data).",
				},
				width: 1440,
				height: 900,
			},
			{
				src: "/project-images/snapvault-diff.webp",
				alt: {
					fr: "Vue Diff Viewer de SnapVault comparant deux instantanés avec taux de réutilisation des blocs Gear CDC et détail des fichiers ajoutés, modifiés ou supprimés.",
					en: "SnapVault Diff Viewer comparing two snapshots with Gear CDC chunk reuse ratio and per-file added, modified or removed deltas.",
				},
				caption: {
					fr: "SnapVault v0.3.0 · Comparateur d’instantanés et réutilisation des chunks (données de démonstration).",
					en: "SnapVault v0.3.0 · Snapshot diff viewer and chunk reuse stats (demo data).",
				},
				width: 1440,
				height: 924,
			},
		],
	},
	{
		slug: "copy-glitch",
		title: { fr: "COPY GLITCH!", en: "COPY GLITCH!" },
		status: "in-progress",
		description: {
			fr: "Prototype Roblox de laboratoire et de collection d’objets. Le travail actuel porte sur les règles Luau testables, les effets de gameplay et la traçabilité entre conception, code et validation. La boucle complète reste en développement.",
			en: "Roblox laboratory and object-collection prototype. Current work focuses on testable Luau rules, gameplay effects and traceability between design, code and validation. The complete gameplay loop remains in development.",
		},
		techStack: ["Roblox", "Luau", "Rojo", "Lune", "Blender"],
		highlights: {
			fr: [
				"Modules de règles pour les copies, les finitions, les garanties et les effets.",
				"Service de buffs séparé des règles partagées.",
				"Matrice reliant chaque fonctionnalité à sa règle, son code et sa validation.",
				"Distinction explicite entre le prototype existant et les fonctionnalités prévues.",
			],
			en: [
				"Rule modules for copies, finishes, guarantees and effects.",
				"Buff service separated from shared rules.",
				"A matrix connecting each feature to its rules, code and validation.",
				"Explicit distinction between the existing prototype and planned features.",
			],
		},
		architectureBullets: {
			fr: [
				"Règles partagées isolées dans des modules Luau et couvertes par des tests unitaires.",
				"Scripts serveur synchronisés par Rojo ; scène et code conservés séparément.",
			],
			en: [
				"Shared rules isolated in Luau modules with unit tests.",
				"Server scripts synchronized with Rojo; scene and code stored separately.",
			],
		},
		roleBullets: {
			fr: [
				"Conception du projet, structuration du prototype et développement des règles.",
				"Mise en place du suivi d’implémentation et des critères de validation.",
			],
			en: [
				"Project design, prototype structure and rules development.",
				"Implementation tracking and validation criteria.",
			],
		},
		learnedBullets: {
			fr: [
				"Une règle validée en test unitaire ne prouve pas que toute la boucle de jeu fonctionne dans le moteur.",
				"Relier conception et preuves d’implémentation évite de présenter une intention comme une fonctionnalité livrée.",
			],
			en: [
				"A rule passing a unit test does not prove the entire gameplay loop works in-engine.",
				"Connecting design to implementation evidence prevents presenting intentions as shipped features.",
			],
		},
	},
	{
		slug: "karu",
		title: { fr: "Karu", en: "Karu" },
		description: {
			fr: "Application Windows de replay open source (MIT) : capture des dernières minutes de jeu, encodage NVIDIA NVENC et sauvegarde au raccourci. Une bibliothèque locale permet de lire, classer et découper les clips.",
			en: "Open-source (MIT) Windows replay app: capture the last minutes of gameplay, encode with NVIDIA NVENC and save with a hotkey. A local library lets you play, organize and trim clips.",
		},
		techStack: ["C#", ".NET", "NVENC", "FFmpeg", "LibVLC"],
		links: { repo: "https://github.com/ilian21012005-bit/karu" },
		highlights: {
			fr: [
				"Mémoire tampon circulaire, sauvegarde avec F9 ou un raccourci configurable.",
				"Capture de l’écran par Desktop Duplication, sans injection dans le jeu.",
				"Bibliothèque avec lecture LibVLC, dossiers, favoris, tags et découpe.",
				"Détection OCR du killfeed pour les clips automatiques, selon le pseudo et le focus du jeu.",
				"Release v1.2.0 publiée sur GitHub (MIT, Karu-Setup-1.2.0.exe + empreinte SHA-256) : NAudio 2.4.0, MainWindow modularisé en 5 classes partielles et couverture Cobertura en CI.",
			],
			en: [
				"Circular replay buffer, saved with F9 or a configurable hotkey.",
				"Desktop Duplication screen capture without injecting into the game.",
				"Library with LibVLC playback, folders, favorites, tags and trimming.",
				"OCR killfeed detection for automatic clips, based on player name and game focus.",
				"v1.2.0 published on GitHub Releases (MIT, Karu-Setup-1.2.0.exe + SHA-256 checksum): NAudio 2.4.0, MainWindow split into 5 partial classes and Cobertura coverage in CI.",
			],
		},
		architectureBullets: {
			fr: [
				"Application .NET avec FFmpeg pour la capture et l’encodage matériel.",
				"Configuration persistante et clips conservés sur le poste.",
				"Interface et icône de notification : fermer la fenêtre conserve le buffer actif.",
			],
			en: [
				".NET app using FFmpeg for capture and hardware encoding.",
				"Persistent configuration and locally stored clips.",
				"Window and system tray: closing the window keeps the buffer running.",
			],
		},
		roleBullets: {
			fr: [
				"Conception de l’application, développement Windows et documentation.",
				"Intégration de la capture, de la bibliothèque et de la distribution.",
			],
			en: [
				"Application design, Windows development and documentation.",
				"Integration of capture, library and distribution.",
			],
		},
		learnedBullets: {
			fr: [
				"La capture, l’encodage et la lecture sont trois problèmes distincts à diagnostiquer.",
				"Le comportement dépend du GPU, des pilotes et du mode d’affichage ; aucun impact FPS chiffré n’a été mesuré ici.",
			],
			en: [
				"Capture, encoding and playback are three separate problems to diagnose.",
				"Behavior depends on GPU, drivers and display mode; no quantified FPS impact is claimed here.",
			],
		},
		media: [
			{
				src: "/project-images/karu-app.webp",
				alt: {
					fr: "Interface Windows de l’application Karu affichant la bibliothèque locale de clips et les contrôles de capture.",
					en: "Windows interface of the Karu application showing the local clip library and capture controls.",
				},
				caption: {
					fr: "Karu · Interface Windows (.NET) de bibliothèque locale et de capture NVENC.",
					en: "Karu · Windows (.NET) local clip library and NVENC capture interface.",
				},
				width: 1280,
				height: 780,
			},
		],
	},
	{
		slug: "dreamshift-bureau",
		title: { fr: "Dreamshift Bureau", en: "Dreamshift Bureau" },
		status: "in-progress",
		description: {
			fr: "Jeu d’horreur coopératif Roblox dans un environnement de bureaux, structuré en trois shifts. Code Luau séparé entre services serveur, contrôleurs client et modules partagés, avec une chaîne d’outils Rojo et Rokit.",
			en: "Cooperative Roblox horror game in an office setting, structured around three shifts. Luau code is split into server services, client controllers and shared modules, with Rojo and Rokit tooling.",
		},
		techStack: ["Roblox", "Luau", "Rojo", "Rokit", "Blender"],
		highlights: {
			fr: [
				"Organisation des services serveur, contrôleurs client et modules partagés.",
				"Le serveur valide les intentions du client ; dégâts et récompenses restent de son côté.",
				"Travail sur les environnements de bureaux OrbisCorp et les assets 3D.",
				"Versions d’outils épinglées et tests unitaires dans le dépôt.",
			],
			en: [
				"Organized server services, client controllers and shared modules.",
				"The server validates client intent and retains control of damage and rewards.",
				"Work on OrbisCorp office environments and 3D assets.",
				"Pinned tool versions and unit tests in the repository.",
			],
		},
		architectureBullets: {
			fr: [
				"Services serveur dans ServerScriptService, contrôleurs dans StarterPlayerScripts.",
				"Modules partagés dans ReplicatedStorage ; tests dans ServerStorage.",
				"La place Roblox conserve le DataModel ; Git versionne le code et l’arborescence.",
			],
			en: [
				"Server services in ServerScriptService, controllers in StarterPlayerScripts.",
				"Shared modules in ReplicatedStorage; tests in ServerStorage.",
				"The Roblox place holds the DataModel; Git versions the code and scaffold.",
			],
		},
		roleBullets: {
			fr: [
				"Développement du jeu, structuration du code et création des environnements.",
				"Itérations sur les assets et les scènes avec Roblox Studio et Blender.",
			],
			en: [
				"Game development, code structure and environment creation.",
				"Asset and scene iteration using Roblox Studio and Blender.",
			],
		},
		learnedBullets: {
			fr: [
				"Une intention client doit être validée et normalisée avant toute conséquence de jeu.",
				"Le code versionné et la scène native demandent des vérifications distinctes. Le jeu reste en développement.",
			],
			en: [
				"Client intent must be validated and normalized before changing game state.",
				"Versioned code and the native scene require separate checks. The game remains in development.",
			],
		},
		media: [
			{
				src: "/project-images/dreamshift-bureau.jpg",
				alt: {
					fr: "Postes de travail dans l’environnement de bureaux OrbisCorp de Dreamshift Bureau.",
					en: "Workstations in the OrbisCorp office environment in Dreamshift Bureau.",
				},
				caption: {
					fr: "Dreamshift Bureau · Environnement de bureaux OrbisCorp sous Roblox Studio (projet en cours).",
					en: "Dreamshift Bureau · OrbisCorp office environment in Roblox Studio (work in progress).",
				},
				width: 1566,
				height: 609,
			},
		],
	},
	{
		slug: "career-copilot-fr",
		title: {
			fr: "Career Copilot FR",
			en: "Career Copilot FR",
		},
		description: {
			fr: "Application ouverte (AGPL-3.0) pour centraliser ses recherches de stage, d’alternance ou de job étudiant directement sur son PC, sans envoyer de données personnelles à un serveur externe. Elle classe les offres selon des critères transparents, compile des dossiers PDF A4 (Typst), embarque un conteneur Docker durci et propose une démo en ligne sans inscription.",
			en: "Open-source (AGPL-3.0) desktop web app to manage internship, apprenticeship and student job searches locally, without sending personal data to external servers. It ranks offers with transparent criteria, builds Typst A4 PDF application kits, ships a hardened Docker setup and offers a no-signup online demo.",
		},
		techStack: [
			"Python 3.12+",
			"FastAPI",
			"React 19",
			"SQLite WAL / FTS5",
			"Typst PDF",
			"Docker",
			"AGPL-3.0",
		],
		links: {
			repo: "https://github.com/ilian21012005-bit/career-copilot-fr",
			demo: "https://ilian21012005-bit.github.io/career-copilot-fr/",
		},
		highlights: {
			fr: [
				"Fonctionnement 100 % local sans envoi de données personnelles à des serveurs tiers (AGPL-3.0), avec image Docker durcie (non-root, read-only, cap_drop ALL) et installation PyPI / uvx.",
				"Filtrage sur deux zones géographiques, filtre anti-ESN et score explicable (XAI) détaillant critère par critère pourquoi une offre est prioritaire.",
				"Recherche rapide dans les offres, notes et candidatures grâce à SQLite WAL + FTS5 et connecteurs légaux (France Travail v2, La Bonne Boîte v2, SIRENE).",
				"Coffre CV PDF (0600), compilation locale de lettres A4 en PDF via Typst (polices SIL OFL 1.1 documentées), extension navigateur Co-pilot MV3 et serveur MCP stdio (career-copilot-mcp).",
				"Interface web locale React 19 / FastAPI (127.0.0.1:8765), release v6.1.0 publiée sur PyPI et GitHub (extensions Chrome/Firefox ZIP, SHA256SUMS.txt, SIL OFL 1.1) et démonstration statique sans inscription.",
			],
			en: [
				"100% local execution with zero personal-data (PII) egress (AGPL-3.0), hardened Docker image (non-root, read-only, cap_drop ALL) and PyPI / uvx install.",
				"Dual-zone geographic filtering, staffing-agency filter and explainable (XAI) scoring showing criterion by criterion why an offer ranks high.",
				"Fast SQLite WAL + FTS5 full-text lookup across offers, notes and applications backed by legal connectors (France Travail v2, La Bonne Boîte v2, SIRENE).",
				"Local 0600 PDF CV vault, Typst A4 cover-letter compilation (SIL OFL 1.1 fonts compliance), MV3 Co-pilot browser extension and local MCP stdio server (career-copilot-mcp).",
				"Local React 19 / FastAPI UI (127.0.0.1:8765), v6.1.0 published on PyPI and GitHub Releases (Chrome/Firefox ZIPs, SHA256SUMS.txt, SIL OFL 1.1), paired with a static GitHub Pages sandbox (zero registration).",
			],
		},
		architectureBullets: {
			fr: [
				"Collecte légale et normalisation → filtrage bizone + score XAI → SQLite WAL/FTS5 → dossiers PDF A4 (Typst) et prospection PME SIRENE.",
				"Séparation nette entre le moteur FastAPI + React 19 local (ou Docker durci) et la vitrine de démonstration statique sans backend.",
			],
			en: [
				"Legal ingestion & normalization → dual-zone filtering + XAI scoring → SQLite WAL/FTS5 → Typst A4 PDF kits and SIRENE SME prospecting.",
				"Clean split between the local FastAPI + React 19 engine (or hardened Docker container) and the static backend-free sandbox demo.",
			],
		},
		roleBullets: {
			fr: [
				"Fusion et refonte des précédents outils de veille en un projet open source unifié, documenté et testé.",
				"Développement du score explicable, du module SIRENE, de l’interface FastAPI et de la démo statique.",
			],
			en: [
				"Consolidated earlier job-tracking scripts into a single documented open-source application.",
				"Built the explainable scorer, SIRENE prospecting module, FastAPI UI and static demo.",
			],
		},
		learnedBullets: {
			fr: [
				"Un score explicable permet d’ajuster les critères sans deviner pourquoi une offre remonte en tête.",
				"Fournir une démo statique à données fictives permet de montrer l’outil sans exposer de profil réel.",
			],
			en: [
				"Explainable scoring makes tuning weights transparent instead of guessing why a listing ranked high.",
				"Shipping a static sandbox with synthetic data demonstrates the workflow without exposing real user data.",
			],
		},
		media: [
			{
				src: "/project-images/career-copilot-dashboard.png",
				alt: {
					fr: "Tableau de bord Career Copilot FR affichant les offres classées et le suivi des candidatures.",
					en: "Career Copilot FR dashboard showing ranked offers and application tracking.",
				},
				caption: {
					fr: "Career Copilot FR · Tableau de bord FastAPI (vue locale 127.0.0.1:8765).",
					en: "Career Copilot FR · FastAPI loopback dashboard (127.0.0.1:8765).",
				},
				width: 1280,
				height: 800,
			},
			{
				src: "/project-images/career-copilot-offers.png",
				alt: {
					fr: "Vue détail d’une offre avec score XAI et génération de lettre de motivation dans Career Copilot FR.",
					en: "Offer detail view with XAI score breakdown and cover letter generation in Career Copilot FR.",
				},
				caption: {
					fr: "Career Copilot FR · Détail d’offre, score explicable et préparation de dossier.",
					en: "Career Copilot FR · Offer view, explainable score and kit generation.",
				},
				width: 1280,
				height: 800,
			},
			{
				src: "/project-images/career-copilot-pme.png",
				alt: {
					fr: "Module de prospection PME SIRENE dans Career Copilot FR.",
					en: "SIRENE SME prospecting module in Career Copilot FR.",
				},
				caption: {
					fr: "Career Copilot FR · Prospection PME via SIRENE.",
					en: "Career Copilot FR · SIRENE SME prospecting.",
				},
				width: 1280,
				height: 800,
			},
		],
	},
	{
		slug: "sites-commerces",
		title: {
			fr: "I&K — prospection & vitrine de modèles locaux",
			en: "I&K — local prospecting & template showcase",
		},
		description: {
			fr: "Projet combinant un outil local de suivi pour démarcher des commerces sans site web (dépôt historique privé sites-commerces archivé) et une galerie publique de 8 exemples de sites vitrines rapides et accessibles (artisans, restaurants, boutiques), hébergée sur Cloudflare Pages et désormais maintenue dans un dépôt privé dédié (demo-ik).",
			en: "Project combining a local tracking tool to reach out to local shops without a website (historical private sites-commerces repository archived) and a public gallery of 8 fast, accessible sample websites (trades, restaurants, local stores), hosted on Cloudflare Pages and now maintained in a dedicated private repository (demo-ik).",
		},
		techStack: [
			"Python",
			"SQLite WAL",
			"Astro 7",
			"Tailwind CSS",
			"Cloudflare Pages",
		],
		links: {
			demo: "https://ik-demos.pages.dev/",
		},
		highlights: {
			fr: [
				"Pipeline local Python + SQLite WAL (dépôt historique sites-commerces archivé) conservant la source de chaque piste, le statut de contact et les demandes d’arrêt.",
				"Vitrine statique Astro 7 + Tailwind CSS hébergée sur Cloudflare Pages (ik-demos.pages.dev), maintenue activement dans un dépôt privé dédié (demo-ik).",
				"8 modèles en marque blanche conformes WCAG 2.2 AA pour commerces et services locaux.",
				"Cadence d’envoi limitée, mode de simulation et séparation entre prospection locale et démo publique.",
			],
			en: [
				"Local Python + SQLite WAL pipeline (historical sites-commerces repository archived) tracking lead provenance, contact state and opt-out requests.",
				"Static Astro 7 + Tailwind CSS showcase deployed on Cloudflare Pages (ik-demos.pages.dev), actively maintained in a dedicated private repository (demo-ik).",
				"8 WCAG 2.2 AA accessible white-label templates tailored to local businesses and trades.",
				"Rate-limited outreach, dry-run mode and strict separation between local prospecting and the public showcase.",
			],
		},
		architectureBullets: {
			fr: [
				"Pipeline local (sites-commerces, archivé) : collecte → qualification → SQLite WAL → préparation des relances et rapports.",
				"Vitrine publique (demo-ik, dépôt privé actif) : génération statique Astro 7 sans base distante ni suivi intrusif sur Cloudflare Pages.",
			],
			en: [
				"Local pipeline (sites-commerces, archived): discovery → qualification → SQLite WAL → outreach queue and reporting.",
				"Public showcase (demo-ik, active private repository): static Astro 7 build on Cloudflare Pages with zero remote database.",
			],
		},
		roleBullets: {
			fr: [
				"Développement du pipeline SQLite WAL, des contrôles de cadence et de la vitrine Astro 7 de 8 modèles.",
			],
			en: [
				"Built the SQLite WAL prospecting pipeline, cadence controls and 8-template Astro 7 showcase.",
			],
		},
		learnedBullets: {
			fr: [
				"Présenter 8 maquettes accessibles et rapides en ligne facilite les échanges concrets avec un commerce local.",
				"Passer du carnet JSON à SQLite WAL sécurise les mises à jour concurrentes entre scripts locaux et rapports.",
			],
			en: [
				"Showing 8 fast, accessible live templates makes concrete discussions with local shop owners much easier.",
				"Moving from JSON files to SQLite WAL keeps concurrent local updates and reporting consistent.",
			],
		},
		media: [
			{
				src: "/project-images/demo-ik.png",
				alt: {
					fr: "Vitrine statique I&K (ik-demos.pages.dev) présentant les modèles de sites pour commerces locaux.",
					en: "I&K static showcase (ik-demos.pages.dev) presenting website templates for local businesses.",
				},
				caption: {
					fr: "I&K · Vitrine publique Astro 7 de 8 modèles locaux (ik-demos.pages.dev).",
					en: "I&K · Public Astro 7 showcase of 8 local business templates (ik-demos.pages.dev).",
				},
				width: 1440,
				height: 900,
			},
		],
	},
	{
		slug: "serveur-bots-fedora",
		title: {
			fr: "Serveur de bots Fedora (v2)",
			en: "Fedora bot server (v2)",
		},
		description: {
			fr: "Mini-serveur Linux sous Fedora qui exécute, planifie et surveille mes scripts automatisés au quotidien. Il inclut un tableau de bord local (:8766), un accès distant chiffré sans ouvrir de port sur Internet (Tailscale Serve), des sauvegardes chiffrées (GPG) et des notifications Telegram.",
			en: "Fedora Linux server environment that runs, schedules and monitors my daily automation scripts. It includes a local control panel (:8766), private remote access without opening public ports (Tailscale Serve), encrypted backups (GPG) and Telegram notifications.",
		},
		techStack: [
			"Fedora",
			"systemd",
			"Tailscale",
			"GPG",
			"SQLite WAL",
			"Python",
		],
		highlights: {
			fr: [
				"Cockpit d’exploitation local (:8766) centralisant l’état des services, des timers et des journaux.",
				"Services et timers systemd --user pour orchestrer l’exécution, les redémarrages et les tâches planifiées.",
				"Exposition distante privée via Tailscale Serve sans ouvrir de ports publics sur le pare-feu.",
				"Sauvegardes chiffrées par GPG et assistant opérationnel Telegram HTTP-first.",
				"Architecture multi-dépôts découplée : l’infrastructure d’exploitation reste indépendante du code des outils hébergés.",
			],
			en: [
				"Local Fedora ops cockpit (:8766) surfacing service health, timer status and recent logs.",
				"systemd --user services and timers managing process lifecycle, restarts and scheduled jobs.",
				"Private remote access over Tailscale Serve without exposing public firewall ports.",
				"GPG-encrypted backups paired with an HTTP-first Telegram operations assistant.",
				"Decoupled multi-repo architecture separating host operations from hosted automation repositories.",
			],
		},
		architectureBullets: {
			fr: [
				"Unités et timers systemd --user pilotés par un cockpit Python/SQLite WAL sur :8766.",
				"Tunnel Tailscale Serve pour l’accès distant et sauvegardes automatisées chiffrées via GPG.",
			],
			en: [
				"systemd --user units and timers orchestrated by a Python/SQLite WAL ops cockpit on :8766.",
				"Tailscale Serve private ingress alongside automated GPG-encrypted backup archives.",
			],
		},
		roleBullets: {
			fr: [
				"Configuration de l’hôte Fedora, du cockpit :8766, des timers systemd, de Tailscale Serve et des sauvegardes GPG.",
			],
			en: [
				"Configured the Fedora host, :8766 ops cockpit, systemd timers, Tailscale Serve and GPG backup pipeline.",
			],
		},
		learnedBullets: {
			fr: [
				"Découpler les dépôts applicatifs de l’orchestration systemd évite qu’une mise à jour d’outil casse l’exploitation.",
				"Associer Tailscale Serve et GPG sécurise l’administration distante et les archives sans service tiers exposé.",
			],
			en: [
				"Decoupling application repos from systemd orchestration prevents tool updates from breaking host operations.",
				"Pairing Tailscale Serve with GPG secures remote ops and backups without exposing public endpoints.",
			],
		},
	},
];
