import type { MetadataRoute } from "next";

/** What phones and computers use when someone installs the site as an app. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "OGONI HR HUB",
    short_name: "OGONI HR HUB",
    description: "Connecting People, Skills, Businesses and Opportunities.",
    // Signed-in people are sent on to their dashboard by proxy.ts.
    start_url: "/login",
    scope: "/",
    display: "standalone",
    background_color: "#f7f8f5",
    theme_color: "#145c3a",
    icons: [
      { src: "/icons/app-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/app-512.png", sizes: "512x512", type: "image/png" },
      // Android cuts this one into a circle or square, so it has more space around it.
      {
        src: "/icons/app-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    // Shown when someone holds the app icon. proxy.ts sends each person to their own page.
    shortcuts: [
      {
        name: "Dashboard",
        url: "/login",
        icons: [{ src: "/icons/shortcut-dashboard.png", sizes: "96x96" }],
      },
      {
        name: "Messages",
        url: "/login?open=messages",
        icons: [{ src: "/icons/shortcut-messages.png", sizes: "96x96" }],
      },
    ],
  };
}
