

export const SUMMARY = [
  { key: 'total', label: 'Total Disbursements', value: '8' },
  { key: 'amount', label: 'Total Disbursed Amount', value: '₹3,62,50,000' },
  { key: 'submitted', label: 'Submitted', value: '12' },
  { key: 'verified', label: 'Verified', value: '1' },
  { key: 'processed', label: 'Processed', value: '5' },
  { key: 'audited', label: 'Audited', value: '12' },
]

const PAGE_ONE = [
  { id: 'LN002-24-1001', date: '30/04/2024', status: 'Draft', applicant: 'Arjun Mehta', bank: 'HDFC Bank', sanctioned: 7500, verified: 700000, referral: 0.15, creditExec: 'Arjun Mehta', bankManager: 'Siddharth Rao' },
  { id: 'LN003-24-1002', date: '30/09/2024', status: 'Submitted', applicant: 'Mohit Agarwal', bank: 'ICICI Bank', sanctioned: 12000, verified: null, referral: 0.25, creditExec: 'Mohit Agarwal', bankManager: 'Tanvi Mehra' },
  { id: 'LN004-24-1003', date: '12/05/2027', status: 'Submitted', applicant: 'Priya Singh', bank: 'Axis Bank', sanctioned: 15000, verified: null, referral: 0.35, creditExec: 'Priya Singh', bankManager: 'Deepa Nair' },
  { id: 'LN005-24-1004', date: '15/01/2024', status: 'Submitted', applicant: 'Simran Anand', bank: 'State Bank of India', sanctioned: 22000, verified: null, referral: 0.45, creditExec: 'Simran Anand', bankManager: 'Suresh Kumar' },
  { id: 'LN006-24-1005', date: '20/02/2024', status: 'Submitted', applicant: 'Ravi Sharma', bank: 'Kotak Mahindra Bank', sanctioned: 30000, verified: null, referral: 0.55, creditExec: 'Ravi Sharma', bankManager: 'Rahul Verma' },
  { id: 'LN007-24-1006', date: '20/02/2024', status: 'Submitted', applicant: 'Sneha Joshi', bank: 'Punjab National Bank', sanctioned: 40000, verified: null, referral: 0.65, creditExec: 'Sneha Joshi', bankManager: 'Pooja Shah' },
  { id: 'LN001-24-1004', date: '20/02/2024', status: 'Verified', applicant: 'Vikram Desai', bank: 'Canara Bank', sanctioned: 55000, verified: 1578901, referral: 0.75, creditExec: 'Vikram Desai', bankManager: 'Manish Gupta' },
  { id: 'LN008-24-1007', date: '20/02/2024', status: 'Audited', applicant: 'Anjali Rao', bank: 'Bank of Baroda', sanctioned: 75000, verified: 1689012, referral: 0.85, creditExec: 'Anjali Rao', bankManager: 'Kavita Menon' },
  { id: 'LN009-24-1008', date: '20/02/2024', status: 'Audited', applicant: 'Karan Iyer', bank: 'Union Bank of India', sanctioned: 90000, verified: 1700123, referral: 0.95, creditExec: 'Karan Iyer', bankManager: 'Ankit Pandey' },
  { id: 'LN010-24-1009', date: '20/02/2024', status: 'Verified', applicant: 'Neha Gupta', bank: 'IDFC FIRST Bank', sanctioned: 130000, verified: 1811234, referral: 1.15, creditExec: 'Neha Gupta', bankManager: 'Ritika Malhotra' },
]

const NAMES = ['Rohan Kapoor', 'Isha Malhotra', 'Aditya Nair', 'Kavya Reddy', 'Nikhil Jain', 'Meera Pillai', 'Arjun Bhat', 'Tara Sethi', 'Dev Chauhan', 'Ananya Bose']
const BANKS = ['HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Yes Bank', 'IndusInd Bank', 'Federal Bank', 'RBL Bank', 'Bank of India']
const MANAGERS = ['Sanjay Rao', 'Divya Menon', 'Harsh Vardhan', 'Neel Shah', 'Priyanka Das', 'Vivek Nanda']
const STATUSES = ['Draft', 'Submitted', 'Verified', 'Audited']

const pad = (n) => String(n).padStart(4, '0')

const FILLER = Array.from({ length: 90 }, (_, i) => {
  const n = i + 11
  const status = STATUSES[i % STATUSES.length]
  const verified = status === 'Draft' || status === 'Submitted' ? null : 1200000 + i * 4137
  return {
    id: `LN0${pad(10 + n)}-24-${pad(1000 + n)}`,
    date: '20/02/2024',
    status,
    applicant: NAMES[i % NAMES.length],
    bank: BANKS[i % BANKS.length],
    sanctioned: 8000 + i * 2500,
    verified,
    referral: Number((0.15 + i * 0.02).toFixed(4)),
    creditExec: NAMES[i % NAMES.length],
    bankManager: MANAGERS[i % MANAGERS.length],
  }
})

export const ROWS = [...PAGE_ONE, ...FILLER]

export function fetchDisbursements({ signal, scenario = 'success' } = {}) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      if (scenario === 'error') {
        reject(new Error('Unable to reach the disbursement service (500).'))
        return
      }
      resolve({
        summary: SUMMARY,
        rows: scenario === 'empty' ? [] : ROWS,
        total: scenario === 'empty' ? 0 : ROWS.length,
      })
    }, 900)

    signal?.addEventListener('abort', () => {
      clearTimeout(timer)
      reject(new DOMException('Aborted', 'AbortError'))
    })
  })
}
