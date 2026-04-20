'use client'
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useClientAuth } from '../hooks/useClientAuth'

const navItems = [
  { href: '/portal/dashboard', label: 'Dashboard' },
  { href: '/portal/projects', label: 'My Projects' },
  { href: '/portal/payments', label: 'Payments' },
]

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, client, logout } = useClientAuth()
  const router = useRouter()
  const pathname = usePathname()

  const publicPaths = ['/portal/login', '/portal/set-password']

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !publicPaths.some(p => pathname.startsWith(p))) {
      router.push('/portal/login')
    }
  }, [isLoading, isAuthenticated, pathname])

  // Public portal pages (login, set-password) render without sidebar
  if (publicPaths.some(p => pathname.startsWith(p))) {
    return <>{children}</>
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-dark)' }}>
        <div className="portal-spinner" />
      </div>
    )
  }

  if (!isAuthenticated) return null

  return (
    <div className="portal-shell">
      <aside className="portal-sidebar">
        <div className="portal-logo">
          <span className="portal-logo-text">CLIENT PORTAL</span>
        </div>

        <nav className="portal-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`portal-nav-link${pathname.startsWith(item.href) ? ' active' : ''}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="portal-sidebar-footer">
          <div className="portal-user-name">{client?.fullName}</div>
          <div className="portal-user-email">{client?.email}</div>
          <button onClick={() => { logout(); router.push('/portal/login') }} className="portal-logout-btn">
            Sign Out
          </button>
        </div>
      </aside>

      <main className="portal-main">
        {children}
      </main>
    </div>
  )
}