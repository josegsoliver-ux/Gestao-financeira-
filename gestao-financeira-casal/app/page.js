'use client'

import { useState, useEffect } from 'react'
import Dashboard from '../components/Dashboard'
import PdfUploader from '../components/PdfUploader'
import TransactionList from '../components/TransactionList'
import Dictionary from '../components/Dictionary'
import { parseInvoiceText } from '../lib/parser'
import { categorizeTransaction } from '../lib/categories'

export default function Home() {
  const [transactions, setTransactions] = useState([])
  const [activeTab, setActiveTab] = useState('dashboard')
  const [person, setPerson] = useState('casal')

  useEffect(() => {
    // Carregar dados do localStorage
    const saved = localStorage.getItem('transactions')
    if (saved) {
      setTransactions(JSON.parse(saved))
    }
  }, [])

  useEffect(() => {
    // Salvar no localStorage
    localStorage.setItem('transactions', JSON.stringify(transactions))
  }, [transactions])

  const handleTextImport = (text, selectedPerson) => {
    const newTransactions = parseInvoiceText(text, selectedPerson)
    
    // Categorizar automaticamente
    newTransactions.forEach(t => {
      t.category = categorizeTransaction(t.description)
    })

    setTransactions([...transactions, ...newTransactions])
    alert(`${newTransactions.length} transações importadas com sucesso!`)
  }

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const handleUpdateTransaction = (id, updates) => {
    setTransactions(
      transactions.map(t => t.id === id ? { ...t, ...updates } : t)
    )
  }

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--color-border)', marginBottom: '1.5rem', overflow: 'auto' }}>
          <button className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            📊 Visão Geral
          </button>
          <button className={`tab ${activeTab === 'import' ? 'active' : ''}`} onClick={() => setActiveTab('import')}>
            📤 Importar
          </button>
          <button className={`tab ${activeTab === 'transactions' ? 'active' : ''}`} onClick={() => setActiveTab('transactions')}>
            📋 Transações
          </button>
          <button className={`tab ${activeTab === 'dictionary' ? 'active' : ''}`} onClick={() => setActiveTab('dictionary')}>
            📚 Dicionário
          </button>
        </div>

        {activeTab === 'dashboard' && (
          <Dashboard transactions={transactions} />
        )}

        {activeTab === 'import' && (
          <PdfUploader onImport={handleTextImport} />
        )}

        {activeTab === 'transactions' && (
          <TransactionList 
            transactions={transactions}
            onDelete={handleDeleteTransaction}
            onUpdate={handleUpdateTransaction}
          />
        )}

        {activeTab === 'dictionary' && (
          <Dictionary transactions={transactions} />
        )}
      </div>
    </div>
  )
}
