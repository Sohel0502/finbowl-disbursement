import { useState } from 'react'
import styles from './App.module.css'
import Sidebar from './components/layout/Sidebar'
import Topbar from './components/layout/Topbar'
import DisbursementPage from './components/disbursement/DisbursementPage'
import AddLoanForm from './components/loan/AddLoanForm'
import LoanDetail from './components/loan/LoanDetail'

function useScenario() {
  const value = new URLSearchParams(window.location.search).get('state')
  return ['error', 'empty'].includes(value) ? value : 'success'
}

const ACTIVE_NAV = {
  disbursement: 'disbursement',
  'add-loan': 'loans',
  'loan-detail': 'loans',
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [view, setView] = useState('disbursement')
  const scenario = useScenario()

  const navigate = (next) => {
    setView(next)
    setMenuOpen(false)
    window.scrollTo({ top: 0 })
  }

  const onNavItem = (key) => {
    if (key === 'disbursement') navigate('disbursement')
    else if (key === 'loans') navigate('loan-detail')

  }

  return (
    <div className={styles.app}>
      <Sidebar open={menuOpen} active={ACTIVE_NAV[view]} onNavigate={onNavItem} />

      {menuOpen && <div className={styles.scrim} onClick={() => setMenuOpen(false)} />}

      <div className={styles.main}>
        <Topbar onMenu={() => setMenuOpen((v) => !v)} dualGroups={view === 'disbursement'} />
        <main className={styles.content}>
          {view === 'disbursement' && (
            <DisbursementPage
              scenario={scenario}
              onOpenLoan={() => navigate('loan-detail')}
              onAddLoan={() => navigate('add-loan')}
            />
          )}
          {view === 'add-loan' && (
            <AddLoanForm onCancel={() => navigate('disbursement')} onSaved={() => navigate('loan-detail')} />
          )}
          {view === 'loan-detail' && (
            <LoanDetail onAddLoan={() => navigate('add-loan')} />
          )}
        </main>
      </div>
    </div>
  )
}
