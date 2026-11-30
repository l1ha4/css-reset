import type { StoryObj } from '@storybook/react-vite'

import { ControlStates } from '../../shared/ControlStates'
import { resetStory } from '../../shared/reset-story'
import { buttonResetStyles } from '../../shared/reset-styles'

const meta = {
  ...resetStory,
  title: 'CSS Reset/Кнопки',
  tags: ['autodocs'],
  args: { resetStyles: buttonResetStyles }
}

export default meta

type Story = StoryObj<typeof meta>

export const Reset: Story = {
  name: 'Сброс (input reset)',
  args: {
    children: (
      <ControlStates>
        {({ disabled }) => (
          <form className='example-field' onSubmit={event => event.preventDefault()}>
            <label className='example-field'>
              Поле формы
              <span className='example-field-frame'>
                <input defaultValue='Измените текст' />
              </span>
            </label>
            <span className='example-field-frame'>
              <input type='reset' value='Сбросить' disabled={disabled} />
            </span>
          </form>
        )}
      </ControlStates>
    )
  }
}
