import type { Metadata } from "next";
import "./globals.css";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";

export const metadata: Metadata = {
  title: {
    default: "AMII Studio",
    template: "%s | AMII Studio"
  },
  description: "AMII is a minimalist music studio and artist hub with a focus on cinematic soundscapes.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "AMII Studio",
    description: "Minimalist music studio and artist hub.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "AMII Studio",
    description: "Minimalist music studio and artist hub."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-fog">
        <div className="flex min-h-screen flex-col">
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
