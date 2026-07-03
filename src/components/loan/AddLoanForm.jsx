import { useState } from 'react'
import styles from './AddLoanForm.module.css'
import { Field, TextInput, Select, TextArea } from '../ui/Field'
import { IconMail, IconPlus } from '../icons'

const BLANK_BROKER = { name: '', type: 'Direct', code: '', commission: '' }

function Section({ title, children, layout = 'grid' }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={layout === 'stack' ? styles.fieldsStack : styles.fields}>{children}</div>
    </section>
  )
}

export default function AddLoanForm({ onCancel, onSaved }) {
  const [form, setForm] = useState({
    customerName: '', email: '', phone: '',
    loanAmount: '', productType: 'Home Loan', bank: 'HDFC Bank', stage: 'Lead',
    status: 'Active', priority: 'Normal',
    bankCommission: '0.5500', referralFee: '0.5500', creditExec: '', bankExec: '',
    notes: '',
  })
  const [brokers, setBrokers] = useState([{ ...BLANK_BROKER }])

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))
  const setBroker = (i, key) => (e) =>
    setBrokers((bs) => bs.map((b, idx) => (idx === i ? { ...b, [key]: e.target.value } : b)))
  const addBroker = () => setBrokers((bs) => [...bs, { ...BLANK_BROKER }])
  const removeBroker = (i) => setBrokers((bs) => (bs.length > 1 ? bs.filter((_, idx) => idx !== i) : bs))

  const submit = (e) => {
    e.preventDefault()

    onSaved?.()
  }

  return (
    <form className={styles.page} onSubmit={submit}>
      <header className={styles.header}>
        <h1 className={styles.title}>Loans</h1>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <span>RMS</span><span className={styles.sep}>›</span>
          <span>Loan</span><span className={styles.sep}>›</span>
          <span className={styles.current}>Add New Loan</span>
        </nav>
      </header>

      <div className={styles.card}>
        <Section title="Customer Information">
          <Field label="Customer Name" required>
            <TextInput placeholder="Enter Customer name" value={form.customerName} onChange={set('customerName')} />
          </Field>
          <Field label="Email" required>
            <TextInput icon={IconMail} type="email" placeholder="billing@untitledui.com" value={form.email} onChange={set('email')} />
          </Field>
          <Field label="Phone Number">
            <TextInput placeholder="+91 9876543210" value={form.phone} onChange={set('phone')} />
          </Field>
        </Section>

        <div className={styles.divider} />

        <Section title="Loan Details">
          <Field label="Loan Amount" required>
            <TextInput placeholder="480000" value={form.loanAmount} onChange={set('loanAmount')} />
          </Field>
          <Field label="Product Type" required>
            <Select options={['Home Loan', 'Personal Loan', 'Auto Loan', 'Business Loan']} value={form.productType} onChange={set('productType')} />
          </Field>
          <Field label="Bank" required>
            <Select options={['HDFC Bank', 'ICICI Bank', 'Axis Bank', 'State Bank of India']} value={form.bank} onChange={set('bank')} />
          </Field>
          <Field label="Stage" required>
            <Select options={['Lead', 'Application', 'Sanctioned', 'Disbursed']} value={form.stage} onChange={set('stage')} />
          </Field>
          <Field label="Status" required>
            <Select options={['Active', 'On Hold', 'Closed']} value={form.status} onChange={set('status')} />
          </Field>
          <Field label="Priority">
            <Select options={['Normal', 'High', 'Low']} value={form.priority} onChange={set('priority')} />
          </Field>
        </Section>

        <div className={styles.divider} />

        <Section title="Commission & Executive Details">
          <Field label="Bank Commission %" required>
            <TextInput value={form.bankCommission} onChange={set('bankCommission')} />
          </Field>
          <Field label="Referral Fee" required>
            <TextInput value={form.referralFee} onChange={set('referralFee')} />
          </Field>
          <Field label="Credit Executive Details" required>
            <TextInput placeholder="Amit Sharma" value={form.creditExec} onChange={set('creditExec')} />
          </Field>
          <Field label="Bank Executive Name" required>
            <TextInput placeholder="Amit Sharma" value={form.bankExec} onChange={set('bankExec')} />
          </Field>
        </Section>

        <div className={styles.divider} />

        <Section title="Broker Information" layout="stack">
          {brokers.map((broker, i) => (
            <div key={i} className={styles.brokerCard}>
              {brokers.length > 1 && (
                <button type="button" className={styles.removeBroker} onClick={() => removeBroker(i)}>Remove</button>
              )}
              <div className={styles.brokerGrid}>
                <Field label="Broker Name" required>
                  <TextInput placeholder="Enter Broker Name" value={broker.name} onChange={setBroker(i, 'name')} />
                </Field>
                <Field label="Broker Type" required>
                  <Select options={['Direct', 'Aggregator', 'Connector', 'Sub-connector']} value={broker.type} onChange={setBroker(i, 'type')} />
                </Field>
                <Field label="Broker Code" required>
                  <TextInput placeholder="CON-001" value={broker.code} onChange={setBroker(i, 'code')} />
                </Field>
                <Field label="Commission %" required>
                  <TextInput placeholder="0.2750" value={broker.commission} onChange={setBroker(i, 'commission')} />
                </Field>
              </div>
            </div>
          ))}
          <button type="button" className={styles.addAnother} onClick={addBroker}>
            <IconPlus className={styles.addIcon} /> Add another
          </button>
        </Section>

        <div className={styles.divider} />

        <Section title="Additional Information" layout="stack">
          <Field label="Notes" required hint="Any context useful for approval or audit.">
            <TextArea placeholder="Add any additional notes or comments" value={form.notes} onChange={set('notes')} />
          </Field>
        </Section>

        <div className={styles.footer}>
          <button type="button" className={styles.cancel} onClick={onCancel}>Cancel</button>
          <button type="submit" className={styles.save}>Save Loan</button>
        </div>
      </div>
    </form>
  )
}
