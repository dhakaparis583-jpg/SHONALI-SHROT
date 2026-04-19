import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import products from '../../data/products'
import { BuyButton } from '@/components/BuyButton'
import { SizeGuide } from '@/components/SizeGuide'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find((p) => p.id === +params.productId)
    if (!product) throw new Error('Product not found')
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()
  const [selectedColor, setSelectedColor] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  const allImages = [product.image, ...product.gallery]

  return (
    <>
      {sizeGuideOpen && <SizeGuide onClose={() => setSizeGuideOpen(false)} />}

      {/* Breadcrumb */}
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          fontSize: '0.72rem',
          fontWeight: 400,
          letterSpacing: '0.06em',
          color: 'var(--color-mist)',
        }}
      >
        <Link to="/" style={{ color: 'var(--color-mist)', textDecoration: 'none' }}>
          Home
        </Link>
        <span>/</span>
        <Link
          to="/"
          search={{ category: product.category }}
          style={{ color: 'var(--color-mist)', textDecoration: 'none' }}
        >
          {product.category === 'men'
            ? 'Men'
            : product.category === 'women'
              ? 'Women'
              : product.category === 'heritage'
                ? 'Heritage Collection'
                : 'New Arrivals'}
        </Link>
        <span>/</span>
        <span style={{ color: 'var(--color-jamuni)' }}>{product.name}</span>
      </div>

      {/* Main layout */}
      <div
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '0 1.5rem 6rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}
      >
        {/* ── Left: Images ──────────────────────────────────────── */}
        <div>
          {/* Main image */}
          <div
            className="product-image-wrap"
            style={{ overflow: 'hidden', marginBottom: '0.75rem' }}
          >
            <img
              src={allImages[activeImage]}
              alt={product.name}
              style={{
                width: '100%',
                aspectRatio: '3/4',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>

          {/* Thumbnails */}
          {allImages.length > 1 && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {allImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  style={{
                    padding: 0,
                    border: i === activeImage ? '2px solid var(--color-gold)' : '2px solid transparent',
                    background: 'none',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    flex: '1',
                    maxWidth: '5rem',
                  }}
                >
                  <img
                    src={img}
                    alt={`View ${i + 1}`}
                    style={{ width: '100%', aspectRatio: '3/4', objectFit: 'cover', display: 'block' }}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ── Right: Product Info ────────────────────────────────── */}
        <div style={{ position: 'sticky', top: '6rem' }}>
          {product.tag && (
            <span
              className={`tag-badge ${product.tag === 'Heritage' ? 'heritage' : ''}`}
              style={{ marginBottom: '1rem', display: 'inline-block' }}
            >
              {product.tag}
            </span>
          )}

          <div
            style={{
              fontFamily: 'var(--font-bengali)',
              fontSize: '0.85rem',
              color: 'var(--color-gold)',
              letterSpacing: '0.08em',
              marginBottom: '0.5rem',
            }}
          >
            {product.nameBn}
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 400,
              color: 'var(--color-jamuni)',
              lineHeight: 1.1,
              margin: '0 0 0.75rem',
            }}
          >
            {product.name}
          </h1>

          <div
            style={{
              fontSize: '0.72rem',
              fontWeight: 400,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-mist)',
              marginBottom: '1.5rem',
            }}
          >
            {product.material}
          </div>

          <div
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: '2.25rem',
              fontWeight: 500,
              color: 'var(--color-jamuni)',
              marginBottom: '1.75rem',
            }}
          >
            ৳{product.price.toLocaleString()}{' '}
            <span style={{ fontSize: '1rem', color: 'var(--color-mist)', fontWeight: 300 }}>BDT</span>
          </div>

          <span className="gold-line" style={{ marginBottom: '1.5rem' }} />

          <p
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: '1.1rem',
              lineHeight: 1.75,
              fontWeight: 300,
              fontStyle: 'italic',
              color: 'var(--color-jamuni)',
              opacity: 0.85,
              marginBottom: '2rem',
            }}
          >
            {product.description}
          </p>

          {/* Colour selection */}
          <div style={{ marginBottom: '1.75rem' }}>
            <div
              style={{
                fontSize: '0.68rem',
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-jamuni)',
                marginBottom: '0.75rem',
              }}
            >
              Colour —{' '}
              <span style={{ color: 'var(--color-gold)', fontWeight: 400 }}>
                {product.colors[selectedColor]}
              </span>
            </div>
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {product.colorSwatches.map((hex, i) => (
                <button
                  key={hex}
                  onClick={() => setSelectedColor(i)}
                  className={`color-swatch ${i === selectedColor ? 'active' : ''}`}
                  style={{
                    background: hex,
                    width: '2rem',
                    height: '2rem',
                    flexShrink: 0,
                    border: 'none',
                    padding: 0,
                  }}
                  title={product.colors[i]}
                />
              ))}
            </div>
          </div>

          {/* Size selection */}
          {product.sizes[0] !== 'Free Size (6 yards)' && (
            <div style={{ marginBottom: '2rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.75rem',
                }}
              >
                <div
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--color-jamuni)',
                  }}
                >
                  Size{selectedSize ? ` — ${selectedSize}` : ''}
                </div>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textDecoration: 'underline',
                    color: 'var(--color-gold)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Size Guide
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    style={{
                      padding: '0.5rem 0.9rem',
                      fontSize: '0.78rem',
                      fontWeight: 400,
                      letterSpacing: '0.04em',
                      border: selectedSize === size
                        ? '1px solid var(--color-jamuni)'
                        : '1px solid var(--color-jamuni-12)',
                      background: selectedSize === size ? 'var(--color-jamuni)' : 'transparent',
                      color: selectedSize === size ? 'var(--color-kora)' : 'var(--color-jamuni)',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      fontFamily: 'var(--font-jost)',
                    }}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }}>
            <BuyButton productId={product.id} label="Add to Bag" className="flex-1" />
          </div>

          {/* Payment methods */}
          <div
            style={{
              padding: '1.25rem',
              background: 'var(--color-kora)',
              marginBottom: '1.5rem',
            }}
          >
            <div
              style={{
                fontSize: '0.65rem',
                fontWeight: 500,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--color-mist)',
                marginBottom: '0.75rem',
              }}
            >
              Accepted Payments
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {[
                { name: 'bKash', color: '#E2136E' },
                { name: 'Nagad', color: '#F05A28' },
                { name: 'VISA', color: '#1A1F71' },
                { name: 'Mastercard', color: '#EB001B' },
              ].map((p) => (
                <span
                  key={p.name}
                  className="payment-badge"
                  style={{ borderColor: p.color + '40', color: p.color }}
                >
                  {p.name}
                </span>
              ))}
            </div>
          </div>

          {/* Shipping */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {[
              { label: 'Inside Dhaka', value: '৳60 · 2–3 days' },
              { label: 'Outside Dhaka', value: '৳120 · 4–5 days' },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid var(--color-jamuni-06)',
                }}
              >
                <span style={{ fontWeight: 400, color: 'var(--color-jamuni)' }}>{s.label}</span>
                <span style={{ color: 'var(--color-gold)', fontWeight: 500 }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Fabric Story ──────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: '0 1.5rem 6rem',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2px',
          }}
        >
          {/* Header panel */}
          <div
            style={{
              background: 'var(--color-kora)',
              padding: '3rem 2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <span className="gold-line" style={{ marginBottom: '1.25rem' }} />
            <h2
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: '2.25rem',
                fontWeight: 400,
                color: 'var(--color-jamuni)',
                margin: '0 0 0.5rem',
                lineHeight: 1.1,
              }}
            >
              The Fabric Story
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-bengali)',
                fontSize: '0.9rem',
                color: 'var(--color-gold)',
                margin: 0,
              }}
            >
              কাপড়ের গল্প
            </p>
          </div>

          {/* Origin */}
          <div
            className="fabric-story-card"
            style={{ background: 'var(--color-jamuni)', padding: '2.5rem', position: 'relative', overflow: 'hidden' }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-2rem',
                right: '-2rem',
                width: '10rem',
                height: '10rem',
                borderRadius: '50%',
                border: '1px solid rgba(184,146,74,0.2)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                fontSize: '0.62rem',
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'var(--color-gold)',
                marginBottom: '0.75rem',
              }}
            >
              Origin
            </div>
            <div
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: '1.5rem',
                fontWeight: 400,
                color: 'var(--color-kora)',
                marginBottom: '0.75rem',
              }}
            >
              {product.fabricStory.origin}
            </div>
            <p
              style={{
                fontSize: '0.82rem',
                fontWeight: 300,
                color: 'rgba(244,239,228,0.7)',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              Sourced from master craftspeople in one of Bangladesh's most celebrated textile regions.
            </p>
          </div>

          {/* Technique */}
          <div
            style={{
              background: 'var(--color-gold)',
              padding: '2.5rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                fontSize: '0.62rem',
                fontWeight: 500,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.7)',
                marginBottom: '0.75rem',
              }}
            >
              Technique
            </div>
            <div
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: '1.35rem',
                fontWeight: 500,
                color: 'white',
                marginBottom: '0.75rem',
                lineHeight: 1.2,
              }}
            >
              {product.fabricStory.technique}
            </div>
            <p
              style={{
                fontSize: '0.82rem',
                fontWeight: 300,
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.7,
                margin: 0,
              }}
            >
              A time-honoured craft process passed through generations.
            </p>
          </div>

          {/* Full story */}
          <div
            style={{
              gridColumn: '1 / -1',
              background: 'var(--color-kora-dark)',
              padding: '3rem 2.5rem',
            }}
          >
            <div
              style={{
                maxWidth: '60rem',
              }}
            >
              <div
                style={{
                  fontSize: '0.62rem',
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--color-gold)',
                  marginBottom: '1rem',
                }}
              >
                The Full Story
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1.2rem',
                  lineHeight: 1.8,
                  fontWeight: 300,
                  fontStyle: 'italic',
                  color: 'var(--color-jamuni)',
                  margin: 0,
                }}
              >
                {product.fabricStory.details}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Continue Shopping ─────────────────────────────────── */}
      <div
        style={{
          textAlign: 'center',
          padding: '0 1.5rem 6rem',
        }}
      >
        <Link to="/" className="btn-outline">
          Continue Browsing The Collection
        </Link>
      </div>
    </>
  )
}
