import { Brand } from './brand'
import { MainNav } from './main-nav'
import { ProgressMenu } from './progress-menu'
import { SearchDialog } from './search-dialog'
import { TrackSwitcher } from './track-switcher'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
        <Brand />
        <MainNav className="ml-4 hidden lg:flex" />
        <div className="ml-auto flex items-center gap-2">
          <TrackSwitcher className="hidden max-w-56 sm:flex" />
          <SearchDialog />
          <ProgressMenu />
        </div>
      </div>
      <div className="border-t px-4 py-2 sm:hidden">
        <TrackSwitcher className="w-full" />
      </div>
    </header>
  )
}
