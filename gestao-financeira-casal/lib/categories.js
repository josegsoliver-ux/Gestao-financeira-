export const CATEGORIES = [
  { id: 'alimentacao', label: 'Alimentação', icon: '🍽️', color: '#D85A30' },
  { id: 'mercado', label: 'Mercado', icon: '🛒', color: '#1D9E75' },
  { id: 'transporte', label: 'Transporte', icon: '🚗', color: '#378ADD' },
  { id: 'saude', label: 'Saúde', icon: '💊', color: '#D4537E' },
  { id: 'lazer', label: 'Lazer', icon: '🎬', color: '#7F77DD' },
  { id: 'moradia', label: 'Moradia', icon: '🏠', color: '#5F5E5A' },
  { id: 'vestuario', label: 'Vestuário', icon: '👕', color: '#EF9F27' },
  { id: 'assinaturas', label: 'Assinaturas', icon: '📱', color: '#0F6E56' },
  { id: 'beleza', label: 'Beleza', icon: '💅', color: '#BA7517' },
  { id: 'educacao', label: 'Educação', icon: '📚', color: '#533AB7' },
  { id: 'outros', label: 'Outros', icon: '📌', color: '#888780' },
];

export const CATEGORY_KEYWORDS = {
  mercado: ['mercado', 'supermercado', 'extra', 'pao de acucar', 'carrefour', 'atacadao', 'assai', 'hortifruti'],
  alimentacao: ['restaurante', 'ifood', 'uber eats', 'rappi', 'mcdonalds', 'burger', 'pizza', 'sushi', 'lanchonete', 'padaria', 'cafe', 'bar', 'boteco', 'churrasco', 'delivery', 'acai', '99food', 'deli', 'sanduba'],
  transporte: ['uber', '99pop', 'cabify', 'posto', 'ipiranga', 'shell', 'petrobras', 'estacionamento', 'pedagio', 'metro', 'onibus', 'combustivel', 'gasolina', 'gnv', 'totalpass'],
  saude: ['farmacia', 'droga', 'ultrafarma', 'drogasil', 'hospital', 'clinica', 'medico', 'dentista', 'laboratorio', 'exame', 'plano de saude', 'unimed', 'drogaria', 'rdsaude', 'telemedicina'],
  lazer: ['cinema', 'netflix', 'spotify', 'amazon prime', 'disney', 'hbo', 'ingresso', 'teatro', 'show', 'viagem', 'hotel', 'airbnb', 'booking'],
  moradia: ['aluguel', 'condominio', 'energia', 'enel', 'sabesp', 'gas', 'internet', 'claro', 'vivo', 'tim', 'oi', 'portaria'],
  vestuario: ['zara', 'hm', 'renner', 'c&a', 'riachuelo', 'shein', 'adidas', 'nike', 'lojas americanas', 'shopping', 'moda', 'roupas'],
  assinaturas: ['apple', 'google', 'microsoft', 'icloud', 'chatgpt', 'openai', 'youtube', 'twitch', 'adobe', 'canva', 'spotify'],
  educacao: ['escola', 'faculdade', 'curso', 'udemy', 'alura', 'livro', 'livraria', 'htm', 'afya', 'whitebook'],
  beleza: ['salon', 'salao', 'studio', 'laser', 'estetica', 'cosmetico', 'loccitane', 'barbosa', 'cabeleireiro'],
};

export function categorizeTransaction(description) {
  const desc = description.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  
  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    if (keywords.some(kw => desc.includes(kw))) {
      return category;
    }
  }
  
  return 'outros';
}

export function getCategoryInfo(id) {
  return CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
}
