import styles from './TableStates.module.css'
import { COLUMNS } from '../DisbursementTable'
import { IconInbox, IconAlert, IconRefresh } from '../../icons'

const COL_COUNT = COLUMNS.length + 2

export function TableSkeleton({ rows = 8 }) {
  return (
    <div className={styles.skeleton} aria-busy="true" aria-label="Loading disbursements">
      <table className={styles.table}>
        <tbody>
          {Array.from({ length: rows }).map((_, r) => (
            <tr key={r}>
              {Array.from({ length: COL_COUNT }).map((__, c) => (
                <td key={c} className={styles.cell}>
                  <span
                    className={styles.bar}
                    style={{ width: c === 0 ? 16 : `${40 + ((r + c) % 4) * 15}%` }}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className={styles.state} role="alert">
      <span className={`${styles.iconWrap} ${styles.danger}`}>
        <IconAlert width={26} height={26} />
      </span>
      <h3 className={styles.title}>Couldn’t load disbursements</h3>
      <p className={styles.text}>{message || 'Something went wrong while fetching the data.'}</p>
      <button className={styles.retry} onClick={onRetry}>
        <IconRefresh width={16} height={16} /> Try again
      </button>
    </div>
  )
}

export function EmptyState({ filtered, onClear }) {
  return (
    <div className={styles.state}>
      <span className={styles.iconWrap}>
        <IconInbox width={26} height={26} />
      </span>
      <h3 className={styles.title}>
        {filtered ? 'No matching disbursements' : 'No disbursements yet'}
      </h3>
      <p className={styles.text}>
        {filtered
          ? 'Try a different search term or clear the filter to see all records.'
          : 'When disbursements are added, they’ll appear here.'}
      </p>
      {filtered && (
        <button className={styles.retry} onClick={onClear}>Clear search</button>
      )}
    </div>
  )
}
