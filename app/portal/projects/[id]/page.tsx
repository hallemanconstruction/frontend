'use client'
import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { portalApi } from '../../../lib/api'
import type { ProjectPortal } from '../../../lib/types'
import Link from 'next/link'

export default function PortalProjectDetailPage() {
  const params = useParams()
  const projectId = Number(params.id)
  const [project, setProject] = useState<ProjectPortal | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    portalApi.getProject(projectId).then(p => { setProject(p); setLoading(false) })
  }, [projectId])

  const formatCurrency = (n?: number) =>
    n != null ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n) : '—'

  if (loading) return <div className="portal-loading">Loading...</div>
  if (!project) return <div className="portal-error-page">Project not found.</div>

  const completedMilestones = project.milestones.filter(m => m.isCompleted).length

  return (
    <div className="portal-page">
      <div className="portal-page-header">
        <Link href="/portal/projects" className="portal-back-link">← All Projects</Link>
        <h1 className="portal-page-title">{project.projectName}</h1>
        <span className={`portal-status-badge portal-status-${project.status}`}>
          {project.status.replace('_', ' ')}
        </span>
      </div>

      <div className="portal-detail-grid">
        {/* Project Info */}
        <div className="portal-detail-card">
          <h2 className="portal-detail-card-title">Project Details</h2>
          {project.description && <p className="portal-detail-desc">{project.description}</p>}

          <div className="portal-detail-rows">
            {project.address && (
              <div className="portal-detail-row">
                <span className="portal-detail-label">Location</span>
                <span className="portal-detail-val">{project.address}</span>
              </div>
            )}
            {project.projectType && (
              <div className="portal-detail-row">
                <span className="portal-detail-label">Type</span>
                <span className="portal-detail-val">{project.projectType}</span>
              </div>
            )}
            {project.startDate && (
              <div className="portal-detail-row">
                <span className="portal-detail-label">Start Date</span>
                <span className="portal-detail-val">{new Date(project.startDate).toLocaleDateString()}</span>
              </div>
            )}
            {project.estimatedCompletionDate && (
              <div className="portal-detail-row">
                <span className="portal-detail-label">Est. Completion</span>
                <span className="portal-detail-val">{new Date(project.estimatedCompletionDate).toLocaleDateString()}</span>
              </div>
            )}
            {project.contractAmount != null && (
              <div className="portal-detail-row">
                <span className="portal-detail-label">Contract Value</span>
                <span className="portal-detail-val">{formatCurrency(project.contractAmount)}</span>
              </div>
            )}
            {project.totalPaid > 0 && (
              <div className="portal-detail-row">
                <span className="portal-detail-label">Total Paid</span>
                <span className="portal-detail-val paid">{formatCurrency(project.totalPaid)}</span>
              </div>
            )}
          </div>
        </div>

        {/* Milestones */}
        {project.milestones.length > 0 && (
          <div className="portal-detail-card">
            <h2 className="portal-detail-card-title">
              Project Progress
              <span className="portal-milestone-count">
                {completedMilestones}/{project.milestones.length} complete
              </span>
            </h2>

            <div className="portal-progress-bar" style={{ marginBottom: '1.5rem' }}>
              <div
                className="portal-progress-fill"
                style={{ width: `${project.milestones.length ? (completedMilestones / project.milestones.length) * 100 : 0}%` }}
              />
            </div>

            <ol className="portal-milestone-list">
              {project.milestones.sort((a, b) => a.sortOrder - b.sortOrder).map(m => (
                <li key={m.milestoneId} className={`portal-milestone-item${m.isCompleted ? ' completed' : ''}`}>
                  <span className="portal-milestone-dot">{m.isCompleted ? '✓' : ''}</span>
                  <div>
                    <div className="portal-milestone-title">{m.title}</div>
                    {m.description && <div className="portal-milestone-desc">{m.description}</div>}
                    {m.dueDate && (
                      <div className="portal-milestone-date">
                        {m.isCompleted ? 'Completed' : 'Due'}: {new Date(m.dueDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Payments */}
        {project.payments.length > 0 && (
          <div className="portal-detail-card portal-detail-card-full">
            <h2 className="portal-detail-card-title">Payments</h2>
            <div className="portal-payment-table">
              {project.payments.map(pay => (
                <div key={pay.paymentId} className="portal-payment-row">
                  <div className="portal-payment-info">
                    <div className="portal-payment-desc">{pay.description ?? pay.paymentType}</div>
                    <div className="portal-payment-date">
                      {pay.dueDate ? `Due ${new Date(pay.dueDate).toLocaleDateString()}` : ''}
                    </div>
                  </div>
                  <div className="portal-payment-right">
                    <div className="portal-payment-amount">{formatCurrency(pay.amount)}</div>
                    <span className={`portal-status-badge portal-status-${pay.status}`}>{pay.status}</span>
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
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}