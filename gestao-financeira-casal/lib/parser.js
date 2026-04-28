export function parseInvoiceText(text, person = 'casal') {
  const lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 3);
  
  const transactions = [];
  
  const patterns = [
    /^(\d{1,2}[\/\-]\d{1,2}[\/\-]?\d{0,4})\s+(.+?)\s+([-R$\d\.,]+)$/,
    /^(\d{1,2}[\/\-]\d{1,2})\s+(.+?)\s+([\d\.,]+)$/,
    /^(.+?)[;\t,|]+(.+?)[;\t,]+([-R$\d\.,]+)$/,
  ];
  
  for (const line of lines) {
    // Skip header lines
    if (/^(data|date|descri|lançamento|total|fatura|pagamento|saldo|limite)/i.test(line)) continue;
    
    let matched = false;
    
    for (const pattern of patterns) {
      const match = line.match(pattern);
      if (match) {
        const val = parseValue(match[3]);
        if (val > 0 && val < 100000) {
          transactions.push({
            id: Math.random().toString(36).substr(2, 9),
            date: parseDate(match[1]),
            description: match[2].trim(),
            amount: val,
            person: person,
            category: null,
          });
          matched = true;
          break;
        }
      }
    }
    
    if (!matched) {
      const parts = line.split(/\s{2,}|\t/);
      if (parts.length >= 2) {
        const last = parts[parts.length - 1];
        const val = parseValue(last);
        if (val > 0 && val < 100000) {
          const desc = parts.slice(0, -1).join(' ').replace(/^\d{1,2}[\/\-]\d{1,2}\s*/, '').trim();
          const date = line.match(/^\d{1,2}[\/\-]\d{1,2}/)?.[0] || '';
          if (desc.length > 2) {
            transactions.push({
              id: Math.random().toString(36).substr(2, 9),
              date: parseDate(date),
              description: desc,
              amount: val,
              person: person,
              category: null,
            });
          }
        }
      }
    }
  }
  
  return transactions;
}

function parseValue(str) {
  if (!str) return 0;
  const clean = str.replace(/[R$\s]/g, '').replace(/\./g, '').replace(',', '.');
  const val = parseFloat(clean);
  return isNaN(val) ? 0 : Math.abs(val);
}

function parseDate(str) {
  if (!str) return '';
  const match = str.match(/(\d{1,2})[\/\-](\d{1,2})/);
  if (match) {
    return match[1].padStart(2, '0') + '/' + match[2].padStart(2, '0');
  }
  return str.trim().substring(0, 5);
}

export function formatBRL(value) {
  return 'R$ ' + value.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
