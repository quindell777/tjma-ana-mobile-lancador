import { Navigate } from 'react-router-dom'
import { useTool } from '../kit'
import { AppBar } from './AppBar'
import { BASE } from './config'

/** Ferramenta m5: abre como um app em tela cheia. */
export function ToolPage() {
  const tool = useTool()
  if (!tool?.Screen) return <Navigate to={BASE + '/inicio'} replace />
  return (
    <div className="flex flex-col">
      <AppBar title={tool.label} />
      <div className="anim-rise flex flex-col px-4 pt-4 pb-6">
        <div className="mb-5 flex items-center gap-3">
          <span className="grid size-14 shrink-0 place-items-center rounded-[14px] border-2 border-ink-black bg-brand-600 shadow-[3px_3px_0_var(--color-ink-black)]"><tool.icon size={26} strokeWidth={2.1} /></span>
          <p className="font-mono text-[13px] leading-snug">{tool.desc}</p>
        </div>
        <tool.Screen />
      </div>
    </div>
  )
}
