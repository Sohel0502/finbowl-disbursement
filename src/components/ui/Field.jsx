import styles from './Field.module.css'
import { IconChevronDown } from '../icons'

export function Field({ label, required, hint, children }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>
        {label}
        {required && <span className={styles.req}>*</span>}
        {hint && <span className={styles.hint} title={hint}>?</span>}
      </label>
      {children}
    </div>
  )
}

export function TextInput({ icon: Icon, ...props }) {
  return (
    <div className={styles.inputWrap}>
      {Icon && <Icon className={styles.leadIcon} />}
      <input className={`${styles.input} ${Icon ? styles.hasIcon : ''}`} {...props} />
    </div>
  )
}

export function Select({ options, ...props }) {
  return (
    <div className={styles.inputWrap}>
      <select className={`${styles.input} ${styles.select}`} {...props}>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <IconChevronDown className={styles.selectCaret} />
    </div>
  )
}

export function TextArea(props) {
  return <textarea className={`${styles.input} ${styles.textarea}`} {...props} />
}
