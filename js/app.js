/* ============================================================
   APLICAÇÃO PRINCIPAL - CURRÍCULO DIGITAL CINEMATOGRÁFICO
   Módulos: Áudio Procedural (Web Audio API), Canvas FX, HUD e Navegação
============================================================ */

// 1. GERENCIADOR DE ÁUDIO PROCEDURAL (Web Audio API)
// Permite efeitos sonoros instantâneos sem depender de arquivos externos
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.initialized = false;
  }

  init() {
    if (!this.initialized) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.initialized = true;
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    const bars = document.querySelector('.sound-bars');
    const label = document.getElementById('sound-status-text');
    if (bars) {
      bars.classList.toggle('active', this.enabled);
    }
    if (label) {
      label.textContent = this.enabled ? 'FX: ON' : 'FX: OFF';
    }
    if (this.enabled) {
      this.init();
      this.playBeep(800, 0.05, 'sine');
    }
  }

  playBeep(freq = 600, duration = 0.06, type = 'sine', gainVal = 0.08) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // Falha silenciosa para compatibilidade
    }
  }

  playSuccess() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      setTimeout(() => this.playBeep(freq, 0.12, 'triangle', 0.1), idx * 75);
    });
  }

  playError() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    [220, 180, 150].forEach((freq, idx) => {
      setTimeout(() => this.playBeep(freq, 0.15, 'sawtooth', 0.12), idx * 80);
    });
  }

  playTicketBeep() {
    this.playBeep(880, 0.08, 'sine', 0.09);
    setTimeout(() => this.playBeep(1200, 0.08, 'sine', 0.08), 80);
  }

  playKeyClick() {
    this.playBeep(1200 + Math.random() * 400, 0.02, 'square', 0.03);
  }
}

const sounds = new SoundEngine();

