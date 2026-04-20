'use client'
import { useEffect, useState } from 'react'
import { portalApi } from '../../lib/api'
import type { ProjectPortal } from '../../lib/types'
import Link from 'next/link'

export default function PortalProjectsPage() {
  const [projects, setProjects] = useState<ProjectPortal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    portalApi.getProjects().then(p => { setProjects(p); setLoading(false) })
  }, [])

  const formatCurrency = (n?: number) =>
    n != null ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n) : '—'

  if (loading) return <div className="portal-loading">Loading...</div>

  return (
    <div className="portal-page">
      <div className="portal-page-header">
        <h1 className="portal-page-title">My Projects</h1>
      </div>

      {projects.length === 0 ? (
        <div className="portal-empty">No projects yet. Your project will appear here once work begins.</div>
      ) : (
        <div className="portal-project-cards">
          {projects.map(project => {
            const completedMilestones = project.milestones.filter(m => m.isCompleted).length
            const totalMilestones = project.milestones.length

            return (
              <Link key={project.projectId} href={`/portal/projects/${project.projectId}`} className="portal-project-card">
                <div className="portal-project-card-top">
                  <h3 className="portal-project-card-name">{project.projectName}</h3>
                  <span className={`portal-status-badge portal-status-${project.status}`}>
                    {project.status.replace('_', ' ')}
                  </span>
                </div>

                {project.address && (
                  <div className="portal-project-card-address">{project.address}</div>
                )}

                {project.contractAmount != null && (
                  <div className="portal-project-card-amount">
                    Contract: {formatCurrency(project.contractAmount)}
                    {project.totalPaid > 0 && (
                      <span className="portal-project-card-paid"> · Paid: {formatCurrency(project.totalPaid)}</span>
                    )}
                  </div>
                )}

                {totalMilestones > 0 && (
                  <div className="portal-milestone-progress">
                    <div className="portal-milestone-label">
                      Progress: {completedMilestones}/{totalMilestones} milestones
                    </div>
                    <div className="portal-progress-bar">
                      <div
                        className="portal-progress-fill"
                        style={{ width: `${(completedMilestones / totalMilestones) * 100}%` }}
                      />
                    </div>
                  </div>
                )}

                {project.estimatedCompletionDate && (
                  <div className="portal-project-card-date">
                    Est. completion: {new Date(project.estimatedCompletionDate).toLocaleDateString()}
                  </div>
                )}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}