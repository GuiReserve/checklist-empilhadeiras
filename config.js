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
    ['01', 'Você está habilitado para operar esta empilhadeira?'],
    ['03', 'Os faróis estão funcionando?'],
    ['04', 'A luz de freio está funcionando?'],
    ['05', 'Os EPIs estão limpos?'],
    ['07', 'A buzina está funcionando?'],
    ['08', 'O giroflex está funcionando?'],
    ['09', 'O alarme de ré está funcionando?'],
    ['10', 'Os pneus estão bons?'],
    ['11', 'Sem cheiro ou sinal de vazamento de gás?', 'Tem cheiro ou sinal de vazamento de gás?'],
    ['12', 'Sem vazamento de óleo nas mangueiras ou na bomba?', 'Tem vazamento de óleo nas mangueiras ou na bomba?'],
    ['12A', 'O óleo hidráulico está no nível certo?'],
    ['13', 'O freio está sem problema?', 'O freio está com algum problema?'],
    ['14', 'A água do radiador está no nível certo?'],
    ['14A', 'O óleo do motor está no nível certo?'],
    ['15', 'Você está usando botina e protetor auricular?'],
    ['17', 'Os retrovisores estão bons?'],
    ['18', 'O cinto de segurança está bom?'],
    ['19', 'A torre, as correntes e os garfos estão bons?'],
    ['21', 'Os equipamentos de apoio são suficientes para o trabalho?'],
    ['22', 'Os equipamentos de apoio estão bem conservados?'],
    ['23', 'A empilhadeira está limpa?']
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
