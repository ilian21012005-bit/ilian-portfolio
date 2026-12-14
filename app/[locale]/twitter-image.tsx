import {
	OG_IMAGE_CONTENT_TYPE,
	OG_IMAGE_SIZE,
	renderPortfolioOgImage,
} from "@/lib/og-image";

export const alt = "Ilian El Bouazzaoui Prieur — Portfolio";
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default async function Image({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	return renderPortfolioOgImage(locale);
}
