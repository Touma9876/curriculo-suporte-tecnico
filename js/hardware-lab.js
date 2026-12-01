/* ============================================================
   LABORATÓRIO VIRTUAL DE BANCADA (HARDWARE DIAGNOSTICS)
   Ferramenta Adicional 2: Simulação de bancada de manutenção
============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const logBox = document.getElementById('hw-lab-log');
  const statusDisplay = document.getElementById('hw-system-status');
  const actionBtns = document.querySelectorAll('.lab-action-btn');

  if (!logBox) return;

  const state = {
    psuTested: false,
    ramCleaned: false,
    thermalPasteApplied: false,
    cmosBatteryTested: false,
    isRepaired: false
  };

  function appendLog(text, color = '#38bdf8') {
    const p = document.createElement('div');
    p.style.color = color;
    p.style.marginBottom = '4px';
    const time = new Date().toLocaleTimeString();
    p.innerHTML = `<span style="color:#64748b;">[${time}]</span> ${text}`;
    logBox.appendChild(p);
    logBox.scrollTop = logBox.scrollHeight;
  }

  function updateVisuals() {
    if (state.psuTested) {
      const el = document.getElementById('hw-comp-psu');
      if (el) el.classList.add('fixed');
    }
    if (state.ramCleaned) {
      const el = document.getElementById('hw-comp-ram');
      if (el) el.classList.add('fixed');
    }
    if (state.thermalPasteApplied) {
      const el = document.getElementById('hw-comp-cpu');
      if (el) el.classList.add('fixed');
    }
    if (state.cmosBatteryTested) {
      const el = document.getElementById('hw-comp-cmos');
      if (el) el.classList.add('fixed');
    }

    if (state.psuTested && state.ramCleaned && state.thermalPasteApplied && state.cmosBatteryTested) {
      state.isRepaired = true;
      if (statusDisplay) {
        statusDisplay.innerHTML = '<span style="color:#10b981;">STATUS: SISTEMA PRONTO PARA TESTE DE BOOT (100% REVISADO)</span>';
      }
    }
  }

  actionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-hw-action');

      switch (action) {
        case 'test-psu':
          appendLog('⚡ <strong>Medição com Multímetro Digital na Fonte ATX:</strong>');
          appendLog('   Linha +12V: 12.08V (Normal) | Linha +5V: 5.02V (Normal) | Linha +3.3V: 3.31V (Normal). PG (Power Good) ativo em 320ms.', '#34d399');
          state.psuTested = true;
          sounds.playBeep(850, 0.08, 'sine');
          break;

        case 'clean-ram':
          appendLog('🧼 <strong>Manutenção de Memória RAM:</strong>');
          appendLog('   Módulos DDR4 removidos com pulseira antiestática. Oxidação leve nos contatos dourados removida com borracha termoplástica e higienização com álcool isopropílico 99.8%. Encaixados nos slots 2 e 4 em Dual Channel.', '#34d399');
          state.ramCleaned = true;
          sounds.playBeep(920, 0.08, 'sine');
          break;

        case 'repaste-cpu':
          appendLog('❄️ <strong>Manutenção Térmica do Processador:</strong>');
          appendLog('   Cooler removido. Pasta ressecada limpa com cotonete e álcool isopropílico. Aplicada pasta térmica à base de prata (condutividade 8.5 W/mK) e presilhas travadas em cruz.', '#34d399');
          state.thermalPasteApplied = true;
          sounds.playBeep(980, 0.08, 'sine');
          break;

        case 'test-cmos':
          appendLog('🔋 <strong>Inspeção da Bateria CR2032 e Clear CMOS:</strong>');
          appendLog('   Tensão aferida: 3.15V (Bateria em excelente estado). Realizado curto proposital nos pinos CLR_CMOS por 10 segundos para restaurar parâmetros seguros de fábrica na BIOS/UEFI.', '#34d399');
          state.cmosBatteryTested = true;
          sounds.playBeep(1040, 0.08, 'sine');
          break;

        case 'power-on':
          if (state.isRepaired) {
            appendLog('🎉 <strong>ACIONANDO O BOTÃO POWER:</strong>', '#00f0ff');
            appendLog('   Ventoinhas giram suavemente em rotação nominal...', '#00f0ff');
            sounds.playSuccess();
            setTimeout(() => {
              appendLog('   [BIP ÚNICO CURTO]: POST completado com sucesso! Logotipo exibido na tela, SSD NVMe detectado e carregamento do sistema inicializado!', '#10b981');
              if (statusDisplay) {
                statusDisplay.innerHTML = '<span style="color:#00f0ff; font-weight:bold;">STATUS: BOOT BEM-SUCEDIDO! MÁQUINA APROVADA PARA LIBERAÇÃO</span>';
              }
            }, 600);
          } else {
            appendLog('⚠️ <strong>TENTATIVA DE BOOT PRECOCE:</strong>', '#f43f5e');
            appendLog('   A placa-mãe emitiu 3 bipes longos e desligou. É necessário revisar todos os componentes da bancada antes do ligamento.', '#f43f5e');
            sounds.playError();
          }
          break;

        case 'reset-lab':
          state.psuTested = false;
          state.ramCleaned = false;
          state.thermalPasteApplied = false;
          state.cmosBatteryTested = false;
          state.isRepaired = false;
          document.querySelectorAll('.hw-component').forEach(c => c.classList.remove('fixed'));
          logBox.innerHTML = '';
          appendLog('Bancada reiniciada. Nova placa-mãe na bancada para triagem.', '#e2e8f0');
          if (statusDisplay) {
            statusDisplay.innerHTML = '<span style="color:#f59e0b;">STATUS: EQUIPAMENTO EM DIAGNÓSTICO DE BANCADA</span>';
          }
          sounds.playBeep(500, 0.05, 'triangle');
          break;
      }

      updateVisuals();
    });
  });

  // Mensagem inicial do laboratório
  appendLog('Computador modelo Desktop ATX posicionado na bancada antiestática.');
  appendLog('Sintoma trazido pelo usuário: "Computador não dá sinal de vídeo e desliga sozinho após 3 segundos".');
});
