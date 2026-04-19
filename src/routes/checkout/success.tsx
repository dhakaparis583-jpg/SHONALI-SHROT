import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/checkout/success')({
  component: CheckoutSuccess,
})

function CheckoutSuccess() {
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
            border: '1px solid var(--color-gold)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 2rem',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--color-gold)" strokeWidth="1.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>

        <span
          style={{
            display: 'block',
            width: '3rem',
            height: '1px',
            background: 'var(--color-gold)',
            margin: '0 auto 1.5rem',
          }}
        />

        <h1
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: '2.75rem',
            fontWeight: 400,
            color: 'var(--color-jamuni)',
            margin: '0 0 0.75rem',
          }}
        >
          Order Confirmed
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-bengali)',
            fontSize: '0.9rem',
            color: 'var(--color-gold)',
            margin: '0 0 1.5rem',
          }}
        >
          আপনার অর্ডার নিশ্চিত হয়েছে
        </p>

        <p
          style={{
            fontFamily: 'var(--font-cormorant)',
            fontSize: '1.15rem',
            lineHeight: 1.75,
            fontStyle: 'italic',
            color: 'var(--color-jamuni)',
            opacity: 0.75,
            marginBottom: '2.5rem',
          }}
        >
          Thank you for choosing Shonali Shrot. Your garment will be prepared
          with care and delivered to your doorstep.
        </p>

        <Link to="/" className="btn-primary">
          Continue Shopping
        </Link>
      </div>
    </div>
  )
}
