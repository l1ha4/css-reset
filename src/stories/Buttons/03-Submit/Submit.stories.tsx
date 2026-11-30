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

export const Submit: Story = {
  name: 'Отправка (input submit)',
  args: {
    children: (
      <ControlStates>
        {({ disabled }) => (
          <form onSubmit={event => event.preventDefault()}>
            <span className='example-field-frame'>
              <input type='submit' value='Отправить' disabled={disabled} />
            </span>
          </form>
        )}
      </ControlStates>
    )
  }
}
