import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/seo.data";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.title,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#09070f",
    theme_color: "#09070f",
    lang: "pt-BR",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/assets/img/logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
