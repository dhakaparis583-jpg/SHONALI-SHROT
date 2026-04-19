import { useState } from 'react'
import { Link } from '@tanstack/react-router'

const categories = [
  { label: 'New Arrivals', href: '/?category=new' },
  { label: 'Men', href: '/?category=men' },
  { label: 'Women', href: '/?category=women' },
  { label: 'The Heritage Collection', href: '/?category=heritage' },
  { label: 'Sustainability', href: '/sustainability' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      {/* Announcement bar */}
      <div
        style={{ background: 'var(--color-jamuni)', color: 'var(--color-kora)' }}
        className="text-center py-2 text-xs tracking-widest uppercase font-light"
      >
        Free shipping within Dhaka on orders over ৳5,000&nbsp;&nbsp;·&nbsp;&nbsp;হস্তশিল্পে তৈরি
      </div>

      {/* Main header */}
      <header
        className="sticky top-0 z-40"
        style={{ background: 'var(--color-cream)', borderBottom: '1px solid var(--color-jamuni-12)' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          {/* Top row: logo + utilities */}
          <div className="flex items-center justify-between py-4">
            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-1"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              style={{ color: 'var(--color-jamuni)' }}
            >
              {menuOpen ? (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M4 4l14 14M18 4L4 18" />
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 6h16M3 11h16M3 16h16" />
                </svg>
              )}
            </button>

            {/* Logo */}
            <Link to="/" className="flex flex-col items-center gap-0.5 text-decoration-none">
              <span
                className="font-display"
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1.6rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  color: 'var(--color-jamuni)',
                  textTransform: 'uppercase',
                  lineHeight: 1,
                }}
              >
                Shonali Shrot
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-bengali)',
                  fontSize: '0.8rem',
                  color: 'var(--color-gold)',
                  letterSpacing: '0.08em',
                  fontWeight: 400,
                }}
              >
                শোনালি শ্রোত
              </span>
            </Link>

            {/* Right icons */}
            <div className="flex items-center gap-4">
              <button
                aria-label="Search"
                style={{ color: 'var(--color-jamuni)' }}
                className="hidden md:block hover:opacity-60 transition-opacity"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
              </button>
              <button
                aria-label="Cart"
                style={{ color: 'var(--color-jamuni)' }}
                className="hover:opacity-60 transition-opacity relative"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 01-8 0" />
                </svg>
              </button>
            </div>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center justify-center gap-8 pb-3">
            {categories.map((cat) => (
              <a key={cat.label} href={cat.href} className="nav-link">
                {cat.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav
            style={{ background: 'var(--color-cream)', borderTop: '1px solid var(--color-jamuni-12)' }}
            className="md:hidden px-6 py-4 flex flex-col gap-4"
          >
            {categories.map((cat) => (
              <a
                key={cat.label}
                href={cat.href}
                className="nav-link text-base py-2"
                style={{ borderBottom: '1px solid var(--color-jamuni-06)' }}
                onClick={() => setMenuOpen(false)}
              >
                {cat.label}
              </a>
            ))}
            <div
              style={{
                fontFamily: 'var(--font-bengali)',
                color: 'var(--color-gold)',
                fontSize: '0.85rem',
                letterSpacing: '0.06em',
                paddingTop: '0.5rem',
              }}
            >
              শোনালি শ্রোত — বাংলাদেশের নিজস্ব ফ্যাশন
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
