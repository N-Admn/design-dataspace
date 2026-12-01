import { useParams } from 'react-router-dom'

import { PUBLIC_SHOTS } from '@/pages/doc-captures/public-shots'
import { WIZARD_SHOTS } from '@/pages/doc-captures/wizard-shots'

/** `/doc-captures/:key`: one recreated screen of the development platform, on its own, for `scripts/capture-doc-shots.mjs` to
 *  photograph for the documentation. Not linked from anywhere. */
function DocCapturePage() {
  const { key = '' } = useParams<{ key: string }>()
  const shot = WIZARD_SHOTS[key] ?? PUBLIC_SHOTS[key]
  return (
    <main data-capture-root className="min-h-screen bg-page-background px-10 py-8">
      {shot ?? <p className="type-body text-text-subdued">No capture called “{key}”.</p>}
    </main>
  )
}

export { DocCapturePage }
