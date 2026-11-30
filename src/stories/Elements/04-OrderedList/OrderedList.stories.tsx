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

export const OrderedList: Story = {
  name: 'Нумерованный список (ol)',
  args: {
    children: (
      <div className='example-field-frame'>
        <ol>
          <li>Первый пункт</li>
          <li>Второй пункт</li>
        </ol>
      </div>
    )
  }
}
