import React, { useMemo, useState } from 'react'
import { Search, Plus, X } from 'lucide-react'
import Header from '../components/Header'
import ProductCard from '../components/ProductCard'
import ProductModal from '../components/ProductModal'
import { useInventory } from '../context/InventoryContext'
import { stockStatus } from '../data/mockData'

const filters = ['All', 'Low Stock', 'Recently Added', 'Expiring Soon']

export default function Products() {
  const { products, addProduct, updateProduct } = useInventory()
  const [query, setQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [viewing, setViewing] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editing, setEditing] = useState(null)

  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.sku.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
    )
    if (activeFilter === 'Low Stock') list = list.filter((p) => stockStatus(p) !== 'ok')
    if (activeFilter === 'Recently Added') list = [...list].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1))
    // "Expiring Soon" has no expiry field in mock data — placeholder for when that field exists
    return list
  }, [products, query, activeFilter])

  function handleEdit(product) {
    setViewing(null)
    setEditing(product)
  }

  return (
    <div>
      <Header title="Products" />

      <main className="max-w-6xl mx-auto px-4 py-5 pb-24 md:pb-8">
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/30" size={18} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, SKU, or category"
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-grey-dark bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 mb-4 -mx-1 px-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                activeFilter === f ? 'bg-navy text-white border-navy' : 'bg-white text-navy/60 border-grey-dark'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} onView={setViewing} onEdit={handleEdit} />
          ))}
          {filtered.length === 0 && (
            <p className="col-span-full text-center text-navy/40 text-sm py-10">
              No products yet. <button onClick={() => setShowAddModal(true)} className="text-teal font-semibold">Add one?</button>
            </p>
          )}
        </div>
      </main>

      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-20 md:bottom-8 right-5 md:right-8 z-20 bg-teal text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-teal-dark transition"
        aria-label="Add product"
      >
        <Plus size={26} />
      </button>

      {viewing && <ProductModal product={viewing} onClose={() => setViewing(null)} onEdit={handleEdit} />}

      {(showAddModal || editing) && (
        <ProductFormModal
          product={editing}
          onClose={() => { setShowAddModal(false); setEditing(null) }}
          onSave={(data) => {
            if (editing) {
              updateProduct(editing.id, data)
            } else {
              addProduct(data)
            }
            setShowAddModal(false)
            setEditing(null)
          }}
        />
      )}
    </div>
  )
}

function ProductFormModal({ product, onClose, onSave }) {
  const [form, setForm] = useState(
    product || {
      name: '', sku: '', category: '', stock: 0, reorderPoint: 5, reorderQty: 10,
      unitPrice: 0, supplier: '', updatedAt: new Date().toISOString().slice(0, 10),
    }
  )

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSave({
      ...form,
      stock: Number(form.stock),
      reorderPoint: Number(form.reorderPoint),
      reorderQty: Number(form.reorderQty),
      unitPrice: Number(form.unitPrice),
    })
  }

  return (
    <div className="fixed inset-0 z-30 bg-navy/50 flex items-end md:items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white w-full md:max-w-md rounded-t-2xl md:rounded-2xl p-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-navy text-lg">{product ? 'Edit Product' : 'Add Product'}</h2>
          <button type="button" onClick={onClose} className="tap-target flex items-center justify-center rounded-full hover:bg-grey">
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <TextField label="Product Name" value={form.name} onChange={(v) => update('name', v)} full />
          <TextField label="SKU" value={form.sku} onChange={(v) => update('sku', v)} />
          <TextField label="Category" value={form.category} onChange={(v) => update('category', v)} />
          <TextField label="Stock" type="number" value={form.stock} onChange={(v) => update('stock', v)} />
          <TextField label="Unit Price ($)" type="number" value={form.unitPrice} onChange={(v) => update('unitPrice', v)} />
          <TextField label="Reorder Point" type="number" value={form.reorderPoint} onChange={(v) => update('reorderPoint', v)} />
          <TextField label="Reorder Qty" type="number" value={form.reorderQty} onChange={(v) => update('reorderQty', v)} />
          <TextField label="Supplier" value={form.supplier} onChange={(v) => update('supplier', v)} full />
        </div>

        <button type="submit" className="w-full mt-5 py-3 rounded-xl bg-teal text-white font-semibold text-sm hover:bg-teal-dark">
          {product ? 'Save Changes' : 'Add Product'}
        </button>
      </form>
    </div>
  )
}

function TextField({ label, value, onChange, type = 'text', full = false }) {
  return (
    <div className={full ? 'col-span-2' : ''}>
      <label className="text-xs font-semibold text-navy/60 mb-1 block">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 rounded-lg border border-grey-dark bg-white text-sm focus:outline-none focus:ring-2 focus:ring-teal"
      />
    </div>
  )
}
