'use client'

import { useState } from 'react'

export default function PdfUploader({ onImport }) {
  const [text, setText] = useState('')
  const [person, setPerson] = useState('casal')
  const [loading, setLoading] = useState(false)

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setLoading(true)
    try {
      const text = await file.text()
      setText(text)
    } catch (error) {
      alert('Erro ao ler o arquivo: ' + error.message)
    }
    setLoading(false)
  }

  const handleImport = () => {
    if (!text.trim()) {
      alert('Cole ou envie o texto da fatura primeiro')
      return
    }
    onImport(text, person)
    setText('')
  }

  const handlePaste = async () => {
    try {
      const pasted = await navigator.clipboard.readText()
      setText(pasted)
    } catch (error) {
      alert('Não foi possível acessar a área de transferência')
    }
  }

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '18px' }}>Importar Fatura</h2>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '14px', fontWeight: '500' }}>
          De quem é a fatura?
        </label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            className={`btn ${person === 'jose' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setPerson('jose')}
            style={{ fontSize: '13px', padding: '0.5rem 1rem' }}
          >
            José
          </button>
          <button
            className={`btn ${person === 'sarah' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setPerson('sarah')}
            style={{ fontSize: '13px', padding: '0.5rem 1rem' }}
          >
            Sarah
          </button>
          <button
            className={`btn ${person === 'casal' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setPerson('casal')}
            style={{ fontSize: '13px', padding: '0.5rem 1rem' }}
          >
            Compartilhado
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '14px', fontWeight: '500' }}>
          Cole o texto da fatura ou envie um arquivo
        </label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Cole o extrato do cartão aqui (data, descrição, valor)..."
          style={{
            width: '100%',
            minHeight: '150px',
            padding: '0.75rem',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-md)',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            marginBottom: '0.5rem',
          }}
        />
        <div className="input-group">
          <input type="file" onChange={handleFileChange} accept=".txt,.pdf" style={{ flex: 1, padding: '0.5rem' }} />
          <button className="btn btn-secondary" onClick={handlePaste} style={{ fontSize: '13px' }}>
            Colar
          </button>
          <button className="btn btn-primary" onClick={handleImport} disabled={loading} style={{ fontSize: '13px' }}>
            {loading ? 'Processando...' : 'Processar'}
          </button>
        </div>
      </div>

      <div style={{ padding: '0.75rem', background: 'var(--color-bg-secondary)', borderRadius: 'var(--radius-md)', fontSize: '12px', color: 'var(--color-text-secondary)' }}>
        <p style={{ margin: '0 0 0.5rem 0' }}>💡 <strong>Dica:</strong> Copie e cole direto do app/site do seu banco.</p>
        <p style={{ margin: 0 }}>Formato aceito: data | descrição | valor (separados por espaços ou tabs)</p>
      </div>
    </div>
  )
}
