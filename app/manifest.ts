import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Tayyab Ali — AI Engineer and Full Stack Developer",
    short_name: "Tayyab Ali",
    description:
      "AI chatbots, RAG systems, AI automation and web apps by Tayyab Ali, remote worldwide.",
    start_url: "/",
    display: "standalone",
    background_color: "#070b14",
    theme_color: "#070b14",
    icons: [{ src: "/tayyab-ali.jpg", sizes: "512x512", type: "image/jpeg" }],
  };
}
