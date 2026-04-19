import { Link, createFileRoute, useSearch } from '@tanstack/react-router'
import { z } from 'zod'
import products from '@/data/products'
import { BuyButton } from '@/components/BuyButton'

const searchSchema = z.object({
  category: z.enum(['new', 'men', 'women', 'heritage', 'all']).optional(),
})

export const Route = createFileRoute('/')({
  validateSearch: searchSchema,
  component: HomePage,
})

function HomePage() {
  const { category } = useSearch({ from: '/' })

  const filtered =
    category && category !== 'all'
      ? products.filter((p) => p.category === category)
      : products

  const featured = products[0]

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────── */}
      {!category && (
        <section
          className="hero-section"
          style={{ background: 'var(--color-jamuni)' }}
        >
          {/* Left: editorial text */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              padding: 'clamp(3rem, 6vw, 6rem)',
              position: 'relative',
              zIndex: 2,
            }}
          >
            {/* Decorative gold circles */}
            <div
              style={{
                position: 'absolute',
                top: '10%',
                left: '-4rem',
                width: '18rem',
                height: '18rem',
                borderRadius: '50%',
                border: '1px solid rgba(184,146,74,0.15)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '6%',
                left: '-6rem',
                width: '24rem',
                height: '24rem',
                borderRadius: '50%',
                border: '1px solid rgba(184,146,74,0.08)',
                pointerEvents: 'none',
              }}
            />

            <div className="fade-up-delay-1">
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-bengali)',
                  fontSize: '0.85rem',
                  color: 'var(--color-gold)',
                  letterSpacing: '0.14em',
                  marginBottom: '1.25rem',
                  textTransform: 'uppercase',
                }}
              >
                বাংলাদেশের হস্তশিল্প · Bangladeshi Craft
              </span>
            </div>

            <h1
              className="fade-up-delay-2"
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: 'clamp(3.5rem, 6vw, 5.5rem)',
                fontWeight: 300,
                color: 'var(--color-kora)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                margin: '0 0 1.5rem',
              }}
            >
              Woven from
              <br />
              <em style={{ fontStyle: 'italic', color: 'var(--color-gold)' }}>
                heritage,
              </em>
              <br />
              worn today.
            </h1>

            <p
              className="fade-up-delay-3"
              style={{
                fontFamily: 'var(--font-jost)',
                fontSize: '0.9rem',
                fontWeight: 300,
                color: 'rgba(244,239,228,0.65)',
                lineHeight: 1.75,
                maxWidth: '28rem',
                marginBottom: '2.5rem',
              }}
            >
              Tangail handloom. Rajshahi silk. Dhaka muslin.
              Reimagined for the streets of Dhanmondi, the rooftops of Old Dhaka.
            </p>

            <div className="fade-up-delay-4" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/" search={{ category: 'new' }} className="btn-primary">
                New Arrivals
              </Link>
              <Link
                to="/"
                search={{ category: 'heritage' }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '0.875rem 2.25rem',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  border: '1px solid rgba(184,146,74,0.5)',
                  color: 'var(--color-gold)',
                  textDecoration: 'none',
                  transition: 'all 0.25s',
                  fontFamily: 'var(--font-jost)',
                }}
                onMouseOver={(e) => {
                  const el = e.currentTarget
                  el.style.background = 'rgba(184,146,74,0.1)'
                }}
                onMouseOut={(e) => {
                  const el = e.currentTarget
                  el.style.background = 'transparent'
                }}
              >
                Heritage Collection
              </Link>
            </div>
          </div>

          {/* Right: hero image */}
          <div
            style={{
              position: 'relative',
              overflow: 'hidden',
              minHeight: '500px',
            }}
          >
            <img
              src={featured.image}
              alt={featured.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
              }}
            />
            {/* Gradient overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to right, var(--color-jamuni) 0%, transparent 30%)',
              }}
            />
            {/* Product label */}
            <div
              style={{
                position: 'absolute',
                bottom: '2rem',
                left: '2rem',
                background: 'rgba(15,28,46,0.7)',
                backdropFilter: 'blur(8px)',
                padding: '1rem 1.5rem',
                maxWidth: '18rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-bengali)',
                  fontSize: '0.72rem',
                  color: 'var(--color-gold)',
                  letterSpacing: '0.1em',
                  marginBottom: '0.35rem',
                  textTransform: 'uppercase',
                }}
              >
                {featured.nameBn}
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-cormorant)',
                  fontSize: '1.1rem',
                  color: 'var(--color-kora)',
                  fontWeight: 400,
                }}
              >
                {featured.name}
              </div>
              <div
                style={{
                  fontSize: '0.85rem',
                  color: 'var(--color-gold)',
                  fontWeight: 500,
                  marginTop: '0.25rem',
                }}
              >
                ৳{featured.price.toLocaleString()}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Scrolling Marquee ─────────────────────────────────── */}
      {!category && (
        <div
          style={{
            background: 'var(--color-gold)',
            padding: '0.65rem 0',
            overflow: 'hidden',
          }}
        >
          <div className="marquee-track">
            {Array.from({ length: 6 }).map((_, i) => (
              <span
                key={i}
                style={{
                  whiteSpace: 'nowrap',
                  paddingRight: '3rem',
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--color-cream)',
                  fontFamily: 'var(--font-jost)',
                }}
              >
                New Arrivals · Heritage Collection · Jamdani Weave ·
                শোনালি শ্রোত · Sustainable Fashion · Rajshahi Silk ·
                Handcrafted in Bangladesh · Tangail Handloom ·&nbsp;
              </span>
            ))}
          </div>
        </div>
      )}

      {/* ── Product Grid ──────────────────────────────────────── */}
      <section
        style={{
          maxWidth: '80rem',
          margin: '0 auto',
          padding: category ? '4rem 1.5rem' : '6rem 1.5rem',
        }}
      >
        {/* Section heading */}
        <div style={{ marginBottom: '3.5rem' }}>
          <span className="gold-line" style={{ marginBottom: '1rem' }} />
          <h2
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 300,
              color: 'var(--color-jamuni)',
              margin: '0 0 0.5rem',
            }}
          >
            {category === 'new'
              ? 'New Arrivals'
              : category === 'men'
                ? 'Men'
                : category === 'women'
                  ? 'Women'
                  : category === 'heritage'
                    ? 'The Heritage Collection'
                    : 'The Collection'}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-bengali)',
              fontSize: '0.9rem',
              color: 'var(--color-gold)',
              margin: 0,
            }}
          >
            {category === 'heritage'
              ? 'ঐতিহ্যের সংগ্রহ'
              : category === 'men'
                ? 'পুরুষ পোশাক'
                : category === 'women'
                  ? 'নারী পোশাক'
                  : 'সংগ্রহ'}
          </p>
        </div>

        {/* Product list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>
          {filtered.map((product, index) => (
            <article
              key={product.id}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '3rem',
                alignItems: 'center',
                direction: index % 2 === 1 ? 'rtl' : 'ltr',
              }}
            >
              {/* Image */}
              <div
                className="product-image-wrap"
                style={{ direction: 'ltr', position: 'relative', overflow: 'hidden' }}
              >
                {product.tag && (
                  <div
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      left: '1rem',
                      zIndex: 2,
                    }}
                  >
                    <span
                      className={`tag-badge ${product.tag === 'Heritage' ? 'heritage' : ''}`}
                    >
                      {product.tag}
                    </span>
                  </div>
                )}
                <Link
                  to="/products/$productId"
                  params={{ productId: product.id.toString() }}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    style={{
                      width: '100%',
                      aspectRatio: '4/5',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </Link>
              </div>

              {/* Info */}
              <div style={{ direction: 'ltr', padding: '1rem 0' }}>
                <div
                  style={{
                    fontFamily: 'var(--font-bengali)',
                    fontSize: '0.8rem',
                    color: 'var(--color-gold)',
                    letterSpacing: '0.08em',
                    marginBottom: '0.5rem',
                  }}
                >
                  {product.nameBn}
                </div>

                <h2
                  style={{
                    fontFamily: 'var(--font-cormorant)',
                    fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                    fontWeight: 400,
                    color: 'var(--color-jamuni)',
                    margin: '0 0 0.5rem',
                    lineHeight: 1.15,
                  }}
                >
                  <Link
                    to="/products/$productId"
                    params={{ productId: product.id.toString() }}
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
                    {product.name}
                  </Link>
                </h2>

                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--color-mist)',
                    marginBottom: '1.25rem',
                  }}
                >
                  {product.material}
                </div>

                <p
                  style={{
                    fontFamily: 'var(--font-cormorant)',
                    fontSize: '1.15rem',
                    lineHeight: 1.7,
                    fontWeight: 300,
                    color: 'var(--color-jamuni)',
                    opacity: 0.8,
                    marginBottom: '1.75rem',
                    fontStyle: 'italic',
                  }}
                >
                  {product.shortDescription}
                </p>

                {/* Color swatches */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {product.colorSwatches.map((hex, i) => (
                    <span
                      key={hex}
                      className="color-swatch"
                      style={{ background: hex }}
                      title={product.colors[i]}
                    />
                  ))}
                  <span
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--color-mist)',
                      fontWeight: 400,
                      marginLeft: '0.5rem',
                    }}
                  >
                    {product.colors.length} colour{product.colors.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {/* Fabric origin */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '2rem',
                    paddingLeft: '0.75rem',
                    borderLeft: '2px solid var(--color-gold)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 500,
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        color: 'var(--color-mist)',
                      }}
                    >
                      Origin
                    </div>
                    <div
                      style={{
                        fontSize: '0.82rem',
                        color: 'var(--color-jamuni)',
                        fontWeight: 400,
                      }}
                    >
                      {product.fabricStory.origin}
                    </div>
                  </div>
                </div>

                {/* Price + CTA */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-cormorant)',
                      fontSize: '2rem',
                      fontWeight: 500,
                      color: 'var(--color-jamuni)',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    ৳{product.price.toLocaleString()}
                  </div>
                  <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <Link
                      to="/products/$productId"
                      params={{ productId: product.id.toString() }}
                      className="btn-outline"
                    >
                      View Details
                    </Link>
                    <BuyButton productId={product.id} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Brand Story Banner ────────────────────────────────── */}
      {!category && (
        <section
          style={{
            background: 'var(--color-kora)',
            padding: '6rem 1.5rem',
            textAlign: 'center',
          }}
        >
          <div style={{ maxWidth: '48rem', margin: '0 auto' }}>
            <span className="gold-line" style={{ margin: '0 auto 2rem' }} />
            <blockquote
              style={{
                fontFamily: 'var(--font-cormorant)',
                fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                fontWeight: 300,
                fontStyle: 'italic',
                color: 'var(--color-jamuni)',
                lineHeight: 1.5,
                margin: '0 0 1.5rem',
              }}
            >
              "Every thread carries the hands that wove it, the land that grew it,
              the river that watered it."
            </blockquote>
            <p
              style={{
                fontFamily: 'var(--font-bengali)',
                fontSize: '0.9rem',
                color: 'var(--color-gold)',
                letterSpacing: '0.06em',
              }}
            >
              প্রতিটি সুতায় আছে বুননকারীর হাতের স্পর্শ
            </p>
          </div>
        </section>
      )}

      {/* ── Shipping & Payment Info ───────────────────────────── */}
      {!category && (
        <section style={{ padding: '4rem 1.5rem', background: 'var(--color-cream)' }}>
          <div
            style={{
              maxWidth: '64rem',
              margin: '0 auto',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2rem',
            }}
          >
            {[
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                    <rect x="1" y="3" width="15" height="13" rx="1" />
                    <path d="M16 8h4l3 5v3h-7V8z" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                ),
                title: 'Inside Dhaka',
                value: '৳60 Delivery',
                sub: '2–3 working days',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                    <polyline points="9 22 9 12 15 12 15 22" />
                  </svg>
                ),
                title: 'Outside Dhaka',
                value: '৳120 Delivery',
                sub: '4–5 working days',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                    <rect x="1" y="4" width="22" height="16" rx="2" />
                    <line x1="1" y1="10" x2="23" y2="10" />
                  </svg>
                ),
                title: 'Payment',
                value: 'bKash · Nagad · Card',
                sub: 'All major local methods',
              },
              {
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                  </svg>
                ),
                title: 'WhatsApp Support',
                value: 'Direct Customer Service',
                sub: 'Tap the button below →',
              },
            ].map((item) => (
              <div
                key={item.title}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  padding: '1.5rem',
                  border: '1px solid var(--color-jamuni-12)',
                }}
              >
                <div style={{ color: 'var(--color-gold)', flexShrink: 0, marginTop: '0.1rem' }}>
                  {item.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 500,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--color-mist)',
                      marginBottom: '0.35rem',
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-cormorant)',
                      fontSize: '1.15rem',
                      fontWeight: 500,
                      color: 'var(--color-jamuni)',
                      marginBottom: '0.2rem',
                    }}
                  >
                    {item.value}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-mist)', fontWeight: 300 }}>
                    {item.sub}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
