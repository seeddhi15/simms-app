import React, { useEffect, useRef, useState } from 'react'
import { Send, Mic, Paperclip, Sparkles } from 'lucide-react'
import Header from '../components/Header'
import { useInventory } from '../context/InventoryContext'
import { stockStatus } from '../data/mockData'

const suggestions = ['Show low stock items', 'Predict next restock', 'Generate report', 'Help']

export default function AIAssistant() {
  const { products } = useInventory()
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: "Hi! I'm your SIMMS assistant. Ask me about stock levels, restock predictions, or reports." },
  ])
  const [input, setInput] = useState('')
  const [recording, setRecording] = useState(false)
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  // NOTE: This is a MOCKED assistant with canned logic based on your inventory data.
  // To make it a real AI assistant, connect this to the Anthropic API (see README)
  // and pass `products` as context so it can reason over real inventory state.
  function mockReply(userText) {
    const lower = userText.toLowerCase()
    if (lower.includes('low stock')) {
      const low = products.filter((p) => stockStatus(p) !== 'ok')
      if (low.length === 0) return "Good news — no products are currently low on stock."
      return `You have ${low.length} product(s) running low: ${low.map((p) => `${p.name} (${p.stock} left)`).join(', ')}.`
    }
    if (lower.includes('restock') || lower.includes('predict')) {
      return "Based on recent sales velocity, I'd recommend reordering Recycled Paper Notebooks and Organic Coffee Beans within the next few days. Check the Restock Predictor tab for full details."
    }
    if (lower.includes('report')) {
      return "Here's a quick summary: your inventory value is trending up, turnover is steady, and 2 items need attention. A full downloadable report isn't wired up yet in this demo."
    }
    if (lower.includes('help')) {
      return "I can help you check stock levels, forecast restocking needs, and summarize your inventory. Try one of the suggestions below, or ask me something specific."
    }
    return "I'm a demo assistant for now, so my answers are limited — but this is where a real AI model would reason over your live inventory data."
  }

  function sendMessage(text) {
    const trimmed = text.trim()
    if (!trimmed) return
    setMessages((m) => [...m, { id: Date.now(), from: 'user', text: trimmed }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [...m, { id: Date.now() + 1, from: 'bot', text: mockReply(trimmed) }])
      setTyping(false)
    }, 700)
  }

  return (
    <div className="flex flex-col h-screen">
      <Header title="Smart Assistant" />

      <div className="flex items-center gap-1.5 px-4 py-2 text-xs text-navy/50 bg-grey border-b border-grey-dark/60">
        <span className="w-2 h-2 rounded-full bg-teal" /> Online {typing && '· typing…'}
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3 bg-grey">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
              m.from === 'user' ? 'bg-blue-500 text-white rounded-br-sm' : 'bg-grey-dark/60 text-navy rounded-bl-sm'
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-grey-dark/60 text-navy px-4 py-2.5 rounded-2xl rounded-bl-sm text-sm flex gap-1">
              <span className="w-1.5 h-1.5 bg-navy/40 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-navy/40 rounded-full animate-bounce [animation-delay:0.15s]" />
              <span className="w-1.5 h-1.5 bg-navy/40 rounded-full animate-bounce [animation-delay:0.3s]" />
            </div>
          </div>
        )}
      </div>

      <div className="px-4 pt-2 pb-1 flex gap-2 overflow-x-auto bg-white border-t border-grey-dark/60">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => sendMessage(s)}
            className="whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold bg-teal/10 text-teal-dark flex items-center gap-1 shrink-0 mb-2"
          >
            <Sparkles size={12} /> {s}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); sendMessage(input) }}
        className="flex items-center gap-2 px-4 py-3 bg-white border-t border-grey-dark/60 pb-safe"
      >
        <button type="button" className="tap-target flex items-center justify-center text-navy/40" aria-label="Attach file">
          <Paperclip size={20} />
        </button>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask SIMMS anything…"
          className="flex-1 px-4 py-2.5 rounded-full border border-grey-dark bg-grey text-sm focus:outline-none focus:ring-2 focus:ring-teal"
        />
        <button
          type="button"
          onClick={() => setRecording((r) => !r)}
          className={`tap-target flex items-center justify-center rounded-full ${recording ? 'bg-red-500 text-white' : 'text-navy/40'}`}
          aria-label="Voice input"
        >
          <Mic size={20} />
        </button>
        <button type="submit" className="tap-target flex items-center justify-center rounded-full bg-teal text-white" aria-label="Send message">
          <Send size={18} />
        </button>
      </form>
    </div>
  )
}
