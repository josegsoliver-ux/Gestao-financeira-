# Gestão Financeira para Casais

Aplicação web para análise de faturas de cartão de crédito com categorização automática, visualização de gastos e dicionário de transações.

## Features

- 📤 Upload de PDF de faturas (Bradesco, Itaú, etc)
- 🏷️ Categorização automática de transações
- 📊 Gráficos interativos de gastos
- 💬 Dicionário automático com explicação de transações
- 👥 Visão consolidada para José e Sarah (ou qualquer casal)
- 💾 Dados salvos no navegador (localStorage)
- 📱 Design responsivo

## Instalação Local

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/gestao-financeira-casal.git
cd gestao-financeira-casal

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev
```

Acesse `http://localhost:3000`

## Deploy na Vercel

1. Faça push do código para GitHub
2. Vá em [vercel.com](https://vercel.com)
3. Conecte sua conta GitHub
4. Selecione o repositório `gestao-financeira-casal`
5. Clique em "Deploy"

Pronto! Sua app estará rodando em `seu-nome.vercel.app`

## Como Usar

1. **Importar fatura**: Cole o texto ou envie um PDF da fatura do cartão
2. **Visualizar**: Veja gráficos de gastos por categoria e por pessoa
3. **Pesquisar transações**: Use o dicionário para entender o que cada transação é
4. **Definir limites**: Configure orçamentos por categoria
5. **Gerar insights**: Receba recomendações automáticas de onde cortar gastos

## Estrutura do Projeto

```
gestao-financeira-casal/
├── app/                      # Rotas Next.js
│   ├── layout.js            # Layout principal
│   ├── page.js              # Página inicial
│   └── api/                 # APIs (futura)
├── components/               # Componentes React reutilizáveis
│   ├── PdfUploader.js
│   ├── TransactionList.js
│   ├── Dashboard.js
│   └── Dictionary.js
├── lib/                      # Lógica compartilhada
│   ├── parser.js            # Parser de faturas
│   ├── categories.js        # Categorias e keywords
│   └── dictionary.js        # Dicionário de transações
├── styles/                   # CSS
│   └── globals.css
├── public/                   # Assets estáticos
├── package.json
├── next.config.js
├── jsconfig.json
└── README.md
```

## Tecnologias

- **Next.js 14** - Framework React
- **React 18** - UI
- **Chart.js** - Gráficos
- **pdfjs-dist** - Extração de texto de PDFs
- **Vercel** - Deploy
- **localStorage** - Persistência de dados

## Licença

MIT
