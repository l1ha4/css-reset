import type { StoryObj } from '@storybook/react-vite'

import { fieldStates } from '../field-states'
import { resetStory } from '../../shared/reset-story'
import { inputResetStyles } from '../../shared/reset-styles'

const meta = {
  ...resetStory,
  title: 'CSS Reset/Поля ввода',
  tags: ['autodocs'],
  args: { resetStyles: inputResetStyles }
}

export default meta

type Story = StoryObj<typeof meta>

export const Password: Story = {
  name: 'Пароль (password)',
  args: { children: fieldStates({ type: 'password', defaultValue: 'example' }) }
}
