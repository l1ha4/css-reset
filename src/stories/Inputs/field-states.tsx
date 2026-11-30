import type { HTMLInputTypeAttribute } from 'react'
import { ControlStates } from '../shared/ControlStates'

type FieldExample = {
  type?: HTMLInputTypeAttribute
  defaultValue?: string
  placeholder?: string
}

export function fieldStates({ type, defaultValue, placeholder }: FieldExample) {
  return (
    <ControlStates>
      {({ disabled, label }) => (
        <span className='example-field-frame'>
          <input
            type={type}
            defaultValue={defaultValue}
            placeholder={placeholder}
            disabled={disabled}
            aria-label={label}
          />
        </span>
      )}
    </ControlStates>
  )
}
