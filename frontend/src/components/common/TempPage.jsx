import { Link } from 'react-router-dom'
import { ArrowLeft, Construction } from 'lucide-react'

function TempContent({ title, description, icon: Icon, children }) {
  return (
    <>
      <span className="badge-primary">In development</span>
      {Icon && (
        <span className="mx-auto mt-5 flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
      )}
      <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
        {title}
      </h1>
      <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-600 sm:text-base">
        {description}
      </p>

      {children}

      <p className="mt-8 flex items-center justify-center gap-2 text-xs text-neutral-400">
        <Construction className="h-3.5 w-3.5" aria-hidden="true" />
        This screen ships with its full functionality in a later task.
      </p>
    </>
  )
}

/**
 * Shared shell for routes whose full UX arrives in later tasks.
 * `embedded` renders content only, for use inside another card.
 */
export default function TempPage({
  title,
  description,
  icon: Icon,
  embedded = false,
  showBackLink = !embedded,
  children,
}) {
  if (embedded) {
    return (
      <div className="mt-8 rounded-lg border border-dashed border-neutral-300 bg-light-soft/60 p-4 text-center sm:p-6">
        <TempContent
          title={title}
          description={description}
          icon={Icon}
        >
          {children}
        </TempContent>
      </div>
    )
  }

  return (
    <section className="py-14 sm:py-20">
      <div className="container-page max-w-3xl">
        <div className="card text-center animate-fade-up">
          <TempContent
            title={title}
            description={description}
            icon={Icon}
          >
            {children}
          </TempContent>
          {showBackLink && (
            <Link to="/" className="btn-primary mt-6">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
