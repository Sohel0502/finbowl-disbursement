import styles from './Topbar.module.css'
import { IconBuilding, IconChevronDown, IconBell } from '../icons'

function GroupSelect({ label }) {
  return (
    <button className={styles.group} type="button">
      <IconBuilding className={styles.groupIcon} />
      <span className={styles.groupLabel}>{label}</span>
      <IconChevronDown className={styles.groupChevron} />
    </button>
  )
}

export default function Topbar({ onMenu, dualGroups = true }) {
  return (
    <header className={styles.topbar}>
      <button className={styles.menuBtn} onClick={onMenu} aria-label="Open menu">
        <span /><span /><span />
      </button>

      <div className={styles.groups}>
        <GroupSelect label="Gracia Advisory Group" />
        {dualGroups && <GroupSelect label="ABC Advisory Group" />}
      </div>

      <div className={styles.right}>
        <button className={styles.iconBtn} aria-label="Notifications">
          <IconBell className={styles.bell} />
          <span className={styles.badge}>2</span>
        </button>
        <img
          className={styles.avatar}
          src="https://i.pravatar.cc/80?img=47"
          alt="Your profile"
        />
      </div>
    </header>
  )
}
