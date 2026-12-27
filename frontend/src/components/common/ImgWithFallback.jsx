import { useState } from 'react'
import { UtensilsCrossed } from 'lucide-react'
import { FALLBACK_IMAGE } from '../../data/mockData'

/**
 * Decorative mock image with graceful fallback: if the remote asset fails,
 * swap to a generic food photo, and finally to a branded placeholder block.
 */
export default function ImgWithFallback({
  src,
  alt,
  className = '',
  ...rest
}) {
  const [stage, setStage] = useState('primary')

  return stage === 'placeholder' ? (
    <div
      className={`flex items-center justify-center bg-gradient-to-br from-primary/15 via-light-soft to-secondary/15 ${className}`}
      role="img"
      aria-label={alt}
    >
      <UtensilsCrossed className="h-8 w-8 text-primary/60" aria-hidden="true" />
    </div>
  ) : (
    <img
      src={stage === 'fallback' ? FALLBACK_IMAGE : src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setStage(stage === 'primary' ? 'fallback' : 'placeholder')}
      {...rest}
    />
  )
}
