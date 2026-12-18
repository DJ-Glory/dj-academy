import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "Affection The DJ Academy", short_name: "Affection DJ", start_url: "/", display: "standalone", background_color: "#07080d", theme_color: "#07080d", icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }] };
}
