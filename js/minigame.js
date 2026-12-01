/* ============================================================
   MINIGAME DE TI: "HELP DESK RUSH - TRIAGEM & RESOLUÇÃO N1/N2"
   Simulação funcional de atendimento a incidentes reais de TI
============================================================ */

class HelpDeskGame {
  constructor() {
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.currentTicketIndex = 0;
    this.satisfaction = 100; // 0 a 100%
    this.timeLeft = 20;
    this.timerInterval = null;
    this.isAnswering = false;

    // Banco de Chamados Técnicos Baseados em Casos Reais
    this.tickets = [
      {
        id: 'TICK-1042',
        client: 'Mariana Costa (Diretoria)',
        priority: 'Crítica',
        title: 'Sem conexão de rede após ligar o notebook',
        description: 'Usuária relata que não acessa a intranet nem a internet. O comando "ipconfig" no terminal exibe o endereço IPv4: 169.254.45.12.',
        options: [
          { text: 'A máquina obteve endereço APIPA. O servidor DHCP não respondeu. Testar cabo/porta de rede e renovar lease via "ipconfig /renew".', correct: true, explanation: 'Correto! Endereços no bloco 169.254.0.0/16 indicam APIPA (falha de comunicação com o servidor DHCP).' },
          { text: 'Formatar o sistema operacional e reinstalar os drivers de áudio.', correct: false, explanation: 'Incorreto! Formatação é desnecessária; trata-se de um problema clássico de concessão DHCP.' },
          { text: 'Alterar a máscara de sub-rede manualmente para 255.0.0.0 e reiniciar o notebook.', correct: false, explanation: 'Incorreto! Isso não resolverá o problema de falta de gateway e DHCP.' },
          { text: 'Desativar o Firewall do Windows e liberar todas as portas de entrada.', correct: false, explanation: 'Incorreto! Essa ação compromete a segurança e não restaura o DHCP.' }
        ]
      },
      {
        id: 'TICK-1043',
        client: 'Roberto Santos (Financeiro)',
        priority: 'Alta',
        title: 'Servidor de arquivos inacessível pelo nome de rede',
        description: 'O usuário tenta mapear o compartilhamento "\\\\srv-financeiro.local", mas recebe erro de caminho não encontrado. No entanto, o ping para "192.168.1.5" responde perfeitamente com 1ms.',
        options: [
          { text: 'Falha de resolução de nomes (DNS). Verificar configuração do servidor DNS na placa de rede e limpar o cache local com "ipconfig /flushdns".', correct: true, explanation: 'Excelente! Como o IP responde normalmente, a camada de rede está ativa e a falha está no serviço de DNS.' },
          { text: 'Substituir o switch do setor financeiro imediatamente.', correct: false, explanation: 'Incorreto! O switch está transmitindo dados perfeitamente, já que o ping por IP respondeu.' },
          { text: 'Crimpar um novo cabo de rede UTP para o computador.', correct: false, explanation: 'Incorreto! A camada física está íntegra.' },
          { text: 'Reinstalar o pacote Microsoft Office.', correct: false, explanation: 'Incorreto! Não possui relação com a resolução de nomes da rede local.' }
        ]
      },
      {
        id: 'TICK-1044',
        client: 'Carlos Eduardo (Contabilidade)',
        priority: 'Média',
        title: 'Computador liga, ventoinhas giram, mas não dá vídeo e emite bipes',
        description: 'Após ligar a máquina da bancada, os coolers giram em velocidade alta, não há imagem na tela e a placa-mãe emite 1 bipe longo seguido de 2 bipes curtos repetidamente.',
        options: [
          { text: 'Diagnóstico de erro POST relacionado à memória RAM ou GPU. Desligar a energia, descarregar eletricidade estática e limpar contatos dos módulos de RAM com álcool isopropílico.', correct: true, explanation: 'Correto! O código POST (Power-On Self-Test) aponta falha de comunicação com memórias ou vídeo secundário.' },
          { text: 'O cabo HDMI está quebrado por dentro, basta chacoalhar o monitor.', correct: false, explanation: 'Incorreto! Os bipes da placa-mãe indicam erro na inicialização do hardware interno (POST).' },
          { text: 'Atualizar o Windows Update em modo de segurança.', correct: false, explanation: 'Incorreto! A máquina sequer passou pelo boot da BIOS/UEFI.' },
          { text: 'Trocar a pasta térmica da placa de som.', correct: false, explanation: 'Incorreto! Não faz sentido técnico para esse sintoma de POST.' }
        ]
      },
      {
        id: 'TICK-1045',
        client: 'Juliana Paes (RH)',
        priority: 'Crítica',
        title: 'Alerta de Segurança: Arquivos com extensão ".locked" na área de trabalho',
        description: 'A colaboradora relata que abriu um anexo de boleto recebido por e-mail e agora todos os seus documentos de texto viraram ícones brancos com a extensão ".locked" e um aviso em bloco de notas.',
        options: [
          { text: 'Ataque de Ransomware em andamento. Isolar imediatamente a máquina desconectando o cabo de rede/Wi-Fi para impedir propagação lateral e acionar o protocolo de contenção de incidentes.', correct: true, explanation: 'Perfeito! A primeira medida em suspeita de Ransomware é o isolamento físico da estação para proteger o restante da rede corporativa.' },
          { text: 'Reiniciar o computador 5 vezes para restaurar os arquivos nativamente.', correct: false, explanation: 'Incorreto! Reiniciar pode acionar gatilhos de criptografia adicionais e sobrescrever a memória volátil útil para perícia.' },
          { text: 'Renomear manualmente os arquivos de volta para .pdf e continuar trabalhando.', correct: false, explanation: 'Incorreto! A estrutura binária dos arquivos foi criptografada.' },
          { text: 'Pagar o resgate solicitado pelo criminoso com o cartão da empresa.', correct: false, explanation: 'Incorreto! Nunca se deve pagar resgate, além de financiar o crime, não há garantia de descriptografia.' }
        ]
      },
      {
        id: 'TICK-1046',
        client: 'Felipe Alencar (Marketing)',
        priority: 'Alta',
        title: 'Notebook atinge 94°C e desliga sozinho após 15 minutos de uso',
        description: 'Durante renderização ou chamadas em vídeo, a ventoinha do notebook gira no máximo emitindo ar morno e o aparelho sofre desligamento térmico abrupto sem tela azul.',
        options: [
          { text: 'Falha térmica na dissipação da CPU. Abrir carcaça, remover acúmulo de poeira nas aletas do cooler e substituir a pasta térmica ressecada por pasta de alta condutividade.', correct: true, explanation: 'Exato! O desligamento por proteção térmica (thermal shutdown) ocorre quando o calor não é transferido ao dissipador.' },
          { text: 'Reinstalar o Google Chrome e limpar o histórico de navegação.', correct: false, explanation: 'Incorreto! A causa primária é puramente termomecânica no hardware.' },
          { text: 'Substituir a memória RAM por uma de menor frequência.', correct: false, explanation: 'Incorreto! Não afeta a temperatura crítica do processador.' },
          { text: 'Deixar o notebook dentro do frigobar da empresa enquanto trabalha.', correct: false, explanation: 'Incorreto! A condensação causaria curto-circuito irreparável na placa-mãe.' }
        ]
      },
      {
        id: 'TICK-1047',
        client: 'Recepção e Vendas',
        priority: 'Média',
        title: 'Impressora de rede parou de imprimir para todos os computadores',
        description: 'Após uma breve queda de energia que reiniciou o roteador da recepção, ninguém mais consegue imprimir na LaserJet de rede, acusando "Dispositivo Offline".',
        options: [
          { text: 'A impressora estava configurada com IP dinâmico e o roteador atribuiu um novo IP após reiniciar. Fixar IP estático na impressora fora do pool DHCP e atualizar a porta TCP/IP nas estações.', correct: true, explanation: 'Excelente! Dispositivos de infraestrutura compartilhada (impressoras, servidores, NAS) devem possuir IP estático/reserva MAC.' },
          { text: 'Comprar um cartucho de toner novo porque o toner atual desmagnetizou com a queda de luz.', correct: false, explanation: 'Incorreto! A impressora está inacessível por falha de endereçamento IP, não por falta de consumível.' },
          { text: 'Desinstalar o Windows de todos os computadores do setor.', correct: false, explanation: 'Incorreto! Erro desproporcional e sem embasamento técnico.' },
          { text: 'Virar a ponta do cabo de rede ao contrário.', correct: false, explanation: 'Incorreto! Cabos de rede padrão RJ-45 são bidirecionais.' }
        ]
      }
    ];
  }

