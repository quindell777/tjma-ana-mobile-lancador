import { lazy } from 'react'
import { cn } from '@/lib/cn'
import type { MarkProps } from '../brand'
import { Presence3D } from '../Presence3D'
import type { AnaState } from '../useChat'

const GavelScene = lazy(() => import('../scenes/GavelScene'))

/** Marca m5: bloco amarelo, contorno preto, sombra dura e "A" largo. */
export function Mark({ size = 36, pulse, className }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={cn('shrink-0', pulse && 'motion-safe:animate-pulse', className)} aria-hidden>
      <rect x="4" y="4" width="34" height="34" rx="6" fill="#111" />
      <rect x="1.5" y="1.5" width="33" height="33" rx="6" fill="var(--color-brand-600)" stroke="#111" strokeWidth="2.2" />
      <path d="M9.5 28 L18 8.5 L26.5 28 M12.6 21 H23.4" fill="none" stroke="#111" strokeWidth="4.2" strokeLinejoin="miter" />
    </svg>
  )
}

export function Gavel({ state, className, size }: { state?: AnaState; className?: string; size: number }) {
  return <Presence3D Scene={GavelScene} state={state} className={className} style={{ width: size, height: size }} fallback={<span className="grid size-full place-items-center"><Mark size={size * 0.5} /></span>} />
}

/** Bloco brutalista: contorno preto de 2px e sombra dura. */
export const block = 'border-2 border-ink-black bg-paper-white shadow-[4px_4px_0_var(--color-ink-black)]'
