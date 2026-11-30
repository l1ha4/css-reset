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

export const Summary: Story = {
  name: 'Заголовок (summary)',
  args: {
    children: (
      <details>
        <summary>Показать подробности</summary>
        <p>Текст внутри раскрывающегося блока.</p>
      </details>
    )
  }
}