  init() {
    this.startBtn = document.getElementById('start-game-btn');
    this.restartBtn = document.getElementById('restart-game-btn');
    this.startScreen = document.getElementById('game-start-screen');
    this.playScreen = document.getElementById('game-play-screen');
    this.endScreen = document.getElementById('game-end-screen');
    this.scoreDisplay = document.getElementById('game-score-val');
    this.comboDisplay = document.getElementById('game-combo-val');
    this.timerDisplay = document.getElementById('game-timer-val');
    this.gaugeFill = document.getElementById('game-gauge-fill');
    this.ticketBox = document.getElementById('game-ticket-box');
    this.answersGrid = document.getElementById('game-answers-grid');
    this.feedbackBanner = document.getElementById('game-feedback-banner');

    if (this.startBtn) {
      this.startBtn.addEventListener('click', () => this.startGame());
    }
    if (this.restartBtn) {
      this.restartBtn.addEventListener('click', () => this.startGame());
    }

    this.loadHighScore();
  }

  loadHighScore() {
    const saved = localStorage.getItem('helpdesk_highscore') || '0';
    const hsDisplay = document.getElementById('game-highscore-val');
    if (hsDisplay) hsDisplay.textContent = saved;
  }

  startGame() {
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.satisfaction = 100;
    this.currentTicketIndex = 0;
    this.isAnswering = false;

    // Embaralhar chamados para variar a experiência
    this.shuffledTickets = [...this.tickets].sort(() => Math.random() - 0.5);

    if (this.startScreen) this.startScreen.classList.remove('active');
    if (this.endScreen) this.endScreen.classList.remove('active');
    if (this.playScreen) this.playScreen.classList.add('active');

    this.updateHUD();
    this.loadTicket();
    sounds.playTicketBeep();
  }

