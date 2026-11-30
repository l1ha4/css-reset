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

export const InputButton: Story = {
  name: 'Обычная (input button)',
  args: {
    children: (
      <ControlStates>
        {({ disabled }) => (
          <span className='example-field-frame'>
            <input type='button' value='Кнопка' disabled={disabled} />
          </span>
        )}
      </ControlStates>
    )
  }
}
