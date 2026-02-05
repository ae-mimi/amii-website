import type { Metadata } from "next";
import ContentPage from "../../components/ContentPage";
import { getPageContent } from "../../lib/content";

const slug = "contact";

export function generateMetadata(): Metadata {
  const content = getPageContent(slug);
  return {
    title: content.title,
    description: content.description
  };
}

export default function ContactPage() {
  const content = getPageContent(slug);

  return (
    <ContentPage content={content}>
      <section className="rounded-3xl border border-slate-200 bg-white p-8">
        <h2 className="text-2xl font-semibold text-ink">Newsletter</h2>
        <p className="mt-2 text-slate-600">
          Subscribe for new releases, show announcements, and studio updates.
        </p>
        <div className="mt-6">
          <iframe
            title="Brevo signup form"
            className="h-[480px] w-full rounded-2xl border border-slate-200"
            src="https://sibforms.com/serve/YOUR_BREVO_FORM_ID"
          />
        </div>
      </section>
      <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-8">
        <h2 className="text-2xl font-semibold text-ink">Direct inquiries</h2>
        <p className="mt-2 text-slate-600">
          For licensing, bookings, or press, send a note to <strong>hello@amii.studio</strong>.
        </p>
      </section>
    </ContentPage>
  );
}
