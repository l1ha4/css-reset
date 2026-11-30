import type { ReactNode } from 'react'

type ControlState = {
  disabled: boolean
  label: string
}

type ControlStatesProps = {
  children: (state: ControlState) => ReactNode
}

const states: ControlState[] = [
  { disabled: false, label: 'Обычное состояние' },
  { disabled: true, label: 'Отключено' }
]

export function ControlStates({ children }: ControlStatesProps) {
  return (
    <div className='example-stack'>
      {states.map(state => (
        <div className='example-field' key={state.label}>
          <span className='example-state-label'>{state.label}</span>
          {children(state)}
        </div>
      ))}
    </div>
  )
}
