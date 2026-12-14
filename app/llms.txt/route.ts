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
		`- [About (FR)](${SITE_URL}/fr/a-propos): Background, Data-Tricks internship and education`,
		`- [Contact (FR)](${SITE_URL}/fr/contact): Direct contact form and coordinates`,
		"",
		"## Résumés & Profiles",
		`- [CV FR (PDF)](${SITE_URL}${CONTACT.cvUrl})`,
		`- [Résumé EN (PDF)](${SITE_URL}${CONTACT.cvUrlEn})`,
		`- [GitHub](${CONTACT.githubUrl})`,
		`- [LinkedIn](${CONTACT.linkedinUrl})`,
		"",
		"## Featured Case Studies",
		`- [Multi-site GNS3 lab (Data-Tricks)](${SITE_URL}/fr/projets/lab-gns3-data-tricks): 3-site GNS3 topology (France, Tunisia, Cloud), inter-VLAN isolation (HR/Management), MikroTik CHR IPsec IKEv2 VPN (14/14 checks passed), GLPI Docker inventory lab`,
		`- [Attack analysis — MITRE ATT&CK, Wireshark, Suricata](${SITE_URL}/fr/projets/analyse-attaques-mitre): PCAP inspection (ARP scan T1046, FTP brute force, vsFTPd backdoor), ATT&CK mapping, Suricata rules`,
		`- [Business continuity & monitoring](${SITE_URL}/fr/projets/continuite-supervision): RTO/RPO risk analysis and Prometheus, Grafana, Nagios stack with PromQL exfiltration alerts`,
		`- [VaultDesk](${SITE_URL}/fr/projets/vaultdesk): Local encrypted vault (AES-256-GCM, Argon2id, HKDF-SHA256, RAM-only SQLite FTS5, Bubblewrap PDF sandboxing)`,
		`- [SnapVault](${SITE_URL}/fr/projets/snapvault): Deduplicated CAS backup engine (Gear CDC, SHA-256, atomic writes, anti-bitrot verification) in Python 3.12+ stdlib`,
		"",
	];

	return new Response(lines.join("\n"), {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
}
