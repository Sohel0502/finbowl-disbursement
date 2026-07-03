import { useMemo, useState } from 'react'
import styles from './DisbursementPage.module.css'
import PageHeader from './PageHeader'
import StatCards from './StatCards'
import TableToolbar from './TableToolbar'
import DisbursementTable from './DisbursementTable'
import Pagination from './Pagination'
import { TableSkeleton, ErrorState, EmptyState } from './states/TableStates'
import { useDisbursements } from '../../hooks/useDisbursements'

const toTime = (d) => {
  const [dd, mm, yyyy] = d.split('/').map(Number)
  return new Date(yyyy, mm - 1, dd).getTime()
}

function compare(a, b, key) {
  if (key === 'date') return toTime(a.date) - toTime(b.date)
  const av = a[key]
  const bv = b[key]
  if (typeof av === 'number' || typeof bv === 'number') {
    return (av ?? -Infinity) - (bv ?? -Infinity)
  }
  return String(av).localeCompare(String(bv))
}

const SEARCH_FIELDS = ['id', 'applicant', 'bank', 'status', 'creditExec', 'bankManager']

export default function DisbursementPage({ scenario, onOpenLoan, onAddLoan }) {
  const { status, error, summary, rows, refresh } = useDisbursements(scenario)

  const [query, setQuery] = useState('')
  const [sort, setSort] = useState({ key: null, dir: 'asc' })
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [selected, setSelected] = useState(() => new Set())

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return rows
    return rows.filter((r) => SEARCH_FIELDS.some((f) => String(r[f]).toLowerCase().includes(q)))
  }, [rows, query])

  const sorted = useMemo(() => {
    if (!sort.key) return filtered
    const copy = [...filtered].sort((a, b) => compare(a, b, sort.key))
    return sort.dir === 'asc' ? copy : copy.reverse()
  }, [filtered, sort])

  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize))
  const safePage = Math.min(page, pageCount)
  const pageRows = sorted.slice((safePage - 1) * pageSize, safePage * pageSize)

  const onQuery = (v) => { setQuery(v); setPage(1) }
  const onSort = (key) =>
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))
  const onPageSize = (n) => { setPageSize(n); setPage(1) }
  const toggle = (id) =>
    setSelected((s) => {
      const next = new Set(s)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  const toggleAll = () =>
    setSelected((s) => {
      const ids = pageRows.map((r) => r.id)
      const all = ids.every((id) => s.has(id))
      const next = new Set(s)
      ids.forEach((id) => (all ? next.delete(id) : next.add(id)))
      return next
    })

  return (
    <div className={styles.page}>
      <PageHeader onAddLoan={onAddLoan} />

      {status === 'loading' ? (
        <div className={styles.statsSkeleton}>
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className={styles.statSkel} />)}
        </div>
      ) : status === 'ready' ? (
        <StatCards items={summary} />
      ) : null}

      <div className={styles.card}>
        <TableToolbar query={query} onQuery={onQuery} />

        {status === 'loading' && <TableSkeleton rows={pageSize} />}

        {status === 'error' && (
          <ErrorState message={error?.message} onRetry={refresh} />
        )}

        {status === 'ready' && pageRows.length === 0 && (
          <EmptyState filtered={query.length > 0} onClear={() => onQuery('')} />
        )}

        {status === 'ready' && pageRows.length > 0 && (
          <>
            <DisbursementTable
              rows={pageRows}
              sort={sort}
              onSort={onSort}
              selected={selected}
              onToggle={toggle}
              onToggleAll={toggleAll}
              onOpenLoan={onOpenLoan}
            />
            <Pagination
              page={safePage}
              pageCount={pageCount}
              pageSize={pageSize}
              onPage={setPage}
              onPageSize={onPageSize}
            />
          </>
        )}
      </div>
    </div>
  )
}
