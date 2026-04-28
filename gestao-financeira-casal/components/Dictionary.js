'use client'

import { useState, useMemo } from 'react'
import { lookupTransaction } from '../lib/dictionary'

export default function Dictionary({ transactions }) {
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState(null)

  const transactionsWithLookup = useMemo(() => {
    return transactions
      .filter(t => t.description.toLowerCase().includes(search.toLowerCase()))
      .map(t => ({
        ...t,
        lookup: lookupTransaction(t.description),
      }))
      .sort((a, b) => {
        const aFound = a.lookup.found ? 0 : 1
        const bFound = b.lookup.found ? 0 : 1
        return aFound - bFound
      })
  }, [transactions, search])

  if (transactions.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          📚 Importe uma fatura primeiro para usar o dicionário
        </p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '18px' }}>Dicionário de Transações</h2>

      <input
        type="text"
        placeholder="Buscar transação (ex: 'Studio', 'Eternizze')..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: '100%', marginBottom: '1.5rem' }}
      />

      {transactionsWithLookup.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-secondary)' }}>
          Nenhuma transação encontrada
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {transactionsWithLookup.map(t => {
            const isExpanded = expanded === t.id
            const hasLookup = t.lookup.found

            return (
              <div
                key={t.id}
                style={{
                  background: 'var(--color-bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                }}
              >
                <button
                  onClick={() => setExpanded(isExpanded ? null : t.id)}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    background: 'transparent',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    fontSize: '14px',
                  }}
                >
                  <span style={{ color: hasLookup ? 'var(--color-success)' : 'var(--color-text-secondary)' }}>
                    {isExpanded ? '▼' : '▶'}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: '500' }}>
                      {t.description}
                      {hasLookup && <span style={{ color: 'var(--color-success)', marginLeft: '0.5rem' }}>✓</span>}
                    </div>
                    {hasLookup ? (
                      <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                        {t.lookup.what}
                      </div>
                    ) : (
                      <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                        Sem informações no dicionário
                      </div>
                    )}
                  </div>
                </button>

                {isExpanded && hasLookup && (
                  <div style={{ padding: '0.75rem', borderTop: '1px solid var(--color-border)', fontSize: '13px' }}>
                    <div style={{ marginBottom: '0.75rem' }}>
                      <div style={{ fontWeight: '500', marginBottom: '0.25rem', color: 'var(--color-text-primary)' }}>
                        O que é?
                      </div>
                      <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>{t.lookup.description}</p>
                    </div>

                    <div style={{ marginBottom: '0.75rem' }}>
                      <div style={{ fontWeight: '500', marginBottom: '0.25rem', color: 'var(--color-text-primary)' }}>
                        Tipo
                      </div>
                      <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>{t.lookup.type}</p>
                    </div>

                    <div>
                      <div style={{ fontWeight: '500', marginBottom: '0.25rem', color: 'var(--color-text-primary)' }}>
                        Estabelecimento
                      </div>
                      <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>{t.lookup.store}</p>
                    </div>

                    {t.lookup.tags && t.lookup.tags.length > 0 && (
                      <div style={{ marginTop: '0.75rem' }}>
                        {t.lookup.tags.map((tag, i) => (
                          <span key={i} className="tag" style={{ marginRight: '0.25rem' }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
