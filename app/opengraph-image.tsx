import {
	OG_IMAGE_CONTENT_TYPE,
	OG_IMAGE_SIZE,
	renderPortfolioOgImage,
} from "@/lib/og-image";

export const runtime = "edge";
export const alt =
	"Ilian El Bouazzaoui Prieur — Stage SOC, Systèmes & Réseaux";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpenGraphImage() {
	return renderPortfolioOgImage("fr");
}
