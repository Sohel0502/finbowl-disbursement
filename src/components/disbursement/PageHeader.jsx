import styles from './PageHeader.module.css'
import { IconActivity, IconUpload, IconChevronDown, IconPlus } from '../icons'

export default function PageHeader({ onAddLoan }) {
  return (
    <div className={styles.header}>
      <div>
        <h1 className={styles.title}>Disbursement</h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <span>RMS</span>
          <span className={styles.sep}>›</span>
          <span className={styles.current}>Disbursement</span>
        </nav>
      </div>

      <div className={styles.actions}>
        <button className={styles.btnGhost}>
          <IconActivity className={styles.btnIcon} /> Activity
        </button>
        <button className={styles.btnGhost}>
          <IconUpload className={styles.btnIcon} /> Import Excel
        </button>
        <button className={styles.btnPrimary} onClick={onAddLoan}>
          <IconPlus className={styles.btnIcon} /> Add Disbursement
          <IconChevronDown className={styles.btnCaret} />
        </button>
      </div>
    </div>
  )
}
