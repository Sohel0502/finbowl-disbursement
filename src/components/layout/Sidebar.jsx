import { useState } from 'react'
import styles from './Sidebar.module.css'
import {
  IconSearch, IconHome, IconWallet, IconChart, IconBuilding, IconShield,
  IconUsers, IconSparkle, IconReports, IconDashboard,
  IconInvoice, IconDoc, IconChevronDown, IconChevronUp,
} from '../icons'

const NAV = [
  { key: 'dashboard', label: 'Dashboard', icon: IconHome },
  { key: 'finance', label: 'Finance', icon: IconWallet, expandable: true },
  { key: 'salescrm', label: 'Sales CRM', icon: IconChart, expandable: true },
  {
    key: 'rms', label: 'RMS', icon: IconBuilding, expandable: true,
    children: [
      { key: 'rms-dashboard', label: 'Dashboard', icon: IconDashboard },
      { key: 'loans', label: 'Loans', icon: IconWallet },
      { key: 'disbursement', label: 'Disbursement', icon: IconUsers },
      { key: 'invoices', label: 'Invoices', icon: IconInvoice },
      { key: 'bills', label: 'Bills', icon: IconDoc },
      { key: 'rms-reports', label: 'RMS Reports', icon: IconChart },
    ],
  },
  { key: 'compliance', label: 'Compliance', icon: IconShield, expandable: true },
  { key: 'vendors', label: 'Vendors', icon: IconUsers, expandable: true },
  { key: 'ai', label: 'AI Suite', icon: IconSparkle, expandable: true },
  { key: 'reports', label: 'Reports', icon: IconReports, expandable: true },
]

export default function Sidebar({ open, active = 'disbursement', onNavigate }) {
  const ACTIVE = active

  const [expanded, setExpanded] = useState({ rms: true })
  const toggle = (key) => setExpanded((e) => ({ ...e, [key]: !e[key] }))

  return (
    <aside className={`${styles.sidebar} ${open ? styles.open : ''}`}>
      <div className={styles.brand}>
        <span className={styles.logoMark} aria-hidden="true">
          <svg viewBox="0 0 32 32" width="26" height="26">
            <path d="M6 11h20a10 10 0 0 1-10 9A10 10 0 0 1 6 11Z" fill="#fff" />
            <circle cx="16" cy="8.5" r="2.4" fill="#fff" />
          </svg>
        </span>
        <span className={styles.logoText}>FinBowl</span>
      </div>

      <div className={styles.searchWrap}>
        <IconSearch className={styles.searchIcon} />
        <input className={styles.search} placeholder="Search" aria-label="Search" />
      </div>

      <nav className={styles.nav}>
        {NAV.map((item) => {
          const isParentOfActive = item.children?.some((c) => c.key === ACTIVE)
          const isOpen = !!expanded[item.key]
          return (
            <div key={item.key}>
              <button
                className={`${styles.item} ${isParentOfActive && !isOpen ? styles.itemActiveGroup : ''}`}
                onClick={() => (item.expandable ? toggle(item.key) : onNavigate?.(item.key))}
              >
                <item.icon className={styles.itemIcon} />
                <span className={styles.itemLabel}>{item.label}</span>
                {item.expandable &&
                  (isOpen ? (
                    <IconChevronUp className={styles.chevron} />
                  ) : (
                    <IconChevronDown className={styles.chevron} />
                  ))}
              </button>

              {item.children && isOpen && (
                <div className={styles.subNav}>
                  {item.children.map((child) => {
                    const active = child.key === ACTIVE
                    return (
                      <button
                        key={child.key}
                        className={`${styles.subItem} ${active ? styles.subItemActive : ''}`}
                        aria-current={active ? 'page' : undefined}
                        onClick={() => onNavigate?.(child.key)}
                      >
                        <child.icon className={styles.itemIcon} />
                        <span className={styles.itemLabel}>{child.label}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className={styles.footer}>
        <span className={styles.version}>● Version 1.0</span>
      </div>
    </aside>
  )
}
