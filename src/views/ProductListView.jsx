import React, { useState, useEffect } from 'react'
import { Search, ChevronDown } from 'lucide-react'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'
import { ProductCardSkeleton } from '../components/Skeleton'
import { mockProducts, categories, statuses } from '../data/mockData'
import {
  searchProducts,
  filterProducts,
  sortProducts,
  formatDate,
  getProductById,
} from '../utils/productUtils'
import './ProductListView.css'

export default function ProductListView({ onSelectProduct }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategories, setSelectedCategories] = useState([])
  const [selectedStatuses, setSelectedStatuses] = useState([])
  const [sortBy, setSortBy] = useState('date-recent')
  const [expandedFilters, setExpandedFilters] = useState({
    category: false,
    status: false,
  })

  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(mockProducts)
      setLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  let processedProducts = products
  processedProducts = searchProducts(processedProducts, searchTerm)
  processedProducts = filterProducts(processedProducts, {
    categories: selectedCategories,
    statuses: selectedStatuses,
  })
  processedProducts = sortProducts(processedProducts, sortBy)

  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    )
  }

  const handleStatusToggle = (status) => {
    setSelectedStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    )
  }

  const clearAllFilters = () => {
    setSearchTerm('')
    setSelectedCategories([])
    setSelectedStatuses([])
  }

  const hasActiveFilters =
    searchTerm || selectedCategories.length > 0 || selectedStatuses.length > 0

  return (
    <div className="product-list-view">
      <div className="list-header">
        <h2 className="h1">Products</h2>
        <p className="list-description">
          Browse producer-declared information about all disclosed products
        </p>
      </div>

      <div className="search-section">
        <div className="search-input-wrapper">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search by product name, producer, or category"
            className="search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search products"
          />
        </div>
      </div>

      <div className="controls-section">
        <div className="filters-container">
          <div className="filter-group">
            <button
              className={`filter-toggle ${
                expandedFilters.category ? 'active' : ''
              }`}
              onClick={() =>
                setExpandedFilters((prev) => ({
                  ...prev,
                  category: !prev.category,
                }))
              }
              aria-expanded={expandedFilters.category}
              aria-label="Toggle category filter"
            >
              <span>Category</span>
              <ChevronDown size={16} className="toggle-icon" />
            </button>
            {expandedFilters.category && (
              <div className="filter-options">
                {categories.map((category) => (
                  <label key={category} className="filter-option">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => handleCategoryToggle(category)}
                    />
                    <span>{category}</span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <div className="filter-group">
            <button
              className={`filter-toggle ${
                expandedFilters.status ? 'active' : ''
              }`}
              onClick={() =>
                setExpandedFilters((prev) => ({
                  ...prev,
                  status: !prev.status,
                }))
              }
              aria-expanded={expandedFilters.status}
              aria-label="Toggle status filter"
            >
              <span>Status</span>
              <ChevronDown size={16} className="toggle-icon" />
            </button>
            {expandedFilters.status && (
              <div className="filter-options">
                {statuses.map((status) => (
                  <label key={status} className="filter-option">
                    <input
                      type="checkbox"
                      checked={selectedStatuses.includes(status)}
                      onChange={() => handleStatusToggle(status)}
                    />
                    <span className="status-label">
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="sort-container">
          <label htmlFor="sort-select" className="sort-label">
            Sort by:
          </label>
          <select
            id="sort-select"
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="date-recent">Most Recent</option>
            <option value="date-oldest">Oldest First</option>
            <option value="name">Name (A-Z)</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            className="clear-filters-btn"
            onClick={clearAllFilters}
            aria-label="Clear all filters"
          >
            Clear Filters
          </button>
        )}
      </div>

      <div className="results-info">
        <p className="results-count">
          {loading
            ? 'Loading...'
            : `${processedProducts.length} disclosure${
                processedProducts.length !== 1 ? 's' : ''
              }`}
        </p>
      </div>

      <div className="products-grid">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))
        ) : processedProducts.length > 0 ? (
          processedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={() => onSelectProduct(product.id)}
            />
          ))
        ) : (
          <EmptyState hasFilters={hasActiveFilters} onClear={clearAllFilters} />
        )}
      </div>
    </div>
  )
}

function ProductCard({ product, onSelect }) {
  return (
    <Card interactive onClick={onSelect} className="product-card">
      <div className="product-card-header">
        <h3 className="product-name">{product.name}</h3>
        <StatusBadge status={product.status} />
      </div>

      <div className="product-meta">
        <div className="meta-item">
          <span className="meta-label">Category</span>
          <span className="meta-value">{product.category}</span>
        </div>
        <div className="meta-item">
          <span className="meta-label">Producer</span>
          <span className="meta-value">{product.producer}</span>
        </div>
      </div>

      <div className="product-card-footer">
        <span className="timestamp">
          Updated {formatDate(product.lastUpdated)}
        </span>
      </div>
    </Card>
  )
}

function EmptyState({ hasFilters, onClear }) {
  return (
    <div className="empty-state">
      <div className="empty-state-content">
        <h3 className="h3">No products found</h3>
        {hasFilters ? (
          <>
            <p>
              Your search or filters didn't match any product disclosures. Try
              adjusting your criteria.
            </p>
            <button className="empty-state-action" onClick={onClear}>
              Clear Filters
            </button>
          </>
        ) : (
          <p>No product disclosures are currently available in the registry.</p>
        )}
      </div>
    </div>
  )
}
