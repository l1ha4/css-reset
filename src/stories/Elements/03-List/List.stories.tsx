import type { StoryObj } from '@storybook/react-vite'

import { resetStory } from '../../shared/reset-story'
import { listResetStyles } from '../../shared/reset-styles'

const meta = {
  ...resetStory,
  title: 'CSS Reset/Базовые элементы',
  tags: ['autodocs'],
  args: { resetStyles: listResetStyles }
}

export default meta

type Story = StoryObj<typeof meta>

export const List: Story = {
  name: 'Список (ul)',
  args: {
    children: (
      <div className='example-field-frame'>
        <ul>
          <li>Первый пункт</li>
          <li>Второй пункт</li>
        </ul>
      </div>
    )
  }
}
