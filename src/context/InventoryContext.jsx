import React, { createContext, useContext, useState } from 'react'
import { initialProducts, initialTransactions } from '../data/mockData'

const InventoryContext = createContext(null)

export function InventoryProvider({ children }) {
  const [products, setProducts] = useState(initialProducts)
  const [transactions, setTransactions] = useState(initialTransactions)

  function addProduct(product) {
    setProducts((prev) => [{ id: 'p_' + Date.now(), ...product }, ...prev])
  }

  function updateProduct(id, updates) {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }

  function logTransaction(tx) {
    setTransactions((prev) => [{ id: 't_' + Date.now(), ...tx }, ...prev])
  }

  const totalInventoryValue = products.reduce((sum, p) => sum + p.stock * p.unitPrice, 0)
  const lowStockCount = products.filter((p) => p.stock <= p.reorderPoint).length

  return (
    <InventoryContext.Provider
      value={{
        products,
        transactions,
        addProduct,
        updateProduct,
        logTransaction,
        totalInventoryValue,
        lowStockCount,
      }}
    >
      {children}
    </InventoryContext.Provider>
  )
}

export function useInventory() {
  return useContext(InventoryContext)
}
