import type { StoryObj } from '@storybook/react-vite'

import { resetStory } from '../../shared/reset-story'
import { summaryResetStyles } from '../../shared/reset-styles'

const meta = {
  ...resetStory,
  title: 'CSS Reset/Раскрывающийся блок',
  tags: ['autodocs'],
  args: { resetStyles: summaryResetStyles }
}

export default meta

type Story = StoryObj<typeof meta>

export const Details: Story = {
  name: 'Контейнер (details)',
  args: {
    children: (
      <details open>
        <summary>Подробности</summary>
        <p>Текст внутри раскрывающегося блока.</p>
      </details>
    )
  }
}
