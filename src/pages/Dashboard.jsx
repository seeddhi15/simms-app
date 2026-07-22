import React from 'react'
import { DollarSign, Repeat, AlertCircle, PackageMinus, ArrowDownCircle, ArrowUpCircle } from 'lucide-react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import Header from '../components/Header'
import KPICard from '../components/KPICard'
import AlertCard from '../components/AlertCard'
import { useAuth } from '../context/AuthContext'
import { useInventory } from '../context/InventoryContext'
import { stockHistory, restockPredictions, stockStatus } from '../data/mockData'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const { user } = useAuth()
  const { products, transactions, totalInventoryValue, lowStockCount } = useInventory()
  const navigate = useNavigate()

  const activeAlerts = lowStockCount + restockPredictions.length
  const turnoverRate = 68 // mock %

  const lowStockProducts = products.filter((p) => stockStatus(p) !== 'ok')

  return (
    <div>
      <Header title={`Hi, ${user?.fullName?.split(' ')[0] || 'there'} 👋`} />

      <main className="max-w-6xl mx-auto px-4 py-5 pb-24 md:pb-8 flex flex-col gap-6">
        {/* KPI Cards */}
        <section>
          <h2 className="text-sm font-bold text-navy/70 mb-3 uppercase tracking-wide">Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <KPICard label="Inventory Value" value={`$${totalInventoryValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} icon={DollarSign} />
            <KPICard label="Stock Turnover" value={`${turnoverRate}%`} icon={Repeat} />
            <KPICard label="Active Alerts" value={activeAlerts} icon={AlertCircle} badge={activeAlerts} />
            <KPICard label="Running Low" value={lowStockCount} icon={PackageMinus} />
          </div>
        </section>

        {/* Stock Level Chart */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60">
          <h2 className="text-sm font-bold text-navy/70 mb-3 uppercase tracking-wide">Stock Levels (30 days)</h2>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stockHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D8DCE2" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} interval={4} stroke="#8b95a1" />
                <YAxis tick={{ fontSize: 10 }} stroke="#8b95a1" />
                <Tooltip contentStyle={{ borderRadius: 12, border: '1px solid #D8DCE2', fontSize: 12 }} />
                <Line type="monotone" dataKey="value" stroke="#1F9D6B" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Alerts */}
        <section>
          <h2 className="text-sm font-bold text-navy/70 mb-3 uppercase tracking-wide">Alerts</h2>
          <div className="flex flex-col gap-2">
            {lowStockProducts.map((p) => (
              <AlertCard
                key={p.id}
                variant={stockStatus(p) === 'critical' ? 'critical' : 'warning'}
                title={`${p.name} is running low`}
                subtitle={`${p.stock} left · reorder point ${p.reorderPoint}`}
                actionLabel="Reorder"
                onAction={() => navigate('/restock')}
              />
            ))}
            {restockPredictions.slice(0, 1).map((r) => (
              <AlertCard
                key={r.id}
                variant="warning"
                title={`AI predicts restock needed for ${r.product}`}
                subtitle={`Estimated by ${r.predictedDate} · ${r.confidence}% confidence`}
                actionLabel="View"
                onAction={() => navigate('/restock')}
              />
            ))}
            {lowStockProducts.length === 0 && (
              <p className="text-sm text-navy/40 text-center py-4">No active alerts. Everything looks healthy.</p>
            )}
          </div>
        </section>

        {/* Recent Transactions */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60">
          <h2 className="text-sm font-bold text-navy/70 mb-3 uppercase tracking-wide">Recent Transactions</h2>
          <div className="flex flex-col divide-y divide-grey-dark/60">
            {transactions.map((tx) => (
              <div key={tx.id} className="flex items-center gap-3 py-3">
                {tx.type === 'in' ? (
                  <ArrowDownCircle className="text-teal shrink-0" size={20} />
                ) : (
                  <ArrowUpCircle className="text-red-400 shrink-0" size={20} />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-navy truncate">{tx.product}</p>
                  <p className="text-xs text-navy/50">{tx.date} · {tx.user}</p>
                </div>
                <span className={`text-sm font-semibold ${tx.type === 'in' ? 'text-teal' : 'text-red-500'}`}>
                  {tx.type === 'in' ? '+' : '-'}{tx.qty}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
