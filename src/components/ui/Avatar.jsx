import styles from './Avatar.module.css'

const PALETTE = [
  ['#ede9fe', '#6d28d9'],
  ['#e0f2fe', '#0369a1'],
  ['#dcfce7', '#15803d'],
  ['#fee2e2', '#b91c1c'],
  ['#fef3c7', '#b45309'],
  ['#e0e7ff', '#4338ca'],
  ['#fce7f3', '#be185d'],
]

function initials(name) {
  const parts = name.trim().split(/\s+/)
  return (parts[0][0] + (parts[1]?.[0] ?? '')).toUpperCase()
}

function pick(name) {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  return PALETTE[hash % PALETTE.length]
}

export default function Avatar({ name, size = 26 }) {
  const [bg, fg] = pick(name)
  return (
    <span
      className={styles.avatar}
      style={{ width: size, height: size, background: bg, color: fg, fontSize: size * 0.4 }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  )
}
