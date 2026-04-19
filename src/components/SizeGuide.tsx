import { useState } from 'react'

const menSizes = [
  { size: 'S', chest: '88–91', waist: '74–77', hip: '90–93', shoulder: '42.5' },
  { size: 'M', chest: '92–95', waist: '78–81', hip: '94–97', shoulder: '44' },
  { size: 'L', chest: '96–99', waist: '82–85', hip: '98–101', shoulder: '45.5' },
  { size: 'XL', chest: '100–104', waist: '86–90', hip: '102–106', shoulder: '47' },
  { size: 'XXL', chest: '105–109', waist: '91–95', hip: '107–111', shoulder: '48.5' },
  { size: 'XXXL', chest: '110–114', waist: '96–100', hip: '112–116', shoulder: '50' },
]

const womenSizes = [
  { size: 'XS', bust: '76–79', waist: '60–63', hip: '82–85' },
  { size: 'S', bust: '80–83', waist: '64–67', hip: '86–89' },
  { size: 'M', bust: '84–87', waist: '68–71', hip: '90–93' },
  { size: 'L', bust: '88–91', waist: '72–75', hip: '94–97' },
  { size: 'XL', bust: '92–95', waist: '76–79', hip: '98–101' },
  { size: 'XXL', bust: '96–99', waist: '80–83', hip: '102–105' },
  { size: 'XXXL', bust: '100–103', waist: '84–87', hip: '106–109' },
]

export function SizeGuide({ onClose }: { onClose: () => void }) {
  const [tab, setTab] = useState<'men' | 'women'>('men')

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', color: 'var(--color-jamuni)', background: 'none', border: 'none', cursor: 'pointer' }}
          aria-label="Close"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-6">
          <span className="gold-line mb-3" />
          <h2
            style={{
              fontFamily: 'var(--font-cormorant)',
              fontSize: '2rem',
              fontWeight: 400,
              color: 'var(--color-jamuni)',
              margin: '0 0 0.25rem',
            }}
          >
            Size Guide
          </h2>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-mist)', fontWeight: 300, margin: 0 }}>
            All measurements in centimetres (cm). Calibrated for South Asian body proportions.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-1 mb-6" style={{ borderBottom: '1px solid var(--color-jamuni-12)', paddingBottom: '0' }}>
          {(['men', 'women'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                padding: '0.5rem 1.5rem',
                fontSize: '0.72rem',
                fontWeight: 500,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                color: tab === t ? 'var(--color-jamuni)' : 'var(--color-mist)',
                borderBottom: tab === t ? '2px solid var(--color-gold)' : '2px solid transparent',
                transition: 'color 0.2s',
              }}
            >
              {t === 'men' ? 'Men' : 'Women'}
            </button>
          ))}
        </div>

        {/* How to measure */}
        <div
          className="mb-5 p-4"
          style={{ background: 'var(--color-kora)', borderLeft: '3px solid var(--color-gold)' }}
        >
          <p style={{ fontSize: '0.78rem', fontWeight: 400, color: 'var(--color-jamuni)', margin: 0, lineHeight: 1.6 }}>
            <strong>How to measure:</strong> Use a soft measuring tape. Keep it snug but not tight.
            {tab === 'men'
              ? ' Chest: fullest point around torso. Waist: narrowest point. Shoulder: seam to seam across back.'
              : ' Bust: fullest point around chest. Waist: narrowest point. Hip: fullest point around hips, about 20cm below waist.'}
          </p>
        </div>

        {tab === 'men' ? (
          <div style={{ overflowX: 'auto' }}>
            <table className="size-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Chest (cm)</th>
                  <th>Waist (cm)</th>
                  <th>Hip (cm)</th>
                  <th>Shoulder (cm)</th>
                </tr>
              </thead>
              <tbody>
                {menSizes.map((row) => (
                  <tr key={row.size}>
                    <td style={{ fontWeight: 500 }}>{row.size}</td>
                    <td>{row.chest}</td>
                    <td>{row.waist}</td>
                    <td>{row.hip}</td>
                    <td>{row.shoulder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="size-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Bust (cm)</th>
                  <th>Waist (cm)</th>
                  <th>Hip (cm)</th>
                </tr>
              </thead>
              <tbody>
                {womenSizes.map((row) => (
                  <tr key={row.size}>
                    <td style={{ fontWeight: 500 }}>{row.size}</td>
                    <td>{row.bust}</td>
                    <td>{row.waist}</td>
                    <td>{row.hip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p
          className="mt-5"
          style={{ fontSize: '0.75rem', color: 'var(--color-mist)', fontStyle: 'italic', fontFamily: 'var(--font-cormorant)', lineHeight: 1.6 }}
        >
          Between sizes? We recommend sizing up for a more relaxed fit in our Panjabi and Kurta styles.
          For bespoke tailoring, contact us via WhatsApp.
        </p>
      </div>
    </div>
  )
}