// 2. CANVAS DE TOPOLOGIA DE REDE E PARTÍCULAS CINEMATOGRÁFICAS
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const nodeCount = Math.min(Math.floor((width * height) / 18000), 75);
  const nodes = [];

  for (let i = 0; i < nodeCount; i++) {
    nodes.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      radius: Math.random() * 2 + 1.2,
      pulse: Math.random() * Math.PI,
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Conexões de Rede (Topologia P2P simulada)
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          const alpha = (1 - dist / 130) * 0.22;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.strokeStyle = `rgba(0, 240, 255, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Desenho dos Nós de Rede
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      n.pulse += 0.03;
      const currentRadius = n.radius + Math.sin(n.pulse) * 0.5;

      ctx.beginPath();
      ctx.arc(n.x, n.y, Math.max(0.8, currentRadius), 0, Math.PI * 2);
      ctx.fillStyle = '#00f0ff';
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00f0ff';
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    requestAnimationFrame(render);
  }

  render();
}

// 3. NAVEGAÇÃO, FILTRO DE HABILIDADES E MODAIS
document.addEventListener('DOMContentLoaded', () => {
  initBackgroundCanvas();

  // Ativação do áudio no primeiro clique do usuário
  document.body.addEventListener('click', () => sounds.init(), { once: true });

  // Botão de Áudio
  const audioBtn = document.getElementById('toggle-audio-btn');
  if (audioBtn) {
    audioBtn.addEventListener('click', () => sounds.toggle());
  }

  // Efeito sonoro nos botões interativos
  document.querySelectorAll('button, .nav-links a, .skill-tab-btn, .answer-option-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => sounds.playBeep(1000, 0.02, 'sine', 0.02));
    btn.addEventListener('click', () => sounds.playBeep(700, 0.04, 'triangle', 0.05));
  });

  // Botão Imprimir Currículo (Exportar PDF A4)
  const printBtns = document.querySelectorAll('.btn-print, #print-resume-btn');
  printBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      sounds.playSuccess();
      window.print();
    });
  });

  // Menu Mobile Hambúrguer
  const hamburger = document.getElementById('hamburger-menu');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      if (!isVisible) {
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'rgba(7, 10, 18, 0.98)';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid var(--border-glass)';
      }
    });
  }

  // Filtro de Categorias de Habilidades
  const skillTabs = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      skillTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const category = tab.getAttribute('data-category');

      skillCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Alternância das Abas de Ferramentas Adicionais (Terminal / Lab Hardware / Sub-rede)
  const toolTabs = document.querySelectorAll('.tool-tab-btn');
  const toolContents = document.querySelectorAll('.tool-tab-content');

  toolTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      toolTabs.forEach(t => t.classList.remove('active'));
      toolContents.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const targetId = tab.getAttribute('data-tool-target');
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });

  // Acordeão dos Prompts de IA
  const promptItems = document.querySelectorAll('.prompt-accordion-item');
  promptItems.forEach(item => {
    const header = item.querySelector('.prompt-accordion-header');
    if (header) {
      header.addEventListener('click', () => {
        item.classList.toggle('open');
      });
    }
  });

  // Gerenciamento de Modais (Evidências e Detalhes)
  const modalOverlay = document.getElementById('modal-overlay');
  const modalContent = document.getElementById('modal-body-content');
  const modalClose = document.getElementById('modal-close-btn');

  function openModal(html) {
    if (modalContent && modalOverlay) {
      modalContent.innerHTML = html;
      modalOverlay.classList.add('active');
      sounds.playBeep(900, 0.08, 'sine');
    }
  }

  function closeModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // Botões de Evidências nos Projetos
  document.querySelectorAll('[data-evidence]').forEach(btn => {
    btn.addEventListener('click', () => {
      const evType = btn.getAttribute('data-evidence');
      let content = '';

      if (evType === 'glpi') {
        content = `
          <h3 style="color:var(--accent-cyan); margin-bottom:12px;">📊 Evidências Técnicas: Central GLPI & OCS</h3>
          <p style="margin-bottom:14px; font-size:0.95rem; color:#cbd5e1;">Abaixo está o registro dos procedimentos executados e métricas validadas no projeto de Help Desk:</p>
          <div style="background:#030712; padding:16px; border-radius:8px; border:1px solid var(--border-glass); font-family:var(--font-mono); font-size:0.85rem; color:#38bdf8; margin-bottom:16px;">
            <p><strong>Status do Servidor:</strong> Apache/2.4.52 (Debian) | MariaDB 10.5</p>
            <p><strong>Agente OCS Inventory:</strong> Instalado em 35 estações Windows e 10 Linux</p>
            <p><strong>Tempo Médio de Atendimento (TMA):</strong> Reduzido de 45min para 14min</p>
            <p><strong>SLAs Configurados:</strong> Crítico (1h), Alto (4h), Médio (8h), Baixo (24h)</p>
          </div>
          <p style="font-size:0.9rem; color:var(--text-muted);">Configuração de regras de triagem automática por categoria (Hardware, Software, Redes, Permissões) e envio de notificações automáticas via SMTP para os solicitantes.</p>
        `;
      } else if (evType === 'rede') {
        content = `
          <h3 style="color:var(--accent-cyan); margin-bottom:12px;">🌐 Evidências Técnicas: Infraestrutura de Rede e Servidor de Arquivos</h3>
          <p style="margin-bottom:14px; font-size:0.95rem; color:#cbd5e1;">Mapeamento físico e lógico executado para o escritório modelo:</p>
          <div style="background:#030712; padding:16px; border-radius:8px; border:1px solid var(--border-glass); font-family:var(--font-mono); font-size:0.85rem; color:#38bdf8; margin-bottom:16px;">
            <p><strong>Topologia:</strong> Estrela com Switch Gerenciável L2 + Firewall pfSense</p>
            <p><strong>VLAN 10:</strong> Administração & Diretoria (192.168.10.0/24)</p>
            <p><strong>VLAN 20:</strong> Operacional & Contabilidade (192.168.20.0/24)</p>
            <p><strong>VLAN 30:</strong> Visitantes / Wi-Fi Guest isolado (192.168.30.0/24)</p>
            <p><strong>Storage:</strong> Samba 4 com compartilhamento autenticado por grupos e RAID 1</p>
          </div>
          <p style="font-size:0.9rem; color:var(--text-muted);">Cabeamento estruturado categoria Cat6 com certificação de continuidade e perda de atenuação em conformidade com as normas ABNT NBR 14565 e ANSI/TIA-568-C.</p>
        `;
      }
      openModal(content);
    });
  });

  window.openModalDirect = openModal;
});
