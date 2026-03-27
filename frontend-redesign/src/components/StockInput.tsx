import { useState, FormEvent } from 'react'

interface StockInputProps {
  onAnalyze: (ticker: string) => void
  loading: boolean
}

export default function StockInput({ onAnalyze, loading }: StockInputProps) {
  const [ticker, setTicker] = useState('')
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (ticker.trim()) {
      onAnalyze(ticker.trim().toUpperCase())
    }
  }

  const suggestions = ['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'NVDA', 'AMZN']

  return (
    <div style={styles.wrapper}>
      <div style={styles.labelRow}>
        <span style={styles.label}>// ENTER TICKER SYMBOL</span>
        <span style={styles.counter}>{ticker.length}/6</span>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={{ ...styles.inputWrap, ...(focused ? styles.inputWrapFocused : {}) }}>
          <span style={styles.prompt}>&gt;_</span>
          <input
            type="text"
            value={ticker}
            onChange={(e) => setTicker(e.target.value.toUpperCase().slice(0, 6))}
            placeholder="TSLA"
            disabled={loading}
            maxLength={6}
            style={styles.input}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !ticker.trim()}
          style={{
            ...styles.button,
            ...(loading || !ticker.trim() ? styles.buttonDisabled : {}),
          }}
        >
          {loading ? (
            <span style={styles.buttonContent}>
              <span style={styles.loadingBar} />
              PROCESSING
            </span>
          ) : (
            <span style={styles.buttonContent}>
              <span style={styles.buttonArrow}>→</span>
              ANALYZE
            </span>
          )}
        </button>
      </form>

      <div style={styles.suggestions}>
        <span style={styles.suggestionsLabel}>QUICK:</span>
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => !loading && onAnalyze(s)}
            disabled={loading}
            style={{
              ...styles.chip,
              ...(loading ? styles.chipDisabled : {}),
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  wrapper: {
    marginBottom: '36px',
  },
  labelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  label: {
    fontSize: '0.68rem',
    letterSpacing: '0.1em',
    color: '#2d6a5a',
    fontFamily: 'inherit',
  },
  counter: {
    fontSize: '0.68rem',
    color: '#1e3d35',
    fontFamily: 'inherit',
  },
  form: {
    display: 'flex',
    gap: '0',
  },
  inputWrap: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    background: '#0d1a14',
    border: '1px solid rgba(16, 185, 129, 0.2)',
    borderRight: 'none',
    padding: '0 16px',
    transition: 'border-color 0.2s',
  },
  inputWrapFocused: {
    borderColor: 'rgba(16, 185, 129, 0.7)',
  },
  prompt: {
    color: '#10b981',
    fontSize: '1rem',
    marginRight: '10px',
    opacity: 0.7,
    flexShrink: 0,
    fontFamily: 'inherit',
  },
  input: {
    flex: 1,
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#f1f5f9',
    fontSize: '1.4rem',
    fontWeight: 700,
    letterSpacing: '0.2em',
    fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
    padding: '16px 0',
    caretColor: '#10b981',
  },
  button: {
    padding: '0 28px',
    fontSize: '0.8rem',
    fontWeight: 700,
    letterSpacing: '0.12em',
    border: 'none',
    background: '#10b981',
    color: '#030a07',
    cursor: 'pointer',
    fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
    transition: 'background 0.15s',
    flexShrink: 0,
  },
  buttonDisabled: {
    background: '#0e3d2e',
    color: '#1e6a50',
    cursor: 'not-allowed',
  },
  buttonContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  buttonArrow: {
    fontSize: '1.1rem',
  },
  loadingBar: {
    width: '8px',
    height: '8px',
    background: '#1e6a50',
    borderRadius: '50%',
    display: 'inline-block',
  },
  suggestions: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginTop: '12px',
  },
  suggestionsLabel: {
    fontSize: '0.65rem',
    color: '#1e4a3a',
    letterSpacing: '0.1em',
    fontFamily: 'inherit',
  },
  chip: {
    padding: '3px 10px',
    background: 'transparent',
    border: '1px solid rgba(16, 185, 129, 0.15)',
    color: '#2d7a62',
    fontSize: '0.72rem',
    letterSpacing: '0.08em',
    cursor: 'pointer',
    fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
    transition: 'all 0.15s',
  },
  chipDisabled: {
    opacity: 0.3,
    cursor: 'not-allowed',
  },
}
