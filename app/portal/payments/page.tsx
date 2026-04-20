'use client'
import { useEffect, useState } from 'react'
import { portalApi } from '../../lib/api'
import type { ProjectPayment } from '../../lib/types'

export default function PortalPaymentsPage() {
  const [payments, setPayments] = useState<ProjectPayment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    portalApi.getPayments().then(p => { setPayments(p); setLoading(false) })
  }, [])

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)

  const totalPaid = payments.filter(p => p.status === 'paid').reduce((s, p) => s + p.amount, 0)
  const totalPending = payments.filter(p => p.status === 'sent' || p.status === 'pending').reduce((s, p) => s + p.amount, 0)

  if (loading) return <div className="portal-loading">Loading...</div>

  return (
    <div className="portal-page">
      <div className="portal-page-header">
        <h1 className="portal-page-title">Payments</h1>
      </div>

      {/* Summary */}
      <div className="portal-payment-summary">
        <div className="portal-summary-card">
          <div className="portal-summary-label">Total Paid</div>
          <div className="portal-summary-value paid">{formatCurrency(totalPaid)}</div>
        </div>
        <div className="portal-summary-card">
          <div className="portal-summary-label">Amount Due</div>
          <div className="portal-summary-value due">{formatCurrency(totalPending)}</div>
        </div>
      </div>

      {payments.length === 0 ? (
        <div className="portal-empty">No payment records yet.</div>
      ) : (
        <div className="portal-payment-table">
          {payments.map(pay => (
            <div key={pay.paymentId} className="portal-payment-row">
              <div className="portal-payment-info">
                <div className="portal-payment-desc">{pay.description ?? pay.paymentType}</div>
                <div className="portal-payment-date">
                  {pay.paidAt
                    ? `Paid on ${new Date(pay.paidAt).toLocaleDateString()}`
                    : pay.dueDate
                    ? `Due ${new Date(pay.dueDate).toLocaleDateString()}`
                    : `Added ${new Date(pay.createdAt).toLocaleDateString()}`}
                </div>
              </div>

              <div className="portal-payment-right">
                <div className="portal-payment-amount">{formatCurrency(pay.amount)}</div>
                <span className={`portal-status-badge portal-status-${pay.status}`}>{pay.status}</span>

                <div className="portal-payment-actions">
                  {(pay.status === 'sent' || pay.status === 'pending') && pay.stripeHostedInvoiceUrl && (
                    <a
                      href={pay.stripeHostedInvoiceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portal-pay-btn"
                    >
                      Pay Now
                    </a>
                  )}
                  {pay.stripeInvoicePdfUrl && (
                    <a
                      href={pay.stripeInvoicePdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="portal-invoice-link"
                    >
                      PDF
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}