import styles from './StatCards.module.css'

export default function StatCards({ items }) {
  return (
    <div className={styles.grid}>
      {items.map((item) => (
        <div key={item.key} className={styles.card}>
          <div className={styles.label}>{item.label}</div>
          <div className={styles.value}>{item.value}</div>
        </div>
      ))}
    </div>
  )
}
