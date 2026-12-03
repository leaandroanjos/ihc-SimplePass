/*
 * SimplePass — dados de exemplo (mockados).
 * Nada aqui é real: são contas e pessoas fictícias para demonstrar o protótipo.
 * Para mudar os exemplos, edite estes objetos. O app copia os dados ao abrir,
 * então as alterações feitas na tela somem ao recarregar a página.
 */
window.SIMPLEPASS_MOCK = {
  // Tipos (cat): gov, bank, health, social, email, shop, other
  passwords: [
    { id: 1, service: 'GOV.BR',    cat: 'gov',    user: 'josefa.silva@gov.br', pass: 'Jos3f@2024!',  color: '#1351B4' },
    { id: 2, service: 'Facebook',  cat: 'social', user: 'josefa.silva',        pass: 'Familia#2024', color: '#1877F2' },
    { id: 3, service: 'SUS+',      cat: 'health', user: '243.xxx.xxx-xx',      pass: 'SaudeJos24',   color: '#1C9B5E' },
    { id: 4, service: 'Caixa Tem', cat: 'bank',   user: '(11) 9xxxx-xxxx',     pass: 'CaixaJos#1',   color: '#C46A00' }
  ],
  // status: 'active' ou 'pending'; perms: o que o responsável pode fazer
  guardians: [
    { id: 1, name: 'Carlos Eduardo Silva', relation: 'Filho', status: 'active',  perms: { names: true, change: true,  important: false } },
    { id: 2, name: 'Maria Eduarda Silva',  relation: 'Neta',  status: 'pending', perms: { names: true, change: false, important: false } }
  ]
};
