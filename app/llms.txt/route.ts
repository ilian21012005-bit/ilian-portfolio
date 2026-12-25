import { CONTACT } from "@/lib/contact";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
	const lines = [
		`# ${CONTACT.name} — Portfolio`,
		"",
		"> BUT 3 Computer Science student at Université Paris-Saclay (IUT d’Orsay, DACS track). Former infrastructure & security intern at Data-Tricks (fintech, La Défense, May–July 2026). Seeking a 4-month internship (18 January – 14 May 2027) in SOC, systems or network security in Île-de-France. Languages: French (native), English (B2).",
		"",
		"## Core Pages",
		`- [Home (FR)](${SITE_URL}/fr): Overview, internship briefing, featured projects and skills`,
		`- [Home (EN)](${SITE_URL}/en): English overview, internship briefing, featured projects and skills`,
		`- [All Projects (FR)](${SITE_URL}/fr/projets): Full catalog of systems, network, security and software work`,
		`- [All Projects (EN)](${SITE_URL}/en/projets): English full catalog of systems, network, security and software work`,
		`- [About (FR)](${SITE_URL}/fr/a-propos): Background, Data-Tricks internship and education`,
		`- [About (EN)](${SITE_URL}/en/a-propos): English background, Data-Tricks internship and education`,
		`- [Contact (FR)](${SITE_URL}/fr/contact): Direct contact form and coordinates`,
		`- [Contact (EN)](${SITE_URL}/en/contact): English direct contact form and coordinates`,
		"",
		"## Résumés & Profiles",
		`- [CV FR (PDF)](${SITE_URL}${CONTACT.cvUrl})`,
		`- [Résumé EN (PDF)](${SITE_URL}${CONTACT.cvUrlEn})`,
		`- [GitHub](${CONTACT.githubUrl})`,
		`- [LinkedIn](${CONTACT.linkedinUrl})`,
		"",
		"## Featured Case Studies & Open-Source Repositories",
		`- [Multi-site GNS3 lab (Data-Tricks) — FR](${SITE_URL}/fr/projets/lab-gns3-data-tricks) | [EN](${SITE_URL}/en/projets/lab-gns3-data-tricks): 3-site GNS3 topology (France, Tunisia, Cloud), inter-VLAN isolation (HR/Management), MikroTik CHR IPsec IKEv2 VPN (14/14 checks passed), GLPI Docker inventory lab`,
		`- [Attack analysis — MITRE ATT&CK, Wireshark, Suricata — FR](${SITE_URL}/fr/projets/analyse-attaques-mitre) | [EN](${SITE_URL}/en/projets/analyse-attaques-mitre): PCAP inspection (ARP scan T1046, FTP brute force, vsFTPd backdoor), ATT&CK mapping, Suricata rules`,
		`- [Business continuity & monitoring — FR](${SITE_URL}/fr/projets/continuite-supervision) | [EN](${SITE_URL}/en/projets/continuite-supervision): RTO/RPO risk analysis and Prometheus, Grafana, Nagios stack with PromQL exfiltration alerts`,
		`- [VaultDesk — FR](${SITE_URL}/fr/projets/vaultdesk) | [EN](${SITE_URL}/en/projets/vaultdesk) ([GitHub MIT](https://github.com/ilian21012005-bit/vaultdesk)): v0.3.0 published on GitHub Releases (wheel, sdist, CHECKSUMS.sha256) — local encrypted vault (AES-256-GCM, Argon2id, HKDF-SHA256, RAM-only SQLite FTS5, Bubblewrap PDF sandboxing, restore-backup/edit-doc/delete-doc/stats CLI, .ics deadlines & CSV ledger)`,
		`- [SnapVault — FR](${SITE_URL}/fr/projets/snapvault) | [EN](${SITE_URL}/en/projets/snapvault) ([GitHub MIT](https://github.com/ilian21012005-bit/snapvault)): v0.3.0 published on GitHub Releases (wheel, sdist, CHECKSUMS.sha256) — zero-dependency deduplicated CAS backup engine (Gear CDC benchmarks, SHA-256, atomic writes, anti-bitrot verification, restore-file & diff CLI/API/UI, GFS retention) in Python 3.12+ stdlib`,
		`- [Career Copilot FR — FR](${SITE_URL}/fr/projets/career-copilot-fr) | [EN](${SITE_URL}/en/projets/career-copilot-fr) ([GitHub AGPL-3.0](https://github.com/ilian21012005-bit/career-copilot-fr)): v6.1.0 published on PyPI and GitHub Releases (Chrome/Firefox MV3 extension ZIPs, SIL OFL 1.1 compliance) — local zero-PII job search platform (FastAPI, React 19, SQLite WAL/FTS5, Typst PDF, hardened Docker, SIRENE)`,
		`- [Karu — FR](${SITE_URL}/fr/projets/karu) | [EN](${SITE_URL}/en/projets/karu) ([GitHub MIT](https://github.com/ilian21012005-bit/karu)): v1.2.0 published on GitHub Releases (Karu-Setup-1.2.0.exe + SHA-256, NAudio 2.4.0, 5-partial MainWindow, CI Cobertura) — Windows .NET / NVIDIA NVENC replay buffer and LibVLC clip library`,
		`- [TaskbarClear — FR](${SITE_URL}/fr/projets/taskbar-clear) | [EN](${SITE_URL}/en/projets/taskbar-clear) ([GitHub MIT](https://github.com/ilian21012005-bit/taskbar-clear)): v1.4.1 published on GitHub Releases — zero-resident-process transparent Windows 11 taskbar via one-shot C++ XAML TAP DLL`,
		`- [ZeroStrike — FR](${SITE_URL}/fr/projets/zero-strike) | [EN](${SITE_URL}/en/projets/zero-strike) ([GitHub MIT](https://github.com/ilian21012005-bit/ZeroStrike)): v1.0.0 published on GitHub Releases (MIT + NOTICE.md, 1,328 duplicate Kenney files purged, WebP -95.5%, 0 prod vulns) — 40-player LAN multiplayer tactical shooter (Node.js, Socket.io, Phaser 3, SQLite, Docker)`,
		"",
	];

	return new Response(lines.join("\n"), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
}
