import { useCallback, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'

import exampleStyles from './example-content.css?inline'
import './reset-comparison.css'

type ResetComparisonProps = {
  children: ReactNode
  resetStyles: string
}

function Example({ children, resetStyles = '' }: { children: ReactNode; resetStyles?: string }) {
  const [shadowRoot, setShadowRoot] = useState<ShadowRoot | null>(null)
  const attachRoot = useCallback((element: HTMLDivElement | null) => {
    if (element) {
      setShadowRoot(element.shadowRoot ?? element.attachShadow({ mode: 'open' }))
    }
  }, [])

  return (
    <div ref={attachRoot}>
      {shadowRoot &&
        createPortal(
          <>
            <style>{exampleStyles + resetStyles}</style>
            <div className='example-content'>{children}</div>
          </>,
          shadowRoot
        )}
    </div>
  )
}

export function ResetComparison({ children, resetStyles }: ResetComparisonProps) {
  return (
    <div className='reset-comparison'>
      <section className='reset-comparison-panel'>
        <h2>Стили браузера</h2>
        <Example>{children}</Example>
      </section>
      <section className='reset-comparison-panel'>
        <h2>После сброса</h2>
        <Example resetStyles={resetStyles}>{children}</Example>
      </section>
    </div>
  )
}
