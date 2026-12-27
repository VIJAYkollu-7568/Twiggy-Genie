import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

const baseInput =
  'w-full rounded-md border bg-light py-2.5 pl-9 pr-3 text-sm text-dark placeholder:text-neutral-400 transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:opacity-70'
const okInput = `${baseInput} border-neutral-200 focus:border-primary focus:ring-primary/30`
const errorInput = `${baseInput} border-red-400 focus:border-red-500 focus:ring-red-200`

/**
 * Reusable labeled form field with leading icon, optional password toggle,
 * textarea mode, and a styled inline error message.
 */
export default function FormField({
  label,
  icon: Icon,
  error,
  type = 'text',
  textarea = false,
  className = '',
  ...rest
}) {
  const id = useId()
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password' && !textarea
  const resolvedType = isPassword && showPassword ? 'text' : type
  const inputClass = error ? errorInput : okInput

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <div className="relative">
        {Icon && (
          <Icon
            className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-neutral-400"
            aria-hidden="true"
          />
        )}
        {textarea ? (
          <textarea
            id={id}
            rows={3}
            aria-invalid={Boolean(error)}
            className={`${inputClass} resize-none leading-relaxed`}
            {...rest}
          />
        ) : (
          <input
            id={id}
            type={resolvedType}
            aria-invalid={Boolean(error)}
            className={inputClass}
            {...rest}
          />
        )}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1.5 text-neutral-400 transition-colors duration-200 hover:text-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
