import React from 'react'
import './StatusBadge.css'

export default function StatusBadge({ status }) {
  const statusConfig = {
    draft: { label: 'Draft', className: 'status-badge--draft' },
    submitted: { label: 'Submitted', className: 'status-badge--submitted' },
    published: { label: 'Published', className: 'status-badge--published' },
  }

  const config = statusConfig[status] || statusConfig.draft

  return (
    <span className={`status-badge ${config.className}`}>{config.label}</span>
  )
}
