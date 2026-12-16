import type { Metadata } from "next";
import { Raleway, Courgette } from "next/font/google";
import { BASE_URL } from "@/lib/constants";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/header/Header";
import Footer from "@/components/layout/footer/Footer";
import { setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/scss/globals.scss";

const raleway = Raleway({
	variable: "--font-raleway",
	subsets: ["latin", "latin-ext"],
});

const courgette = Courgette({
	variable: "--font-courgette",
	weight: ["400"],
	subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
	metadataBase: new URL(BASE_URL),
	// TODO: learn this
	title: {
		template: "%s | Hilot Wellness Masáž",
		default: "Filipínská masáž Kladno | Hilot Wellness Masáž",
	},
};

export function generateStaticParams() {
	return routing.locales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

export default async function LocaleLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const { locale } = await params;
	if (!hasLocale(routing.locales, locale)) notFound();

	setRequestLocale(locale);

	return (
		<html lang={locale} className={`${raleway.variable} ${courgette.variable}`}>
			<body>
				<NextIntlClientProvider locale={locale}>
					<Header />
					{children}
					<Footer />
				</NextIntlClientProvider>
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}
