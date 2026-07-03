import styles from './DisbursementTable.module.css'
import Avatar from '../ui/Avatar'
import StatusBadge from '../ui/StatusBadge'
import { IconSort, IconFilter, IconColumns } from '../icons'
import { formatAmount, formatRupee, formatPercent } from '../../utils/format'

export const COLUMNS = [
  { key: 'date', label: 'Disbursement Date', sortKey: 'date' },
  { key: 'id', label: 'Loan ID', sortKey: 'id', filter: true },
  { key: 'status', label: 'Status', sortKey: 'status', filter: true },
  { key: 'applicant', label: 'Applicant Name', sortKey: 'applicant', filter: true },
  { key: 'bank', label: 'Bank Name', sortKey: 'bank', filter: true },
  { key: 'sanctioned', label: 'Sanctioned Amt', sortKey: 'sanctioned', filter: true, align: 'right' },
  { key: 'verified', label: 'Verified', sortKey: 'verified', filter: true, align: 'right' },
  { key: 'referral', label: 'Referral %', sortKey: 'referral', filter: true, align: 'right' },
  { key: 'creditExec', label: 'Credit Executive', sortKey: 'creditExec', filter: true },
  { key: 'bankManager', label: 'Bank Manager', sortKey: 'bankManager', filter: true },
]

function HeaderCell({ col, sort, onSort }) {
  const active = sort.key === col.sortKey
  return (
    <th className={`${styles.th} ${col.align === 'right' ? styles.right : ''}`}>
      <span className={styles.thInner}>
        <button
          className={`${styles.sortBtn} ${active ? styles.sortActive : ''}`}
          onClick={() => col.sortKey && onSort(col.sortKey)}
          disabled={!col.sortKey}
        >
          {col.label}
          {col.sortKey && (
            <IconSort className={`${styles.sortIcon} ${active ? styles[sort.dir] : ''}`} />
          )}
        </button>
        {col.filter && <IconFilter className={styles.filterIcon} />}
      </span>
    </th>
  )
}

function Cell({ col, row, onOpenLoan }) {
  switch (col.key) {
    case 'id':
      return (
        <td className={styles.td}>
          <button className={styles.link} onClick={() => onOpenLoan?.(row.id)}>{row.id}</button>
        </td>
      )
    case 'status':
      return <td className={styles.td}><StatusBadge status={row.status} /></td>
    case 'applicant':
    case 'creditExec':
    case 'bankManager':
      return (
        <td className={styles.td}>
          <span className={styles.person}>
            <Avatar name={row[col.key]} />
            <span className={styles.personName}>{row[col.key]}</span>
          </span>
        </td>
      )
    case 'sanctioned':
      return <td className={`${styles.td} ${styles.right} ${styles.num}`}>{formatAmount(row.sanctioned)}</td>
    case 'verified':
      return (
        <td className={`${styles.td} ${styles.right} ${styles.num} ${row.verified == null ? styles.muted : ''}`}>
          {formatRupee(row.verified)}
        </td>
      )
    case 'referral':
      return <td className={`${styles.td} ${styles.right} ${styles.num}`}>{formatPercent(row.referral)}</td>
    default:
      return <td className={styles.td}>{row[col.key]}</td>
  }
}

export default function DisbursementTable({ rows, sort, onSort, selected, onToggle, onToggleAll, onOpenLoan }) {
  const allSelected = rows.length > 0 && rows.every((r) => selected.has(r.id))

  return (
    <div className={styles.scroll}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={`${styles.th} ${styles.checkCell}`}>
              <input
                type="checkbox"
                className={styles.check}
                checked={allSelected}
                onChange={onToggleAll}
                aria-label="Select all rows"
              />
            </th>
            {COLUMNS.map((col) => (
              <HeaderCell key={col.key} col={col} sort={sort} onSort={onSort} />
            ))}
            <th className={`${styles.th} ${styles.settingsCell}`}>
              <IconColumns className={styles.settingsIcon} />
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className={selected.has(row.id) ? styles.rowSelected : ''}>
              <td className={`${styles.td} ${styles.checkCell}`}>
                <input
                  type="checkbox"
                  className={styles.check}
                  checked={selected.has(row.id)}
                  onChange={() => onToggle(row.id)}
                  aria-label={`Select ${row.id}`}
                />
              </td>
              {COLUMNS.map((col) => (
                <Cell key={col.key} col={col} row={row} onOpenLoan={onOpenLoan} />
              ))}
              <td className={`${styles.td} ${styles.settingsCell}`} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
