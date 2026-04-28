'use client'

import { useMemo } from 'react'
import { CATEGORIES, getCategoryInfo } from '../lib/categories'
import { formatBRL } from '../lib/parser'

export default function Dashboard({ transactions }) {
  const stats = useMemo(() => {
    const total = transactions.reduce((sum, t) => sum + t.amount, 0)
    
    const byCategory = {}
    const byPerson = { jose: 0, sarah: 0, casal: 0 }

    transactions.forEach(t => {
      const cat = t.category || 'outros'
      byCategory[cat] = (byCategory[cat] || 0) + t.amount
      byPerson[t.person] = (byPerson[t.person] || 0) + t.amount
    })

    return { total, byCategory, byPerson }
  }, [transactions])

  const categoryArray = useMemo(() => {
    return Object.entries(stats.byCategory)
      .map(([id, amount]) => ({ id, amount, ...getCategoryInfo(id) }))
      .sort((a, b) => b.amount - a.amount)
  }, [stats.byCategory])

  if (transactions.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          📊 Importe sua primeira fatura para ver o resumo dos gastos
        </p>
      </div>
    )
  }

  return (
    <div>
      <div className="grid" style={{ marginBottom: '2rem' }}>
        <div className="metric">
          <div className="metric-label">Total gasto</div>
          <div className="metric-value danger">{formatBRL(stats.total)}</div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            {transactions.length} transações
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">José</div>
          <div className="metric-value">{formatBRL(stats.byPerson.jose)}</div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            {Math.round((stats.byPerson.jose / stats.total) * 100)}% do total
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">Sarah</div>
          <div className="metric-value">{formatBRL(stats.byPerson.sarah)}</div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            {Math.round((stats.byPerson.sarah / stats.total) * 100)}% do total
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">Compartilhado</div>
          <div className="metric-value">{formatBRL(stats.byPerson.casal)}</div>
          <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            {Math.round((stats.byPerson.casal / stats.total) * 100)}% do total
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1rem', fontSize: '16px' }}>Gastos por categoria</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {categoryArray.map(cat => {
            const percentage = (cat.amount / stats.total) * 100
            return (
              <div key={cat.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ fontSize: '18px', width: '24px' }}>{cat.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                    <span style={{ fontSize: '14px' }}>{cat.label}</span>
                    <span style={{ fontWeight: '500', fontSize: '14px' }}>{formatBRL(cat.amount)}</span>
                  </div>
                  <div style={{ width: '100%', height: '4px', background: 'var(--color-bg-secondary)', borderRadius: '2px', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${percentage}%`,
                        height: '100%',
                        background: cat.color,
                        borderRadius: '2px',
                      }}
                    />
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
                    {Math.round(percentage)}%
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
