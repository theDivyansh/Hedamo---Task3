import React from 'react'
import './Card.css'

export default function Card({
  children,
  className = '',
  interactive = false,
  onClick,
}) {
  return (
    <div
      className={`card ${interactive ? 'card--interactive' : ''} ${className}`}
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick?.()
              }
            }
          : undefined
      }
    >
      {children}
    </div>
  )
}
