import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { fmt, todayLabel, totals } from '../pje'
import { TOOLS } from '../tools'
import { block, Gavel, Mark } from './brand'
import { BASE } from './config'

const TINTS = ['bg-brand-600', 'bg-sky-100', 'bg-indigo-50', 'bg-paper-white', 'bg-success-50']

/** Início m5: busca, widgets (martelo 3D e números) e a grade de apps com todas as ferramentas. */
export function Home() {
  const [q, setQ] = useState('')
  const apps = TOOLS.filter((t) => (t.label + t.desc).toLowerCase().includes(q.toLowerCase()))
  const stats = [
    { n: totals.primeiro, l: '1º grau', to: '/assistente' },
    { n: totals.segundo, l: '2º grau', to: '/assistente' },
    { n: totals.assinar, l: 'assinar', to: '/minutadora' },
    { n: totals.minhas, l: 'minhas', to: '/alertas' },
  ]
  return (
    <div className="anim-fade flex flex-col gap-5 px-4 pt-3">
      <header className="safe-top flex items-center justify-between">
        <span className="flex items-center gap-2"><Mark size={34} /><span className="font-serif text-[22px] leading-none">ANA</span></span>
        <span className="font-mono text-[12px] uppercase">{todayLabel().split(',')[0]}</span>
      </header>

      <label className={cn(block, 'flex h-12 items-center gap-2 rounded-[10px] px-3')}>
        <Search size={19} strokeWidth={2.4} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar app…" aria-label="Buscar app" className="h-full flex-1 bg-transparent text-[16px] outline-none" />
      </label>

      {!q && (
        <div className="grid grid-cols-2 gap-3">
          <Link to={BASE + '/assistente'} className={cn(block, 'relative row-span-2 flex aspect-[1/2.05] flex-col overflow-hidden rounded-[14px] bg-brand-600 p-3')}>
            <span className="font-mono text-[11px] uppercase">Widget · ANA</span>
            <Gavel size={190} className="-mx-6 mt-1" />
            <span className="mt-auto font-serif text-[24px] leading-[0.95]">Falar com a <em>ANA</em></span>
          </Link>
          {stats.slice(0, 2).map((s) => (
            <Link key={s.l} to={BASE + s.to} className={cn(block, 'flex flex-col justify-between rounded-[14px] p-3')}>
              <span className="font-mono text-[11px] uppercase">{s.l}</span>
              <span className="font-serif text-[34px] leading-none tabular-nums">{fmt(s.n)}</span>
              <span className="font-mono text-[11px]">tarefas abertas</span>
            </Link>
          ))}
          <div className="col-span-2 grid grid-cols-2 gap-3">
            {stats.slice(2).map((s) => (
              <Link key={s.l} to={BASE + s.to} className={cn(block, 'flex items-baseline justify-between rounded-[14px] p-3')}>
                <span className="font-mono text-[11px] uppercase">{s.l}</span>
                <span className="font-serif text-[26px] leading-none tabular-nums">{fmt(s.n)}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      <section>
        <h2 className="mb-3 flex items-center justify-between font-serif text-[20px]">Apps <span className="font-mono text-[12px] font-normal">{apps.length}</span></h2>
        <div className="grid grid-cols-4 gap-x-2 gap-y-4">
          {apps.map((t, i) => (
            <Link key={t.slug} to={`${BASE}/${t.slug}`} className="flex flex-col items-center gap-1.5">
              <span className={cn('grid size-[62px] place-items-center rounded-[14px] border-2 border-ink-black shadow-[3px_3px_0_var(--color-ink-black)] transition-transform active:translate-x-[2px] active:translate-y-[2px] active:shadow-none', TINTS[i % TINTS.length])}>
                <t.icon size={26} strokeWidth={2.1} />
              </span>
              <span className="w-full truncate text-center text-[11.5px] font-w600">{t.short}</span>
            </Link>
          ))}
          {apps.length === 0 && <p className="col-span-4 font-mono text-[13px]">Nenhum app para “{q}”.</p>}
        </div>
      </section>
    </div>
  )
}
