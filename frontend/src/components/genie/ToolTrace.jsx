import { CheckCircle2, Terminal, LoaderCircle } from 'lucide-react'

/** Panel showing the Genie's visible mock tool-call trace. */
export default function ToolTrace({ tools }) {
  return (
    <div className="rounded-lg bg-dark p-4 text-left ring-1 ring-white/10">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
        <Terminal className="h-3.5 w-3.5 text-primary-light" aria-hidden="true" />
        Tool execution trace
      </p>
      {tools.length === 0 ? (
        <p className="mt-3 text-xs leading-relaxed text-neutral-500">
          No tool calls yet. Send a craving and watch the Genie search menus,
          check dietary rules, and build your cart.
        </p>
      ) : (
        <ol className="mt-3 space-y-2.5">
          {tools.map((tool, index) => (
            <li key={`${tool.name}-${index}`} className="flex items-start gap-2.5">
              <span className="mt-0.5 text-primary-light">
                {tool.pending ? (
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-xs text-primary-light">
                  {tool.name}()
                </span>
                <span className="block text-xs leading-relaxed text-neutral-400">
                  {tool.detail}
                </span>
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
