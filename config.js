// Configuração compartilhada — Checklist de Empilhadeiras GF
window.GF = {
  SUPABASE_URL: 'https://xdytmcydtghzanuqmanb.supabase.co',
  SUPABASE_KEY: 'sb_publishable_V7c8xCl5ipjF_POzPaQY8g_7UGWxnd0',
  SETOR: 'Logística - Expedição',
  TURNOS: ['1º Turno', '2º Turno', '3º Turno', 'Turno Integral'],
  // Perguntas em que "Não" é a resposta boa (texto do operador é o 3º campo).
  // A resposta é gravada já convertida: S = item OK, N = problema.
  // Itens críticos: resposta "Não" = empilhadeira NÃO deve operar
  CRITICOS: ['01', '04', '07', '09', '10', '11', '12', '13', '16', '18', '19'],
  ITENS: [
    ['01', 'O operador está habilitado a operar o equipamento?'],
    ['03', 'Os faróis dianteiros estão funcionando normalmente?'],
    ['04', 'O stop de freio está funcionando normalmente?'],
    ['05', "Os EPI's estão adequadamente higienizados?"],
    ['07', 'O sinal sonoro (buzina) está funcionando normalmente?'],
    ['08', 'O giroflex está funcionando?'],
    ['09', 'A empilhadeira possui ré sonora e está funcionando normalmente?'],
    ['10', 'Os pneus estão em boas condições?'],
    ['11', 'O sistema de alimentação (mangueiras e botijão) está sem sinal ou odor de vazamento de gás?', 'O sistema de alimentação (mangueiras e botijão) apresenta algum aspecto ou odor que indique vazamento de gás?'],
    ['12', 'O sistema hidráulico (mangueiras e bomba) está sem sinal de vazamento de óleo?', 'O sistema hidráulico (mangueiras e bomba) apresenta algum aspecto que indique vazamento de óleo?'],
    ['12A', 'O nível do óleo hidráulico está normal?'],
    ['13', 'O sistema de frenagem, testado agora, está funcionando sem problemas?', 'O sistema de frenagem, testado pelo operador no momento da inspeção, apresenta algum problema?'],
    ['14', 'O sistema de refrigeração do motor (radiador) apresenta nível de água normal?'],
    ['14A', 'O nível do óleo do motor está normal?'],
    ['15', "O operador está portando os EPI's necessários (calçado de segurança e protetor auditivo)?"],
    ['16', 'A empilhadeira possui extintor de incêndio com carga plena e no prazo de validade?'],
    ['17', 'Os retrovisores estão em boas condições de uso?'],
    ['18', 'O cinto de segurança está em boas condições de uso?'],
    ['19', 'A torre, corrente e garfos estão em boas condições de uso?'],
    ['20', 'Possui equipamentos para isolamento e sinalização de área?'],
    ['21', 'Os equipamentos atendem, em quantidades e tipos, às necessidades?'],
    ['22', 'Os equipamentos estão em bom estado de conservação?'],
    ['23', 'O equipamento está limpo?'],
    ['24', 'Possui placa de manutenção do equipamento?']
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
