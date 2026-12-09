// Configuração compartilhada — Checklist de Empilhadeiras GF
window.GF = {
  SUPABASE_URL: 'https://xdytmcydtghzanuqmanb.supabase.co',
  SUPABASE_KEY: 'sb_publishable_V7c8xCl5ipjF_POzPaQY8g_7UGWxnd0',
  SETOR: 'Logística - Expedição',
  TURNOS: ['1º Turno', '2º Turno', '3º Turno', 'Turno Integral'],
  // Perguntas em que "Não" é a resposta boa (texto do operador é o 3º campo).
  // A resposta é gravada já convertida: S = item OK, N = problema.
  // Itens críticos: resposta "Não" = empilhadeira NÃO deve operar
  CRITICOS: ['01', '04', '07', '09', '10', '11', '12', '13', '18', '19'],
  ITENS: [
    ['01', 'Habilitado para operar?'],
    ['03', 'Faróis funcionando?'],
    ['04', 'Luz de freio funcionando?'],
    ['05', 'EPIs limpos?'],
    ['07', 'Buzina funcionando?'],
    ['08', 'Giroflex funcionando?'],
    ['09', 'Alarme de ré funcionando?'],
    ['10', 'Pneus bons?'],
    ['11', 'Sem vazamento de gás?', 'Vazamento de gás?'],
    ['12', 'Sem vazamento de óleo?', 'Vazamento de óleo?'],
    ['12A', 'Óleo hidráulico no nível?'],
    ['13', 'Freio sem problema?', 'Freio com problema?'],
    ['14', 'Água do radiador no nível?'],
    ['14A', 'Óleo do motor no nível?'],
    ['15', 'Usando botina e protetor auricular?'],
    ['17', 'Retrovisores bons?'],
    ['18', 'Cinto de segurança bom?'],
    ['19', 'Torre, correntes e garfos bons?'],
    ['21', 'Equipamentos de apoio suficientes?'],
    ['22', 'Equipamentos de apoio conservados?'],
    ['23', 'Empilhadeira limpa?']
  ]
};

GF.api = async function (path, opts = {}) {
  const res = await fetch(GF.SUPABASE_URL + '/rest/v1/' + path, {
    method: opts.method || 'GET',
    headers: Object.assign({
      apikey: GF.SUPABASE_KEY,
      'Content-Type': 'application/json'
    }, opts.headers || {}),
    body: opts.body ? JSON.stringify(opts.body) : undefined
  });
  const txt = await res.text();
  let data = null;
  try { data = txt ? JSON.parse(txt) : null; } catch (e) { data = txt; }
  if (!res.ok) {
    const msg = (data && (data.message || data.hint)) || ('Erro ' + res.status);
    const err = new Error(msg); err.status = res.status; throw err;
  }
  return data;
};

GF.esc = function (s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
};

GF.status = function (respostas) {
  let n = 0, p = 0; const crit = [];
  for (const [k, v] of Object.entries(respostas)) {
    if (v === 'N') { n++; if (GF.CRITICOS.includes(k)) crit.push(k); }
    if (v === 'P') p++;
  }
  return { status: crit.length ? 'Bloqueada' : 'Liberada', n, p, crit };
};
