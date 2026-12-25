import { getLocale, getTranslations } from "next-intl/server";
import { NotFoundScreen } from "@/components/NotFoundScreen";

export default async function NotFound() {
	const [locale, t] = await Promise.all([
		getLocale(),
		getTranslations("NotFound"),
	]);

	return (
		<NotFoundScreen
			code={t("code")}
			label={t("label")}
			back={t("back")}
			href={`/${locale}`}
		/>
	);
}
