import { MarkContext, useThemeClass } from '../brand'
import { Frame } from '../Frame'
import { LoginFields } from '../kit'
import { Gavel, Mark } from './brand'
import { BASE } from './config'

/** Entrada m5: fundo amarelo, martelo 3D em traço de quadrinho, tipografia larga. */
export function Login() {
  useThemeClass('theme-m5', '#ffd000')
  return (
    <MarkContext.Provider value={Mark}>
      <Frame backdrop="repeating-linear-gradient(45deg,#111 0 14px,#ffd000 14px 28px)">
        <div className="safe-top safe-bottom flex min-h-dvh flex-col bg-brand-600 px-5 pt-4 pb-6">
          <div className="flex items-center justify-between font-mono text-[12px] uppercase">
            <span>TJMA</span><span>v.m5</span>
          </div>
          <div className="-mx-5 grid place-items-center"><Gavel size={270} /></div>
          <h1 className="-mt-2 font-serif text-[76px] leading-[0.82]">ANA</h1>
          <p className="mt-2 mb-5 font-mono text-[13px]">Assistente de IA · Tribunal de Justiça do Maranhão</p>
          <div className="rounded-[14px] border-2 border-ink-black bg-paper-white p-4 shadow-[6px_6px_0_var(--color-ink-black)]">
            <LoginFields
              to={BASE + '/inicio'}
              labelCls="font-mono uppercase"
              inputCls="h-12 w-full rounded-[10px] border-2 border-ink-black bg-paper-white px-3 text-[16px] outline-none focus:bg-brand-50"
              buttonCls="rounded-[10px] border-2 border-ink-black bg-ink-black text-paper-white shadow-[4px_4px_0_var(--color-brand-700)]"
              button="ENTRAR →"
            />
          </div>
        </div>
      </Frame>
    </MarkContext.Provider>
  )
}
