import type { StoryObj } from '@storybook/react-vite'

import demoImage from './reset-example.png'
import { resetStory } from '../../shared/reset-story'
import { imageResetStyles } from '../../shared/reset-styles'

const meta = {
  ...resetStory,
  title: 'CSS Reset/Изображения',
  tags: ['autodocs'],
  args: { resetStyles: imageResetStyles }
}

export default meta

type Story = StoryObj<typeof meta>

export const Image: Story = {
  name: 'Изображение (img)',
  args: {
    children: (
      <div className='example-image-frame'>
        <img src={demoImage} alt='Схематичный горный пейзаж' width={320} height={180} />
      </div>
    )
  }
}
