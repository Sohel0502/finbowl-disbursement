import styles from './StatusBadge.module.css'

const VARIANT = {
  Draft: styles.draft,
  Submitted: styles.submitted,
  Verified: styles.verified,
  Audited: styles.audited,
}

export default function StatusBadge({ status }) {
  return (
    <span className={`${styles.badge} ${VARIANT[status] ?? styles.draft}`}>
      <span className={styles.dot} />
      {status}
    </span>
  )
}
