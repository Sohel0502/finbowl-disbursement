import styles from './TableToolbar.module.css'
import { IconSearch, IconChevronDown } from '../icons'

export default function TableToolbar({ query, onQuery }) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.searchWrap}>
        <IconSearch className={styles.searchIcon} />
        <input
          className={styles.search}
          placeholder="Search for Disbursement"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          aria-label="Search for Disbursement"
        />
        <kbd className={styles.kbd}>K</kbd>
      </div>

      <div className={styles.right}>
        <button className={styles.select}>
          Saved View <IconChevronDown className={styles.caret} />
        </button>
        <button className={styles.select}>
          Export All <IconChevronDown className={styles.caret} />
        </button>
      </div>
    </div>
  )
}
