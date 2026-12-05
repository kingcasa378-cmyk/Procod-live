import Link from 'next/link'

export function Brand() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span
        aria-hidden="true"
        className="flex size-8 items-center justify-center rounded-lg bg-primary font-mono text-sm font-bold text-primary-foreground"
      >
        P
      </span>
      <span className="text-base font-semibold tracking-tight">
        PRO<span className="text-primary">COD</span>
      </span>
    </Link>
  )
}
