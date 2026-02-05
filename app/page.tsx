import type { Metadata } from "next";
import ContentPage from "../components/ContentPage";
import { getPageContent } from "../lib/content";

const slug = "home";

export function generateMetadata(): Metadata {
  const content = getPageContent(slug);
  return {
    title: content.title,
    description: content.description
  };
}

export default function HomePage() {
  const content = getPageContent(slug);

  return (
    <ContentPage content={content}>
      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-2xl font-semibold text-ink">Featured release</h2>
        <p className="mt-3 text-slate-600">
          “Midnight Bloom” is a 6-track EP exploring modular textures and cinematic strings. Available on all
          streaming platforms.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            className="rounded-full bg-ink px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
            href="https://open.spotify.com"
            rel="noreferrer"
            target="_blank"
          >
            Listen on Spotify
          </a>
          <a
            className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-ink transition hover:border-slate-400"
            href="https://music.apple.com"
            rel="noreferrer"
            target="_blank"
          >
            Apple Music
          </a>
        </div>
      </section>
    </ContentPage>
  );
}