  loadTicket() {
    if (this.currentTicketIndex >= this.shuffledTickets.length) {
      this.endGame(true);
      return;
    }

    const t = this.shuffledTickets[this.currentTicketIndex];
    this.timeLeft = 22;
    this.isAnswering = false;

    // Ocultar feedback da rodada anterior
    if (this.feedbackBanner) {
      this.feedbackBanner.className = 'feedback-banner';
      this.feedbackBanner.textContent = '';
    }

    // Preencher Chamado
    const idEl = document.getElementById('ticket-id-display');
    const priorityEl = document.getElementById('ticket-priority-display');
    const clientEl = document.getElementById('ticket-client-display');
    const titleEl = document.getElementById('ticket-title-display');
    const descEl = document.getElementById('ticket-desc-display');

    if (idEl) idEl.textContent = t.id;
    if (priorityEl) priorityEl.textContent = `Prioridade: ${t.priority}`;
    if (clientEl) clientEl.textContent = `Solicitante: ${t.client}`;
    if (titleEl) titleEl.textContent = t.title;
    if (descEl) descEl.textContent = t.description;

    // Renderizar Opções com Ordem Embaralhada
    if (this.answersGrid) {
      this.answersGrid.innerHTML = '';
      const shuffledOptions = [...t.options].sort(() => Math.random() - 0.5);

      shuffledOptions.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'answer-option-btn';
        btn.innerHTML = `<strong>Opção ${String.fromCharCode(65 + idx)}:</strong> ${opt.text}`;
        btn.addEventListener('click', () => this.handleAnswer(opt, btn, t));
        this.answersGrid.appendChild(btn);
      });
    }

    this.startTimer();
  }

  startTimer() {
    clearInterval(this.timerInterval);
    this.updateTimerDisplay();

    this.timerInterval = setInterval(() => {
      this.timeLeft--;
      this.updateTimerDisplay();

      if (this.timeLeft <= 0) {
        clearInterval(this.timerInterval);
        this.handleTimeout();
      }
    }, 1000);
  }

  updateTimerDisplay() {
    if (this.timerDisplay) {
      this.timerDisplay.textContent = `${this.timeLeft}s`;
      if (this.timeLeft <= 5) {
        this.timerDisplay.style.color = 'var(--accent-rose)';
        sounds.playBeep(900, 0.03, 'square', 0.04);
      } else {
        this.timerDisplay.style.color = 'var(--accent-cyan)';
      }
    }
  }

  handleTimeout() {
    if (this.isAnswering) return;
    this.isAnswering = true;
    sounds.playError();

    this.satisfaction = Math.max(0, this.satisfaction - 25);
    this.combo = 0;
    this.updateHUD();

    if (this.feedbackBanner) {
      this.feedbackBanner.className = 'feedback-banner fail';
      this.feedbackBanner.textContent = '⏰ Tempo Esgotado! O chamado excedeu o SLA estipulado e o cliente ficou insatisfeito.';
    }

    this.disableOptions();
    this.checkNextStep();
  }

  handleAnswer(selectedOption, buttonElement, ticket) {
    if (this.isAnswering) return;
    this.isAnswering = true;
    clearInterval(this.timerInterval);

    this.disableOptions();

    if (selectedOption.correct) {
      buttonElement.classList.add('correct');
      this.combo++;
      if (this.combo > this.maxCombo) this.maxCombo = this.combo;

      const earnedPoints = 150 + (this.timeLeft * 10) + (this.combo * 25);
      this.score += earnedPoints;
      this.satisfaction = Math.min(100, this.satisfaction + 8);
      sounds.playSuccess();

      if (this.feedbackBanner) {
        this.feedbackBanner.className = 'feedback-banner success';
        this.feedbackBanner.innerHTML = `<strong>✅ Chamado Resolvido (+${earnedPoints} pts)!</strong> ${selectedOption.explanation}`;
      }
    } else {
      buttonElement.classList.add('wrong');
      this.combo = 0;
      this.satisfaction = Math.max(0, this.satisfaction - 20);
      sounds.playError();

      if (this.feedbackBanner) {
        this.feedbackBanner.className = 'feedback-banner fail';
        this.feedbackBanner.innerHTML = `<strong>❌ Procedimento Incorreto (-20% Satisfação)!</strong> ${selectedOption.explanation}`;
      }

      // Destacar a alternativa correta
      const buttons = this.answersGrid.querySelectorAll('.answer-option-btn');
      ticket.options.forEach(opt => {
        if (opt.correct) {
          buttons.forEach(b => {
            if (b.textContent.includes(opt.text.substring(0, 20))) {
              b.classList.add('correct');
            }
          });
        }
      });
    }

    this.updateHUD();
    this.checkNextStep();
  }

  disableOptions() {
    if (!this.answersGrid) return;
    const buttons = this.answersGrid.querySelectorAll('.answer-option-btn');
    buttons.forEach(b => b.disabled = true);
  }

  checkNextStep() {
    if (this.satisfaction <= 0) {
      setTimeout(() => this.endGame(false), 2400);
      return;
    }

    this.currentTicketIndex++;
    setTimeout(() => {
      this.loadTicket();
    }, 2800);
  }

  updateHUD() {
    if (this.scoreDisplay) this.scoreDisplay.textContent = this.score;
    if (this.comboDisplay) this.comboDisplay.textContent = `x${this.combo}`;
    if (this.gaugeFill) {
      this.gaugeFill.style.width = `${this.satisfaction}%`;
      if (this.satisfaction > 60) {
        this.gaugeFill.style.backgroundColor = 'var(--accent-emerald)';
      } else if (this.satisfaction > 30) {
        this.gaugeFill.style.backgroundColor = 'var(--accent-amber)';
      } else {
        this.gaugeFill.style.backgroundColor = 'var(--accent-rose)';
      }
    }
  }

  endGame(completedAll) {
    clearInterval(this.timerInterval);
    if (this.playScreen) this.playScreen.classList.remove('active');
    if (this.endScreen) this.endScreen.classList.add('active');

    const endTitle = document.getElementById('game-end-title');
    const finalScore = document.getElementById('game-final-score');
    const finalRank = document.getElementById('game-final-rank');
    const endMsg = document.getElementById('game-end-message');

    if (finalScore) finalScore.textContent = this.score;

    // Calcular Classificação Técnica
    let rank = 'Operador Júnior';
    let message = '';

    if (this.score >= 1800) {
      rank = '🏆 Administrador de Sistemas de Elite (SysAdmin N3)';
      message = 'Desempenho impecável! Diagnósticos rápidos, domínio completo de redes, hardware e segurança com cumprimento rigoroso de SLA.';
    } else if (this.score >= 1100) {
      rank = '⭐ Técnico Especialista Nível 2 (Help Desk N2)';
      message = 'Excelente raciocínio técnico e capacidade de priorização sob pressão com alta satisfação dos usuários.';
    } else {
      rank = '🛠️ Técnico em Formação (Suporte N1)';
      message = 'Bom início! Pratique mais os cenários de redes e hardware para dominar as triagens em tempo recorde.';
    }

    if (endTitle) {
      endTitle.textContent = completedAll ? '🎉 Turno Finalizado com Sucesso!' : '⚠️ Chamados Críticos Acumulados!';
      endTitle.style.color = completedAll ? 'var(--accent-cyan)' : 'var(--accent-rose)';
    }
    if (finalRank) finalRank.textContent = rank;
    if (endMsg) endMsg.textContent = message;

    // Salvar Recorde
    const currentHigh = parseInt(localStorage.getItem('helpdesk_highscore') || '0', 10);
    if (this.score > currentHigh) {
      localStorage.setItem('helpdesk_highscore', this.score.toString());
      this.loadHighScore();
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const game = new HelpDeskGame();
  game.init();
});
