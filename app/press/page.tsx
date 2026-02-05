import type { Metadata } from "next";
import ContentPage from "../../components/ContentPage";
import { getPageContent } from "../../lib/content";

const slug = "press";

export function generateMetadata(): Metadata {
  const content = getPageContent(slug);
  return {
    title: content.title,
    description: content.description
  };
}

export default function PressPage() {
  const content = getPageContent(slug);

  return (
    <ContentPage content={content}>
      <div className="grid gap-6 md:grid-cols-2">
        {[
          {
            outlet: "Synth Quarterly",
            quote: "AMII's compositions feel like sunrise over a city that never sleeps.",
            link: "https://example.com"
          },
          {
            outlet: "The Ambient Review",
            quote: "A restrained yet powerful catalog of cinematic soundscapes.",
            link: "https://example.com"
          }
        ].map((item) => (
          <article key={item.outlet} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.outlet}</p>
            <p className="mt-3 text-lg font-medium text-ink">“{item.quote}”</p>
            <a
              className="mt-4 inline-flex text-sm font-semibold text-pulse"
              href={item.link}
              rel="noreferrer"
              target="_blank"
            >
              Read coverage →
            </a>
          </article>
        ))}
      </div>
    </ContentPage>
  );
}
