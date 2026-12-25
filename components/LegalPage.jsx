import Link from 'next/link';

export default function LegalPage({ title, updated, summary, children }) {
  return (
    <div className="min-h-[100dvh] bg-white">
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-12 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-deepblue transition hover:text-secondary"
        >
          <span aria-hidden="true">&larr;</span> Back to Moniilog
        </Link>

        <header className="mt-10 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
            Moniilog
          </p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-slate-600">Last updated {updated}</p>
          {summary && <p className="mt-6 text-lg leading-relaxed text-slate-600">{summary}</p>}
        </header>

        <div className="legal-prose mt-4">{children}</div>

        <footer className="mt-16 border-t border-slate-200 pt-8 text-sm text-slate-600">
          <p>
            Questions about this document? Email{' '}
            <a href="mailto:mbahlesky4@gmail.com" className="text-deepblue underline hover:text-secondary">
              mbahlesky4@gmail.com
            </a>
            .
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="underline hover:text-secondary">Privacy Policy</Link>
            <Link href="/terms" className="underline hover:text-secondary">Terms of Use</Link>
            <Link href="/data-deletion" className="underline hover:text-secondary">Delete your data</Link>
          </div>
          <p className="mt-6">&copy; 2026 Moniilog. All Rights Reserved.</p>
        </footer>
      </div>
    </div>
  );
}
