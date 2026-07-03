import { useState } from 'react'
import styles from './LoanDetail.module.css'
import { LOAN, SECTIONS } from './loanDetailData'
import {
  IconUser, IconWalletMini, IconUsers, IconBadge, IconFileText, IconPdf,
} from '../icons'

function Pill({ tone, children }) {
  return <span className={`${styles.pill} ${styles[`pill_${tone}`]}`}>● {children}</span>
}

function Info({ label, value }) {
  const isBadge = value && typeof value === 'object' && value.badge
  return (
    <div className={styles.info}>
      <div className={styles.infoLabel}>{label}</div>
      {isBadge ? <Pill tone={value.tone}>{value.badge}</Pill> : <div className={styles.infoValue}>{value}</div>}
    </div>
  )
}

function Card({ id, icon: Icon, title, children, innerRef }) {
  return (
    <section id={id} ref={innerRef} className={styles.card}>
      <header className={styles.cardHead}>
        <Icon className={styles.cardIcon} />
        <h3 className={styles.cardTitle}>{title}</h3>
      </header>
      <div className={styles.cardBody}>{children}</div>
    </section>
  )
}

export default function LoanDetail() {
  const [active, setActive] = useState('customer')

  const jump = (id) => {
    setActive(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{LOAN.ref}</h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <span>RMS</span><span className={styles.sep}>›</span>
          <span>Loan</span><span className={styles.sep}>›</span>
          <span className={styles.current}>{LOAN.customer}</span>
        </nav>
      </header>

      <div className={styles.summary}>
        <div className={styles.summaryTop}>
          <h2 className={styles.customer}>{LOAN.customer}</h2>
          <Pill tone="blue">{LOAN.status}</Pill>
        </div>
        <div className={styles.product}>{LOAN.productType}</div>
        <div className={styles.tiles}>
          {LOAN.tiles.map((t) => (
            <div key={t.label} className={`${styles.tile} ${t.accent ? styles.tileAccent : ''}`}>
              <div className={styles.tileLabel}>{t.label}</div>
              <div className={`${styles.tileValue} ${t.accent ? styles.tileValueAccent : ''}`}>{t.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.body}>
        <nav className={styles.rail} aria-label="Loan sections">
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              className={`${styles.railItem} ${active === s.id ? styles.railActive : ''}`}
              onClick={() => jump(s.id)}
            >
              {s.label}
            </button>
          ))}
        </nav>

        <div className={styles.content}>
          <Card id="customer" icon={IconUser} title="Customer Information">
            <div className={styles.grid3}>
              {Object.entries(LOAN.customerInfo).map(([k, v]) => <Info key={k} label={k} value={v} />)}
            </div>
          </Card>

          <Card id="loan" icon={IconWalletMini} title="Loan Information">
            <div className={styles.grid3}>
              {Object.entries(LOAN.loanInfo).map(([k, v]) => <Info key={k} label={k} value={v} />)}
            </div>
          </Card>

          <Card id="broker" icon={IconUsers} title="Broker Information">
            <div className={styles.brokerList}>
              {LOAN.brokers.map((b) => (
                <div key={b.label} className={styles.brokerRow}>
                  <Info label={b.label} value={b.name} />
                  <Info label="Broker Type" value={{ badge: b.type, tone: b.tone }} />
                  <Info label="Broker Code" value={b.code} />
                  <Info label="Commission Percentage" value={b.commission} />
                </div>
              ))}
            </div>
          </Card>

          <Card id="commission" icon={IconBadge} title="Commission & Executive Details">
            <div className={styles.grid4}>
              {Object.entries(LOAN.commission).map(([k, v]) => <Info key={k} label={k} value={v} />)}
            </div>
            <div className={styles.grid4}>
              {Object.entries(LOAN.commissionCalc).map(([k, v]) =>
                typeof v === 'object' ? (
                  <div key={k} className={styles.netTile}>
                    <div className={styles.infoLabel}>{k}</div>
                    <div className={styles.netValue}>{v.value}</div>
                  </div>
                ) : (
                  <Info key={k} label={k} value={v} />
                ),
              )}
            </div>
          </Card>

          <Card id="notes" icon={IconFileText} title="Notes / Additional Information">
            <p className={styles.notes}>{LOAN.notes}</p>
          </Card>

          <Card id="payment" icon={IconBadge} title="Payment & Vouchers">
            <div className={styles.grid4}>
              {Object.entries(LOAN.payment).map(([k, v]) => <Info key={k} label={k} value={v} />)}
            </div>
          </Card>

          <Card id="documents" icon={IconFileText} title="Documents">
            <div className={styles.docs}>
              {LOAN.documents.map((d, i) => (
                <div key={i} className={styles.doc}>
                  <IconPdf width={30} height={30} />
                  <div className={styles.docMeta}>
                    <div className={styles.docName}>{d.name}</div>
                    <div className={styles.docSize}>{d.size}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
