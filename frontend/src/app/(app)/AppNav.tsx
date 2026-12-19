'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const BRAND = 'Information' // same text as your current nav

const PAGES = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/supplydemand', label: 'Supply and demand' },
]

export default function AppNav({ userEmail }: { userEmail: string | null }) {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header style={s.bar}>
        <div style={s.left}>
          <button
            style={s.menuBtn}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="app-menu"
            onClick={() => setOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M2 4.5h14M2 9h14M2 13.5h14" stroke="currentColor"
                    strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <Link href="/dashboard" style={s.brand}>{BRAND}</Link>
        </div>

        <div style={s.right}>
          {userEmail ? (
            <>
              <span style={s.email}>{userEmail}</span>
              <form action="/auth/signout" method="post">
                <button style={s.outlineBtn}>Sign out</button>
              </form>
            </>
          ) : (
            <>
              <Link href="/auth/login" style={s.link}>Log in</Link>
              <Link href="/auth/signup" style={s.primaryBtn}>Sign up free</Link>
            </>
          )}
        </div>
      </header>

      {open && (
        <>
          <div style={s.overlay} onClick={() => setOpen(false)} />
          <nav id="app-menu" aria-label="Pages" style={s.drawer}>
            <div style={s.drawerTop}>
              <span style={s.drawerTitle}>{BRAND}</span>
              <button style={s.menuBtn} aria-label="Close menu" onClick={() => setOpen(false)}>
                <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M4 4l10 10M14 4L4 14" stroke="currentColor"
                        strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <ul style={s.list}>
              {PAGES.map(p => {
                const active = pathname === p.href
                return (
                  <li key={p.href}>
                    <Link
                      href={p.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      style={{ ...s.item, ...(active ? s.itemActive : {}) }}
                    >
                      {p.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </>
      )}
    </>
  )
}

const s: Record<string, React.CSSProperties> = {
  bar: { display: 'flex', alignItems: 'center', justifyContent: 'space-between',
         padding: '0 1.25rem', height: '56px', borderBottom: '1px solid #e5e7eb',
         backgroundColor: '#fff', position: 'sticky', top: 0, zIndex: 10 },
  left: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  right: { display: 'flex', alignItems: 'center', gap: '1rem' },
  brand: { fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.01em',
           color: '#111', textDecoration: 'none' },
  menuBtn: { display: 'flex', alignItems: 'center', justifyContent: 'center',
             width: '36px', height: '36px', border: 'none', borderRadius: '6px',
             background: 'transparent', color: '#111', cursor: 'pointer' },
  email: { fontSize: '0.82rem', color: '#666' },
  link: { fontSize: '0.85rem', color: '#444', textDecoration: 'none' },
  outlineBtn: { padding: '0.35rem 0.85rem', fontSize: '0.82rem', border: '1px solid #e5e7eb',
                borderRadius: '6px', background: 'transparent', color: '#444',
                cursor: 'pointer', fontFamily: 'inherit' },
  primaryBtn: { padding: '0.35rem 0.9rem', fontSize: '0.82rem', borderRadius: '6px',
                background: '#111', color: '#fff', textDecoration: 'none', fontWeight: 500 },
  overlay: { position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.25)', zIndex: 20 },
  drawer: { position: 'fixed', top: 0, bottom: 0, left: 0, width: '260px', zIndex: 30,
            backgroundColor: '#fff', borderRight: '1px solid #e5e7eb',
            display: 'flex', flexDirection: 'column' },
  drawerTop: { display: 'flex', alignItems: 'center', justifyContent: 'space-between',
               height: '56px', padding: '0 0.75rem 0 1.25rem',
               borderBottom: '1px solid #e5e7eb' },
  drawerTitle: { fontWeight: 700, fontSize: '0.95rem', letterSpacing: '-0.01em' },
  list: { listStyle: 'none', margin: 0, padding: '0.75rem' },
  item: { display: 'block', padding: '0.6rem 0.75rem', borderRadius: '6px',
          fontSize: '0.9rem', color: '#444', textDecoration: 'none' },
  itemActive: { backgroundColor: '#f3f4f6', color: '#111', fontWeight: 500 },
}
