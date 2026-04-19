import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/cancel')({
  component: CheckoutCancel,
})

function CheckoutCancel() {
  return (
    <div
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        background: 'var(--color-cream)',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: '32rem' }}>
        <div
          style={{
            width: '4rem',
            height: '4rem',
            border: '1px solid var(--color-jamuni-12)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 2rem',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--color-mist)" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </div>

        <span
          style={{
            display: 'block',
            width: '3rem',
            height: '1px',
            background: 'var(--color-jamuni-12)',
            margin: '0 auto 1.5rem',
          }}
        />

        <h1
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: '2.75rem',
            fontWeight: 400,
            color: 'var(--color-jamuni)',
            margin: '0 0 1.5rem',
          }}
        >
          Checkout Cancelled
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: '1.15rem',
            lineHeight: 1.75,
            fontStyle: 'italic',
            color: 'var(--color-jamuni)',
            opacity: 0.7,
            marginBottom: '2.5rem',
          }}
        >
          No payment was made. Your items are still waiting for you.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-primary">
            Return to Collection
          </Link>
        </div>
      </div>
    </div>
  )
}
