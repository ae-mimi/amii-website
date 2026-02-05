import { PageContent } from "../lib/content";

export default function ContentPage({ content, children }: { content: PageContent; children?: React.ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-4xl px-6 py-16">
      <div className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">AMII Studio</p>
          <h1 className="text-4xl font-semibold text-ink md:text-5xl">{content.title}</h1>
          <p className="text-lg text-slate-600">{content.description}</p>
        </div>
        <div
          className="prose-content space-y-4"
          dangerouslySetInnerHTML={{ __html: content.body }}
        />
        {children}
      </div>
    </section>
  );
}
