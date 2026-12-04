import { BarChart3, BookMarked, LayoutGrid, MessageSquare } from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { MarkContext, useThemeClass } from '../brand'
import { fixedCol, Frame } from '../Frame'
import { useChat } from '../useChat'
import { Mark } from './brand'
import { BASE } from './config'

const DOCK = [
  { to: '/inicio', label: 'Apps', icon: LayoutGrid },
  { to: '/assistente', label: 'ANA', icon: MessageSquare },
  { to: '/prompts-tjma', label: 'Prompts', icon: BookMarked },
  { to: '/indicadores', label: 'Painel', icon: BarChart3 },
]

/** m5 · Lançador — tela de apps com widgets, ferramentas abrem como apps; dock embaixo. */
export function Shell() {
  useThemeClass('theme-m5', '#ffd000')
  const chat = useChat()
  return (
    <MarkContext.Provider value={Mark}>
      <Frame backdrop="repeating-linear-gradient(45deg,#111 0 14px,#ffd000 14px 28px)">
        <main className="flex flex-1 flex-col pb-28">
          <Outlet context={chat} />
        </main>
        <nav aria-label="Dock" className={cn(fixedCol, 'safe-bottom bottom-0 z-40 px-3 pb-3')}>
          <ul className="grid grid-cols-4 gap-2 rounded-[14px] border-2 border-ink-black bg-paper-white p-2 shadow-[4px_4px_0_var(--color-ink-black)]">
            {DOCK.map((d) => (
              <li key={d.to}>
                <NavLink to={BASE + d.to} className={({ isActive }) => cn('flex flex-col items-center gap-0.5 rounded-[8px] py-1.5 text-[11px] font-w600 tracking-wide uppercase', isActive ? 'bg-brand-600 text-on-brand outline-2 outline-ink-black' : 'text-ink-black')}>
                  <d.icon size={21} strokeWidth={2.2} />
                  {d.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </Frame>
    </MarkContext.Provider>
  )
}
