/* ============================================================
   CONTROLE DO PLAYER DE VÍDEO & TRANSCRIÇÃO SINCRONIZADA
   Atende aos requisitos de acessibilidade e vídeo próprio do edital
============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const video = document.getElementById('pitch-video');
  const playBtn = document.getElementById('video-play-btn');
  const playIcon = document.getElementById('play-icon');
  const progressBar = document.getElementById('video-progress-fill');
  const progressWrap = document.getElementById('video-progress-wrap');
  const timeDisplay = document.getElementById('video-time-display');
  const fullscreenBtn = document.getElementById('video-fullscreen-btn');
  const dropZone = document.getElementById('video-dropzone');
  const fileInput = document.getElementById('video-file-input');
  const transcriptLines = document.querySelectorAll('.transcript-line');
  const scanlinesToggle = document.getElementById('toggle-scanlines-btn');
  const scanlinesOverlay = document.querySelector('.scanlines-overlay');
  const fallbackCanvas = document.getElementById('video-sim-canvas');

  let isCanvasMode = false;
  let canvasAnimationId = null;

  // Formatar Segundos para MM:SS
  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  // Atualizar Barra de Progresso e Tempo
  function updateVideoProgress() {
    if (!video) return;
    const current = video.currentTime;
    const duration = video.duration || 68; // Estimativa padrão
    const pct = (current / duration) * 100;
    if (progressBar) progressBar.style.width = `${pct}%`;
    if (timeDisplay) timeDisplay.textContent = `${formatTime(current)} / ${formatTime(duration)}`;

    // Sincronizar Linhas da Transcrição
    transcriptLines.forEach(line => {
      const startTime = parseFloat(line.getAttribute('data-time') || '0');
      const endTime = parseFloat(line.getAttribute('data-end') || '999');

      if (current >= startTime && current < endTime) {
        line.classList.add('active');
      } else {
        line.classList.remove('active');
      }
    });
  }

  // Alternar Play / Pause
  function togglePlay() {
    if (isCanvasMode) {
      toggleCanvasPlayback();
      return;
    }

    if (!video) return;
    if (video.paused || video.ended) {
      video.play().catch(() => {
        // Se falhar por falta de arquivo físico mp4, entra no modo de simulação interativa
        enableCanvasSimulation();
      });
      if (playIcon) playIcon.textContent = '⏸';
    } else {
      video.pause();
      if (playIcon) playIcon.textContent = '▶';
    }
  }

  if (playBtn) playBtn.addEventListener('click', togglePlay);
  if (video) {
    video.addEventListener('click', togglePlay);
    video.addEventListener('timeupdate', updateVideoProgress);
    video.addEventListener('play', () => {
      if (playIcon) playIcon.textContent = '⏸';
    });
    video.addEventListener('pause', () => {
      if (playIcon) playIcon.textContent = '▶';
    });
    video.addEventListener('ended', () => {
      if (playIcon) playIcon.textContent = '▶';
      if (progressBar) progressBar.style.width = '0%';
    });
  }

  // Pular para o Ponto ao Clicar na Barra de Progresso
  if (progressWrap) {
    progressWrap.addEventListener('click', (e) => {
      const rect = progressWrap.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const width = rect.width;
      const duration = (video && video.duration) ? video.duration : 68;
      const targetTime = (clickX / width) * duration;

      if (!isCanvasMode && video) {
        video.currentTime = targetTime;
      } else if (isCanvasMode) {
        simulatedCurrentTime = targetTime;
      }
      updateVideoProgress();
    });
  }

  // Clicar em Frases da Transcrição para pular no vídeo
  transcriptLines.forEach(line => {
    line.addEventListener('click', () => {
      const targetTime = parseFloat(line.getAttribute('data-time') || '0');
      if (!isCanvasMode && video) {
        video.currentTime = targetTime;
        video.play().catch(() => {});
      } else if (isCanvasMode) {
        simulatedCurrentTime = targetTime;
        if (!simulatedPlaying) toggleCanvasPlayback();
      }
      sounds.playBeep(850, 0.05, 'triangle');
    });
  });

  // Tela Cheia
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener('click', () => {
      const container = document.querySelector('.video-player-container');
      if (!document.fullscreenElement) {
        container.requestFullscreen().catch(() => {});
      } else {
        document.exitFullscreen().catch(() => {});
      }
    });
  }

  // Alternar Efeito Scanlines Retrô
  if (scanlinesToggle && scanlinesOverlay) {
    scanlinesToggle.addEventListener('click', () => {
      const isVisible = scanlinesOverlay.style.display !== 'none';
      scanlinesOverlay.style.display = isVisible ? 'none' : 'block';
      scanlinesToggle.classList.toggle('active', !isVisible);
    });
  }

  // Upload e Carregamento de Vídeo MP4 do Aluno (Drag & Drop)
  function handleVideoFile(file) {
    if (!file || !file.type.startsWith('video/')) {
      alert('Por favor, selecione um arquivo de vídeo válido (.mp4 ou .webm).');
      return;
    }
    const fileURL = URL.createObjectURL(file);
    if (fallbackCanvas) fallbackCanvas.style.display = 'none';
    if (video) {
      video.style.display = 'block';
      video.src = fileURL;
      video.load();
      video.play();
      isCanvasMode = false;
      if (playIcon) playIcon.textContent = '⏸';
    }
    const dropText = document.getElementById('drop-filename');
    if (dropText) {
      dropText.textContent = `Vídeo carregado: ${file.name}`;
      dropText.style.color = 'var(--accent-cyan)';
    }
    sounds.playSuccess();
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleVideoFile(e.target.files[0]);
      }
    });
  }

  if (dropZone) {
    ['dragenter', 'dragover'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--accent-cyan)';
        dropZone.style.background = 'rgba(0, 240, 255, 0.1)';
      });
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropZone.addEventListener(eventName, (e) => {
        e.preventDefault();
        dropZone.style.borderColor = 'var(--border-glass)';
        dropZone.style.background = 'rgba(255, 255, 255, 0.03)';
      });
    });

    dropZone.addEventListener('drop', (e) => {
      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
        handleVideoFile(e.dataTransfer.files[0]);
      }
    });
  }

  // ============================================================
  // SIMULAÇÃO VISUAL DINÂMICA (Para quando o vídeo físico ainda não foi carregado)
  // Permite ao avaliador ter a experiência audiovisual do pitch imediatamente
  // ============================================================
  let simulatedCurrentTime = 0;
  const simulatedDuration = 68;
  let simulatedPlaying = false;

  function enableCanvasSimulation() {
    if (!fallbackCanvas) return;
    isCanvasMode = true;
    if (video) video.style.display = 'none';
    fallbackCanvas.style.display = 'block';
    renderCanvasSimulation();
    toggleCanvasPlayback();
  }

  function toggleCanvasPlayback() {
    simulatedPlaying = !simulatedPlaying;
    if (playIcon) playIcon.textContent = simulatedPlaying ? '⏸' : '▶';
  }

  function renderCanvasSimulation() {
    if (!fallbackCanvas) return;
    const ctx = fallbackCanvas.getContext('2d');
    const w = (fallbackCanvas.width = fallbackCanvas.clientWidth || 640);
    const h = (fallbackCanvas.height = fallbackCanvas.clientHeight || 360);

    let lastTimestamp = performance.now();

    function step(now) {
      const dt = (now - lastTimestamp) / 1000;
      lastTimestamp = now;

      if (simulatedPlaying) {
        simulatedCurrentTime += dt;
        if (simulatedCurrentTime >= simulatedDuration) {
          simulatedCurrentTime = 0;
          simulatedPlaying = false;
          if (playIcon) playIcon.textContent = '▶';
        }

        // Atualiza progresso e transcrição
        const pct = (simulatedCurrentTime / simulatedDuration) * 100;
        if (progressBar) progressBar.style.width = `${pct}%`;
        if (timeDisplay) timeDisplay.textContent = `${formatTime(simulatedCurrentTime)} / ${formatTime(simulatedDuration)}`;

        transcriptLines.forEach(line => {
          const s = parseFloat(line.getAttribute('data-time') || '0');
          const e = parseFloat(line.getAttribute('data-end') || '999');
          line.classList.toggle('active', simulatedCurrentTime >= s && simulatedCurrentTime < e);
        });
      }

      // Fundo Studio de TI
      ctx.fillStyle = '#060a14';
      ctx.fillRect(0, 0, w, h);

      // Grade sutil
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 30) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 30) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Gráfico de Onda de Voz Sintetizada
      ctx.strokeStyle = '#00f0ff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const waveFreq = simulatedPlaying ? 0.04 : 0.01;
      const amplitude = simulatedPlaying ? 25 : 5;
      for (let x = 0; x < w; x += 4) {
        const y = h / 2 + Math.sin(x * waveFreq + now * 0.005) * amplitude * Math.sin(x / w * Math.PI);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // HUD Holográfico de Apresentação
      ctx.fillStyle = '#38bdf8';
      ctx.font = '14px JetBrains Mono, monospace';
      ctx.fillText(`● REC [GRAVAÇÃO PITCH]: ${formatTime(simulatedCurrentTime)} / ${formatTime(simulatedDuration)}`, 20, 35);
      ctx.fillText('TRANSCRIÇÃO E ÁUDIO SINCRONIZADOS (ACESSIBILIDADE ATIVA)', 20, 60);

      // Aviso Amigável para o Aluno
      ctx.fillStyle = '#94a3b8';
      ctx.font = '13px Inter, sans-serif';
      ctx.fillText('Simulador de Pitch Ativo. Para usar seu vídeo real gravado:', 20, h - 45);
      ctx.fillStyle = '#00f0ff';
      ctx.fillText('Clique em "Carregar Vídeo MP4" abaixo ou posicione pitch-aluno.mp4', 20, h - 25);

      canvasAnimationId = requestAnimationFrame(step);
    }

    if (canvasAnimationId) cancelAnimationFrame(canvasAnimationId);
    canvasAnimationId = requestAnimationFrame(step);
  }

  // Inicializa o modo de simulação visual se nenhum arquivo de vídeo estiver carregado
  setTimeout(() => {
    if (video && (!video.currentSrc || video.error)) {
      enableCanvasSimulation();
    }
  }, 300);
});
