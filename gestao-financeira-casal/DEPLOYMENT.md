# Guia de Deploy: GitHub + Vercel

## 1. Preparar o GitHub

### Criar repositório no GitHub

1. Vá em [github.com/new](https://github.com/new)
2. Dê o nome: `gestao-financeira-casal`
3. Deixe como **Public** (mais fácil para demonstrar)
4. Clique em "Create repository"

### Fazer o primeiro commit

```bash
cd gestao-financeira-casal

# Inicializar git
git init
git add .
git commit -m "Initial commit: gestão financeira para casais"

# Adicionar o remote (copie a URL do seu repositório)
git remote add origin https://github.com/seu-usuario/gestao-financeira-casal.git

# Fazer push
git branch -M main
git push -u origin main
```

**Pronto!** Seu código está no GitHub.

---

## 2. Deploy na Vercel

### Conectar Vercel com GitHub

1. Vá em [vercel.com](https://vercel.com)
2. Clique em "Sign Up" e conecte com sua conta GitHub
3. Autorize o Vercel a acessar seus repositórios
4. Clique em "New Project"
5. Procure e selecione `gestao-financeira-casal`
6. Clique em "Import"

### Configurações de Deploy

- **Framework**: Next.js (detecta automaticamente)
- **Root Directory**: ./
- **Build Command**: `npm run build` (padrão)
- **Output Directory**: `.next` (padrão)
- **Environment Variables**: Deixe em branco (não precisa)

Clique em "Deploy"

### Pronto! 🚀

Em ~3 minutos seu app estará rodando em:
```
https://seu-usuario-gestao.vercel.app
```

---

## 3. Fazer Atualizações

Sempre que você fizer mudanças no código:

```bash
git add .
git commit -m "Descrição da mudança"
git push
```

A Vercel vai detectar o push automaticamente e fazer o deploy novamente.

---

## 4. Variáveis de Ambiente (Opcional)

Se no futuro você adicionar APIs ou credenciais:

1. Vá no dashboard da Vercel
2. Projeto → Settings → Environment Variables
3. Adicione as variáveis
4. Clique em "Redeploy"

---

## 5. Troubleshooting

### Build falhando?
```bash
# Testar localmente
npm install
npm run build
npm start
```

Se rodar assim, vai funcionar na Vercel também.

### Dados não persistem?
Isso é normal! localStorage só funciona no navegador do usuário. Para salvar dados em um servidor, você precisaria de um banco de dados (fora do escopo gratuito básico).

### Quer adicionar banco de dados?
Opções gratuitas:
- **Supabase** (PostgreSQL gratuito)
- **Firebase** (Firestore gratuito)
- **MongoDB Atlas** (MongoDB gratuito)

---

## URLs Úteis

- **GitHub**: https://github.com
- **Vercel**: https://vercel.com
- **Docs Next.js**: https://nextjs.org/docs
- **Status Vercel**: https://vercel.status.page

Boa sorte! 🎉
