export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      {eyebrow && (
        <span className="badge-primary animate-fade-up">{eyebrow}</span>
      )}
      <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm text-neutral-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}
