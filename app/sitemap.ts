import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    "pt-BR": `${SITE_URL}/pt`,
    en: `${SITE_URL}/en`,
    "x-default": `${SITE_URL}/pt`,
  };

  return [
    {
      url: `${SITE_URL}/pt`,
      alternates: { languages },
    },
    {
      url: `${SITE_URL}/en`,
      alternates: { languages },
    },
  ];
}