'use client'

import { BookOpen, ChartNoAxesColumn, Compass, House } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useStudy } from '@/components/providers/study-provider'
import { routes } from '@/lib/content'
import { cn } from '@/lib/utils'

function useNavItems() {
  const { activeTrackId } = useStudy()
  return [
    { href: routes.home(), label: 'Home', icon: House, match: (p: string) => p === '/' },
    { href: routes.explore(), label: 'Explore', icon: Compass, match: (p: string) => p.startsWith('/explore') },
    {
      href: routes.track(activeTrackId),
      label: 'Learn',
      icon: BookOpen,
      match: (p: string) => p.startsWith('/tracks') || p.startsWith('/quizzes'),
    },
    { href: routes.progress(), label: 'Progress', icon: ChartNoAxesColumn, match: (p: string) => p.startsWith('/progress') },
  ]
}

export function MainNav({ className }: { className?: string }) {
  const pathname = usePathname()
  const items = useNavItems()
  return (
    <nav aria-label="Main" className={cn('items-center gap-1', className)}>
      {items.map((item) => {
        const active = item.match(pathname)
        return (
          <Link
            key={item.label}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'rounded-md px-3 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              active ? 'bg-muted text-foreground' : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}

export function MobileTabBar() {
  const pathname = usePathname()
  const items = useNavItems()
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {items.map((item) => {
          const active = item.match(pathname)
          const Icon = item.icon
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex flex-col items-center gap-0.5 py-2 text-[11px] font-medium outline-none focus-visible:bg-muted',
                  active ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
