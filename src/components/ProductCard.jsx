import React from 'react'
import { Package, Pencil, Eye } from 'lucide-react'
import { stockStatus } from '../data/mockData'

const statusStyles = {
  ok: 'bg-teal/10 text-teal',
  low: 'bg-amber-100 text-amber-700',
  critical: 'bg-red-100 text-red-600',
}

export default function ProductCard({ product, onView, onEdit }) {
  const status = stockStatus(product)

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60 flex gap-3">
      <div className="w-14 h-14 rounded-xl bg-grey flex items-center justify-center shrink-0 text-navy/30">
        <Package size={22} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-semibold text-navy text-sm truncate">{product.name}</p>
            <p className="text-xs text-navy/50">{product.sku} · {product.category}</p>
          </div>
          <span className={`text-[11px] font-semibold px-2 py-1 rounded-full whitespace-nowrap ${statusStyles[status]}`}>
            {status === 'ok' ? 'In stock' : status === 'low' ? 'Low' : 'Critical'}
          </span>
        </div>

        <div className="flex items-center justify-between mt-2">
          <p className="text-sm text-navy/70">
            <span className="font-semibold text-navy">{product.stock}</span> in stock · ${product.unitPrice.toFixed(2)}
          </p>
          <div className="flex gap-1">
            <button onClick={() => onView(product)} className="tap-target flex items-center justify-center rounded-lg hover:bg-grey text-navy/60" aria-label="View details">
              <Eye size={16} />
            </button>
            <button onClick={() => onEdit(product)} className="tap-target flex items-center justify-center rounded-lg hover:bg-grey text-navy/60" aria-label="Edit product">
              <Pencil size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
