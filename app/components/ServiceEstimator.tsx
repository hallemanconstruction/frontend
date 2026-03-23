'use client'
import { useState } from 'react'
import Link from 'next/link'

const PROJECT_RATES: Record<string, { label: string; unit: string; lowRate: number; highRate: number; defaultSize: number; minSize: number; maxSize: number; step: number }> = {
  tile: { label: 'Tile Installation', unit: 'sq ft', lowRate: 10, highRate: 25, defaultSize: 200, minSize: 20, maxSize: 2000, step: 10 },
  kitchen: { label: 'Kitchen Remodeling', unit: 'project', lowRate: 15000, highRate: 45000, defaultSize: 1, minSize: 1, maxSize: 1, step: 1 },
  bathroom: { label: 'Bathroom Renovation', unit: 'project', lowRate: 9000, highRate: 25000, defaultSize: 1, minSize: 1, maxSize: 1, step: 1 },
  deck: { label: 'Deck & Fencing', unit: 'sq ft', lowRate: 19, highRate: 45, defaultSize: 300, minSize: 50, maxSize: 1500, step: 25 },
  fence: { label: 'Fence Installation', unit: 'linear ft', lowRate: 18, highRate: 50, defaultSize: 150, minSize: 20, maxSize: 1000, step: 10 },
  patio: { label: 'Patio Cover', unit: 'sq ft', lowRate: 50, highRate: 150, defaultSize: 200, minSize: 50, maxSize: 800, step: 25 },
}

const TIERS = [
  { key: 'basic' as const, label: 'Basic', multiplier: 0.8 },
  { key: 'mid' as const, label: 'Standard', multiplier: 1.0 },
  { key: 'high' as const, label: 'Premium', multiplier: 1.3 },
]

export default function ServiceEstimator({ defaultType }: { defaultType: string }) {
  const rates = PROJECT_RATES[defaultType]
  const [size, setSize] = useState(rates?.defaultSize ?? 200)
  const [tier, setTier] = useState<'basic' | 'mid' | 'high'>('mid')
  const [calculated, setCalculated] = useState(false)
  const [low, setLow] = useState(0)
  const [high, setHigh] = useState(0)

  if (!rates) return null

  const calculate = () => {
    const mult = TIERS.find(t => t.key === tier)?.multiplier ?? 1.0
    if (rates.unit === 'project') {
      setLow(Math.round(rates.lowRate * mult))
      setHigh(Math.round(rates.highRate * mult))
    } else {
      setLow(Math.round(size * rates.lowRate * mult))
      setHigh(Math.round(size * rates.highRate * mult))
    }
    setCalculated(true)
  }

  return (
    <div style={{ maxWidth: '540px', margin: '0 auto', background: 'white', padding: '2rem', border: '2px solid #e5e7eb', borderRadius: '8px', borderTop: '3px solid #d4662a' }}>
      <h3 style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 900, fontSize: '1.3rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#0f1923', textAlign: 'center', marginBottom: '1.5rem' }}>
        {rates.label} Cost Estimator
      </h3>

      {rates.unit !== 'project' && (
        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.6rem' }}>
            <label style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0f1923' }}>
              Project Size
            </label>
            <span style={{ background: '#0f1923', color: 'white', padding: '0.25rem 0.65rem', fontSize: '0.82rem', fontWeight: 700, borderRadius: '3px' }}>
              {size} {rates.unit}
            </span>
          </div>
          <div style={{ position: 'relative', width: '100%', height: '32px', display: 'flex', alignItems: 'center' }}>
            <div style={{ position: 'absolute', left: 0, right: 0, height: '4px', background: '#e5e7eb', borderRadius: '2px' }} />
            <div
              style={{
                position: 'absolute',
                left: 0,
                height: '4px',
                background: '#d4662a',
                borderRadius: '2px',
                width: `${((size - rates.minSize) / (rates.maxSize - rates.minSize)) * 100}%`,
              }}
            />
            <input
              type="range"
              min={rates.minSize}
              max={rates.maxSize}
              step={rates.step}
              value={size}
              onChange={(e) => { setSize(Number(e.target.value)); setCalculated(false) }}
              style={{ position: 'absolute', width: '100%', height: '32px', opacity: 0, cursor: 'pointer', zIndex: 10 }}
            />
            <div
              style={{
                position: 'absolute',
                width: '18px',
                height: '18px',
                background: '#d4662a',
                border: '2px solid white',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
                borderRadius: '50%',
                pointerEvents: 'none',
                left: `calc(${((size - rates.minSize) / (rates.maxSize - rates.minSize)) * 100}% - 9px)`,
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: '#9ca3af', marginTop: '0.3rem' }}>
            <span>{rates.minSize}</span>
            <span>{rates.maxSize} {rates.unit}</span>
          </div>
        </div>
      )}

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ fontFamily: 'var(--font-barlow-condensed)', fontWeight: 700, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#0f1923', display: 'block', marginBottom: '0.6rem' }}>
          Project Tier
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
          {TIERS.map((t) => (
            <button
              key={t.key}
              onClick={() => { setTier(t.key); setCalculated(false) }}
              style={{
                padding: '0.65rem 0.5rem',
                textAlign: 'center',
                border: `2px solid ${tier === t.key ? '#d4662a' : '#e5e7eb'}`,
                background: tier === t.key ? 'rgba(212,102,42,0.05)' : 'white',
                borderRadius: '4px',
                cursor: 'pointer',
                fontFamily: 'var(--font-barlow-condensed)',
                fontWeight: 800,
                fontSize: '0.85rem',
                textTransform: 'uppercase' as const,
                letterSpacing: '0.06em',
                color: tier === t.key ? '#d4662a' : '#374151',
                transition: 'all 0.15s',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {!calculated ? (
        <button
          onClick={calculate}
          className="w-full text-white font-bold py-3 transition-colors"
          style={{ background: '#d4662a', border: 'none', borderRadius: '4px', fontFamily: 'var(--font-barlow-condensed)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer' }}
          onMouseOver={(e) => (e.currentTarget.style.background = '#b85521')}
          onMouseOut={(e) => (e.currentTarget.style.background = '#d4662a')}
        >
          Calculate Estimate
        </button>
      ) : (
        <div>
          <div style={{ background: '#f5f4f0', border: '2px solid #d4662a', borderRadius: '4px', padding: '1.5rem', textAlign: 'center', marginBottom: '0.75rem' }}>
            <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.2em', color: '#d4662a', marginBottom: '0.5rem' }}>
              Estimated Cost
            </p>
            <p style={{ fontFamily: 'var(--font-barlow-condensed)', fontSize: '2.5rem', fontWeight: 900, color: '#0f1923', lineHeight: 1 }}>
              ${low.toLocaleString()} &ndash; ${high.toLocaleString()}
            </p>
            <p style={{ fontSize: '0.72rem', color: '#9ca3af', marginTop: '0.4rem' }}>Based on Lane County, OR rates</p>
          </div>
          <Link
            href="/contact"
            className="block w-full text-white font-bold py-3 text-center transition-colors"
            style={{ background: '#d4662a', borderRadius: '4px', textDecoration: 'none', fontFamily: 'var(--font-barlow-condensed)', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.5rem' }}
          >
            Get an Exact Quote
          </Link>
          <button
            onClick={() => setCalculated(false)}
            className="w-full text-sm py-2"
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', fontFamily: 'var(--font-barlow-condensed)', letterSpacing: '0.06em' }}
          >
            Adjust estimate
          </button>
        </div>
      )}
    </div>
  )
}