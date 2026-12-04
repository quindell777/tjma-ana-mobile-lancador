import { ChevronLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { BASE } from './config'

/** Barra de "app" aberto: faixa preta, voltar para Apps. */
export function AppBar({ title, right }: { title: ReactNode; right?: ReactNode }) {
  return (
    <header className="safe-top sticky top-0 z-30 flex items-center gap-2 border-b-2 border-ink-black bg-ink-black px-3 py-2.5 text-paper-white">
      <Link to={BASE + '/inicio'} className="flex h-9 items-center gap-0.5 rounded-[8px] bg-brand-600 pr-3 pl-1 font-mono text-[12px] font-w600 text-on-brand uppercase"><ChevronLeft size={18} /> Apps</Link>
      <span className="min-w-0 flex-1 truncate text-center font-serif text-[18px]">{title}</span>
      <span className="flex w-[72px] justify-end">{right}</span>
    </header>
  )
}
