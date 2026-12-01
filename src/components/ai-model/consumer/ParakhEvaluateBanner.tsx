import { ArrowUpRight, ShieldCheck } from 'lucide-react'

import { Button } from '@/components/ui/button'

const PARAKH_URL = 'https://parakh.civicdataspace.in'

/** A single quiet line pointing visitors to ParakhAI, where AI models listed on CivicDataSpace are evaluated. ParakhAI's
 *  light green section (from its site) with an olive icon, and the standard CivicDataSpace primary button, which opens ParakhAI in a new tab. */
function ParakhEvaluateBanner() {
  return (
    <aside className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EBF6DC] px-4 py-3">
      <p className="type-body inline-flex items-center gap-2 text-text-default">
        <ShieldCheck className="size-4 shrink-0 text-[#5A6B2A]" aria-hidden="true" />
        Evaluate this model for risks and biases on ParakhAI.
      </p>
      <Button asChild size="sm" className="shrink-0">
        <a href={PARAKH_URL} target="_blank" rel="noreferrer" aria-label="Go to ParakhAI (opens in a new tab)">
          Go to ParakhAI
          <ArrowUpRight aria-hidden="true" />
        </a>
      </Button>
    </aside>
  )
}

export { ParakhEvaluateBanner }
