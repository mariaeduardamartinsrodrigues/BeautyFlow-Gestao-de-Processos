
  // ---------------------------------------------------------------
  // Estado global — preenchido via fetch do backend
  // ---------------------------------------------------------------
  let clientes      = [];
  let servicos      = [];
  let profissionais = [];
  let lancamentos   = [];
  let atendimentos  = [];
  let agendamentos  = [];

  // Nome do usuário atualmente logado (preenchido em entrarNoSistema)
  let usuarioLogadoNome = '';

  // Identifica especificamente a Fernanda, para as poucas exceções de interface
  // que só se aplicam à conta dela (ex.: ocultar "Evolução do faturamento" e o
  // fluxo de "Novo agendamento" na agenda). Outros profissionais não são afetados.
  function isFernanda() {
    return usuarioLogadoNome.trim().toLowerCase().startsWith('fernanda');
  }

  const catClass  = { Manicure:'cat-manicure', Pedicure:'cat-pedicure', 'Estética':'cat-estetica', MANICURE:'cat-manicure', PEDICURE:'cat-pedicure', ESTETICA:'cat-estetica', Suprimentos:'cat-suprimentos' };
  const catSwatch = { Manicure:'manicure', Pedicure:'pedicure', 'Estética':'estetica', MANICURE:'manicure', PEDICURE:'pedicure', ESTETICA:'estetica' };

  // ---------------------------------------------------------------
  // Helpers de fetch
  // ---------------------------------------------------------------
  async function apiFetch(url) {
    try {
      const res  = await fetch(url);
      const data = await res.json();
      return data;
    } catch (e) {
      console.error('Erro ao buscar ' + url, e);
      return null;
    }
  }

  async function apiPost(url, formData) {
    try {
      const res  = await fetch(url, { method: 'POST', body: formData });
      const data = await res.json();
      return data;
    } catch (e) {
      console.error('Erro ao postar ' + url, e);
      return null;
    }
  }

  function buildForm(obj) {
    const fd = new FormData();
    Object.entries(obj).forEach(([k, v]) => { if (v !== null && v !== undefined) fd.append(k, v); });
    return fd;
  }

  // ---------------------------------------------------------------
  // Carregamento inicial de dados do banco
  // ---------------------------------------------------------------
  async function carregarDadosIniciais() {
    const [cls, svcs, profs, fin, kpis] = await Promise.all([
      apiFetch('listar_clientes.php'),
      apiFetch('listar_servicos.php'),
      apiFetch('listar_profissionais.php'),
      apiFetch('listar_financeiro.php?mes=' + new Date().toISOString().slice(0,7)),
      apiFetch('dashboard_kpis.php')
    ]);

    if (cls)   clientes      = cls.map(c => ({ id: c.id_cliente, nome: c.nome_completo, telefone: c.telefone, cpf: c.cpf || '' }));
    if (svcs)  servicos      = svcs.map(s => ({ id: s.id_servico, nome: s.nome_servico, categoria: s.categoria, valor: parseFloat(s.valor), duracao: s.duracao_minutos }));
    if (profs) profissionais = profs;
    if (fin)   lancamentos   = (fin.lancamentos || []).map(l => ({ desc: l.descricao, cat: l.categoria, pagamento: l.forma_pagamento, tipo: l.tipo, valor: parseFloat(l.valor), profissional: l.profissional, data: l.data }));

    if (kpis) {
      atendimentos = Array.from({ length: kpis.atendimentos_hoje }, (_, i) => ({ profissional: '', valor: 0 }));
      // Popula atendimentos por profissional para os gráficos
      atendimentos = (kpis.por_profissional || []).flatMap(p =>
        Array.from({ length: 1 }, () => ({ profissional: p.profissional, valor: parseFloat(p.total) }))
      );
      agendamentos = kpis.proximos_agendamentos || [];
      _todosAgendamentos = agendamentos;
    }

    renderClientList();
    renderServiceGrid();
    updatePagamentoResumo();
    renderFinanceiro();
    renderInicio();
    populateAgendaSelects();
    populateProfissionaisSelect();
  }

  // ---------------------------------------------------------------
  // Navegação entre telas
  // ---------------------------------------------------------------
  const tabBtns = document.querySelectorAll('.tab-btn');
  function goToScreen(name){
    // Esconde o login se ainda estiver visível
    const loginScreen = document.getElementById('login-screen');
    if (loginScreen) loginScreen.style.display = 'none';

    tabBtns.forEach(b => {
      const active = b.dataset.screen === name;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', active ? 'true' : 'false');
    });
    document.querySelectorAll('.screen').forEach(s => {
      s.classList.remove('active');
      s.style.display = '';
    });
    const target = document.getElementById('screen-' + name);
    if (target) { target.classList.add('active'); target.style.display = 'block'; }
    if (name === 'financeiro') renderFinanceiro();
    if (name === 'inicio')     { renderInicio(); if (window._perfilAtual !== 'CLIENTE') iniciarPollingInicio(); }
    if (name === 'agenda') {
      populateAgendaSelects();
      const isProfissional = window._perfilAtual && window._perfilAtual !== 'CLIENTE';
      const gestao = document.getElementById('agenda-gestao');
      if (gestao) gestao.style.display = isProfissional ? '' : 'none';
      if (isProfissional) carregarAgendaGestao();

      // Exceção específica da conta da Fernanda: não exibir o fluxo de
      // "Novo agendamento" (pills + formulário) dentro da agenda.
      const ocultarNovoAgendamento = isProfissional && isFernanda();
      const blocoNovoAgendamento = document.getElementById('ag-novo-agendamento-bloco');
      if (blocoNovoAgendamento) blocoNovoAgendamento.style.display = ocultarNovoAgendamento ? 'none' : '';
      const divisorNovoAgendamento = document.getElementById('ag-novo-agendamento-divisor');
      if (divisorNovoAgendamento) divisorNovoAgendamento.style.display = ocultarNovoAgendamento ? 'none' : '';
    }
  }
  tabBtns.forEach(btn => btn.addEventListener('click', () => goToScreen(btn.dataset.screen)));
  document.querySelectorAll('[data-go]').forEach(btn => btn.addEventListener('click', () => goToScreen(btn.dataset.go)));

  // ---------------------------------------------------------------
  // TELA PRINCIPAL — polling em tempo real
  // ---------------------------------------------------------------
  let _inicioPollingTimer = null;

  function pararPollingInicio() {
    if (_inicioPollingTimer) { clearInterval(_inicioPollingTimer); _inicioPollingTimer = null; }
  }

  function iniciarPollingInicio() {
    pararPollingInicio();
    _inicioPollingTimer = setInterval(() => {
      const tela = document.getElementById('screen-inicio');
      const visivel = tela && (tela.classList.contains('active') || tela.style.display === 'block');
      if (visivel) renderInicio();
    }, 30000);
  }

  async function renderInicio(){
    // Sempre busca dados frescos — captura agendamentos feitos por clientes em tempo real
    const [kpis, fin] = await Promise.all([
      apiFetch('dashboard_kpis.php'),
      apiFetch('listar_financeiro.php?dia=' + new Date().toISOString().slice(0,10))
    ]);

    if (kpis) {
      agendamentos = kpis.proximos_agendamentos || [];
      _todosAgendamentos = agendamentos;
    }
    if (fin) {
      lancamentos = (fin.lancamentos || []).map(l => ({
        desc: l.descricao, cat: l.categoria, pagamento: l.forma_pagamento,
        tipo: l.tipo, valor: parseFloat(l.valor), profissional: l.profissional, data: l.data
      }));
    }

    const receitas      = lancamentos.filter(l => l.tipo === 'RECEITA');
    const despesas      = lancamentos.filter(l => l.tipo === 'DESPESA');
    const faturamento   = receitas.reduce((s,l) => s + l.valor, 0);
    const totalDespesas = despesas.reduce((s,l) => s + l.valor, 0);

    const totalAtend = kpis ? kpis.atendimentos_hoje : receitas.length;
    const totalAgend = kpis ? kpis.agendamentos     : agendamentos.length;

    document.getElementById('home-kpi-faturamento').textContent  = formatMoney(faturamento);
    document.getElementById('home-kpi-atendimentos').textContent = totalAtend;
    document.getElementById('home-kpi-agendamentos').textContent = totalAgend;
    document.getElementById('home-kpi-despesas').textContent     = formatMoney(totalDespesas);

    const body = document.getElementById('home-agenda-body');
    body.innerHTML = '';
    if (!agendamentos.length){
      body.innerHTML = '<tr><td colspan="5" class="empty">Nenhum agendamento futuro.</td></tr>';
      return;
    }
    agendamentos.forEach(a => {
      const tr = document.createElement('tr');
      const statusClass = a.status === 'CONFIRMADO' ? 'status-confirmado' : 'status-pendente';
      const statusLabel = a.status === 'CONFIRMADO' ? 'Confirmado' : 'Pendente';
      tr.innerHTML = `
        <td>${a.cliente}</td>
        <td>${a.servico}</td>
        <td>${formatDate(a.data)}</td>
        <td>${a.horario}</td>
        <td><span class="tag ${statusClass}">${statusLabel}</span></td>`;
      body.appendChild(tr);
    });
  }

  function formatDate(iso){
    if (!iso) return '—';
    const [y,m,d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  // ---------------------------------------------------------------
  // PROCESSO 1 — CADASTRO DE CLIENTES
  // ---------------------------------------------------------------
  let cadStep = 1;
  const cadTotalSteps = 3;

  function goToCadStep(step){
    cadStep = step;
    document.querySelectorAll('#screen-cadastro .step-panel').forEach(p => p.classList.toggle('active', Number(p.dataset.step) === step));
    document.querySelectorAll('#cad-step-pills .step-pill').forEach(p => {
      const n = Number(p.dataset.step);
      p.classList.toggle('current', n === step);
      p.classList.toggle('done', n < step);
    });
    const nav     = document.getElementById('cad-nav-actions');
    const avancar = document.getElementById('cad-btn-avancar');
    document.getElementById('cad-btn-voltar').disabled = step === 1;

    if (step === 1){ avancar.textContent = 'Cadastre-se'; nav.style.display = 'flex'; }
    else if (step === 2){ avancar.textContent = 'Salvar'; nav.style.display = 'flex'; }
    else { nav.style.display = 'none'; }
  }

  document.getElementById('cad-btn-voltar').addEventListener('click', () => { if (cadStep > 1) goToCadStep(cadStep - 1); });
  document.getElementById('cad-btn-cancelar').addEventListener('click', () => {
    ['cad-email','cad-senha','cad-nome','cad-tel','cad-email2','cad-nasc','cad-obs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    goToCadStep(1);
    showToast('Cadastro cancelado.');
  });

  document.getElementById('cad-btn-avancar').addEventListener('click', async () => {
    if (cadStep === 1){ goToCadStep(2); return; }
    if (cadStep === 2){
      const nome     = document.getElementById('cad-nome').value.trim();
      const tel      = document.getElementById('cad-tel').value.trim();
      const email    = document.getElementById('cad-email2') ? document.getElementById('cad-email2').value.trim() : '';
      const senha    = document.getElementById('cad-senha') ? document.getElementById('cad-senha').value.trim() : '';
      const nasc     = document.getElementById('cad-nasc') ? document.getElementById('cad-nasc').value : '';
      const obs      = document.getElementById('cad-obs') ? document.getElementById('cad-obs').value.trim() : '';

      if (!nome || !tel){ showToast('Informe ao menos nome e telefone.'); return; }

      const res = await apiPost('cadastrar_cliente.php', buildForm({
        nome, telefone: tel, email, senha, cpf: '', data_nascimento: nasc, observacoes: obs
      }));

      if (!res || res.erro){ showToast(res ? res.erro : 'Erro ao cadastrar cliente.'); return; }

      const novo = { id: res.id_cliente, nome: res.nome, telefone: res.telefone, cpf: res.cpf || '' };
      clientes.unshift(novo);
      document.getElementById('cad-confirma-nome').textContent = `${nome} já pode ser selecionada para agendamentos e atendimentos.`;
      renderClientList();
      populateAgendaSelects();
      goToCadStep(3);
    }
  });

  // ---------------------------------------------------------------
  // PROCESSO 2 — AGENDAMENTO
  // ---------------------------------------------------------------
  let agStep = 1;
  const agTotalSteps = 4;
  let selectedHorario    = null;
  const horariosBase     = ['09:00','09:30','10:00','10:30','11:00','11:30','14:00','14:30','15:00','15:30','16:00','16:30'];
  let horariosOcupados   = [];

  // ---------------------------------------------------------------
  // GESTÃO DE AGENDAMENTOS — lista com confirmar/cancelar (só profissional)
  // ---------------------------------------------------------------
  let _agendaFiltroAtivo = 'PENDENTE';
  let _agendaFiltroData  = '';
  let _todosAgendamentos = [];

  document.querySelectorAll('.agenda-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.agenda-tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      _agendaFiltroAtivo = btn.dataset.filtro;
      renderAgendaCards();
    });
  });

  const elAgFiltroData = document.getElementById('ag-filtro-data');
  if (elAgFiltroData) {
    elAgFiltroData.addEventListener('change', () => {
      _agendaFiltroData = elAgFiltroData.value;
      carregarAgendaGestao();
    });
  }
  const elAgFiltroDataLimpar = document.getElementById('ag-filtro-data-limpar');
  if (elAgFiltroDataLimpar) {
    elAgFiltroDataLimpar.addEventListener('click', () => {
      _agendaFiltroData = '';
      if (elAgFiltroData) elAgFiltroData.value = '';
      carregarAgendaGestao();
    });
  }

  async function carregarAgendaGestao() {
    const query = _agendaFiltroData ? ('?data=' + _agendaFiltroData) : '';
    const res = await apiFetch('gestao_agendamentos.php' + query);
    if (res) {
      _todosAgendamentos = res || [];
      agendamentos = _todosAgendamentos;
    }
    renderAgendaCards();
  }

  function renderAgendaCards() {
    const lista = document.getElementById('agenda-lista-cards');
    if (!lista) return;

    const filtrados = _agendaFiltroAtivo === 'TODOS'
      ? _todosAgendamentos
      : _todosAgendamentos.filter(a => a.status === _agendaFiltroAtivo);

    if (!filtrados.length) {
      lista.innerHTML = '<div class="agenda-vazia">' +
        (_agendaFiltroAtivo === 'PENDENTE'
          ? 'Nenhum agendamento pendente de confirmação.'
          : 'Nenhum agendamento encontrado para este filtro.') +
        '</div>';
      return;
    }

    lista.innerHTML = '';
    filtrados.forEach(a => {
      const isPendente  = a.status === 'PENDENTE';
      const statusClass = isPendente ? 'pendente' : 'confirmado';
      const dataFmt     = formatDate(a.data);
      const horFmt      = (a.horario || '').substring(0, 5);
      const canalMap    = { SISTEMA:'Sistema', WHATSAPP:'WhatsApp', TELEFONE:'Telefone', PRESENCIAL:'Presencial' };
      const canalLabel  = canalMap[a.canal] || (a.canal || 'Sistema');

      const card = document.createElement('div');
      card.className = 'agenda-card ' + statusClass;
      card.dataset.id = a.id_agendamento;
      card.innerHTML =
        '<div class="agenda-card-info">' +
          '<span class="agenda-card-cliente">' + a.cliente + '</span>' +
          '<span class="agenda-card-servico">' + a.servico + '</span>' +
          '<span class="agenda-card-canal">📍 ' + canalLabel + '</span>' +
        '</div>' +
        '<div class="agenda-card-info">' +
          '<span class="agenda-card-meta">📅 ' + dataFmt + '</span>' +
          '<span class="agenda-card-meta">🕐 ' + horFmt + '</span>' +
        '</div>' +
        '<div class="agenda-card-info">' +
          '<span class="agenda-card-meta">👩 ' + (a.profissional || 'Sem preferência') + '</span>' +
          '<span class="tag ' + (isPendente ? 'status-pendente' : 'status-confirmado') + '" style="margin-top:4px;width:fit-content;">' +
            (isPendente ? 'Pendente' : 'Confirmado') +
          '</span>' +
        '</div>' +
        '<div class="agenda-card-acoes">' +
          (isPendente
            ? '<button class="btn-confirmar" data-id="' + a.id_agendamento + '">✓ Confirmar</button>'
            : '<button class="btn-confirmar" disabled style="opacity:.35;cursor:default;">✓ Confirmado</button>') +
          '<button class="btn-cancelar-ag" data-id="' + a.id_agendamento + '">Cancelar</button>' +
        '</div>';
      lista.appendChild(card);
    });

    lista.querySelectorAll('.btn-confirmar:not([disabled])').forEach(btn => {
      btn.addEventListener('click', () => atualizarStatusAgendamento(btn.dataset.id, 'CONFIRMADO'));
    });
    lista.querySelectorAll('.btn-cancelar-ag').forEach(btn => {
      btn.addEventListener('click', () => atualizarStatusAgendamento(btn.dataset.id, 'CANCELADO'));
    });
  }

  async function atualizarStatusAgendamento(id, novoStatus) {
    if (novoStatus === 'CANCELADO') {
      const ok = confirm('Tem certeza que deseja cancelar este agendamento?');
      if (!ok) return;
    }

    const res = await apiPost('atualizar_status_agendamento.php', buildForm({
      id_agendamento: id,
      status: novoStatus
    }));

    if (!res || res.erro) {
      showToast(res ? res.erro : 'Erro ao atualizar agendamento.');
      return;
    }

    if (novoStatus === 'CANCELADO') {
      _todosAgendamentos = _todosAgendamentos.filter(a => String(a.id_agendamento) !== String(id));
    } else {
      _todosAgendamentos = _todosAgendamentos.map(a =>
        String(a.id_agendamento) === String(id) ? Object.assign({}, a, { status: novoStatus }) : a
      );
    }

    agendamentos = _todosAgendamentos.filter(a => a.status !== 'CANCELADO');
    renderAgendaCards();
    renderInicio();
    showToast(novoStatus === 'CONFIRMADO'
      ? 'Agendamento confirmado!'
      : 'Agendamento cancelado.');
  }

  function populateAgendaSelects(){
    const clienteSel = document.getElementById('ag-cliente');
    clienteSel.innerHTML = clientes.map(c => '<option value="' + c.id + '">' + c.nome + '</option>').join('');
    const servicoSel = document.getElementById('ag-servico');
    servicoSel.innerHTML = servicos.map(s => '<option value="' + s.id + '">' + s.nome + '</option>').join('');
  }

  function populateProfissionaisSelect(){
    ['ag-profissional', 'profissional'].forEach(id => {
      const sel = document.getElementById(id);
      if (!sel) return;
      const semPref = id === 'ag-profissional' ? '<option value="">Sem preferência</option>' : '<option value="">Selecione</option>';
      sel.innerHTML = semPref + profissionais.map(p => `<option value="${p.id_usuario}">${p.nome}</option>`).join('');
    });
  }

  async function renderTimeGrid(){
    const data    = document.getElementById('ag-data').value;
    const id_prof = document.getElementById('ag-profissional').value;

    horariosOcupados = [];

    if (data) {
      const res = await apiFetch(`listar_agendamentos.php`);
      const agendamentosDoDia = (res || []).filter(a => a.data === data);

      if (id_prof) {
        // Profissional específica selecionada: só os horários JÁ OCUPADOS DELA contam.
        // Um horário ocupado pela Fernanda não afeta a disponibilidade da Juliana, por exemplo.
        horariosOcupados = agendamentosDoDia
          .filter(a => String(a.id_profissional) === String(id_prof))
          .map(a => a.horario.substring(0, 5));
      } else {
        // "Sem preferência": um horário só é considerado indisponível se TODAS as
        // profissionais cadastradas já estiverem ocupadas nele.
        horariosBase.forEach(h => {
          const ocupadasNesseHorario = new Set(
            agendamentosDoDia
              .filter(a => a.horario.substring(0, 5) === h && a.id_profissional)
              .map(a => String(a.id_profissional))
          );
          const todasOcupadas = profissionais.length > 0 &&
            profissionais.every(p => ocupadasNesseHorario.has(String(p.id_usuario)));
          if (todasOcupadas) horariosOcupados.push(h);
        });
      }
    }

    const grid = document.getElementById('ag-time-grid');
    grid.innerHTML = '';
    horariosBase.forEach(h => {
      const busy = horariosOcupados.includes(h);
      const slot = document.createElement('div');
      slot.className = 'time-slot' + (busy ? ' busy' : '') + (selectedHorario === h && !busy ? ' selected' : '');
      slot.textContent = h;
      slot.addEventListener('click', () => {
        const indispo = document.getElementById('ag-indispo');
        if (busy){ indispo.style.display = 'block'; return; }
        indispo.style.display = 'none';
        selectedHorario = h;
        renderTimeGrid();
      });
      grid.appendChild(slot);
    });
  }

  function goToAgStep(step){
    agStep = step;
    document.querySelectorAll('#screen-agenda .step-panel').forEach(p => p.classList.toggle('active', Number(p.dataset.step) === step));
    document.querySelectorAll('#ag-step-pills .step-pill').forEach(p => {
      const n = Number(p.dataset.step);
      p.classList.toggle('current', n === step);
      p.classList.toggle('done', n < step);
    });
    document.getElementById('ag-btn-voltar').disabled = step === 1;
    document.getElementById('ag-btn-avancar').textContent = step === agTotalSteps ? 'Confirmar agendamento' : 'Continuar';
    if (step === 3) renderTimeGrid();
    if (step === 4) updateAgConfirmacao();
  }

  function updateAgConfirmacao(){
    const isCliente  = window._perfilAtual === 'CLIENTE';
    const clienteSel = document.getElementById('ag-cliente');
    const servicoSel = document.getElementById('ag-servico');
    const profSel    = document.getElementById('ag-profissional');
    document.getElementById('ag-conf-cliente').textContent      = isCliente ? (window._clienteLogadoNome || '—') : (clienteSel.options[clienteSel.selectedIndex]?.text || '—');
    document.getElementById('ag-conf-servico').textContent      = servicoSel.options[servicoSel.selectedIndex]?.text || '—';
    document.getElementById('ag-conf-profissional').textContent = profSel.value ? profSel.options[profSel.selectedIndex].text : 'Sem preferência';
    const data = document.getElementById('ag-data').value;
    document.getElementById('ag-conf-data').textContent    = data ? formatDate(data) : '—';
    document.getElementById('ag-conf-horario').textContent = selectedHorario || '—';
    const canalSel = document.getElementById('ag-canal');
    document.getElementById('ag-conf-canal').textContent   = isCliente ? 'Sistema (online)' : canalSel.options[canalSel.selectedIndex].text;
  }

  document.getElementById('ag-btn-voltar').addEventListener('click', () => {
    if (agStep > 1) {
      const isCliente = window._perfilAtual === 'CLIENTE';
      // Cliente pula o step 2 (canal) ao voltar também
      const prev = (isCliente && agStep === 3) ? 1 : agStep - 1;
      goToAgStep(prev);
    }
  });

  document.getElementById('ag-btn-cancelar').addEventListener('click', () => {
    selectedHorario = null;
    document.getElementById('ag-data').value = '';
    document.getElementById('ag-profissional').value = '';
    document.getElementById('ag-indispo').style.display = 'none';
    goToAgStep(1);
    showToast('Agendamento cancelado.');
  });

  document.getElementById('ag-btn-avancar').addEventListener('click', async () => {
    const isCliente = window._perfilAtual === 'CLIENTE';

    if (agStep === 1){
      if (!document.getElementById('ag-data').value){ showToast('Informe a data desejada.'); return; }
      // Cliente pula o step de Canal (vai direto para horários)
      goToAgStep(isCliente ? 3 : 2); return;
    }
    if (agStep === 2){ goToAgStep(3); return; } // só profissional chega aqui
    if (agStep === 3){
      if (!selectedHorario){ showToast('Selecione um horário disponível.'); return; }
      goToAgStep(4); return;
    }

    // Confirmar agendamento → salvar no banco
    const clienteSel = document.getElementById('ag-cliente');
    const servicoSel = document.getElementById('ag-servico');
    const profSel    = document.getElementById('ag-profissional');
    const canalSel   = document.getElementById('ag-canal');

    // Para cliente logado: usa ID e canal fixo SISTEMA
    const idCliente = isCliente ? String(window._clienteLogadoId) : clienteSel.value;
    const canal     = isCliente ? 'SISTEMA' : canalSel.value;

    const res = await apiPost('salvar_agendamento.php', buildForm({
      id_cliente:      idCliente,
      id_servico:      servicoSel.value,
      id_profissional: profSel.value || null,
      data:            document.getElementById('ag-data').value,
      horario:         selectedHorario,
      canal:           canal,
      observacoes:     ''
    }));

    if (!res || res.erro){
      showToast(res ? res.erro : 'Erro ao salvar agendamento.');
      // Conflito de horário: outra cliente marcou enquanto esta preenchia o formulário.
      // Volta para a tela de horários e atualiza a grade para mostrar o horário já ocupado.
      if (res && res.erro && res.erro.toLowerCase().includes('ocupado')) {
        selectedHorario = null;
        goToAgStep(3);
      }
      return;
    }

    // Busca os agendamentos frescos do banco para garantir que o status
    // exibido seja o real (PENDENTE quando feito pelo cliente, pois a
    // Fernanda precisa confirmar). Nunca inserimos manualmente na memória
    // para evitar inconsistência entre o estado local e o banco.
    showToast(isCliente
      ? 'Agendamento enviado! Aguardando confirmação da profissional.'
      : 'Agendamento registrado como pendente. Confirme na aba Agenda.');
    selectedHorario = null;
    document.getElementById('ag-data').value = '';
    document.getElementById('ag-profissional').value = '';
    document.getElementById('ag-indispo').style.display = 'none';

    // Atualiza dashboard da Fernanda em tempo real: o novo agendamento
    // aparece como PENDENTE até ela confirmar na aba Agenda.
    renderInicio();

    goToAgStep(1);
  });

  // ---------------------------------------------------------------
  // PROCESSO 3 — Wizard de atendimento
  // ---------------------------------------------------------------
  let currentStep    = 1;
  const totalSteps   = 5;
  let selectedClient  = null;
  let selectedService = null;

  function renderClientList(filter=''){
    const list = document.getElementById('client-list');
    list.innerHTML = '';
    const f = filter.trim().toLowerCase();
    const filtrados = clientes.filter(c => !f ||
      c.nome.toLowerCase().includes(f) ||
      c.telefone.includes(f) ||
      c.cpf.includes(f)
    );
    filtrados.forEach(c => {
      const row = document.createElement('div');
      row.className = 'client-row' + (selectedClient && selectedClient.id === c.id ? ' selected' : '');
      row.innerHTML = `<span>${c.nome}</span><span class="meta">${c.telefone}</span>`;
      row.addEventListener('click', () => { selectedClient = c; renderClientList(document.getElementById('busca-cliente').value); });
      list.appendChild(row);
    });
    if (!list.children.length){
      list.innerHTML = '<div class="empty">Nenhuma cliente encontrada. Use "+ Nova cliente" para cadastrar.</div>';
    }
  }

  document.getElementById('busca-cliente').addEventListener('input', async e => {
    const busca = e.target.value.trim();
    if (busca.length >= 2) {
      const res = await apiFetch('listar_clientes.php?busca=' + encodeURIComponent(busca));
      if (res) clientes = res.map(c => ({ id: c.id_cliente, nome: c.nome_completo, telefone: c.telefone, cpf: c.cpf || '' }));
    }
    renderClientList(busca);
  });

  document.getElementById('btn-salvar-cliente').addEventListener('click', async () => {
    const nome = document.getElementById('nc-nome').value.trim();
    const tel  = document.getElementById('nc-tel').value.trim();
    const cpf  = document.getElementById('nc-cpf') ? document.getElementById('nc-cpf').value.trim() : '';
    if (!nome || !tel){ showToast('Informe nome e telefone para salvar a cliente.'); return; }

    const res = await apiPost('cadastrar_cliente.php', buildForm({ nome, telefone: tel, cpf, email: '', senha: '' }));
    if (!res || res.erro){ showToast(res ? res.erro : 'Erro ao cadastrar cliente.'); return; }

    const novo = { id: res.id_cliente, nome: res.nome, telefone: res.telefone, cpf: res.cpf || '' };
    clientes.unshift(novo);
    selectedClient = novo;
    document.getElementById('busca-cliente').value = '';
    renderClientList();
    populateAgendaSelects();
    showToast('Cliente cadastrada e selecionada.');
  });

  function renderServiceGrid(){
    const grid = document.getElementById('service-grid');
    grid.innerHTML = '';
    servicos.forEach(s => {
      const card = document.createElement('div');
      card.className = 'service-card' + (selectedService && selectedService.id === s.id ? ' selected' : '');
      card.innerHTML = `
        <div class="name"><span class="swatch ${catSwatch[s.categoria] || ''}"></span>${s.nome}</div>
        <div class="cat">${s.categoria}</div>
        <div class="price">R$ ${s.valor.toFixed(2).replace('.', ',')}</div>`;
      card.addEventListener('click', () => { selectedService = s; renderServiceGrid(); updatePagamentoResumo(); });
      grid.appendChild(card);
    });
  }

  function updatePagamentoResumo(){
    const valor   = selectedService ? selectedService.valor : 0;
    const desconto = parseFloat(document.getElementById('desconto').value || 0);
    const final   = Math.max(valor - desconto, 0);
    document.getElementById('resumo-valor-servico').textContent = formatMoney(valor);
    document.getElementById('resumo-desconto').textContent      = '- ' + formatMoney(desconto);
    document.getElementById('resumo-valor-final').textContent   = formatMoney(final);
  }
  document.getElementById('desconto').addEventListener('input', updatePagamentoResumo);

  function updateConfirmacao(){
    const dataEl = document.getElementById('atd-data');
    document.getElementById('conf-data').textContent      = dataEl && dataEl.value ? formatDate(dataEl.value) : '—';
    document.getElementById('conf-cliente').textContent    = selectedClient  ? selectedClient.nome : '—';
    document.getElementById('conf-servico').textContent    = selectedService ? `${selectedService.nome} (${selectedService.categoria})` : '—';
    const profSel  = document.getElementById('profissional');
    document.getElementById('conf-profissional').textContent = profSel.options[profSel.selectedIndex]?.text || '—';
    const formaSel = document.getElementById('forma-pagamento');
    document.getElementById('conf-pagamento').textContent  = formaSel.options[formaSel.selectedIndex].text;
    document.getElementById('conf-obs').textContent        = document.getElementById('obs-atendimento').value.trim() || 'Nenhuma';
    const valor   = selectedService ? selectedService.valor : 0;
    const desconto = parseFloat(document.getElementById('desconto').value || 0);
    document.getElementById('conf-valor').textContent = formatMoney(Math.max(valor - desconto, 0));
  }

  function goToStep(step){
    currentStep = step;
    document.querySelectorAll('#screen-atendimento .step-panel').forEach(p => p.classList.toggle('active', Number(p.dataset.step) === step));
    document.querySelectorAll('#step-pills .step-pill').forEach(p => {
      const n = Number(p.dataset.step);
      p.classList.toggle('current', n === step);
      p.classList.toggle('done', n < step);
    });
    document.getElementById('btn-voltar').disabled = step === 1;
    document.getElementById('btn-avancar').textContent = step === totalSteps ? 'Confirmar atendimento' : 'Avançar';
    if (step === 5) updateConfirmacao();
  }

  document.getElementById('btn-voltar').addEventListener('click', () => { if (currentStep > 1) goToStep(currentStep - 1); });

  document.getElementById('btn-avancar').addEventListener('click', async () => {
    if (currentStep === 1 && !selectedClient){ showToast('Selecione ou cadastre uma cliente para continuar.'); return; }
    if (currentStep === 2 && !selectedService){ showToast('Selecione o serviço realizado.'); return; }

    if (currentStep < totalSteps){ goToStep(currentStep + 1); return; }

    // Confirmar atendimento → salvar no banco
    const valor        = selectedService.valor;
    const desconto     = parseFloat(document.getElementById('desconto').value || 0);
    const final        = Math.max(valor - desconto, 0);
    const formaSel     = document.getElementById('forma-pagamento');
    const profSel      = document.getElementById('profissional');
    const forma_pagamento = formaSel.value;
    const id_profissional = profSel.value;

    const res = await apiPost('salvar_atendimento.php', buildForm({
      id_cliente:      selectedClient.id,
      id_servico:      selectedService.id,
      id_profissional: id_profissional,
      valor_original:  valor,
      desconto:        desconto,
      valor_final:     final,
      forma_pagamento: forma_pagamento,
      observacoes:     document.getElementById('obs-atendimento').value.trim(),
      data_atendimento: document.getElementById('atd-data').value
    }));

    if (!res || res.erro){ showToast(res ? res.erro : 'Erro ao registrar atendimento.'); return; }

    lancamentos.unshift({
      desc: `${selectedService.nome} - ${selectedClient.nome}`,
      cat:  selectedService.categoria,
      pagamento: formaSel.options[formaSel.selectedIndex].text,
      tipo: 'RECEITA',
      valor: final,
      profissional: profSel.options[profSel.selectedIndex]?.text || ''
    });
    atendimentos.unshift({ profissional: profSel.options[profSel.selectedIndex]?.text || '', valor: final });

    showToast('Atendimento registrado. Financeiro atualizado.');

    // reset wizard
    selectedClient = null; selectedService = null;
    document.getElementById('busca-cliente').value  = '';
    document.getElementById('desconto').value       = 0;
    document.getElementById('obs-atendimento').value = '';
    document.getElementById('atd-data').value       = new Date().toISOString().slice(0,10);
    renderClientList(); renderServiceGrid(); updatePagamentoResumo();
    goToStep(1);
  });

  document.getElementById('btn-cancelar').addEventListener('click', () => {
    selectedClient = null; selectedService = null;
    document.getElementById('busca-cliente').value  = '';
    document.getElementById('desconto').value       = 0;
    document.getElementById('obs-atendimento').value = '';
    document.getElementById('atd-data').value       = new Date().toISOString().slice(0,10);
    renderClientList(); renderServiceGrid(); updatePagamentoResumo();
    goToStep(1);
    showToast('Registro cancelado.');
  });

  // ---------------------------------------------------------------
  // PROCESSO 4 — Financeiro (versão aprimorada com filtros e análises)
  // ---------------------------------------------------------------
  function formatMoney(v){
    return 'R$ ' + v.toLocaleString('pt-BR', { minimumFractionDigits:2, maximumFractionDigits:2 });
  }

  // Inicializa o filtro de período com o mês atual
  (function inicializarFiltros(){
    const hoje = new Date();
    const mesAtual = hoje.toISOString().slice(0,7); // 2026-06
    const diaAtual = hoje.toISOString().slice(0,10); // 2026-06-16
    const elMes = document.getElementById('fin-mes');
    const elDia = document.getElementById('fin-dia');
    const elData = document.getElementById('man-data');
    const elAtdData = document.getElementById('atd-data');
    if (elMes) elMes.value = mesAtual;
    if (elDia) elDia.value = diaAtual;
    if (elData) elData.value = diaAtual;
    if (elAtdData) elAtdData.value = diaAtual;
  })();

  // Troca entre modo mês / dia / todos
  document.getElementById('fin-modo-periodo').addEventListener('change', function(){
    const modo = this.value;
    document.getElementById('fin-grupo-mes').style.display = (modo === 'mes') ? '' : 'none';
    document.getElementById('fin-grupo-dia').style.display = (modo === 'dia') ? '' : 'none';
  });

  document.getElementById('fin-btn-filtrar').addEventListener('click', () => renderFinanceiro());

  // Salvar lançamento manual
  document.getElementById('btn-add-lancamento').addEventListener('click', async () => {
    const dataLanc = document.getElementById('man-data').value;
    const desc     = document.getElementById('man-desc').value.trim();
    const cat      = document.getElementById('man-cat').value;
    const tipo     = document.getElementById('man-tipo').value;
    const valor    = parseFloat(document.getElementById('man-valor').value || 0);
    const forma    = document.getElementById('man-pagamento').value;

    if (!desc || !valor){ showToast('Informe descrição e valor do lançamento.'); return; }

    const payload = { descricao: desc, categoria: cat, tipo, valor, forma_pagamento: forma };
    if (dataLanc) payload.data_lancamento = dataLanc;

    const res = await apiPost('salvar_lancamento.php', buildForm(payload));

    if (!res || res.erro){ showToast(res ? res.erro : 'Erro ao salvar lançamento.'); return; }

    document.getElementById('man-desc').value  = '';
    document.getElementById('man-valor').value = '';
    await renderFinanceiro();
    showToast('Lançamento adicionado.');
  });

  // Monta query string de filtro baseada nos controles do formulário
  function buildFinQuery(){
    const modo = document.getElementById('fin-modo-periodo').value;
    if (modo === 'mes') {
      const mes = document.getElementById('fin-mes').value;
      return mes ? `?mes=${mes}` : '';
    }
    if (modo === 'dia') {
      const dia = document.getElementById('fin-dia').value;
      return dia ? `?dia=${dia}` : '';
    }
    return ''; // todos
  }

  // Helpers de label de forma de pagamento
  const labelPagamento = {
    DINHEIRO: 'Dinheiro', PIX: 'Pix',
    CARTAO_CREDITO: 'Cartão de crédito', CARTAO_DEBITO: 'Cartão de débito'
  };
  const classePagamento = {
    DINHEIRO: 'pag-dinheiro', PIX: 'pag-pix',
    CARTAO_CREDITO: 'pag-cartao-credito', CARTAO_DEBITO: 'pag-cartao-debito'
  };

  async function renderFinanceiro(){
    const query = buildFinQuery();
    const fin = await apiFetch('listar_financeiro.php' + query);
    if (!fin) return;

    const lans        = fin.lancamentos || [];
    const receitas    = lans.filter(l => l.tipo === 'RECEITA');
    const despesas    = lans.filter(l => l.tipo === 'DESPESA');
    const faturamento = receitas.reduce((s,l) => s + parseFloat(l.valor), 0);
    const totalDesp   = despesas.reduce((s,l) => s + parseFloat(l.valor), 0);
    const ticketCount = receitas.length;
    const ticket      = ticketCount ? faturamento / ticketCount : 0;

    // Atualiza o array global (para o início)
    lancamentos = lans.map(l => ({
      desc: l.descricao, cat: l.categoria, pagamento: l.forma_pagamento,
      tipo: l.tipo, valor: parseFloat(l.valor), profissional: l.profissional, data: l.data
    }));

    // KPIs
    document.getElementById('kpi-faturamento').textContent  = formatMoney(faturamento);
    document.getElementById('kpi-atendimentos').textContent = ticketCount;
    document.getElementById('kpi-ticket').textContent       = formatMoney(ticket);
    document.getElementById('kpi-despesas').textContent     = formatMoney(totalDesp);

    // Tabela de lançamentos com coluna de data
    const body = document.getElementById('ledger-body');
    body.innerHTML = '';
    if (!lans.length) {
      body.innerHTML = '<tr><td colspan="6" class="empty" style="text-align:center;padding:20px;color:var(--ink-soft);">Nenhum lançamento no período.</td></tr>';
    } else {
      lans.forEach(l => {
        const tr = document.createElement('tr');
        const sinal = l.tipo === 'RECEITA' ? '' : '- ';
        const dataFmt = l.data ? formatDate(l.data) : '—';
        tr.innerHTML = `
          <td>${dataFmt}</td>
          <td>${l.descricao}</td>
          <td><span class="tag ${catClass[l.categoria] || ''}">${l.categoria}</span></td>
          <td>${labelPagamento[l.forma_pagamento] || l.forma_pagamento}</td>
          <td><span class="tag ${l.tipo === 'RECEITA' ? 'receita' : 'despesa'}">${l.tipo === 'RECEITA' ? 'Receita' : 'Despesa'}</span></td>
          <td class="num">${sinal}${formatMoney(parseFloat(l.valor))}</td>`;
        body.appendChild(tr);
      });
    }

    // Gráfico básico de categoria (visível para todos)
    const porCategoria = {};
    receitas.forEach(l => { porCategoria[l.categoria] = (porCategoria[l.categoria] || 0) + parseFloat(l.valor); });
    renderBars('bars-categoria', porCategoria, faturamento);

    // Análises aprimoradas — só para perfil PROFISSIONAL
    const isProfissional = window._perfilAtual && window._perfilAtual !== 'CLIENTE';
    const divAnalises  = document.getElementById('fin-analises-profissional');
    const divBasicas   = document.getElementById('fin-analises-basicas');
    const cardEvolucao = document.getElementById('fin-card-evolucao');
    const cardServicos = document.getElementById('fin-card-servicos');

    if (isProfissional) {
      divAnalises.style.display = '';
      divBasicas.style.display  = 'none';

      // 1) Desempenho por profissional
      const porProf   = fin.por_profissional || {};
      const totalProf = Object.values(porProf).reduce((s,v) => s+v, 0);
      renderBarsPct('bars-profissional', porProf, totalProf, true);

      // 2) Indicadores de pagamento
      const porPag   = fin.por_pagamento || {};
      const totalPag = Object.values(porPag).reduce((s,v) => s+v, 0);
      renderBarsPagamento('bars-pagamento', porPag, totalPag);

      // 3) Serviços mais lucrativos
      const servicos2 = fin.por_servico || [];
      const totalSrv  = servicos2.reduce((s,sv) => s + sv.total, 0);
      renderBarsServicos('bars-servicos', servicos2, totalSrv);

      // 4) Evolução do faturamento — exceção: oculto especificamente na conta da Fernanda
      if (isFernanda()) {
        if (cardEvolucao) cardEvolucao.style.display = 'none';
        if (cardServicos) cardServicos.style.gridColumn = '1 / -1'; // ocupa a linha inteira sem deixar vão
      } else {
        const evolucao = fin.evolucao || {};
        const modo     = document.getElementById('fin-modo-periodo').value;
        renderEvolucao('chart-evolucao', evolucao, modo);
        if (cardEvolucao) cardEvolucao.style.display = '';
        if (cardServicos) cardServicos.style.gridColumn = '';
      }

    } else {
      divAnalises.style.display = 'none';
      divBasicas.style.display  = '';
    }
  }

  // Barras simples (legado / categoria)
  function renderBars(containerId, data, total){
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    const entries = Object.entries(data).sort((a,b) => b[1]-a[1]);
    if (!entries.length){ el.innerHTML = '<div class="empty" style="font-size:13px;color:var(--ink-soft);padding:8px 0;">Sem dados no período.</div>'; return; }
    entries.forEach(([name, val]) => {
      const pct = total ? (val/total*100) : 0;
      const row = document.createElement('div');
      row.className = 'bar-row';
      row.innerHTML = `
        <div class="name">${name}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct.toFixed(0)}%"></div></div>
        <div class="val">${formatMoney(val)}</div>`;
      el.appendChild(row);
    });
  }

  // Barras com percentual — profissionais
  function renderBarsPct(containerId, data, total, colorida){
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    const entries = Object.entries(data).sort((a,b) => b[1]-a[1]);
    if (!entries.length){ el.innerHTML = '<div class="evolucao-empty">Sem dados no período.</div>'; return; }
    entries.forEach(([name, val], idx) => {
      const pct    = total ? (val/total*100) : 0;
      const classe = colorida ? `prof-${idx % 4}` : '';
      const row    = document.createElement('div');
      row.className = 'bar-row-pct';
      row.innerHTML = `
        <div class="name" title="${name}">${name}</div>
        <div class="bar-track"><div class="bar-fill ${classe}" style="width:${pct.toFixed(0)}%"></div></div>
        <div class="pct">${pct.toFixed(0)}%</div>
        <div class="val">${formatMoney(val)}</div>`;
      el.appendChild(row);
    });
  }

  // Barras de forma de pagamento
  function renderBarsPagamento(containerId, data, total){
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    const entries = Object.entries(data).sort((a,b) => b[1]-a[1]);
    if (!entries.length){ el.innerHTML = '<div class="evolucao-empty">Sem dados no período.</div>'; return; }
    entries.forEach(([fp, val]) => {
      const pct    = total ? (val/total*100) : 0;
      const classe = classePagamento[fp] || '';
      const label  = labelPagamento[fp] || fp;
      const row    = document.createElement('div');
      row.className = 'bar-row-pct';
      row.innerHTML = `
        <div class="name" title="${label}">${label}</div>
        <div class="bar-track"><div class="bar-fill ${classe}" style="width:${pct.toFixed(0)}%"></div></div>
        <div class="pct">${pct.toFixed(0)}%</div>
        <div class="val">${formatMoney(val)}</div>`;
      el.appendChild(row);
    });
  }

  // Barras de serviços
  function renderBarsServicos(containerId, lista, total){
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';
    if (!lista.length){ el.innerHTML = '<div class="evolucao-empty">Sem dados no período.</div>'; return; }
    lista.forEach((sv, idx) => {
      const pct    = total ? (sv.total/total*100) : 0;
      const classe = `prof-${idx % 4}`;
      const row    = document.createElement('div');
      row.className = 'bar-row-pct';
      row.innerHTML = `
        <div class="name" title="${sv.nome}">${sv.nome}</div>
        <div class="bar-track"><div class="bar-fill ${classe}" style="width:${pct.toFixed(0)}%"></div></div>
        <div class="pct">${pct.toFixed(0)}%</div>
        <div class="val">${formatMoney(sv.total)}</div>`;
      el.appendChild(row);
    });
  }

  // Gráfico de evolução (barras verticais)
  function renderEvolucao(containerId, data, modo){
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = '';

    const hint = document.getElementById('fin-evolucao-hint');
    const entries = Object.entries(data).sort((a,b) => a[0].localeCompare(b[0]));
    if (!entries.length){ el.innerHTML = '<div class="evolucao-empty">Sem dados no período.</div>'; return; }

    if (hint) hint.textContent = modo === 'dia' ? 'Receita por hora do dia' : 'Receita acumulada por mês';

    const maxVal = Math.max(...entries.map(([,v]) => v));
    const chartH = 100; // px disponível para as barras

    entries.forEach(([chave, val]) => {
      const h   = maxVal ? Math.max(4, (val / maxVal) * chartH) : 4;
      const col = document.createElement('div');
      col.className = 'evolucao-col';

      // label formatado
      let label = chave;
      if (chave.length === 7) { // mês: 2026-06
        const [y,m] = chave.split('-');
        const meses = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
        label = meses[parseInt(m)-1] + ' ' + y.slice(2);
      } else if (chave.length === 10) { // dia: 2026-06-16
        const [y,m,d] = chave.split('-');
        label = `${d}/${m}`;
      }

      col.innerHTML = `
        <div class="evolucao-bar" style="height:${h}px;" title="${formatMoney(val)}"></div>
        <div class="evolucao-label">${label}</div>`;
      el.appendChild(col);
    });
  }

  // ---------------------------------------------------------------
  // Toast
  // ---------------------------------------------------------------
  let toastTimer;
  function showToast(msg){
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  // ---------------------------------------------------------------
  // LOGIN — abas login/cadastro na tela inicial
  // ---------------------------------------------------------------
  function showLoginTab(tab) {
    const isLogin = tab === 'login';
    document.getElementById('painel-login').style.display            = isLogin ? 'flex' : 'none';
    document.getElementById('painel-cadastro-cliente').style.display = isLogin ? 'none' : 'block';
    document.getElementById('tab-login').style.background            = isLogin ? '#7D2E46' : '#f5f0f4';
    document.getElementById('tab-login').style.color                 = isLogin ? '#fff' : '#555';
    document.getElementById('tab-cadastro-cliente').style.background = isLogin ? '#f5f0f4' : '#7D2E46';
    document.getElementById('tab-cadastro-cliente').style.color      = isLogin ? '#555' : '#fff';
  }

  // Vincula as abas via addEventListener (mais confiável que onclick inline)
  document.getElementById('tab-login').addEventListener('click', () => showLoginTab('login'));
  document.getElementById('tab-cadastro-cliente').addEventListener('click', () => showLoginTab('cadastro-cliente'));

  // Botão "Sair" no chip do usuário — funciona para qualquer perfil (cliente, profissional ou admin)
  function adicionarBotaoSair() {
    const chip = document.getElementById('user-chip');
    if (chip && !document.getElementById('btn-sair')) {
      const sair = document.createElement('button');
      sair.id = 'btn-sair';
      sair.textContent = 'Sair';
      sair.style.cssText = 'margin-left:8px; padding:4px 10px; border:1px solid #ccc; border-radius:6px; cursor:pointer; background:transparent; font-size:12px;';
      sair.onclick = () => { pararPollingInicio(); sessionStorage.removeItem('usuario'); location.reload(); };
      chip.appendChild(sair);
    }
  }

  function entrarNoSistema(usuario) {
    sessionStorage.setItem('usuario', JSON.stringify(usuario));
    usuarioLogadoNome = usuario.nome || '';

    // Atualiza o chip de usuário no header
    const initials = usuario.nome.split(' ').slice(0,2).map(n => n[0]).join('').toUpperCase();
    document.getElementById('user-avatar').textContent = initials;
    const perfilLabel = usuario.perfil === 'CLIENTE' ? 'Cliente' : usuario.perfil.charAt(0) + usuario.perfil.slice(1).toLowerCase();
    document.getElementById('user-info').innerHTML = usuario.nome + '<br>' + perfilLabel;
    document.getElementById('user-chip').style.display = '';
    adicionarBotaoSair();

    // Esconde login
    const loginScreen = document.getElementById('login-screen');
    if (loginScreen) loginScreen.style.display = 'none';

    if (usuario.perfil === 'CLIENTE') {
      // Carrega serviços e profissionais para o agendamento do cliente
      carregarDadosIniciais();

      // Cliente vê apenas a aba Agendamento
      document.querySelectorAll('.tab-btn').forEach(b => {
        b.style.display = b.dataset.screen === 'agenda' ? '' : 'none';
      });
      const mainNav = document.getElementById('main-nav');
      if (mainNav) mainNav.style.display = '';

      // Esconde a tela de login, mostra agendamento como tela inicial do cliente
      document.querySelectorAll('.screen').forEach(s => { s.style.display = 'none'; s.classList.remove('active'); });
      const sa = document.getElementById('screen-agenda');
      if (sa) { sa.style.display = 'block'; sa.classList.add('active'); }

      setTimeout(() => {
        const campoCliente = document.querySelector('#screen-agenda [for="ag-cliente"]');
        if (campoCliente) campoCliente.closest('.field').style.display = 'none';
        const intervalo = setInterval(() => {
          const sel = document.getElementById('ag-cliente');
          if (!sel) return;
          const opt = Array.from(sel.options).find(o => String(o.value) === String(usuario.id));
          if (opt) { sel.value = opt.value; clearInterval(intervalo); }
        }, 300);

        const pills = document.querySelectorAll('#ag-step-pills .step-pill');
        pills.forEach(p => { if (Number(p.dataset.step) === 2) p.style.display = 'none'; });

        // Ajusta botões de confirmação do cadastro: "Agendar serviço" vai para agenda
        const btnAgendar = document.getElementById('cad-btn-agendar');
        const btnInicio  = document.getElementById('cad-btn-inicio');
        if (btnAgendar) { btnAgendar.textContent = 'Fazer agendamento'; }
        if (btnInicio)  { btnInicio.textContent = 'Concluir'; btnInicio.removeAttribute('data-go'); btnInicio.onclick = () => showToast('Cadastro salvo!'); }
      }, 200);

      // Marca que o usuário logado é cliente (para pular step Canal no avancar)
      window._perfilAtual = 'CLIENTE';
      window._clienteLogadoId = usuario.id;
      window._clienteLogadoNome = usuario.nome;

    } else {
      // Profissional/Admin: interface completa
      window._perfilAtual = usuario.perfil; // 'PROFISSIONAL' ou 'ADMIN'
      document.querySelectorAll('.tab-btn').forEach(b => b.style.display = '');
      const mainNav = document.getElementById('main-nav');
      if (mainNav) mainNav.style.display = '';
      carregarDadosIniciais().then(() => {
        goToScreen('inicio');
        renderFinanceiro();
        iniciarPollingInicio(); // atualiza dashboard em tempo real
      });
    }
  }

  // LOGIN COM PHP + MYSQL
  document.getElementById('formLogin').addEventListener('submit', async function(e){
    e.preventDefault();
    const email = this.querySelector('[name="email"]').value.trim();
    const senha = this.querySelector('[name="senha"]').value.trim();
    const fd = new FormData(); fd.append('email', email); fd.append('senha', senha);

    // Tenta primeiro como usuário interno (profissional/admin)
    let res = await apiPost('login.php', fd);
    if (res && res.status === 'success') {
      entrarNoSistema({ id: res.id, nome: res.nome, perfil: res.perfil });
      return;
    }

    // Tenta como cliente
    const fd2 = new FormData(); fd2.append('email', email); fd2.append('senha', senha);
    res = await apiPost('login_cliente.php', fd2);
    if (res && res.status === 'success') {
      entrarNoSistema({ id: res.id, nome: res.nome, perfil: 'CLIENTE' });
      return;
    }

    alert((res && res.erro) ? res.erro : 'Credenciais inválidas. Verifique e-mail e senha.');
  });

  // CADASTRO DE NOVA CONTA (cliente de fora)
  document.getElementById('btn-registrar-cliente').addEventListener('click', async function(){
    const nome  = document.getElementById('reg-nome').value.trim();
    const tel   = document.getElementById('reg-tel').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const senha = document.getElementById('reg-senha').value.trim();
    const nasc  = document.getElementById('reg-nasc').value;
    const obs   = document.getElementById('reg-obs').value.trim();

    if (!nome || !tel || !email || !senha) { showToast('Preencha nome, telefone, e-mail e senha.'); return; }
    if (senha.length < 6) { showToast('A senha deve ter mínimo 6 caracteres.'); return; }

    const res = await apiPost('cadastrar_cliente.php', buildForm({
      nome, telefone: tel, email, senha, cpf: '', data_nascimento: nasc || null, observacoes: obs || null
    }));

    if (!res || res.erro) { showToast(res ? res.erro : 'Erro ao criar conta.'); return; }

    showToast('Conta criada! Entrando...');
    // Faz login automático após cadastro
    entrarNoSistema({ id: res.id_cliente, nome, perfil: 'CLIENTE' });
  });

  // ---------------------------------------------------------------
  // Init
  // ---------------------------------------------------------------
  goToCadStep(1);
  goToAgStep(1);
  goToStep(1);

  // Aguarda o login para carregar os dados do banco
  renderClientList();
  renderServiceGrid();
  updatePagamentoResumo();
