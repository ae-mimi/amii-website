import type { Metadata } from "next";
import ContentPage from "../../components/ContentPage";
import { getPageContent } from "../../lib/content";

const slug = "about";

export function generateMetadata(): Metadata {
  const content = getPageContent(slug);
  return {
    title: content.title,
    description: content.description
  };
}

export default function AboutPage() {
  const content = getPageContent(slug);

  return (
    <ContentPage content={content}>
      <div className="rounded-3xl border border-slate-200 bg-white p-8">
        <h2 className="text-2xl font-semibold text-ink">Studio values</h2>
        <ul className="mt-4 space-y-3 text-slate-600">
          <li>Purposeful sound design rooted in emotion.</li>
          <li>Collaborative workflows with film and media partners.</li>
          <li>Sustainable touring with boutique performance setups.</li>
        </ul>
      </div>
    </ContentPage>
  );
}
