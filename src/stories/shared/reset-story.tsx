import type { Meta } from '@storybook/react-vite'
import { lazy, Suspense } from 'react'
import { ResetComparison } from './ResetComparison'

const ResetDocs = lazy(() => import('./ResetDocs'))

export const resetStory = {
  component: ResetComparison,
  parameters: {
    controls: { disable: true },
    docs: {
      page: () => (
        <Suspense>
          <ResetDocs />
        </Suspense>
      ),
      source: { type: 'code' }
    }
  }
} satisfies Meta<typeof ResetComparison>
