import { useEffect, useState } from 'react';

type Entry = {
  id: string;
  version: string;
  title: string;
  summary: string;
  release_date: string | null;
  release_type: 'major' | 'minor' | 'patch';
  changes: { features?: string[]; improvements?: string[]; fixes?: string[] };
  is_reconstructed: boolean;
};

const endpoint = 'https://viohesitrhrtkulcdnqk.supabase.co/rest/v1/routehq_public_changelog';
const publicKey = 'sb_publishable_MCGMXtcnCTL5nuSoq8WOwA_-sQI3uVu';

function Logo() {
  return <a href="/" aria-label="RouteHQ home" className="inline-flex items-center gap-2.5 text-[#22231f]">
    <img src="/routehq-logo.svg" alt="" className="size-[42px] object-contain" />
    <span className="flex flex-col leading-none"><span className="text-[25px] font-extrabold tracking-[-1.2px]">Route<span className="text-[#f47721]">HQ</span></span><span className="mt-1 text-[9px] font-semibold tracking-[.12em] text-[#73796c]">BY WEB7</span></span>
  </a>;
}

export default function ChangelogPage() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<'all' | 'features' | 'improvements' | 'fixes'>('all');
  const [updated, setUpdated] = useState<Date | null>(null);

  const refresh = async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      const response = await fetch(endpoint + '?select=id,version,title,summary,release_date,release_type,changes,is_reconstructed&status=eq.published&order=release_date.desc.nullslast,created_at.desc', {
        headers: { apikey: publicKey, Accept: 'application/json' },
        cache: 'no-store',
      });
      if (!response.ok) throw new Error('Could not load the release history.');
      setEntries(await response.json() as Entry[]);
      setUpdated(new Date());
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Could not load the release history.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => void refresh(true), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const date = (value: string | null) => value
    ? new Date(value + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
    : 'Earlier release';
  const latest = entries[0];
  const visible = filter === 'all' ? entries : entries.filter(entry => (entry.changes?.[filter] ?? []).length > 0);
  const groups = [
    { key: 'features' as const, label: 'New features' },
    { key: 'improvements' as const, label: 'Improvements' },
    { key: 'fixes' as const, label: 'Fixes' },
  ];

  return <div className="min-h-screen bg-[#f8f7f1] text-[#292d24]">
    <header className="sticky top-0 z-40 border-b border-[#dddcd1] bg-[#f8f7f1]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-5 px-6 md:px-12"><Logo /><a href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#515747] hover:text-[#e16c1e]">← Back to RouteHQ</a></div>
    </header>
    <main className="mx-auto max-w-[1100px] px-6 pb-24 pt-16 md:px-12 md:pt-24">
      <div className="max-w-[760px]">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[.18em] text-[#68764e]">PRODUCT UPDATES · ROUTEHQ</p>
        <h1 className="text-5xl font-medium leading-[1.04] tracking-[-2.8px] sm:text-6xl md:text-[72px]">What’s new<span className="text-[#f47721]">.</span></h1>
        <p className="mt-7 max-w-[610px] text-base leading-7 text-[#62665b] md:text-lg">A running record of what we’re building, improving and fixing across RouteHQ. New production releases appear here automatically.</p>
      </div>

      {latest && <section className="mt-14 overflow-hidden rounded-xl border border-[#d8ddcd] bg-[#edf0e5]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#d7ddca] px-6 py-4 md:px-8"><span className="text-xs font-semibold uppercase tracking-[.14em] text-[#586748]">Latest release</span><span className="rounded-full bg-[#dce4d1] px-3 py-1 text-xs font-semibold text-[#526343]">Version {latest.version}</span></div>
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#6c7462]"><span>{date(latest.release_date)}</span><span>·</span><span className="uppercase tracking-wider">{latest.release_type} release</span></div>
          <h2 className="mt-4 max-w-[760px] text-3xl font-medium leading-tight tracking-[-1.3px] md:text-4xl">{latest.title}</h2>
          <p className="mt-4 max-w-[760px] text-sm leading-7 text-[#5e6656] md:text-base">{latest.summary}</p>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {groups.map(group => {
              const items = latest.changes?.[group.key] ?? [];
              return items.length ? <div key={group.key}><h3 className="mb-3 text-xs font-semibold uppercase tracking-[.13em] text-[#68764e]">{group.label}</h3><ul className="space-y-2.5">{items.map((item, index) => <li key={index} className="flex gap-2.5 text-sm leading-6 text-[#41483a]"><span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#e8792b]" />{item}</li>)}</ul></div> : null;
            })}
          </div>
        </div>
      </section>}

      <section className="mt-16">
        <div className="flex flex-col justify-between gap-5 border-b border-[#d9ddcf] pb-6 sm:flex-row sm:items-end">
          <div><p className="text-xs font-semibold uppercase tracking-[.16em] text-[#68764e]">Release history</p><h2 className="mt-2 text-2xl font-medium tracking-tight">The work, over time.</h2></div>
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter release history">
            {(['all', 'features', 'improvements', 'fixes'] as const).map(item => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={filter === item ? 'rounded-full bg-[#293126] px-3 py-2 text-xs font-semibold capitalize text-white' : 'rounded-full border border-[#d7dacd] px-3 py-2 text-xs font-semibold capitalize text-[#606657] hover:bg-[#ecefe5]'}>{item === 'all' ? 'All updates' : item}</button>)}
          </div>
        </div>

        {loading && <p className="py-12 text-sm text-[#72786c]">Loading release history…</p>}
        {!loading && error && <div className="mt-8 rounded-lg border border-[#e7c6b8] bg-[#fbefea] p-5 text-sm text-[#8b442b]"><p>{error}</p><button type="button" onClick={() => void refresh()} className="mt-3 font-semibold underline underline-offset-4">Try again</button></div>}
        {!loading && !error && visible.length === 0 && <p className="py-12 text-sm text-[#72786c]">No releases in this category yet.</p>}
        {!loading && !error && <div className="divide-y divide-[#e0e2d8]">
          {visible.map(entry => <article key={entry.id} className="grid gap-5 py-8 md:grid-cols-[145px_1fr] md:gap-10">
            <div className="flex items-start gap-3 md:block"><span className="inline-flex rounded bg-[#e9eddf] px-3 py-1.5 text-xs font-semibold text-[#596b48]">v{entry.version}</span><p className="pt-1 text-xs text-[#7b8075] md:pt-3">{date(entry.release_date)}</p></div>
            <div>
              <div className="flex flex-wrap items-center gap-2"><h3 className="text-xl font-semibold tracking-tight">{entry.title}</h3>{entry.is_reconstructed && <span className="rounded bg-[#eeeee7] px-2 py-1 text-[10px] font-medium text-[#73776b]">Earlier release</span>}</div>
              <p className="mt-2 max-w-[700px] text-sm leading-6 text-[#687064]">{entry.summary}</p>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {groups.filter(group => filter === 'all' || group.key === filter).map(group => {
                  const items = entry.changes?.[group.key] ?? [];
                  return items.length ? <div key={group.key}><p className="mb-2 text-[11px] font-semibold uppercase tracking-[.13em] text-[#68764e]">{group.label}</p><ul className="space-y-2">{items.map((item, index) => <li key={index} className="flex gap-2.5 text-sm leading-6 text-[#4d5448]"><span className="mt-[9px] size-1.5 shrink-0 rounded-full bg-[#a1ad8c]" />{item}</li>)}</ul></div> : null;
                })}
              </div>
            </div>
          </article>)}
        </div>}
      </section>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#d9ddcf] pt-5 text-xs text-[#7c8176]">
        <p>{updated ? 'Updated ' + updated.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : 'Release history'}. This page checks for new releases automatically.</p>
        <button type="button" onClick={() => void refresh()} disabled={loading} className="inline-flex items-center gap-2 font-semibold text-[#5c6c4c] hover:text-[#e16c1e] disabled:opacity-50">↻ Refresh updates</button>
      </div>
      <div className="mt-16 border-t border-[#d9ddcf] pt-7 text-sm text-[#72786c]"><a href="/" className="font-semibold text-[#586849] hover:text-[#e16c1e]">← Return to RouteHQ</a><span className="mx-3">·</span><a href="mailto:hello@routehq.com" className="hover:text-[#e16c1e]">Contact us</a></div>
    </main>
    <footer className="bg-[#252b24] px-6 py-7 text-xs text-[#bdc6b2] md:px-12"><div className="mx-auto flex max-w-[1100px] flex-wrap justify-between gap-3"><span>© {new Date().getFullYear()} RouteHQ. All rights reserved.</span><span>Built by Web7.</span></div></footer>
  </div>;
}
