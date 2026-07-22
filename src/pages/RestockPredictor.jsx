import React, { useState } from 'react'
import { RefreshCw, Package2, DollarSign, Gauge } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'
import Header from '../components/Header'
import { restockPredictions, demandForecast } from '../data/mockData'

export default function RestockPredictor() {
  const [approved, setApproved] = useState({})
  const [refreshing, setRefreshing] = useState(false)

  const totalCost = restockPredictions.reduce((sum, r) => sum + r.cost, 0)
  const avgConfidence = Math.round(
    restockPredictions.reduce((sum, r) => sum + r.confidence, 0) / restockPredictions.length
  )

  function handleRefresh() {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 900)
  }

  return (
    <div>
      <Header title="Smart Restock Predictor" />

      <main className="max-w-6xl mx-auto px-4 py-5 pb-24 md:pb-8 flex flex-col gap-5">
        <div className="grid grid-cols-3 gap-3">
          <SummaryCard icon={Package2} label="Needs restock (7d)" value={restockPredictions.length} />
          <SummaryCard icon={DollarSign} label="Recommended order" value={`$${totalCost.toLocaleString()}`} />
          <SummaryCard icon={Gauge} label="Avg. confidence" value={`${avgConfidence}%`} />
        </div>

        <section className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-navy/70 uppercase tracking-wide">Predicted Restocks</h2>
            <button
              onClick={handleRefresh}
              className="flex items-center gap-1.5 text-xs font-semibold text-teal tap-target"
            >
              <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} /> Refresh
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {restockPredictions.map((r) => (
              <div key={r.id} className="border border-grey-dark/60 rounded-xl p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-navy text-sm">{r.product}</p>
                    <p className="text-xs text-navy/50 mt-0.5">
                      {r.currentStock} in stock now · predicted restock {r.predictedDate}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold px-2 py-1 rounded-full bg-teal/10 text-teal-dark whitespace-nowrap">
                    {r.confidence}% confident
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <p className="text-xs text-navy/60">
                    Order <span className="font-semibold text-navy">{r.recommendedQty} units</span> · ${r.cost.toFixed(2)}
                  </p>
                  <button
                    onClick={() => setApproved((a) => ({ ...a, [r.id]: !a[r.id] }))}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${
                      approved[r.id] ? 'bg-grey-dark text-navy/60' : 'bg-teal text-white hover:bg-teal-dark'
                    }`}
                  >
                    {approved[r.id] ? 'Order Approved' : 'Approve & Order'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60">
          <h2 className="text-sm font-bold text-navy/70 mb-3 uppercase tracking-wide">Demand Forecast</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={demandForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D8DCE2" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="#8b95a1" />
                <YAxis tick={{ fontSize: 10 }} stroke="#8b95a1" />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #D8DCE2', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="predicted" name="Predicted" stroke="#1F9D6B" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="actual" name="Actual" stroke="#1E2A38" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      </main>
    </div>
  )
}

function SummaryCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-white rounded-2xl p-3 shadow-sm border border-grey-dark/60 flex flex-col gap-1.5">
      <Icon size={16} className="text-teal" />
      <p className="text-lg font-bold text-navy leading-tight">{value}</p>
      <p className="text-[11px] text-navy/50 font-medium leading-tight">{label}</p>
    </div>
  )
}
