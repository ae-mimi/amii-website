export default function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-medium text-ink">AMII</p>
          <p>Minimalist music studio &amp; artist hub.</p>
        </div>
        <div className="space-y-1 text-right">
          <p>Management: hello@amii.studio</p>
          <p>© {new Date().getFullYear()} AMII. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
