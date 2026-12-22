import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Treatments from "@/components/Treatments/Treatments";
import Contacts from "@/components/Contacts/Contacts";
import { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import styles from "./page.module.scss";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "home.meta" });
	const languages = Object.fromEntries(
		routing.locales.map((l) => [l, `/${l}`]),
	);

	return {
		title: t("title"),
		description: t("description"),
		alternates: {
			canonical: `/${locale}`,
			languages: {
				...languages,
				"x-default": `/${routing.defaultLocale}`,
			},
		},
		// TODO: learn this
		openGraph: {
			title: t("title"),
			description: t("description"),
			siteName: "Filipínská Hilot Wellness Masáž",
			locale: locale === "cs" ? "cs_CZ" : "en_US",
			url: `/${locale}`,
			type: "website",
			images: [
				{
					url: "/filipinska-masaz-og.png",
					width: 1200,
					height: 630,
					alt: t("title"),
				},
			],
		},
	};
}

const jsonLd = {
	"@context": "https://schema.org",
	"@type": "HealthAndBeautyBusiness",
	name: "Filipínská Hilot Wellness Masáž",
	url: "https://www.filipinskamasaz.cz/cs",
	telephone: "+420604114502",
	priceRange: "450–2300 Kč",
	address: {
		"@type": "PostalAddress",
		streetAddress: "Dr. Vrbenského 22",
		postalCode: "272 01",
		addressLocality: "Kladno",
		addressCountry: "CZ",
	},
	openingHoursSpecification: [
		{
			"@type": "OpeningHoursSpecification",
			dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
			opens: "09:00",
			closes: "20:00",
		},
		{
			"@type": "OpeningHoursSpecification",
			dayOfWeek: ["Friday", "Saturday"],
			opens: "09:00",
			closes: "21:00",
		},
	],
};

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<main className={styles.page}>
				<Hero />
				<About />
				<Treatments />
				<Contacts />
			</main>
		</>
	);
}
