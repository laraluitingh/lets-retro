import { useEffect, useState } from 'react'
import './App.css'

const COLUMNS = [
  { id: 'went_well', title: '✅ What went well' },
  { id: 'improve', title: '🔧 What could be improved' },
  { id: 'action_items', title: '🚀 Action items' },
]

function RetroCard({ text }) {
  return <div className="retro-card">{text}</div>
}

function RetroColumn({ column, cards, onAdd }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (input.trim()) {
      onAdd(column.id, input.trim())
      setInput('')
    }
  }

  return (
    <div className="retro-column">
      <h2>{column.title}</h2>
      <div className="cards">
        {cards.map((card, idx) => (
          <RetroCard key={idx} text={card} />
        ))}
      </div>
      <form onSubmit={handleSubmit} className="add-card-form">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a note…"
          aria-label={`Add a note to ${column.title}`}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  )
}

function App() {
  const [apiStatus, setApiStatus] = useState(null)
  const [cards, setCards] = useState({ went_well: [], improve: [], action_items: [] })

  useEffect(() => {
    fetch('/api/health/')
      .then((res) => res.json())
      .then((data) => setApiStatus(data.status))
      .catch(() => setApiStatus('unreachable'))
  }, [])

  const addCard = (columnId, text) => {
    setCards((prev) => ({ ...prev, [columnId]: [...prev[columnId], text] }))
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>lets-retro</h1>
        <span className={`api-badge ${apiStatus === 'ok' ? 'ok' : 'error'}`}>
          API: {apiStatus ?? 'checking…'}
        </span>
      </header>
      <main className="board">
        {COLUMNS.map((col) => (
          <RetroColumn
            key={col.id}
            column={col}
            cards={cards[col.id]}
            onAdd={addCard}
          />
        ))}
      </main>
    </div>
  )
}

export default App

