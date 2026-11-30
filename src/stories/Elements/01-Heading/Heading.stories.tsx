import type { StoryObj } from '@storybook/react-vite'

import { resetStory } from '../../shared/reset-story'
import { elementsReset } from '../../shared/reset-styles'

const meta = {
  ...resetStory,
  title: 'CSS Reset/Базовые элементы',
  tags: ['autodocs'],
  args: { resetStyles: elementsReset }
}

export default meta

type Story = StoryObj<typeof meta>

export const Heading: Story = {
  name: 'Заголовок (h3)',
  args: {
    children: (
      <div className='example-field-frame'>
        <h3>Заголовок</h3>
      </div>
    )
  }
}
