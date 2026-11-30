import {
  Controls,
  Description,
  DocsContext,
  Primary,
  Stories,
  Subtitle,
  Title
} from '@storybook/addon-docs/blocks'
import { useContext } from 'react'

export default function ResetDocs() {
  const hasMultipleStories = useContext(DocsContext).componentStories().length > 1

  return (
    <>
      <Title />
      <Subtitle />
      <Description of='meta' />
      {!hasMultipleStories && <Description of='story' />}
      <Primary />
      <Controls />
      {hasMultipleStories && <Stories />}
    </>
  )
}
