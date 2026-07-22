// Mock data. Replace this with real API calls once you have a backend.

export const initialProducts = [
  { id: 'p1', name: 'Organic Coffee Beans 1kg', sku: 'COF-001', category: 'Beverages', stock: 8, reorderPoint: 15, reorderQty: 40, unitPrice: 14.5, supplier: 'RoastCo', updatedAt: '2026-07-18' },
  { id: 'p2', name: 'Stainless Steel Water Bottle', sku: 'BTL-014', category: 'Accessories', stock: 42, reorderPoint: 20, reorderQty: 30, unitPrice: 9.99, supplier: 'HydroWorks', updatedAt: '2026-07-20' },
  { id: 'p3', name: 'Recycled Paper Notebooks', sku: 'NOT-022', category: 'Stationery', stock: 4, reorderPoint: 10, reorderQty: 60, unitPrice: 3.25, supplier: 'GreenPress', updatedAt: '2026-07-19' },
  { id: 'p4', name: 'Bamboo Cutlery Set', sku: 'CUT-007', category: 'Kitchenware', stock: 65, reorderPoint: 25, reorderQty: 25, unitPrice: 6.75, supplier: 'EcoGoods', updatedAt: '2026-07-15' },
  { id: 'p5', name: 'LED Desk Lamp', sku: 'LMP-003', category: 'Electronics', stock: 12, reorderPoint: 12, reorderQty: 20, unitPrice: 22.0, supplier: 'BrightTech', updatedAt: '2026-07-21' },
  { id: 'p6', name: 'Canvas Tote Bag', sku: 'BAG-009', category: 'Accessories', stock: 90, reorderPoint: 30, reorderQty: 40, unitPrice: 4.5, supplier: 'FabricHouse', updatedAt: '2026-07-10' },
]

export const initialTransactions = [
  { id: 't1', date: '2026-07-21', product: 'LED Desk Lamp', qty: 5, type: 'out', user: 'M. Osei' },
  { id: 't2', date: '2026-07-21', product: 'Organic Coffee Beans 1kg', qty: 20, type: 'in', user: 'A. Patel' },
  { id: 't3', date: '2026-07-20', product: 'Stainless Steel Water Bottle', qty: 10, type: 'out', user: 'S. Chen' },
  { id: 't4', date: '2026-07-19', product: 'Recycled Paper Notebooks', qty: 15, type: 'out', user: 'M. Osei' },
  { id: 't5', date: '2026-07-18', product: 'Bamboo Cutlery Set', qty: 25, type: 'in', user: 'A. Patel' },
]

export const stockHistory = Array.from({ length: 30 }, (_, i) => {
  const day = i + 1
  return {
    day: `Day ${day}`,
    value: Math.round(4200 + Math.sin(day / 3) * 300 + day * 15 + (Math.random() * 100 - 50)),
  }
})

export const restockPredictions = [
  { id: 'r1', product: 'Recycled Paper Notebooks', currentStock: 4, predictedDate: '2026-07-24', recommendedQty: 60, cost: 195.0, confidence: 91 },
  { id: 'r2', product: 'Organic Coffee Beans 1kg', currentStock: 8, predictedDate: '2026-07-26', recommendedQty: 40, cost: 580.0, confidence: 87 },
  { id: 'r3', product: 'LED Desk Lamp', currentStock: 12, predictedDate: '2026-07-29', recommendedQty: 20, cost: 440.0, confidence: 78 },
]

export const demandForecast = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  predicted: Math.round(30 + Math.sin(i / 2) * 8 + i),
  actual: i < 7 ? Math.round(28 + Math.sin(i / 2) * 8 + i + (Math.random() * 6 - 3)) : null,
}))

export const teamMembers = [
  { id: 'u1', name: 'Amara Patel', role: 'Admin' },
  { id: 'u2', name: 'Michael Osei', role: 'Manager' },
  { id: 'u3', name: 'Sara Chen', role: 'Staff' },
]

export function stockStatus(product) {
  if (product.stock <= product.reorderPoint * 0.5) return 'critical'
  if (product.stock <= product.reorderPoint) return 'low'
  return 'ok'
}
