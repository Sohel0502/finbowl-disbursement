import styles from './Pagination.module.css'
import {
  IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight, IconChevronDown,
} from '../icons'

function pageList(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages = [1, 2, 3]
  if (current > 4) pages.push('…')
  const mid = [current - 1, current, current + 1].filter((p) => p > 3 && p < total - 2)
  pages.push(...mid)
  if (current < total - 3) pages.push('…')
  pages.push(total - 2, total - 1, total)
  return [...new Set(pages)]
}

export default function Pagination({ page, pageCount, pageSize, onPage, onPageSize }) {
  const go = (p) => onPage(Math.min(Math.max(1, p), pageCount))

  return (
    <div className={styles.bar}>
      <div className={styles.left}>
        <span>Page</span>
        <span className={styles.pageBox}>{page}</span>
        <span>of {pageCount}</span>
        <span className={styles.rows}>Rows per page</span>
        <div className={styles.selectWrap}>
          <select
            className={styles.select}
            value={pageSize}
            onChange={(e) => onPageSize(Number(e.target.value))}
            aria-label="Rows per page"
          >
            {[10, 20, 50].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
          <IconChevronDown className={styles.selectCaret} />
        </div>
      </div>

      <div className={styles.right}>
        <button className={styles.navBtn} onClick={() => go(1)} disabled={page === 1} aria-label="First page">
          <IconChevronsLeft className={styles.navIcon} />
        </button>
        <button className={styles.navBtn} onClick={() => go(page - 1)} disabled={page === 1} aria-label="Previous page">
          <IconChevronLeft className={styles.navIcon} />
        </button>

        {pageList(page, pageCount).map((p, i) =>
          p === '…' ? (
            <span key={`gap-${i}`} className={styles.ellipsis}>…</span>
          ) : (
            <button
              key={p}
              className={`${styles.pageBtn} ${p === page ? styles.pageActive : ''}`}
              onClick={() => go(p)}
              aria-current={p === page ? 'page' : undefined}
            >
              {p}
            </button>
          ),
        )}

        <button className={styles.navBtn} onClick={() => go(page + 1)} disabled={page === pageCount} aria-label="Next page">
          <IconChevronRight className={styles.navIcon} />
        </button>
        <button className={styles.navBtn} onClick={() => go(pageCount)} disabled={page === pageCount} aria-label="Last page">
          <IconChevronsRight className={styles.navIcon} />
        </button>
      </div>
    </div>
  )
}
