import { RotateCcw } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Composer } from '../Composer'
import { fixedCol } from '../Frame'
import { QUICK_ASKS, useChatCtx } from '../kit'
import { Thread } from '../Thread'
import { useAskFromState } from '../useAsk'
import { AppBar } from './AppBar'
import { block, Gavel } from './brand'

const STATE = { idle: 'PRONTA', thinking: 'ANALISANDO', responding: 'RESPONDENDO' }

/** App ANA (m5): o martelo bate enquanto ela pensa. */
export function Assistente() {
  const chat = useChatCtx()
  useAskFromState(chat.startWith)
  return (
    <div className="flex flex-1 flex-col">
      <AppBar title="ANA" right={<button onClick={chat.newConversation} aria-label="Nova conversa" className="grid size-9 place-items-center rounded-[8px] border-2 border-paper-white"><RotateCcw size={16} /></button>} />
      <div className="flex items-center gap-3 border-b-2 border-ink-black bg-brand-600 px-4 py-1 text-on-brand">
        <Gavel size={84} state={chat.anaState} className="-my-2" />
        <div>
          <p className="font-mono text-[12px]">STATUS: {STATE[chat.anaState]}</p>
          <p className="font-serif text-[18px] leading-tight">{chat.active.title}</p>
        </div>
      </div>
      <Thread
        chat={chat}
        className="flex-1 px-4 pt-5 pb-48"
        empty={
          <div className="grid grid-cols-2 gap-3 pt-2">
            {QUICK_ASKS.map((q) => <button key={q} onClick={() => chat.send(q)} className={cn(block, 'rounded-[12px] p-3 text-left text-[14px] font-w600')}>{q}</button>)}
          </div>
        }
      />
      <div className={cn(fixedCol, 'bottom-[calc(86px+env(safe-area-inset-bottom))] z-30 px-3')}>
        <Composer onSend={(t) => chat.send(t)} disabled={chat.anaState === 'thinking'} className="border-2 border-ink-black shadow-[4px_4px_0_var(--color-ink-black)]" />
      </div>
    </div>
  )
}
