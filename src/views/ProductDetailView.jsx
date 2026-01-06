import React, { useState, useEffect } from 'react'
import { ArrowLeft, FileText, Calendar, Check } from 'lucide-react'
import Card from '../components/Card'
import { mockProducts } from '../data/mockData'
import { getProductById, formatDate } from '../utils/productUtils'
import './ProductDetailView.css'

export default function ProductDetailView({ productId, onBack }) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      const foundProduct = getProductById(mockProducts, productId)
      setProduct(foundProduct)
      setLoading(false)
    }, 600)
    return () => clearTimeout(timer)
  }, [productId])

  if (loading) {
    return <DetailSkeleton onBack={onBack} />
  }

  if (!product) {
    return (
      <div className="detail-error">
        <h2 className="h2">Product not found</h2>
        <button className="back-button" onClick={onBack}>
          <ArrowLeft size={20} />
          Back to Products
        </button>
      </div>
    )
  }

  return (
    <div className="product-detail-view">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} />
        Back to Products
      </button>

      <div className="detail-header">
        <div className="detail-header-content">
          <h1 className="display">{product.name}</h1>
          <p className="detail-breadcrumb">
            <span>{product.category}</span>
            <span className="separator">•</span>
            <span>{product.producer}</span>
          </p>
        </div>
      </div>

      <div className="detail-grid">
        <Card className="detail-card disclosure-card">
          <h2 className="h2">Information Disclosed</h2>
          <div className="summary-content">
            <div className="summary-item">
              <span className="summary-label">Declared By</span>
              <span className="summary-value">{product.declaredBy}</span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Declaration Date</span>
              <span className="summary-value">
                {formatDate(product.declaredDate)}
              </span>
            </div>
            <div className="summary-item">
              <span className="summary-label">Producer-Provided Evidence</span>
              <span className="summary-value">
                {product.evidence
                  ? `Yes (${product.evidenceCount} file${
                      product.evidenceCount !== 1 ? 's' : ''
                    })`
                  : 'No supporting evidence attached'}
              </span>
            </div>
          </div>
        </Card>

        <Card className="detail-card disclaimer-card">
          <div className="disclaimer-icon">
            <FileText size={24} />
          </div>
          <div className="disclaimer-content">
            <h3 className="h3">About This Disclosure</h3>
            <p className="disclaimer-text">
              This information has been declared by the producer. Hedamo does
              not verify, certify, or endorse the accuracy of these statements.
              All information is producer-reported.
            </p>
          </div>
        </Card>

        <Card className="detail-card versions-card">
          <h2 className="h2">Version History</h2>
          <div className="versions-timeline">
            {product.versions.map((version, index) => (
              <div key={index} className="version-item">
                <div className="version-marker">
                  <div className="version-dot" />
                  {index < product.versions.length - 1 && (
                    <div className="version-line" />
                  )}
                </div>
                <div className="version-details">
                  <div className="version-header">
                    <span className="version-number">
                      Version {version.version}
                    </span>
                    <span className={`version-status status-${version.status}`}>
                      {version.status.charAt(0).toUpperCase() +
                        version.status.slice(1)}
                    </span>
                  </div>
                  <p className="version-date">
                    <Calendar size={14} />
                    {formatDate(version.date)}
                  </p>
                  <p className="version-changes">{version.changes}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="detail-card details-card">
          <h2 className="h2">Product Details</h2>
          <div className="details-grid">
            <DetailItem label="Product Name" value={product.name} />
            <DetailItem label="Category" value={product.category} />
            <DetailItem label="Producer" value={product.producer} />
            <DetailItem
              label="Disclosure Status"
              value={
                product.status.charAt(0).toUpperCase() + product.status.slice(1)
              }
            />
            <DetailItem
              label="Last Updated"
              value={formatDate(product.lastUpdated)}
            />
            <DetailItem
              label="Total Versions"
              value={product.versions.length.toString()}
            />
          </div>
        </Card>
      </div>
    </div>
  )
}

function DetailItem({ label, value }) {
  return (
    <div className="detail-item">
      <span className="detail-label">{label}</span>
      <span className="detail-value">{value}</span>
    </div>
  )
}

function DetailSkeleton({ onBack }) {
  return (
    <div className="product-detail-view">
      <button className="back-button" onClick={onBack}>
        <ArrowLeft size={20} />
        Back to Products
      </button>

      <div className="detail-header">
        <div className="skeleton" style={{ height: '40px', width: '60%' }} />
        <div
          className="skeleton"
          style={{ height: '20px', width: '40%', marginTop: '16px' }}
        />
      </div>

      <div className="detail-grid">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="detail-card" style={{ minHeight: '200px' }}>
            <div
              className="skeleton"
              style={{ height: '24px', width: '40%', marginBottom: '16px' }}
            />
            <div
              className="skeleton"
              style={{ height: '16px', width: '100%', marginBottom: '12px' }}
            />
            <div
              className="skeleton"
              style={{ height: '16px', width: '100%' }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
