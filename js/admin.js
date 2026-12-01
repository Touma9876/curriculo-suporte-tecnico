/* ============================================================
   PAINEL DO ALUNO - EDIÇÃO COMPLETA DA PÁGINA (SENHA: 1234)
   - Modo de edição direto na página (contenteditable)
   - Portfólio: adicionar e remover projetos, competências, marcos, prompts
   - Foto de perfil inline
   - Tema claro / escuro
   - Dados salvos em localStorage
============================================================ */

class StudentAdminManager {
  constructor() {
    this.PASSWORD = '1234';
    this.isAuthenticated = sessionStorage.getItem('student_admin_auth') === 'true';

    this.defaultData = {
      name: 'Alexandre Silva',
      role: '> Infraestrutura, Redes & Atendimento Ágil',
      bio: 'Formando em Suporte Técnico em Informática com ênfase em redes, manutenção e atendimento ao usuário.',
      heroDesc: 'Profissional capacitado para diagnosticar e solucionar incidentes de hardware, redes de computadores (TCP/IP), sistemas operacionais Windows e Linux, além de suporte ao usuário alinhado aos princípios da ITIL v4 e segurança da informação.',
      email: 'contato.alexandre@email.com',
      phone: '(11) 98765-4321',
      location: 'São Paulo, SP - Brasil',
      linkedin: 'linkedin.com/in/alexandre-suporte',
      github: 'github.com/alexandre-suporte',
      printRole: 'Operador de Suporte Técnico & Help Desk N1/N2'
    };

    // Portfolio data stored separately
    this.defaultProjects = [
      {
        id: 'proj-glpi',
        category: 'Help Desk & Gestão de Ativos',
        status: 'Entregue',
        title: 'Implantação de Central GLPI & Inventário OCS',
        description: 'Configuração de uma infraestrutura completa de Help Desk para atendimento de 45 estações de trabalho. O projeto envolveu servidor Debian Linux, banco de dados MariaDB, estruturação de fluxos de chamados com conformidade ITIL e coleta automática de hardware via agente OCS Inventory.',
        impact: 'Redução de 68% no tempo médio de primeiro atendimento (TMA) e 100% dos ativos mapeados em tempo real.',
        tools: 'GLPI 10, OCS Inventory, Debian 12, MariaDB, Apache',
        evidence: 'glpi'
      },
      {
        id: 'proj-rede',
        category: 'Infraestrutura & Redes',
        status: 'Homologado',
        title: 'Rede Corporativa Segura & File Server Samba',
        description: 'Planejamento e implementação de uma infraestrutura física e lógica para um escritório contábil. Segmentação de rede em VLANs no firewall pfSense (Diretoria, Operacional e Visitantes), cabeamento Cat6 certificado e servidor Samba com permissões NTFS granulares e espelhamento RAID 1.',
        impact: 'Isolamento total contra acessos indevidos na rede de visitantes e redundância garantida contra queima de disco rígido.',
        tools: 'pfSense, Samba 4, VLANs 802.1Q, RAID 1, Cabo Cat6',
        evidence: 'rede'
      },
      {
        id: 'proj-ps',
        category: 'Automação & Suporte',
        status: 'Em Produção',
        title: 'Script de Manutenção Preventiva PowerShell',
        description: 'Criação de script automatizado em PowerShell para rotinas semanais de suporte: limpeza de arquivos temporários (%temp%), verificação de integridade de arquivos de sistema (SFC /scannow), backup automático de perfis e geração de relatório de saúde de disco (SMART).',
        impact: 'Economia de 25 minutos de atendimento manual por computador agendado.',
        tools: 'PowerShell, Task Scheduler, SMART Diagnostics, Windows Server',
        evidence: 'script'
      }
    ];

    this.defaultTimeline = [
      { id: 'tl-1', num: '01', tag: 'Módulo 1 • Arquitetura e Manutenção de Hardware', period: 'Concluído', title: 'Diagnóstico de Bancada e Montagem de Computadores', text: 'Montagem física de computadores, testes de fontes de alimentação ATX com multímetro digital, aplicação de pasta térmica com condutividade de alto rendimento, diagnóstico de códigos POST e manuseio seguro antiestático (ESD).', tags: 'Multímetro, Memória DDR4/DDR5, Pasta Térmica, BIOS/UEFI, ESD Protection' },
      { id: 'tl-2', num: '02', tag: 'Módulo 2 • Sistemas Operacionais e Linha de Comando', period: 'Concluído', title: 'Administração de Ambientes Windows 10/11 & Linux Debian', text: 'Gerenciamento de processos, serviços e permissões de usuários. Instalação e configuração de distribuições Debian e Ubuntu Server via CLI, automação básica com scripts Bash e PowerShell, além de recuperação de inicialização.', tags: 'Windows 11 Pro, Debian Linux, Bash Script, PowerShell, Systemd & Cron' },
      { id: 'tl-3', num: '03', tag: 'Módulo 3 • Redes de Computadores e Conectividade', period: 'Concluído', title: 'Cabeamento Estruturado, Roteamento e Serviços de Rede', text: 'Crimpagem e certificação de cabos de rede Cat6 (padrões TIA/EIA 568A e 568B). Endereçamento IPv4 com cálculo de máscaras e sub-redes (CIDR), configuração de switches gerenciáveis L2, roteadores Wi-Fi corporativos, DHCP e DNS.', tags: 'TCP/IP, Subnetting CIDR, Switches VLANs, Cat6 UTP, DNS & DHCP' },
      { id: 'tl-4', num: '04', tag: 'Módulo 4 • Cibersegurança e Políticas de Acesso', period: 'Concluído', title: 'Prevenção de Incidentes, Backup 3-2-1 e Conformidade LGPD', text: 'Implementação de políticas de senha forte e autenticação em dois fatores (2FA). Configuração de regras de firewall de borda (pfSense), isolamento de ameaças como Ransomware e Phishing, e rotinas de backup seguro.', tags: 'Firewall pfSense, Backup 3-2-1, Antimalware EDR, 2FA / MFA, LGPD' },
      { id: 'tl-5', num: '05', tag: 'Módulo 5 • Atendimento ao Usuário, ITIL e Help Desk', period: 'Concluído', title: 'Gestão de Incidentes com SLA, GLPI e Suporte Remoto Humanizado', text: 'Práticas de atendimento Nível 1 e N2 alinhadas à biblioteca ITIL v4. Gestão do ciclo de vida de tickets, cumprimento rigoroso de SLA, acesso remoto seguro (AnyDesk, RDP), documentação de Base de Conhecimento e empatia com o cliente.', tags: 'GLPI 10, ITIL v4, SLA Management, AnyDesk / RDP, Base de Conhecimento' }
    ];

    this.defaultSkills = [
      { id: 'sk-1', category: 'hardware', icon: '⚡', level: 'Avançado', title: 'Diagnóstico e Manutenção de Hardware', text: 'Montagem, substituição de peças, aferição de tensões com multímetro, identificação de bipes de POST e manutenção preventiva de coolers e pastas térmicas.', pct: 95, evidence: 'hardware' },
      { id: 'sk-2', category: 'redes', icon: '🌐', level: 'Sólido', title: 'Redes TCP/IP & Cabeamento Cat6', text: 'Cálculo de sub-redes IPv4 (CIDR), resolução de problemas com ping/tracert/nslookup, crimpagem 568A/B e configuração de roteadores e switches.', pct: 90, evidence: 'rede' },
      { id: 'sk-3', category: 'sistemas', icon: '🐧', level: 'Avançado', title: 'Linux Debian/Ubuntu & Terminal Bash', text: 'Instalação de pacotes, manipulação de arquivos, gerenciamento de permissões (chmod/chown), monitoramento de serviços (systemctl) e automação por scripts.', pct: 88, evidence: 'glpi' },
      { id: 'sk-4', category: 'sistemas', icon: '🪟', level: 'Avançado', title: 'Ambiente Windows 10/11 & Active Directory', text: 'Ingresso de máquinas em domínio, gerenciamento de usuários no AD, configuração de GPO básica, mapeamento de discos de rede e scripts PowerShell.', pct: 92, evidence: 'rede' },
      { id: 'sk-5', category: 'suporte', icon: '🎧', level: 'Especialista', title: 'Gestão de Chamados & ITIL v4 (GLPI / Jira)', text: 'Triagem assertiva, priorização por impacto e urgência, cumprimento estrito de SLA, criação de manuais para Base de Conhecimento e suporte remoto.', pct: 96, evidence: 'glpi' },
      { id: 'sk-6', category: 'seguranca', icon: '🛡️', level: 'Sólido', title: 'Segurança da Informação & Prevenção', text: 'Isolamento de malwares, configuração de regras de Firewall no host e borda, conscientização anti-phishing e aplicação de rotinas de Backup 3-2-1.', pct: 85, evidence: 'rede' }
    ];

    this.defaultPrompts = [
      { id: 'pr-1', tagStyle: '', tag: 'Prompt 01 • Arquitetura', title: 'Concepção da Estrutura Cinematográfica e Identidade Visual', quote: '"Atue como um arquiteto web e diretor criativo de tecnologia. Crie uma proposta completa para um currículo digital cinematográfico de um Operador de Suporte Técnico..."', decision: 'Definição da modularização em HTML5/CSS3/ES6 nativos com síntese de áudio procedural via Web Audio API, assegurando portabilidade total.' },
      { id: 'pr-2', tagStyle: '', tag: 'Prompt 02 • Gamificação', title: 'Engenharia do Minigame "Help Desk Rush" com Lógica Real de TI', quote: '"Desenvolva a lógica completa de um jogo interativo em JavaScript chamado \'Help Desk Rush\'..."', decision: 'Testado o fluxo do jogo e constatada a necessidade de ajustes na experiência sonora e responsividade mobile.' },
      { id: 'pr-3', tagStyle: 'background:rgba(245,158,11,0.2); color:#fbbf24; border-color:#f59e0b;', tag: 'Prompt 03 • CORREÇÃO', title: 'Feedback Sonoro em Tempo Real e Balanceamento do Jogo', quote: '"O minigame funciona bem, mas está muito silencioso e a dificuldade no celular ficou desbalanceada..."', decision: 'Implementado o sintetizador de áudio SoundEngine com osciladores de áudio matemáticos.' },
      { id: 'pr-4', tagStyle: 'background:rgba(245,158,11,0.2); color:#fbbf24; border-color:#f59e0b;', tag: 'Prompt 04 • CORREÇÃO', title: 'Player Customizado, Legendas WebVTT e Transcrição Interativa', quote: '"Para atender às diretrizes do edital, o vídeo de pitch precisa ser o próprio aluno (não avatar) e ter legendas e transcrição acessível..."', decision: 'Integração de sincronização bidirecional entre o currentTime do player e as tags da transcrição.' },
      { id: 'pr-5', tagStyle: 'background:rgba(16,185,129,0.2); color:#34d399; border-color:#10b981;', tag: 'Prompt 05 • EXPANSÃO', title: 'Três Ferramentas Adicionais e Folha de Estilos de Impressão A4', quote: '"Gostaria de superar o requisito de 2 funcionalidades adicionais e incluir três: Terminal CLI, Laboratório Virtual e Calculadora de Sub-redes..."', decision: 'Implementação dos três módulos interativos e regras rigorosas de @media print para exportação limpa em PDF.' }
    ];
  }

