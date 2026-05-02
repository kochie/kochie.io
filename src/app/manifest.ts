import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kochie Engineering / Studio",
    short_name: "kochie.io",
    description: "A studio of one. Melbourne.",
    start_url: "/",
    display: "standalone",
    background_color: "#F4EDD9",
    theme_color: "#1F2933",
    icons: [{ src: "/favicon.ico", sizes: "any" }],
  };
}
