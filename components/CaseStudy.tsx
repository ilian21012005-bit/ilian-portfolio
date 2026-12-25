import { ArrowUpRight } from "lucide-react";
import type { ResolvedProject } from "@/lib/projects";

export function CaseStudy({
	project,
	locale,
}: {
	project: ResolvedProject;
	locale: string;
}) {
	const en = locale === "en";

	if (project.slug === "lab-gns3-data-tricks") {
		return (
			<div className="case-study">
				<p className="detail-lead">{project.description}</p>
				<section>
					<h2>{en ? "The network problem" : "Le problème réseau"}</h2>
					<p>
						{en
							? "Model two offices and a cloud segment that can exchange authorized traffic while keeping HR and management isolated."
							: "Modéliser deux bureaux et un réseau cloud capables d’échanger les flux autorisés, tout en isolant les ressources humaines et l’administration."}
					</p>
				</section>
				<section>
					<h2>
						{en ? "Design and implementation" : "Conception et mise en place"}
					</h2>
					<p>
						{en
							? "In GNS3, I connected the France, Tunisia and cloud routers over a simulated WAN. Each office has its own VLANs and addressing plan; MikroTik CHR routers provide the firewall and IPsec IKEv2 tunnels."
							: "Dans GNS3, j’ai relié les routeurs France, Tunisie et Cloud par un WAN simulé. Chaque bureau possède ses VLAN et son plan d’adressage ; les routeurs MikroTik CHR assurent le filtrage et les tunnels IPsec IKEv2."}
					</p>
					<p>
						{en
							? "The management VLAN remains local; HR traffic is blocked between sites. RouterOS configurations and the GLPI lab procedures were documented."
							: "Le VLAN de gestion reste local et les échanges RH entre sites sont bloqués. Les configurations RouterOS et les procédures du lab GLPI ont été documentées."}
					</p>
				</section>
				<section>
					<h2>{en ? "What the tests showed" : "Ce que montrent les tests"}</h2>
					<div className="test-results">
						<div>
							<strong>{en ? "Allowed flows" : "Flux autorisés"}</strong>
							<span>
								{en
									? "Inter-site and cloud pings succeeded in the lab."
									: "Les pings inter-sites et vers le cloud ont réussi dans le lab."}
							</span>
						</div>
						<div>
							<strong>{en ? "Isolation" : "Isolation"}</strong>
							<span>
								{en
									? "HR and management requests failed as expected."
									: "Les requêtes RH et gestion ont échoué comme attendu."}
							</span>
						</div>
					</div>
					<p>
						{en
							? "The project documentation reports 14 compliant checks. ICMP tests validate these scenarios, not every possible security condition."
							: "La documentation du projet rapporte 14 contrôles conformes. Les tests ICMP valident ces scénarios, pas toutes les situations de sécurité possibles."}
					</p>
				</section>
				<section>
					<h2>{en ? "Scope and limits" : "Périmètre et limites"}</h2>
					<p>
						{en
							? "This is a simulated network, not the company’s production infrastructure. Real Internet access via NAT was not deployed."
							: "Il s’agit d’un réseau simulé, pas de l’infrastructure de production de l’entreprise. La sortie vers Internet réel par NAT n’a pas été déployée."}
					</p>
				</section>
			</div>
		);
	}

	if (project.slug === "analyse-attaques-mitre") {
		return (
			<div className="case-study investigation">
				<p className="detail-lead">{project.description}</p>
				<section>
					<h2>
						{en ? "Investigating the traffic" : "Enquêter dans le trafic"}
					</h2>
					<p>
						{en
							? "The coursework asked me to examine network captures, identify observable behavior and relate it to the ATT&CK framework."
							: "Les travaux pratiques consistaient à examiner des captures réseau, identifier des comportements observables et les relier au référentiel ATT&CK."}
					</p>
					<ol>
						<li>
							<strong>{en ? "Observe" : "Observer"}</strong>
							<span>
								{en
									? "Inspect the traffic in Wireshark: ARP discovery, FTP brute force and suspicious IRC or ICMP traffic."
									: "Examiner les échanges dans Wireshark : découverte ARP, force brute FTP et trafic IRC ou ICMP suspect."}
							</span>
						</li>
						<li>
							<strong>{en ? "Interpret" : "Interpréter"}</strong>
							<span>
								{en
									? "Compare the evidence with ATT&CK techniques and distinguish a suspicious signal from proof of intent."
									: "Comparer les observations aux techniques ATT&CK et distinguer un signal suspect d’une preuve d’intention."}
							</span>
						</li>
						<li>
							<strong>
								{en ? "Detect and report" : "Détecter et documenter"}
							</strong>
							<span>
								{en
									? "Work on Suricata rules and record indicators and hardening recommendations."
									: "Travailler sur des règles Suricata et formaliser les indicateurs et recommandations de durcissement."}
							</span>
						</li>
					</ol>
				</section>
				<section>
					<h2>{en ? "Limits of the exercise" : "Limites de l’exercice"}</h2>
					<p>
						{en
							? "This was coursework, not a production SOC investigation. The original lab captures and materials are not published here."
							: "Il s’agit de travaux pratiques, pas d’une investigation en SOC de production. Les captures et sujets originaux ne sont pas publiés ici."}
					</p>
				</section>
			</div>
		);
	}

	if (project.slug === "karu") {
		return (
			<div className="case-study">
				<p className="detail-lead">{project.description}</p>
				<section>
					<h2>
						{en
							? "A replay tool for Windows"
							: "Un outil de replay pour Windows"}
					</h2>
					<p>
						{en
							? "Karu keeps a rolling buffer of recent gameplay. A configurable hotkey saves a clip locally; a library then provides playback, tags, favorites and trimming."
							: "Karu conserve une mémoire tampon des dernières minutes de jeu. Un raccourci configurable enregistre le clip localement ; une bibliothèque permet ensuite de le lire, le classer et le découper."}
					</p>
				</section>
				<section>
					<h2>{en ? "How it is built" : "Comment il fonctionne"}</h2>
					<ul>
						<li>
							{en
								? "Windows screen capture through Desktop Duplication; FFmpeg and NVIDIA NVENC handle encoding."
								: "Capture de l’écran Windows avec Desktop Duplication ; FFmpeg et NVIDIA NVENC assurent l’encodage."}
						</li>
						<li>
							{en
								? "A .NET application manages the buffer, configuration, tray and library; LibVLC handles playback."
								: "Une application .NET gère le buffer, les réglages, la zone de notification et la bibliothèque ; LibVLC assure la lecture."}
						</li>
						<li>
							{en
								? "Optional OCR reads the Valorant killfeed for automatic highlights when the game has focus."
								: "Une détection OCR facultative du killfeed Valorant permet de produire des clips automatiques lorsque le jeu est au premier plan."}
						</li>
					</ul>
				</section>
				<section>
					<h2>
						{en ? "Distribution and limitations" : "Distribution et limites"}
					</h2>
					<p>
						{en
							? "The Windows installer is built through the repository’s release workflow. Capture requires a compatible NVIDIA GPU; performance depends on the machine and has not been quantified here."
							: "L’installateur Windows est produit par le workflow de publication du dépôt. La capture nécessite une carte NVIDIA compatible ; l’impact sur les performances dépend de la machine et n’a pas été chiffré ici."}
					</p>
					<p>
						<a
							href="https://github.com/ilian21012005-bit/karu"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5"
						>
							{en ? "GitHub repository (MIT)" : "Dépôt GitHub (MIT)"}
							<ArrowUpRight size={14} aria-hidden="true" />
						</a>
					</p>
				</section>
			</div>
		);
	}

	if (project.slug === "vaultdesk") {
		return (
			<div className="case-study">
				<p className="detail-lead">{project.description}</p>
				<section>
					<h2>
						{en
							? "Why keep everything in memory, with no cloud"
							: "Pourquoi tout garder en mémoire, sans cloud"}
					</h2>
					<p>
						{en
							? "Invoices, bank statements and renewal dates are sensitive records. VaultDesk only decrypts your database in RAM while you work (via SQLite deserialize) and re-seals everything to disk on close (via serialize), leaving no plaintext files behind."
							: "Les factures, relevés bancaires et échéances sont des documents sensibles. VaultDesk ne déchiffre la base de données qu’en mémoire vive pendant l’utilisation (via SQLite deserialize) puis la referme de façon atomique sur le disque à la sortie (via serialize), sans jamais laisser de fichiers lisibles en clair."}
					</p>
				</section>
				<section>
					<h2>
						{en
							? "Security controls under the hood"
							: "Les protections techniques sous le capot"}
					</h2>
					<ul>
						<li>
							{en
								? "Argon2id derives the master key from your passphrase, then HKDF-SHA256 splits four isolated subkeys (k_db, k_blob, k_id, k_audit) for AES-256-GCM encryption and a tamper-evident HMAC-SHA256 audit.jsonl log."
								: "Argon2id protège le mot de passe maître, puis HKDF-SHA256 sépare quatre sous-clés dédiées (k_db, k_blob, k_id, k_audit) pour chiffrer les données en AES-256-GCM et signer chaque action dans le journal audit.jsonl (HMAC-SHA256)."}
						</li>
						<li>
							{en
								? "PDF text extraction runs inside an isolated Bubblewrap (bwrap) sandbox with prlimit resource caps around pdftotext; monetary amounts use exact integer cents (Decimal) to avoid rounding drift."
								: "La lecture des PDF s’exécute dans une bulle isolée sans accès réseau ni fichiers hôtes (Bubblewrap / bwrap + prlimit autour de pdftotext) ; les montants sont calculés en centimes exacts (Decimal) pour éviter toute erreur d’arrondi."}
						</li>
						<li>
							{en
								? "The local 127.0.0.1 Starlette interface uses a one-time launch URL, HttpOnly/SameSite=Strict session cookies, a RAM CSRF token and a strict Content-Security-Policy."
								: "L’interface web locale (127.0.0.1 sous Starlette) s’ouvre avec un lien à usage unique, des cookies HttpOnly/SameSite=Strict, un jeton CSRF en RAM et une politique CSP stricte."}
						</li>
					</ul>
				</section>
				<section>
					<h2>
						{en
							? "Portable backup, exports and repository"
							: "Sauvegarde portable, exports et dépôt"}
					</h2>
					<p>
						{en
							? "Portable encrypted .tar.gz archives (with SHA-256 manifest) can be verified directly in memory without extracting plaintext files to disk and atomically restored via vaultdesk restore-backup, alongside RFC 5545 .ics deadline exports and formula-safe CSV ledger exports. Published under the MIT license; Bubblewrap sandboxing targets Linux hosts."
							: "Les sauvegardes chiffrées (.tar.gz avec manifeste SHA-256) peuvent être vérifiées directement en mémoire sans rien extraire sur le disque et restaurées atomiquement via vaultdesk restore-backup, aux côtés des exports calendrier .ics (RFC 5545) et CSV protégés contre l’injection de formules. Publié sous licence MIT ; l’isolation Bubblewrap cible Linux."}
					</p>
					<p>
						<a
							href="https://github.com/ilian21012005-bit/vaultdesk"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5"
						>
							{en ? "GitHub repository (MIT)" : "Dépôt GitHub (MIT)"}
							<ArrowUpRight size={14} aria-hidden="true" />
						</a>
					</p>
				</section>
			</div>
		);
	}

	if (project.slug === "snapvault") {
		return (
			<div className="case-study">
				<p className="detail-lead">{project.description}</p>
				<section>
					<h2>
						{en
							? "Backups without duplicates or external dependencies"
							: "Sauvegarder sans doublons et sans dépendances"}
					</h2>
					<p>
						{en
							? "Many backup tools require installing heavy software before you can recover a single file. SnapVault uses only the Python 3.12+ standard library: it splits files into variable blocks (64-bit Gear CDC, 64 to 512 KiB), compresses them with zlib and stores each unique block once by its SHA-256 fingerprint."
							: "Beaucoup d’outils de sauvegarde imposent de réinstaller un logiciel complet avant de pouvoir récupérer un fichier. SnapVault repose uniquement sur Python 3.12+ de base : il découpe les fichiers en blocs variables (Gear CDC 64–512 Kio), les compresse (zlib) et ne stocke chaque bloc unique qu’une seule fois grâce à son empreinte SHA-256."}
					</p>
				</section>
				<section>
					<h2>
						{en
							? "Protection against power loss and silent corruption"
							: "Protection contre les coupures et la corruption"}
					</h2>
					<ul>
						<li>
							{en
								? "Crash-safe atomic writes (tempfile, fsync, 0600 permissions and os.replace) ensure no half-written file or manifest can corrupt the backup store."
								: "Les écritures atomiques (tempfile, fsync, mode 0600 et os.replace) empêchent qu’une coupure de courant ne laisse un fichier tronqué."}
						</li>
						<li>
							{en
								? "The verify scrub command checks stored blocks against SHA-256 manifests to catch silent disk degradation (bitrot), while doctor checks overall repository health."
								: "La commande verify recalcule les empreintes SHA-256 pour repérer les données abîmées avec le temps (bitrot), tandis que doctor contrôle l’état général du dépôt."}
						</li>
						<li>
							{en
								? "Multi-period retention pruning (GFS), single-file recovery (restore-file CLI) and path-validated restores are available from both the CLI and the local web dashboard."
								: "Le tri des anciennes sauvegardes sur plusieurs périodes (GFS), la récupération d’un fichier précis (commande CLI restore-file) et la restauration sécurisée sont accessibles en ligne de commande ou via le tableau de bord web local."}
						</li>
					</ul>
				</section>
				<section>
					<h2>{en ? "Repository and limits" : "Dépôt et périmètre"}</h2>
					<p>
						{en
							? "Open-source (MIT) engine designed for local disks and removable drives; remote cloud object-store sync is intentionally outside its current scope."
							: "Moteur open source (MIT) conçu pour les disques locaux et supports amovibles ; la synchronisation vers un stockage cloud distant n’est volontairement pas intégrée."}
					</p>
					<p>
						<a
							href="https://github.com/ilian21012005-bit/snapvault"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5"
						>
							{en ? "GitHub repository (MIT)" : "Dépôt GitHub (MIT)"}
							<ArrowUpRight size={14} aria-hidden="true" />
						</a>
					</p>
				</section>
			</div>
		);
	}

	if (project.slug === "career-copilot-fr") {
		return (
			<div className="case-study">
				<p className="detail-lead">{project.description}</p>
				<section>
					<h2>
						{en
							? "Keep control of your job search locally"
							: "Garder le contrôle de sa recherche d’emploi en local"}
					</h2>
					<p>
						{en
							? "Instead of spreading listings across spreadsheets or uploading personal data to external trackers, Career Copilot FR gathers internships, apprenticeships and student jobs in a single local AGPL-3.0 Python 3.12+ workspace backed by SQLite WAL/FTS5."
							: "Plutôt que d’éparpiller ses candidatures dans des tableurs ou de confier son profil à des sites tiers, Career Copilot FR rassemble offres, notes et relances dans un seul outil local sous Python 3.12+ (licence AGPL-3.0, base SQLite WAL/FTS5)."}
					</p>
				</section>
				<section>
					<h2>{en ? "How it helps day to day" : "Ce qu’il fait concrètement"}</h2>
					<ul>
						<li>
							{en
								? "Dual-zone geographic filtering and an explainable (XAI) score showing clearly why each offer matches your profile."
								: "Filtrage sur deux zones géographiques et score transparent (XAI) indiquant critère par critère pourquoi une offre correspond au profil."}
						</li>
						<li>
							{en
								? "Local 0600 PDF CV vault and Typst A4 cover-letter compilation alongside SME prospecting backed by SIRENE, France Travail v2 and La Bonne Boîte v2."
								: "Coffre CV PDF local (0600) et compilation locale de lettres A4 via Typst, complétés par la prospection PME (SIRENE, France Travail v2, La Bonne Boîte v2)."}
						</li>
						<li>
							{en
								? "Local React 19 / FastAPI UI (127.0.0.1:8765), hardened Docker setup (read-only, non-root), MV3 browser extension, MCP stdio server and a static GitHub Pages sandbox (Alex Martin demo profile, zero registration)."
								: "Interface React 19 / FastAPI locale (127.0.0.1:8765), déploiement Docker durci (read-only, non-root), extension MV3, serveur MCP stdio et démo interactive en ligne sans inscription (profil fictif Alex Martin)."}
						</li>
					</ul>
				</section>
				<section>
					<h2>{en ? "Repository and live demo" : "Dépôt et démo"}</h2>
					<p className="flex flex-wrap gap-6">
						<a
							href="https://github.com/ilian21012005-bit/career-copilot-fr"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5"
						>
							{en ? "GitHub repository (AGPL-3.0)" : "Dépôt GitHub (AGPL-3.0)"}
							<ArrowUpRight size={14} aria-hidden="true" />
						</a>
						<a
							href="https://ilian21012005-bit.github.io/career-copilot-fr/"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1.5"
						>
							{en ? "Open static sandbox demo" : "Ouvrir la démo statique"}
							<ArrowUpRight size={14} aria-hidden="true" />
						</a>
					</p>
				</section>
			</div>
		);
	}

	if (project.slug === "continuite-supervision") {
		return (
			<div className="case-study investigation">
				<p className="detail-lead">{project.description}</p>
				<section>
					<h2>
						{en
							? "Why checking if a server is online is not enough"
							: "Pourquoi vérifier qu’un serveur répond ne suffit pas"}
					</h2>
					<p>
						{en
							? "A site can still respond normally while someone is silently copying gigabytes of data overnight. In the R5B08 coursework, we combined business continuity targets (RTO/RPO) with Nagios uptime probes and Prometheus/Grafana resource monitoring."
							: "Un serveur peut continuer à répondre normalement alors qu’une copie massive de données a lieu en silence la nuit. Dans le cadre de l’UE R5B08, nous avons associé des objectifs de reprise après panne (RTO/RPO) à deux niveaux de surveillance complémentaires : Nagios et Prometheus/Grafana."}
					</p>
					<div className="test-results">
						<div>
							<strong>{en ? "Service checks (Nagios)" : "Disponibilité (Nagios)"}</strong>
							<span>
								{en
									? "Stays green as long as applications answer on their ports, even during an overnight bulk transfer."
									: "Reste au vert tant que les services répondent sur leurs ports, même pendant un vol de données nocturne."}
							</span>
						</div>
						<div>
							<strong>{en ? "System metrics (Prometheus)" : "Activité réelle (Prometheus)"}</strong>
							<span>
								{en
									? "Alerts on user CPU above 70% and sustained outbound eth0 traffic over 1 minute (for: 1m), validated under stress-ng."
									: "Déclenche une alerte si le processeur dépasse 70 % ou si le débit sortant (eth0) reste élevé pendant 1 minute (for: 1m), validé sous charge (stress-ng)."}
							</span>
						</div>
					</div>
				</section>
				<section>
					<h2>{en ? "Scope and limits" : "Périmètre et limites"}</h2>
					<p>
						{en
							? "Academic lab project completed in pairs; thresholds and alert rules were tested under synthetic load rather than production traffic."
							: "Projet académique réalisé en binôme ; les seuils et règles d’alerte ont été validés sous charge synthétique (stress-ng) et non sur un trafic de production."}
					</p>
				</section>
			</div>
		);
	}

	return null;
}
