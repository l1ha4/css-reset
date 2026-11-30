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

export const Divider: Story = {
  name: 'Разделитель (hr)',
  args: {
    children: (
      <div className='example-field-frame'>
        <span>До разделителя</span>
        <hr />
        <span>После разделителя</span>
      </div>
    )
  }
}
