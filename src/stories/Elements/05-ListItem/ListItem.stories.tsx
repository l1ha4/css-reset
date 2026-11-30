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

export const ListItem: Story = {
  name: 'Пункт списка (li)',
  args: {
    children: (
      <ul className='example-field-frame'>
        <li>Пункт списка</li>
      </ul>
    )
  }
}
