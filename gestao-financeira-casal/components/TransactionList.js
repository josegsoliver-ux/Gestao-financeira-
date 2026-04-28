'use client'

import { useState } from 'react'
import { CATEGORIES, getCategoryInfo } from '../lib/categories'
import { formatBRL } from '../lib/parser'

export default function TransactionList({ transactions, onDelete, onUpdate }) {
  const [filterPerson, setFilterPerson] = useState('todos')
  const [filterCategory, setFilterCategory] = useState('todos')
  const [search, setSearch] = useState('')

  const filtered = transactions.filter(t => {
    const matchPerson = filterPerson === 'todos' || t.person === filterPerson
    const matchCategory = filterCategory === 'todos' || t.category === filterCategory
    const matchSearch = t.description.toLowerCase().includes(search.toLowerCase())
    return matchPerson && matchCategory && matchSearch
  })

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '18px' }}>Transações</h2>

      <div style={{ marginBottom: '1.5rem' }}>
        <input
          type="text"
          placeholder="Buscar transação..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: '100%', marginBottom: '1rem' }}
        />

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['todos', 'jose', 'sarah', 'casal'].map(person => (
            <button
              key={person}
              className={`btn ${filterPerson === person ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilterPerson(person)}
              style={{ fontSize: '12px', padding: '0.5rem 1rem' }}
            >
              {person === 'todos' ? 'Todos' : person.charAt(0).toUpperCase() + person.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
          Nenhuma transação encontrada
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '600px', overflowY: 'auto' }}>
          {filtered.map(t => {
            const catInfo = getCategoryInfo(t.category)
            return (
              <div
                key={t.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  background: 'var(--color-bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '13px',
                }}
              >
                <div style={{ fontSize: '14px', width: '24px' }}>{catInfo.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: '500', marginBottom: '0.25rem' }}>{t.description}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                    {t.date} • {t.person}
                  </div>
                </div>
                <div style={{ textAlign: 'right', minWidth: '80px' }}>
                  <div style={{ fontWeight: '500' }}>{formatBRL(t.amount)}</div>
                  <select
                    value={t.category}
                    onChange={(e) => onUpdate(t.id, { category: e.target.value })}
                    style={{
                      fontSize: '11px',
                      padding: '0.25rem',
                      margin: '0.25rem 0 0 0',
                      background: 'var(--color-bg-primary)',
                      border: '0.5px solid var(--color-border)',
                      borderRadius: '4px',
                    }}
                  >
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  onClick={() => onDelete(t.id)}
                  style={{
                    padding: '0.5rem',
                    color: 'var(--color-danger)',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '16px',
                  }}
                >
                  ✕
                </button>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
