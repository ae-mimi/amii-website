import type { Metadata } from "next";
import ContentPage from "../../components/ContentPage";
import { getPageContent } from "../../lib/content";

const slug = "music";

export function generateMetadata(): Metadata {
  const content = getPageContent(slug);
  return {
    title: content.title,
    description: content.description
  };
}

export default function MusicPage() {
  const content = getPageContent(slug);

  return (
    <ContentPage content={content}>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          {
            title: "Midnight Bloom EP",
            copy: "A cinematic EP blending modular synths with sweeping strings.",
            link: "https://open.spotify.com"
          },
          {
            title: "Aurora Sessions",
            copy: "Live-recorded improvisations from the AMII studio.",
            link: "https://bandcamp.com"
          }
        ].map((release) => (
          <article key={release.title} className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="text-xl font-semibold text-ink">{release.title}</h3>
            <p className="mt-2 text-slate-600">{release.copy}</p>
            <a
              className="mt-4 inline-flex text-sm font-semibold text-pulse"
              href={release.link}
              rel="noreferrer"
              target="_blank"
            >
              Listen now →
            </a>
          </article>
        ))}
      </div>
    </ContentPage>
  );
}
