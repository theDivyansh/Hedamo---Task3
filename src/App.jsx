import React, { useState } from 'react'
import ProductListView from './views/ProductListView'
import ProductDetailView from './views/ProductDetailView'
import Header from './components/Header'
import './App.css'

export default function App() {
  const [currentView, setCurrentView] = useState('list')
  const [selectedProductId, setSelectedProductId] = useState(null)

  const handleSelectProduct = (productId) => {
    setSelectedProductId(productId)
    setCurrentView('detail')
  }

  const handleBackToList = () => {
    setCurrentView('list')
    setSelectedProductId(null)
  }

  return (
    <div className="app">
      <Header />
      <main className="app-main">
        {currentView === 'list' ? (
          <ProductListView onSelectProduct={handleSelectProduct} />
        ) : (
          <ProductDetailView
            productId={selectedProductId}
            onBack={handleBackToList}
          />
        )}
      </main>
    </div>
  )
}
