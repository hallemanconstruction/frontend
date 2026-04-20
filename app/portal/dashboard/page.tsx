'use client'
import { useEffect, useState } from 'react'
import { useClientAuth } from '../../hooks/useClientAuth'
import { portalApi } from '../../lib/api'
import type { ProjectPortal, ProjectPayment } from '../../lib/types'
import Link from 'next/link'

export default function PortalDashboard() {
  const { client } = useClientAuth()
  const [projects, setProjects] = useState<ProjectPortal[]>([])
  const [payments, setPayments] = useState<ProjectPayment[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const [p, pay] = await Promise.all([portalApi.getProjects(), portalApi.getPayments()])
      setProjects(p)
      setPayments(pay)
      setLoading(false)
    }
    load()
  }, [])

  const activeProject = projects.find(p => p.status === 'active')
  const nextPayment = payments
    .filter(p => p.status === 'sent' || p.status === 'pending')
    .sort((a, b) => new Date(a.dueDate ?? a.createdAt).getTime() - new Date(b.dueDate ?? b.createdAt).getTime())[0]

  const formatCurrency = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)

  if (loading) return <div className="portal-loading">Loading...</div>

  return (
    <div className="portal-page">
      <div className="portal-page-header">
        <h1 className="portal-page-title">Welcome back, {client?.fullName?.split(' ')[0]}</h1>
        <p className="portal-page-subtitle">Here's an overview of your projects and payments.</p>
      </div>

      <div className="portal-dashboard-grid">
        {/* Active Project Card */}
        <div className="portal-card">
          <div className="portal-card-label">Active Project</div>
          {activeProject ? (
            <>
              <div className="portal-card-value">{activeProject.projectName}</div>
              <div className="portal-card-meta">
                {activeProject.estimatedCompletionDate
                  ? `Est. completion: ${new Date(activeProject.estimatedCompletionDate).toLocaleDateString()}`
                  : 'Completion date TBD'}
              </div>
              <Link href={`/portal/projects/${activeProject.projectId}`} className="portal-card-link">
                View Details →
              </Link>
            </>
          ) : (
            <div className="portal-card-empty">No active project</div>
          )}
        </div>

        {/* Next Payment Card */}
        <div className="portal-card">
          <div className="portal-card-label">Next Payment Due</div>
          {nextPayment ? (
            <>
              <div className="portal-card-value">{formatCurrency(nextPayment.amount)}</div>
              <div className="portal-card-meta">
                {nextPayment.dueDate
                  ? `Due ${new Date(nextPayment.dueDate).toLocaleDateString()}`
                  : 'Due date TBD'}
              </div>
              {nextPayment.stripeHostedInvoiceUrl && (
                <a
                  href={nextPayment.stripeHostedInvoiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="portal-pay-btn"
                >
                  Pay Now
                </a>
              )}
            </>
          ) : (
            <div className="portal-card-empty">No pending payments</div>
          )}
        </div>

        {/* Projects Summary Card */}
        <div className="portal-card">
          <div className="portal-card-label">Total Projects</div>
          <div className="portal-card-value">{projects.length}</div>
          <div className="portal-card-meta">
            {projects.filter(p => p.status === 'completed').length} completed
          </div>
          <Link href="/portal/projects" className="portal-card-link">View All →</Link>
        </div>
      </div>

      {/* Recent projects */}
      {projects.length > 0 && (
        <div className="portal-section">
          <h2 className="portal-section-title">Your Projects</h2>
          <div className="portal-project-list">
            {projects.slice(0, 3).map(project => (
              <Link key={project.projectId} href={`/portal/projects/${project.projectId}`} className="portal-project-row">
                <div>
                  <div className="portal-project-name">{project.projectName}</div>
                  {project.address && <div className="portal-project-address">{project.address}</div>}
                </div>
                <span className={`portal-status-badge portal-status-${project.status}`}>
                  {project.status.replace('_', ' ')}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}