import { ImageResponse } from "next/og";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
export const OG_IMAGE_CONTENT_TYPE = "image/png";

export function renderPortfolioOgImage(locale: string) {
	const en = locale.startsWith("en");
	return new ImageResponse(
		<div
			style={{
				width: "100%",
				height: "100%",
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				padding: "64px 80px",
				background: "#f3f1ea",
				color: "#131311",
				borderTop: "8px solid #b8320f",
			}}
		>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					fontSize: 18,
					color: "#55534d",
					borderBottom: "1px solid #d4cfc3",
					paddingBottom: 20,
				}}
			>
				<span style={{ color: "#131311", fontWeight: 600 }}>
					ILIAN / PORTFOLIO
				</span>
				<span>
					{en
						? "PARIS-SACLAY · COMPUTER SCIENCE"
						: "PARIS-SACLAY · BUT INFORMATIQUE"}
				</span>
			</div>
			<div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
				<span style={{ fontSize: 24, color: "#b8320f", fontWeight: 600 }}>
					Ilian El Bouazzaoui Prieur
				</span>
				<span
					style={{
						fontSize: 82,
						lineHeight: 1.06,
						letterSpacing: -3,
						fontWeight: 700,
					}}
				>
					{en ? "Systems. Networks." : "Systèmes. Réseaux."}
				</span>
				<span
					style={{
						fontSize: 82,
						lineHeight: 1.06,
						letterSpacing: -3,
						color: "#b8320f",
						fontStyle: "italic",
					}}
				>
					{en ? "Cybersecurity." : "Cybersécurité."}
				</span>
			</div>
			<div
				style={{
					display: "flex",
					justifyContent: "space-between",
					borderTop: "1px solid #d4cfc3",
					paddingTop: 22,
					fontSize: 20,
					color: "#55534d",
				}}
			>
				<span>
					{en
						? "SOC · Infrastructure · Detection · Software"
						: "SOC · Infrastructure · Détection · Développement"}
				</span>
				<span style={{ color: "#131311", fontWeight: 600 }}>
					{en ? "Internship Jan–May 2027" : "Stage jan.–mai 2027"}
				</span>
			</div>
		</div>,
		OG_IMAGE_SIZE,
	);
}
