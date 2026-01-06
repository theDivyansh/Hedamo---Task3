export function searchProducts(products, searchTerm) {
  if (!searchTerm.trim()) return products

  const term = searchTerm.toLowerCase()
  return products.filter(
    (product) =>
      product.name.toLowerCase().includes(term) ||
      product.producer.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term)
  )
}

export function filterProducts(products, filters) {
  return products.filter((product) => {
    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(product.category)
    ) {
      return false
    }
    if (
      filters.statuses.length > 0 &&
      !filters.statuses.includes(product.status)
    ) {
      return false
    }
    return true
  })
}

export function sortProducts(products, sortBy) {
  const sorted = [...products]

  if (sortBy === 'name') {
    sorted.sort((a, b) => a.name.localeCompare(b.name))
  } else if (sortBy === 'date-recent') {
    sorted.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated))
  } else if (sortBy === 'date-oldest') {
    sorted.sort((a, b) => new Date(a.lastUpdated) - new Date(b.lastUpdated))
  }

  return sorted
}

export function formatDate(dateString) {
  const date = new Date(dateString)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  if (date.toDateString() === today.toDateString()) {
    return `Today at ${date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })}`
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return `Yesterday at ${date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })}`
  }

  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function getProductById(products, id) {
  return products.find((product) => product.id === id)
}
