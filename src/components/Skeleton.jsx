import React from 'react'
import './Skeleton.css'

export default function Skeleton({
  type = 'text',
  width = '100%',
  height = '20px',
}) {
  return (
    <div className="skeleton" style={{ width, height }} aria-hidden="true" />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="product-card-skeleton">
      <div className="skeleton-line skeleton-line--title" />
      <div className="skeleton-line skeleton-line--text" />
      <div className="skeleton-line skeleton-line--text" />
      <div className="skeleton-footer">
        <div className="skeleton-line skeleton-line--badge" />
        <div className="skeleton-line skeleton-line--timestamp" />
      </div>
    </div>
  )
}
