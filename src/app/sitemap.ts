import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: BASE_URL,
			lastModified: "2026-11-25",
			changeFrequency: "yearly",
			priority: 1,
			alternates: {
				languages: {
					cs: `${BASE_URL}/cs`,
					en: `${BASE_URL}/en`,
					"x-default": `${BASE_URL}/cs`,
				},
			},
		},
	];
}
