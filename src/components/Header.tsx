'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/Dropdown'
import type { NavEntry } from '@/lib/nav'
import { asset } from '@/lib/site'

function isActive(pathname: string, entry: NavEntry) {
  if (entry.match === '/') return pathname === '/'
  return pathname.startsWith(entry.match)
}

export function Header({ nav, homeLabel }: { nav: NavEntry[]; homeLabel: string }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSub, setMobileSub] = useState<string | null>(null)
  const [desktopSub, setDesktopSub] = useState<string | null>(null)
  const closeTimer = useRef<number | null>(null)

  useEffect(() => {
    if (!isHome) {
      setIsScrolled(true)
      return
    }
    const onScroll = () => setIsScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  useEffect(() => {
    setMobileOpen(false)
    setMobileSub(null)
    setDesktopSub(null)
  }, [pathname])

  useEffect(() => {
    if (!mobileOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileOpen])

  const overHero = isHome && !isScrolled

  const cancelClose = () => {
    if (closeTimer.current != null) window.clearTimeout(closeTimer.current)
    closeTimer.current = null
  }
  const scheduleClose = () => {
    cancelClose()
    closeTimer.current = window.setTimeout(() => setDesktopSub(null), 120)
  }

  const linkClass = (active: boolean) =>
    `flex h-full items-center border-b-2 pt-2 pb-2 ${
      active ? 'border-current font-bold' : 'border-transparent hover:border-current/70'
    }`

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-900 flex min-h-[81px] items-center border-b transition-colors duration-400 ${
        overHero
          ? 'border-transparent bg-black/40 text-white'
          : 'border-muted bg-background/85 text-container-foreground lg:backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6">
        <Link href="/" aria-label={`${homeLabel} home`} className="shrink-0">
          <img
            src={asset(overHero ? '/brand/logo-dark.svg' : '/brand/logo-light.svg')}
            alt="EUVIP"
            width={100}
            height={80}
            className={overHero ? 'drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]' : undefined}
          />
        </Link>

        {/* Desktop menu from 1280px: below that 11 items no longer fit next to the logo. */}
        <nav className="hidden h-[81px] items-center gap-6 text-sm font-medium xl:flex" aria-label="Main">
          {nav.map((entry) =>
            entry.children?.length ? (
              <DropdownMenu
                key={entry.label}
                open={desktopSub === entry.label}
                onOpenChange={(o) => setDesktopSub(o ? entry.label : null)}
                modal={false}
              >
                <DropdownMenuTrigger asChild>
                  <button
                    className={`${linkClass(isActive(pathname, entry))} gap-2 bg-transparent outline-none`}
                    onMouseEnter={() => {
                      cancelClose()
                      setDesktopSub(entry.label)
                    }}
                    onMouseLeave={scheduleClose}
                  >
                    {entry.label}
                    <ChevronDown className="h-4 w-4 opacity-80" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="border-muted bg-background/95 text-container-foreground max-w-[420px] min-w-[280px] p-2 shadow-lg backdrop-blur-md"
                  onMouseEnter={cancelClose}
                  onMouseLeave={scheduleClose}
                >
                  {entry.children.map((child) => (
                    <DropdownMenuItem
                      key={child.href}
                      asChild
                      className="focus:bg-container focus:text-container-foreground rounded-xl px-3 py-2 text-sm font-medium"
                    >
                      <Link href={child.href} className="w-full whitespace-normal">
                        {child.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link key={entry.href} href={entry.href} className={linkClass(isActive(pathname, entry))}>
                {entry.label}
              </Link>
            ),
          )}
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xs border border-current/15 xl:hidden"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen(true)}
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {mobileOpen ? (
        <div className="text-container-foreground fixed inset-0 z-9999 overflow-y-auto bg-white">
          <div className="flex min-h-[81px] items-center justify-between px-6">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <img src={asset('/brand/logo-light.svg')} alt="EUVIP" width={100} height={80} />
            </Link>
            <button
              type="button"
              className="border-muted inline-flex h-10 w-10 items-center justify-center rounded-xs border"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="px-6 pt-8 pb-16" aria-label="Main">
            <ul className="flex flex-col gap-6 text-xl font-extrabold sm:text-2xl">
              {nav.map((entry) => {
                const active = isActive(pathname, entry)
                const color = active ? 'text-accent-foreground' : 'text-container-foreground'
                if (!entry.children?.length) {
                  return (
                    <li key={entry.href}>
                      <Link href={entry.href} onClick={() => setMobileOpen(false)} className={color}>
                        {entry.label}
                      </Link>
                    </li>
                  )
                }
                const open = mobileSub === entry.label
                return (
                  <li key={entry.label}>
                    <button
                      type="button"
                      className={`flex w-full items-center justify-between ${color}`}
                      aria-expanded={open}
                      onClick={() => setMobileSub(open ? null : entry.label)}
                    >
                      {entry.label}
                      <ChevronDown className={`h-6 w-6 transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    {open ? (
                      <ul className="mt-4 flex flex-col gap-3 pl-4 text-sm font-semibold sm:text-base">
                        {entry.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className={pathname === child.href ? 'text-accent-foreground' : 'text-container-foreground'}
                            >
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
