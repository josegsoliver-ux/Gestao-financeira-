import '../styles/globals.css'

export const metadata = {
  title: 'Gestão Financeira para Casais',
  description: 'Analise e controle suas despesas de cartão de crédito',
  icons: {
    icon: '💰',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <header style={{ background: 'var(--color-bg-secondary)', borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '1.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '24px' }}>💰</span>
            <h1 style={{ fontSize: '20px', fontWeight: '600', margin: 0 }}>Gestão Financeira</h1>
          </div>
        </header>
        <main style={{ minHeight: 'calc(100vh - 70px)' }}>
          <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
            {children}
          </div>
        </main>
      </body>
    </html>
  )
}
