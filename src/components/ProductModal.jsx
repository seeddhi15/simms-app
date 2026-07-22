import React from 'react'
import { X } from 'lucide-react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

export default function ProductModal({ product, onClose, onEdit }) {
  if (!product) return null

  const sparkline = Array.from({ length: 10 }, (_, i) => ({
    x: i,
    v: Math.max(0, product.stock + Math.round(Math.sin(i) * 5) - i),
  }))

  return (
    <div className="fixed inset-0 z-30 bg-navy/50 flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="bg-white w-full md:max-w-md rounded-t-2xl md:rounded-2xl p-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="font-bold text-navy text-lg">{product.name}</h2>
            <p className="text-xs text-navy/50">{product.sku} · {product.category}</p>
          </div>
          <button onClick={onClose} className="tap-target flex items-center justify-center rounded-full hover:bg-grey" aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <Info label="Supplier" value={product.supplier} />
          <Info label="Unit Price" value={`$${product.unitPrice.toFixed(2)}`} />
          <Info label="Current Stock" value={product.stock} />
          <Info label="Reorder Point" value={product.reorderPoint} />
          <Info label="Reorder Qty" value={product.reorderQty} />
          <Info label="Last Updated" value={product.updatedAt} />
        </div>

        <p className="text-xs font-semibold text-navy/50 mb-1">Stock trend</p>
        <div className="h-16 mb-5">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparkline}>
              <Line type="monotone" dataKey="v" stroke="#1F9D6B" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex gap-2">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-grey-dark text-navy font-semibold text-sm">
            Close
          </button>
          <button onClick={() => onEdit(product)} className="flex-1 py-2.5 rounded-xl bg-teal text-white font-semibold text-sm hover:bg-teal-dark">
            Edit Product
          </button>
        </div>
      </div>
    </div>
  )
}

function Info({ label, value }) {
  return (
    <div className="bg-grey rounded-lg p-2.5">
      <p className="text-[10px] text-navy/50 font-medium uppercase tracking-wide">{label}</p>
      <p className="text-sm font-semibold text-navy truncate">{value}</p>
    </div>
  )
}
