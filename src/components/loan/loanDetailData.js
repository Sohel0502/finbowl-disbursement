
export const LOAN = {
  ref: 'Loan - 2026-04892',
  customer: 'Rahul Verma',
  status: 'Reconciled',
  productType: 'Home Loan',

  tiles: [
    { label: 'Total Sanctioned Amount', value: '₹4,80,000.00' },
    { label: 'Bank Commission %', value: '0.75%' },
    { label: 'Referral Fee %', value: '0.50%' },
    { label: 'Net Receivable', value: '₹3,823.00', accent: true },
  ],

  customerInfo: {
    'Customer Name': 'Rahul Verma',
    Email: 'rahul.verma@gmail.com',
    'Phone Number': '+91 9876543210',
  },

  loanInfo: {
    'Sanctioned Amt': '₹4,80,000.00',
    'Disbursed Amt': '₹0.00 (awaiting approval)',
    'Pending Amt': '₹4,80,000.00',
    'Loan Type': { badge: 'Home Loan', tone: 'purple' },
    Bank: 'HDFC Bank',
    Status: { badge: 'Reconciled', tone: 'blue' },
  },

  brokers: [
    { label: 'Broker 1', name: 'Karthik Agencies', type: 'Aggregator', tone: 'blue', code: 'CON-001', commission: '0.2750%' },
    { label: 'Broker 2', name: 'XYZ Associates', type: 'Connector', tone: 'rose', code: 'CON-001', commission: '0.2750%' },
    { label: 'Broker 3', name: 'Prime Services', type: 'Sub-connector', tone: 'amber', code: 'CON-001', commission: '0.2750%' },
  ],

  commission: {
    'Credit Executive': 'Amit Sharma',
    'Bank Executive': 'Priya Nair',
    'Bank Commission': '0.7500%',
    'Referral Fee': '0.5000%',
  },
  commissionCalc: {
    'GST Amt (18%)': '₹648.00',
    'Invoice Amt': '₹4,248.00',
    'TDS Amt': '₹425.00',
    'Net Receivable': { value: '₹3,823.00', accent: true },
  },

  notes:
    'Customer applied for a home loan for property purchase in Chennai. Documents verified successfully and income proof has been submitted. Awaiting final bank approval and disbursement confirmation.',

  payment: {
    'Surplus / Deficit': '₹5,000 (Surplus)',
    'Receipt Amount': '₹1.3L',
    'Receipt Date': '2024-04-15',
    'Advance Payment': '₹50,000',
    'Credit Voucher Number': 'VCH-2024-001',
  },

  documents: [
    { name: 'Invoices.pdf', size: '800 KB' },
    { name: 'Invoices.pdf', size: '800 KB' },
    { name: 'Invoices.pdf', size: '800 KB' },
    { name: 'Invoices.pdf', size: '800 KB' },
  ],
}

export const SECTIONS = [
  { id: 'customer', label: 'Customer Information' },
  { id: 'loan', label: 'Loan Information' },
  { id: 'broker', label: 'Broker Information' },
  { id: 'commission', label: 'Commission & Executive Details' },
  { id: 'notes', label: 'Notes / Additional Information' },
  { id: 'payment', label: 'Payment & Vouchers' },
  { id: 'documents', label: 'Documents' },
]