  /* ============================================================
     INICIALIZAÇÃO
  ============================================================ */
  init() {
    this.initTheme();
    this.bindThemeBtn();
    this.bindAuthFlow();
    this.loadSavedData();
    this.renderAllSections();
    this.updateAdminStatusUI();
    this.injectHintBar();

    if (this.isAuthenticated) {
      this.enableEditMode();
    }
  }

  /* ============================================================
     TEMA CLARO / ESCURO
  ============================================================ */
  initTheme() {
    const saved = localStorage.getItem('site_theme') || 'dark';
    this._applyTheme(saved);
  }

  _applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icon = document.getElementById('theme-icon');
    const txt = document.getElementById('theme-status-text');
    if (icon) icon.textContent = theme === 'dark' ? '🌙' : '☀️';
    if (txt) txt.textContent = theme === 'dark' ? 'Escuro' : 'Claro';
    localStorage.setItem('site_theme', theme);
  }

  bindThemeBtn() {
    const btn = document.getElementById('toggle-theme-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      this._applyTheme(current === 'dark' ? 'light' : 'dark');
      if (typeof sounds !== 'undefined') sounds.playBeep(900, 0.05, 'sine');
    });
  }

  /* ============================================================
     FLUXO DE AUTENTICAÇÃO
  ============================================================ */
  bindAuthFlow() {
    const openAdminBtn = document.getElementById('open-admin-btn');
    const authModal    = document.getElementById('admin-auth-modal');
    const authClose    = document.getElementById('admin-auth-close-btn');
    const authSubmit   = document.getElementById('admin-auth-submit-btn');
    const authInput    = document.getElementById('admin-auth-pass');
    const authError    = document.getElementById('admin-auth-error');
    const keypadClear  = document.getElementById('keypad-clear-btn');
    const floatLock    = document.getElementById('floating-lock-btn');
    const floatSave    = document.getElementById('floating-save-btn');
    const floatReset   = document.getElementById('floating-reset-btn');

    // Open auth or toggle edit mode
    if (openAdminBtn) {
      openAdminBtn.addEventListener('click', () => {
        if (this.isAuthenticated) {
          this.logout();
        } else {
          if (authModal) {
            authModal.classList.add('active');
            if (authInput) { authInput.value = ''; authInput.focus(); }
            if (authError) authError.style.display = 'none';
            if (typeof sounds !== 'undefined') sounds.playBeep(900, 0.06, 'sine');
          }
        }
      });
    }

    // Close auth modal
    if (authClose) {
      authClose.addEventListener('click', () => authModal && authModal.classList.remove('active'));
    }

    // Keypad digits
    document.querySelectorAll('.keypad-digit-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const digit = btn.getAttribute('data-digit');
        if (digit && authInput && authInput.value.length < 4) {
          authInput.value += digit;
          if (typeof sounds !== 'undefined') sounds.playBeep(800 + parseInt(digit) * 40, 0.04, 'sine');
        }
      });
    });

    // Keypad clear
    if (keypadClear) {
      keypadClear.addEventListener('click', () => {
        if (authInput) authInput.value = '';
        if (typeof sounds !== 'undefined') sounds.playBeep(400, 0.05, 'triangle');
      });
    }

    // Submit password
    const doLogin = () => {
      const entered = authInput ? authInput.value.trim() : '';
      if (entered === this.PASSWORD) {
        this.isAuthenticated = true;
        sessionStorage.setItem('student_admin_auth', 'true');
        authModal && authModal.classList.remove('active');
        this.updateAdminStatusUI();
        this.enableEditMode();
        if (typeof sounds !== 'undefined') sounds.playSuccess();
        this.showToast('✅ Edição ativada! Clique em qualquer texto na página para editar.');
      } else {
        if (typeof sounds !== 'undefined') sounds.playError();
        if (authError) {
          authError.textContent = '❌ Senha incorreta! Tente novamente.';
          authError.style.display = 'block';
        }
        if (authInput) { authInput.value = ''; authInput.focus(); }
      }
    };

    if (authSubmit) authSubmit.addEventListener('click', doLogin);
    if (authInput) authInput.addEventListener('keydown', e => { if (e.key === 'Enter') doLogin(); });

    // Floating bar buttons
    if (floatSave) floatSave.addEventListener('click', () => this.saveAll());
    if (floatReset) floatReset.addEventListener('click', () => this.resetAll());
    if (floatLock) floatLock.addEventListener('click', () => this.logout());
  }

  logout() {
    this.isAuthenticated = false;
    sessionStorage.removeItem('student_admin_auth');
    this.disableEditMode();
    this.updateAdminStatusUI();
    if (typeof sounds !== 'undefined') sounds.playBeep(500, 0.08, 'sawtooth');
    this.showToast('🔒 Edição bloqueada. Visualização pública restaurada.');
  }

  updateAdminStatusUI() {
    const btn = document.getElementById('open-admin-btn');
    const bar = document.getElementById('admin-floating-status-bar');

    if (btn) {
      if (this.isAuthenticated) {
        btn.innerHTML = '🔓 Sair da Edição';
        btn.classList.add('active-admin');
      } else {
        btn.innerHTML = '🔒 Área do Aluno';
        btn.classList.remove('active-admin');
      }
    }

    if (bar) bar.style.display = this.isAuthenticated ? 'flex' : 'none';
  }

  /* ============================================================
     HINT BAR (faixa de aviso modo edição)
  ============================================================ */
  injectHintBar() {
    if (document.getElementById('edit-mode-hint-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'edit-mode-hint-bar';
    bar.className = 'edit-mode-hint-bar';
    bar.innerHTML = '✏️ MODO DE EDIÇÃO ATIVO — Clique em qualquer texto para editar diretamente na página. Use os botões abaixo para salvar ou sair.';
    document.body.insertBefore(bar, document.body.firstChild);
  }

  /* ============================================================
     INLINE EDITING — ENABLE / DISABLE
  ============================================================ */
  _editableSelectors = [
    '#display-student-name',
    '#display-student-bio',
    '#display-student-role',
    '#display-hero-description',
    '#display-student-email',
    '#display-student-phone',
    '#display-student-linkedin',
    '#display-student-github',
    '.hero-title',
    '.section-header h2',
    '.section-header p',
    '.timeline-card h3',
    '.timeline-card p',
    '.timeline-module-tag',
    '.timeline-period',
    '.skill-card h4',
    '.skill-card p',
    '.project-card h3',
    '.project-description',
    '.project-highlight-box',
    '.project-category',
    '.prompt-accordion-body p',
    '.prompt-quote-box',
    '.prompt-accordion-header strong',
    '.footer-bottom-bar p',
    '.hero-stats-hud .stat-val',
    '.hero-stats-hud .stat-label',
    '.transcript-scroll-area',
    '.avatar-bio-footer h3',
    '.avatar-bio-footer p',
  ];

  enableEditMode() {
    document.body.classList.add('edit-mode-active');

    this._editableSelectors.forEach(sel => {
      document.querySelectorAll(sel).forEach(el => {
        el.setAttribute('contenteditable', 'true');
        el.setAttribute('spellcheck', 'false');
      });
    });

    // Inline photo controls
    this._bindInlinePhoto();

    // Add delete buttons to cards
    this._addDeleteButtons();

    // Bind add buttons
    this._bindAddButtons();

    // Bind remove photo button (admin-remove-photo-btn may not be in DOM now - use inline)
  }

  disableEditMode() {
    document.body.classList.remove('edit-mode-active');
    document.querySelectorAll('[contenteditable="true"]').forEach(el => {
      el.removeAttribute('contenteditable');
    });
    // Remove delete buttons
    document.querySelectorAll('.card-delete-btn').forEach(b => b.remove());
  }

  _bindInlinePhoto() {
    const fileInput  = document.getElementById('inline-photo-input');
    const removeBtn  = document.getElementById('inline-remove-photo-btn');

    if (fileInput && !fileInput._bound) {
      fileInput._bound = true;
      fileInput.addEventListener('change', e => {
        if (e.target.files && e.target.files[0]) this._handlePhoto(e.target.files[0]);
      });
    }

    if (removeBtn && !removeBtn._bound) {
      removeBtn._bound = true;
      removeBtn.addEventListener('click', () => {
        localStorage.removeItem('student_custom_photo');
        this._applyPhotoToDOM(null);
        if (typeof sounds !== 'undefined') sounds.playBeep(600, 0.06, 'triangle');
        this.showToast('Foto removida.');
      });
    }
  }

  _handlePhoto(file) {
    if (!file.type.startsWith('image/')) { alert('Selecione uma imagem (JPG, PNG ou WEBP).'); return; }
    const reader = new FileReader();
    reader.onload = e => {
      const b64 = e.target.result;
      localStorage.setItem('student_custom_photo', b64);
      this._applyPhotoToDOM(b64);
      if (typeof sounds !== 'undefined') sounds.playSuccess();
      this.showToast('📸 Foto de perfil atualizada!');
    };
    reader.readAsDataURL(file);
  }

  _applyPhotoToDOM(url) {
    const frame = document.querySelector('.avatar-image-frame');
    if (!frame) return;
    // keep inline-photo-controls alive
    const controls = document.getElementById('inline-photo-controls-wrapper');
    if (url) {
      frame.innerHTML = `
        <img src="${url}" alt="Foto do Aluno" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;">
        <div class="avatar-badge-tag">HELP DESK & NOC N1</div>
      `;
    } else {
      frame.innerHTML = `
        <svg viewBox="0 0 200 200" width="100%" height="100%" style="background:#091224;">
          <defs><linearGradient id="grad-tech-dyn" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#00f0ff"/><stop offset="100%" stop-color="#3b82f6"/>
          </linearGradient></defs>
          <circle cx="100" cy="70" r="38" fill="url(#grad-tech-dyn)" opacity="0.85"/>
          <path d="M35 175 C 35 125, 165 125, 165 175 Z" fill="url(#grad-tech-dyn)" opacity="0.75"/>
          <path d="M58 70 A 42 42 0 0 1 142 70" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
          <rect x="52" y="62" width="12" height="22" rx="6" fill="#00f0ff"/>
          <rect x="136" y="62" width="12" height="22" rx="6" fill="#00f0ff"/>
          <path d="M60 80 Q 75 105 95 100" fill="none" stroke="#00f0ff" stroke-width="3" stroke-linecap="round"/>
          <circle cx="97" cy="100" r="4" fill="#10b981"/>
        </svg>
        <div class="avatar-badge-tag">HELP DESK & NOC N1</div>
      `;
    }

    // Also update print photo
    const printWrap = document.getElementById('print-photo-wrap');
    const printImg  = document.getElementById('print-student-photo');
    if (printWrap && printImg) {
      if (url) { printImg.src = url; printWrap.style.display = 'block'; }
      else      { printImg.src = ''; printWrap.style.display = 'none'; }
    }
  }

  /* ============================================================
     DELETE BUTTONS FOR CARDS
  ============================================================ */
  _addDeleteButtons() {
    document.querySelectorAll('.project-card').forEach(card => this._attachDeleteBtn(card, 'project'));
    document.querySelectorAll('.timeline-step').forEach(card => this._attachDeleteBtn(card, 'timeline'));
    document.querySelectorAll('.skill-card').forEach(card => this._attachDeleteBtn(card, 'skill'));
    document.querySelectorAll('.prompt-accordion-item').forEach(card => this._attachDeleteBtn(card, 'prompt'));
  }

  _attachDeleteBtn(el, type) {
    if (el.querySelector('.card-delete-btn')) return;
    const btn = document.createElement('button');
    btn.className = 'card-delete-btn';
    btn.type = 'button';
    btn.textContent = '🗑️ Remover';
    btn.addEventListener('click', e => {
      e.stopPropagation();
      if (confirm('Remover este item do portfólio?')) {
        el.remove();
        if (typeof sounds !== 'undefined') sounds.playBeep(400, 0.08, 'sawtooth');
        this.showToast('Item removido. Clique em "Salvar Tudo" para confirmar.');
      }
    });
    // For project-card the delete must go inside (position:absolute works)
    if (type === 'timeline') {
      const inner = el.querySelector('.timeline-card');
      if (inner) { inner.style.position = 'relative'; inner.appendChild(btn); }
      else el.appendChild(btn);
    } else {
      el.appendChild(btn);
    }
  }

  /* ============================================================
     ADD BUTTONS FOR SECTIONS
  ============================================================ */
  _bindAddButtons() {
    const addProject = document.getElementById('add-project-btn');
    if (addProject && !addProject._bound) {
      addProject._bound = true;
      addProject.addEventListener('click', () => this._showAddModal('project'));
    }

    const addTimeline = document.getElementById('add-timeline-btn');
    if (addTimeline && !addTimeline._bound) {
      addTimeline._bound = true;
      addTimeline.addEventListener('click', () => this._showAddModal('timeline'));
    }

    const addSkill = document.getElementById('add-skill-btn');
    if (addSkill && !addSkill._bound) {
      addSkill._bound = true;
      addSkill.addEventListener('click', () => this._showAddModal('skill'));
    }

    const addPrompt = document.getElementById('add-prompt-btn');
    if (addPrompt && !addPrompt._bound) {
      addPrompt._bound = true;
      addPrompt.addEventListener('click', () => this._showAddModal('prompt'));
    }
  }

  _showAddModal(type) {
    const overlay = document.getElementById('modal-overlay');
    const body    = document.getElementById('modal-body-content');
    if (!overlay || !body) return;

    let html = '';
    if (type === 'project') {
      html = `
        <h3 style="color:var(--accent-cyan);margin-bottom:16px;">➕ Adicionar Projeto ao Portfólio</h3>
        <div class="modal-add-form">
          <div><label>Categoria</label><input id="af-category" placeholder="ex: Infraestrutura & Redes"></div>
          <div><label>Status</label><input id="af-status" placeholder="ex: Entregue, Em Produção"></div>
          <div><label>Título do Projeto *</label><input id="af-title" placeholder="Nome do projeto"></div>
          <div><label>Descrição *</label><textarea id="af-desc" rows="3" placeholder="Descreva o projeto..."></textarea></div>
          <div><label>Impacto / Resultado</label><input id="af-impact" placeholder="ex: Reduziu 60% do tempo de resposta"></div>
          <div><label>Ferramentas (separadas por vírgula)</label><input id="af-tools" placeholder="GLPI, Debian, MariaDB"></div>
          <div class="form-actions">
            <button class="btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('active')">Cancelar</button>
            <button class="btn-primary" onclick="window._adminMgr._doAddProject()">Adicionar</button>
          </div>
        </div>`;
    } else if (type === 'timeline') {
      html = `
        <h3 style="color:var(--accent-cyan);margin-bottom:16px;">➕ Adicionar Marco na Linha do Tempo</h3>
        <div class="modal-add-form">
          <div><label>Número / Ícone</label><input id="af-num" placeholder="ex: 06"></div>
          <div><label>Módulo / Tag</label><input id="af-tag" placeholder="ex: Módulo 6 • Novo Tema"></div>
          <div><label>Período</label><input id="af-period" placeholder="ex: Concluído, Em andamento"></div>
          <div><label>Título do Marco *</label><input id="af-title" placeholder="Nome do marco"></div>
          <div><label>Descrição *</label><textarea id="af-desc" rows="3" placeholder="Descreva o que foi aprendido..."></textarea></div>
          <div><label>Tags (separadas por vírgula)</label><input id="af-tools" placeholder="Tag1, Tag2, Tag3"></div>
          <div class="form-actions">
            <button class="btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('active')">Cancelar</button>
            <button class="btn-primary" onclick="window._adminMgr._doAddTimeline()">Adicionar</button>
          </div>
        </div>`;
    } else if (type === 'skill') {
      html = `
        <h3 style="color:var(--accent-cyan);margin-bottom:16px;">➕ Adicionar Competência</h3>
        <div class="modal-add-form">
          <div><label>Ícone (emoji)</label><input id="af-icon" placeholder="ex: 🖥️"></div>
          <div><label>Nível</label><input id="af-level" placeholder="ex: Avançado, Sólido, Especialista"></div>
          <div><label>Título da Competência *</label><input id="af-title" placeholder="ex: Docker & Containers"></div>
          <div><label>Descrição *</label><textarea id="af-desc" rows="3"></textarea></div>
          <div><label>Proficiência % (0-100)</label><input id="af-pct" type="number" min="0" max="100" placeholder="ex: 80"></div>
          <div class="form-actions">
            <button class="btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('active')">Cancelar</button>
            <button class="btn-primary" onclick="window._adminMgr._doAddSkill()">Adicionar</button>
          </div>
        </div>`;
    } else if (type === 'prompt') {
      html = `
        <h3 style="color:var(--accent-cyan);margin-bottom:16px;">➕ Adicionar Registro de Prompt</h3>
        <div class="modal-add-form">
          <div><label>Tag / Número</label><input id="af-tag" placeholder="ex: Prompt 06 • Melhoria"></div>
          <div><label>Título *</label><input id="af-title" placeholder="Descreva o objetivo do prompt"></div>
          <div><label>Trecho do Prompt *</label><textarea id="af-quote" rows="3" placeholder="Coloque o prompt aqui..."></textarea></div>
          <div><label>Decisão / Resultado</label><textarea id="af-desc" rows="2" placeholder="O que foi feito com base no prompt..."></textarea></div>
          <div class="form-actions">
            <button class="btn-secondary" onclick="document.getElementById('modal-overlay').classList.remove('active')">Cancelar</button>
            <button class="btn-primary" onclick="window._adminMgr._doAddPrompt()">Adicionar</button>
          </div>
        </div>`;
    }

    body.innerHTML = html;
    overlay.classList.add('active');
    if (typeof sounds !== 'undefined') sounds.playBeep(900, 0.05, 'sine');
  }

  _doAddProject() {
    const title = document.getElementById('af-title')?.value.trim();
    if (!title) { alert('Informe o título do projeto.'); return; }
    const category = document.getElementById('af-category')?.value.trim() || 'Projeto';
    const status   = document.getElementById('af-status')?.value.trim() || 'Concluído';
    const desc     = document.getElementById('af-desc')?.value.trim() || '';
    const impact   = document.getElementById('af-impact')?.value.trim() || '';
    const toolsRaw = document.getElementById('af-tools')?.value.trim() || '';
    const tags     = toolsRaw.split(',').map(t => t.trim()).filter(Boolean);
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;
    const id = 'proj-' + Date.now();
    const html = this._buildProjectCard({ id, category, status, title, description: desc, impact, tools: toolsRaw, tags, evidence: '' });
    grid.insertAdjacentHTML('beforeend', html);
    // attach delete button to new card
    const newCard = grid.lastElementChild;
    this._attachDeleteBtn(newCard, 'project');
    // make editable
    newCard.querySelectorAll('h3, p, .project-category').forEach(el => {
      el.setAttribute('contenteditable', 'true');
      el.setAttribute('spellcheck', 'false');
    });
    document.getElementById('modal-overlay').classList.remove('active');
    if (typeof sounds !== 'undefined') sounds.playSuccess();
    this.showToast('✅ Projeto adicionado! Clique nos textos para editar.');
  }

  _doAddTimeline() {
    const title = document.getElementById('af-title')?.value.trim();
    if (!title) { alert('Informe o título do marco.'); return; }
    const num    = document.getElementById('af-num')?.value.trim() || '??';
    const tag    = document.getElementById('af-tag')?.value.trim() || 'Novo Marco';
    const period = document.getElementById('af-period')?.value.trim() || '';
    const desc   = document.getElementById('af-desc')?.value.trim() || '';
    const tagsRaw= document.getElementById('af-tools')?.value.trim() || '';
    const tags   = tagsRaw.split(',').map(t => t.trim()).filter(Boolean);
    const stepper = document.querySelector('.timeline-stepper');
    if (!stepper) return;
    const html = this._buildTimelineStep({ num, tag, period, title, text: desc, tags });
    stepper.insertAdjacentHTML('beforeend', html);
    const newStep = stepper.lastElementChild;
    this._attachDeleteBtn(newStep, 'timeline');
    newStep.querySelectorAll('h3, p, .timeline-module-tag, .timeline-period').forEach(el => {
      el.setAttribute('contenteditable', 'true'); el.setAttribute('spellcheck', 'false');
    });
    document.getElementById('modal-overlay').classList.remove('active');
    if (typeof sounds !== 'undefined') sounds.playSuccess();
    this.showToast('✅ Marco adicionado!');
  }

  _doAddSkill() {
    const title = document.getElementById('af-title')?.value.trim();
    if (!title) { alert('Informe o título da competência.'); return; }
    const icon  = document.getElementById('af-icon')?.value.trim() || '⭐';
    const level = document.getElementById('af-level')?.value.trim() || 'Sólido';
    const desc  = document.getElementById('af-desc')?.value.trim() || '';
    const pct   = parseInt(document.getElementById('af-pct')?.value) || 80;
    const grid  = document.querySelector('.skills-grid');
    if (!grid) return;
    const html = this._buildSkillCard({ id: 'sk-' + Date.now(), category: 'all', icon, level, title, text: desc, pct, evidence: '' });
    grid.insertAdjacentHTML('beforeend', html);
    const newCard = grid.lastElementChild;
    this._attachDeleteBtn(newCard, 'skill');
    newCard.querySelectorAll('h4, p').forEach(el => {
      el.setAttribute('contenteditable', 'true'); el.setAttribute('spellcheck', 'false');
    });
    document.getElementById('modal-overlay').classList.remove('active');
    if (typeof sounds !== 'undefined') sounds.playSuccess();
    this.showToast('✅ Competência adicionada!');
  }

  _doAddPrompt() {
    const title = document.getElementById('af-title')?.value.trim();
    if (!title) { alert('Informe o título do prompt.'); return; }
    const tag   = document.getElementById('af-tag')?.value.trim() || 'Prompt • Novo';
    const quote = document.getElementById('af-quote')?.value.trim() || '';
    const dec   = document.getElementById('af-desc')?.value.trim() || '';
    const container = document.querySelector('.prompts-timeline');
    if (!container) return;
    const html = this._buildPromptItem({ id: 'pr-' + Date.now(), tagStyle: '', tag, title, quote: `"${quote}"`, decision: dec });
    container.insertAdjacentHTML('beforeend', html);
    const newItem = container.lastElementChild;
    this._attachDeleteBtn(newItem, 'prompt');
    // bind accordion toggle
    const header = newItem.querySelector('.prompt-accordion-header');
    if (header) header.addEventListener('click', () => newItem.classList.toggle('open'));
    newItem.querySelectorAll('strong, .prompt-quote-box, p').forEach(el => {
      el.setAttribute('contenteditable', 'true'); el.setAttribute('spellcheck', 'false');
    });
    document.getElementById('modal-overlay').classList.remove('active');
    if (typeof sounds !== 'undefined') sounds.playSuccess();
    this.showToast('✅ Prompt adicionado!');
  }

  /* ============================================================
     HTML BUILDERS
  ============================================================ */
  _buildProjectCard(p) {
    const toolTags = (p.tools || '').split(',').map(t => `<span class="tech-tag">${t.trim()}</span>`).join('');
    return `
      <div class="project-card" data-id="${p.id}">
        <div class="project-header-meta">
          <span class="project-category">${p.category}</span>
          <span class="status-indicator"><span class="status-dot"></span> ${p.status}</span>
        </div>
        <h3>${p.title}</h3>
        <p class="project-description">${p.description}</p>
        ${p.impact ? `<div class="project-highlight-box"><strong>Impacto:</strong> ${p.impact}</div>` : ''}
        ${toolTags ? `<div class="project-tools-wrap"><span>Ferramentas:</span><div class="timeline-tags">${toolTags}</div></div>` : ''}
        <div class="project-actions"></div>
      </div>`;
  }

  _buildTimelineStep(t) {
    const tagHtml = (t.tags || []).map ? t.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('') : '';
    return `
      <div class="timeline-step" data-id="${t.id || ''}">
        <div class="timeline-node-icon">${t.num}</div>
        <div class="timeline-card">
          <div class="timeline-meta">
            <span class="timeline-module-tag">${t.tag}</span>
            <span class="timeline-period">${t.period}</span>
          </div>
          <h3>${t.title}</h3>
          <p>${t.text}</p>
          <div class="timeline-tags">${tagHtml}</div>
        </div>
      </div>`;
  }

  _buildSkillCard(s) {
    return `
      <div class="skill-card" data-category="${s.category}" data-id="${s.id}">
        <div class="skill-card-top">
          <div class="skill-icon-box">${s.icon}</div>
          <span class="skill-level-badge">${s.level}</span>
        </div>
        <h4>${s.title}</h4>
        <p>${s.text}</p>
        <div class="skill-meter-wrap">
          <div class="skill-meter-label"><span>Proficiência Prática</span><span>${s.pct}%</span></div>
          <div class="skill-meter-track"><div class="skill-meter-fill" style="width:${s.pct}%"></div></div>
        </div>
      </div>`;
  }

  _buildPromptItem(p) {
    return `
      <div class="prompt-accordion-item" data-id="${p.id}">
        <div class="prompt-accordion-header">
          <div class="prompt-title-group">
            <span class="prompt-tag" style="${p.tagStyle || ''}">${p.tag}</span>
            <strong>${p.title}</strong>
          </div>
          <span style="color:var(--accent-purple);">▼</span>
        </div>
        <div class="prompt-accordion-body">
          <div class="prompt-quote-box">${p.quote}</div>
          <p><strong>Decisão & Validação:</strong> ${p.decision}</p>
        </div>
      </div>`;
  }

  /* ============================================================
     RENDER ALL SECTIONS from stored data
  ============================================================ */
  renderAllSections() {
    this._renderProjects();
    this._renderTimeline();
    this._renderSkills();
    this._renderPrompts();
  }

  _renderProjects() {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;
    const projects = this._loadSection('portfolio_projects', this.defaultProjects);
    grid.innerHTML = projects.map(p => this._buildProjectCard(p)).join('');
  }

  _renderTimeline() {
    const stepper = document.querySelector('.timeline-stepper');
    if (!stepper) return;
    const items = this._loadSection('portfolio_timeline', this.defaultTimeline);
    stepper.innerHTML = items.map(t => this._buildTimelineStep(t)).join('');
  }

  _renderSkills() {
    const grid = document.querySelector('.skills-grid');
    if (!grid) return;
    const items = this._loadSection('portfolio_skills', this.defaultSkills);
    grid.innerHTML = items.map(s => this._buildSkillCard(s)).join('');
  }

  _renderPrompts() {
    const container = document.querySelector('.prompts-timeline');
    if (!container) return;
    const items = this._loadSection('portfolio_prompts', this.defaultPrompts);
    container.innerHTML = items.map(p => this._buildPromptItem(p)).join('');
    // Bind accordion after render
    container.querySelectorAll('.prompt-accordion-item').forEach(item => {
      const header = item.querySelector('.prompt-accordion-header');
      if (header) header.addEventListener('click', () => item.classList.toggle('open'));
    });
  }

  /* ============================================================
     SAVE / LOAD / RESET
  ============================================================ */
  loadSavedData() {
    // Basic data to DOM
    const data = this._loadBasicData();
    this._applyBasicDataToDOM(data);

    // Photo
    const photo = localStorage.getItem('student_custom_photo');
    if (photo) this._applyPhotoToDOM(photo);
  }

  _loadBasicData() {
    const raw = localStorage.getItem('student_custom_data');
    if (raw) {
      try { return { ...this.defaultData, ...JSON.parse(raw) }; }
      catch (e) { return this.defaultData; }
    }
    return this.defaultData;
  }

  _applyBasicDataToDOM(data) {
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('display-student-name', data.name);
    set('display-student-bio', data.bio);
    set('display-hero-description', data.heroDesc);
    const roleEl = document.getElementById('display-student-role');
    if (roleEl) roleEl.textContent = data.role.startsWith('>') ? data.role : `> ${data.role}`;
    set('display-student-email', data.email);
    set('display-student-phone', data.phone);
    set('display-student-linkedin', data.linkedin);
    set('display-student-github', data.github);

    // Update mailto/href links
    const emailLink = document.querySelector('#display-student-email')?.closest('a');
    if (emailLink) emailLink.href = `mailto:${data.email}`;
    const phoneLink = document.querySelector('#display-student-phone')?.closest('a');
    if (phoneLink) phoneLink.href = `https://wa.me/55${data.phone.replace(/\D/g, '')}`;
    const liLink = document.querySelector('#display-student-linkedin')?.closest('a');
    if (liLink) liLink.href = data.linkedin.startsWith('http') ? data.linkedin : `https://${data.linkedin}`;
    const ghLink = document.querySelector('#display-student-github')?.closest('a');
    if (ghLink) ghLink.href = data.github.startsWith('http') ? data.github : `https://${data.github}`;

    // Print
    const p = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    p('print-student-name', data.name);
    p('print-student-role', data.printRole || data.name);
    p('print-student-summary', data.heroDesc);
    p('print-student-email', data.email);
    p('print-student-phone', data.phone);
    p('print-student-location', data.location);
    p('print-student-linkedin', data.linkedin);
    p('print-student-github', data.github);
  }

  saveAll() {
    // Collect inline-edited basic fields
    const getT = id => document.getElementById(id)?.textContent.trim() || '';
    const roleRaw = getT('display-student-role');
    const data = {
      name: getT('display-student-name') || this.defaultData.name,
      role: roleRaw.startsWith('>') ? roleRaw.slice(1).trim() : roleRaw,
      bio: getT('display-student-bio') || this.defaultData.bio,
      heroDesc: getT('display-hero-description') || this.defaultData.heroDesc,
      email: getT('display-student-email') || this.defaultData.email,
      phone: getT('display-student-phone') || this.defaultData.phone,
      location: this.defaultData.location,
      linkedin: getT('display-student-linkedin') || this.defaultData.linkedin,
      github: getT('display-student-github') || this.defaultData.github,
      printRole: this.defaultData.printRole
    };
    localStorage.setItem('student_custom_data', JSON.stringify(data));

    // Collect projects
    const projects = [];
    document.querySelectorAll('.project-card').forEach(card => {
      projects.push({
        id: card.dataset.id || 'proj-' + Date.now(),
        category: card.querySelector('.project-category')?.textContent.trim() || '',
        status: card.querySelector('.status-indicator')?.textContent.trim() || '',
        title: card.querySelector('h3')?.textContent.trim() || '',
        description: card.querySelector('.project-description')?.textContent.trim() || '',
        impact: card.querySelector('.project-highlight-box')?.textContent.trim() || '',
        tools: Array.from(card.querySelectorAll('.tech-tag')).map(t => t.textContent.trim()).join(', '),
        evidence: card.dataset.evidence || ''
      });
    });
    localStorage.setItem('portfolio_projects', JSON.stringify(projects));

    // Collect timeline
    const timeline = [];
    document.querySelectorAll('.timeline-step').forEach(step => {
      timeline.push({
        id: step.dataset.id || '',
        num: step.querySelector('.timeline-node-icon')?.textContent.trim() || '',
        tag: step.querySelector('.timeline-module-tag')?.textContent.trim() || '',
        period: step.querySelector('.timeline-period')?.textContent.trim() || '',
        title: step.querySelector('h3')?.textContent.trim() || '',
        text: step.querySelector('.timeline-card > p')?.textContent.trim() || '',
        tags: Array.from(step.querySelectorAll('.tech-tag')).map(t => t.textContent.trim())
      });
    });
    localStorage.setItem('portfolio_timeline', JSON.stringify(timeline));

    // Collect skills
    const skills = [];
    document.querySelectorAll('.skill-card').forEach(card => {
      skills.push({
        id: card.dataset.id || 'sk-' + Date.now(),
        category: card.dataset.category || 'all',
        icon: card.querySelector('.skill-icon-box')?.textContent.trim() || '⭐',
        level: card.querySelector('.skill-level-badge')?.textContent.trim() || '',
        title: card.querySelector('h4')?.textContent.trim() || '',
        text: card.querySelector('p')?.textContent.trim() || '',
        pct: parseInt(card.querySelector('.skill-meter-fill')?.style.width) || 80,
        evidence: card.dataset.evidence || ''
      });
    });
    localStorage.setItem('portfolio_skills', JSON.stringify(skills));

    // Collect prompts
    const prompts = [];
    document.querySelectorAll('.prompt-accordion-item').forEach(item => {
      prompts.push({
        id: item.dataset.id || 'pr-' + Date.now(),
        tagStyle: item.querySelector('.prompt-tag')?.getAttribute('style') || '',
        tag: item.querySelector('.prompt-tag')?.textContent.trim() || '',
        title: item.querySelector('.prompt-accordion-header strong')?.textContent.trim() || '',
        quote: item.querySelector('.prompt-quote-box')?.textContent.trim() || '',
        decision: item.querySelector('.prompt-accordion-body p')?.textContent.trim() || ''
      });
    });
    localStorage.setItem('portfolio_prompts', JSON.stringify(prompts));

    if (typeof sounds !== 'undefined') sounds.playSuccess();
    this.showToast('💾 Tudo salvo com sucesso!');
  }

  resetAll() {
    if (!confirm('Restaurar TODAS as informações e portfólio para os valores originais? Esta ação não pode ser desfeita.')) return;
    localStorage.removeItem('student_custom_data');
    localStorage.removeItem('student_custom_photo');
    localStorage.removeItem('portfolio_projects');
    localStorage.removeItem('portfolio_timeline');
    localStorage.removeItem('portfolio_skills');
    localStorage.removeItem('portfolio_prompts');
    this._applyBasicDataToDOM(this.defaultData);
    this._applyPhotoToDOM(null);
    this.renderAllSections();
    if (this.isAuthenticated) {
      this.disableEditMode();
      this.enableEditMode();
    }
    if (typeof sounds !== 'undefined') sounds.playBeep(450, 0.08, 'sawtooth');
    this.showToast('🔄 Padrão original restaurado.');
  }

  _loadSection(key, defaults) {
    const raw = localStorage.getItem(key);
    if (raw) {
      try { const parsed = JSON.parse(raw); if (Array.isArray(parsed) && parsed.length > 0) return parsed; }
      catch (e) {}
    }
    return defaults;
  }

  /* ============================================================
     TOAST
  ============================================================ */
  showToast(msg) {
    let toast = document.getElementById('admin-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'admin-toast';
      toast.className = 'admin-toast-message';
      document.body.appendChild(toast);
    }
    toast.innerHTML = msg;
    toast.classList.add('visible');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => toast.classList.remove('visible'), 3800);
  }
}

/* ============================================================
   BOOT
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  window._adminMgr = new StudentAdminManager();
  window._adminMgr.init();
});
