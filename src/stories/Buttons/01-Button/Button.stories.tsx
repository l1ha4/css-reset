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

export const Button: Story = {
  name: 'Кнопка (button)',
  args: {
    children: (
      <ControlStates>
        {({ disabled }) => (
          <span className='example-field-frame'>
            <button type='button' disabled={disabled}>
              Кнопка
            </button>
          </span>
        )}
      </ControlStates>
    )
  }
}
