import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Shonali Shrot — শোনালি শ্রোত' },
      {
        name: 'description',
        content:
          'Shonali Shrot — a Bangladeshi clothing brand blending traditional heritage with contemporary urban fashion. Handwoven Jamdani, Rajshahi Silk, and organic cotton crafted in Bangladesh.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
    ],
  }),
  component: RootDocument,
})

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Header />
        <main>
          <Outlet />
        </main>
        <WhatsAppButton />
        <footer
          style={{
            background: 'var(--color-jamuni)',
            color: 'var(--color-kora)',
            padding: '4rem 1.5rem 2.5rem',
          }}
        >
          <div
            style={{
              maxWidth: '72rem',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2.5rem',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  marginBottom: '0.25rem',
                }}
              >
                Shonali Shrot
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-bengali)',
                  fontSize: '0.85rem',
                  color: 'var(--color-gold)',
                  marginBottom: '1rem',
                }}
              >
                শোনালি শ্রোত
              </div>
              <p
                style={{
                  fontSize: '0.78rem',
                  lineHeight: 1.75,
                  fontWeight: 300,
                  opacity: 0.7,
                  maxWidth: '18rem',
                }}
              >
                Heritage textiles reimagined for the modern Bangladeshi. Rooted in craft, worn in the city.
              </p>
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '1rem',
                }}
              >
                Shop
              </div>
              {['New Arrivals', 'Men', 'Women', 'Heritage Collection', 'Sustainability'].map((item) => (
                <div key={item} style={{ marginBottom: '0.6rem' }}>
                  <a
                    href="/"
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 300,
                      color: 'var(--color-kora)',
                      textDecoration: 'none',
                      opacity: 0.75,
                      transition: 'opacity 0.2s',
                    }}
                    onMouseOver={(e) => ((e.target as HTMLElement).style.opacity = '1')}
                    onMouseOut={(e) => ((e.target as HTMLElement).style.opacity = '0.75')}
                  >
                    {item}
                  </a>
                </div>
              ))}
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '1rem',
                }}
              >
                Customer Care
              </div>
              {['Size Guide', 'Shipping & Returns', 'Care Instructions', 'Contact Us'].map((item) => (
                <div key={item} style={{ marginBottom: '0.6rem' }}>
                  <a
                    href="/"
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 300,
                      color: 'var(--color-kora)',
                      textDecoration: 'none',
                      opacity: 0.75,
                      transition: 'opacity 0.2s',
                    }}
                  >
                    {item}
                  </a>
                </div>
              ))}
            </div>

            <div>
              <div
                style={{
                  fontSize: '0.65rem',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '1rem',
                }}
              >
                Shipping (BDT)
              </div>
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 300,
                  opacity: 0.75,
                  lineHeight: 1.8,
                }}
              >
                <div>Inside Dhaka — ৳60</div>
                <div>Outside Dhaka — ৳120</div>
                <div style={{ marginTop: '0.75rem', opacity: 0.6, fontSize: '0.72rem' }}>
                  Delivery 2–5 working days
                </div>
              </div>
              <div style={{ marginTop: '1.5rem' }}>
                <div
                  style={{
                    fontSize: '0.65rem',
                    fontWeight: 500,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--color-gold)',
                    marginBottom: '0.75rem',
                  }}
                >
                  We Accept
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['bKash', 'Nagad', 'Card'].map((p) => (
                    <span
                      key={p}
                      style={{
                        fontSize: '0.65rem',
                        padding: '0.25rem 0.6rem',
                        border: '1px solid rgba(184,146,74,0.4)',
                        color: 'var(--color-gold)',
                        fontWeight: 500,
                        letterSpacing: '0.06em',
                      }}
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              maxWidth: '72rem',
              margin: '3rem auto 0',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(244,239,228,0.12)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <p style={{ fontSize: '0.7rem', fontWeight: 300, opacity: 0.5, margin: 0 }}>
              © 2024 Shonali Shrot. Made with pride in Dhaka, Bangladesh.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-bengali)',
                fontSize: '0.8rem',
                color: 'var(--color-gold)',
                opacity: 0.7,
                margin: 0,
              }}
            >
              বাংলাদেশের মাটি থেকে
            </p>
          </div>
        </footer>
        <Scripts />
      </body>
    </html>
  )
}
