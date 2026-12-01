# 🤖 Registro de Engenharia de Prompts (IA em Todas as Etapas)
**Projeto:** Currículo Digital Cinematográfico - Operador de Suporte Técnico  
**Metodologia:** Utilização de Inteligência Artificial generativa para concepção de arquitetura, desenvolvimento de código, criação de cenários de jogo e refinamento contínuo com iterações e correções.

---

### 📝 Prompt 1: Concepção da Arquitetura & Roteiro Cinematográfico
- **Entrada (Prompt do Usuário):**
  > *"Atue como um arquiteto web e diretor criativo de tecnologia. Crie uma proposta completa para um currículo digital cinematográfico de um Operador de Suporte Técnico. O site deve fugir de modelos estáticos tradicionais, usando estética de Central de Operações de TI (NOC/Cyberpunk refinado), com animações fluidas, efeitos sonoros sintetizados nativos, seções para vídeo de apresentação pessoal (pitch com imagem e voz reais), linha do tempo do curso, matriz de competências técnicas, dois projetos práticos documentados e minigame de TI. Apresente a arquitetura técnica sem dependências externas frágeis."*
- **Resposta da IA:**
  Estruturação em HTML5 semântico, CSS3 com variáveis temáticas (Glassmorphism + Neon HUD), JavaScript modular Vanilla, Web Audio API para efeitos sonoros sem carregar arquivos MP3 externos e canvas de partículas com topologia de rede.
- **Validação do Aluno / Decisão:**
  Aprovada a arquitetura modular em arquivos dedicados (`app.js`, `video-player.js`, `minigame.js`, `terminal.js`, `hardware-lab.js`, `subnet-calc.js`), garantindo portabilidade para rodar em qualquer navegador sem necessidade de servidor Node.js ou build complexo.

---

### 📝 Prompt 2: Engenharia do Minigame "Help Desk Rush" com Lógica Real de TI
- **Entrada (Prompt do Usuário):**
  > *"Desenvolva a lógica completa de um jogo interativo em JavaScript chamado 'Help Desk Rush' para ser integrado ao currículo. O jogo deve simular a rotina real de um Suporte Técnico N1/N2: tickets urgentes de clientes e empresas chegam com problemas verídicos (DNS, cabo de rede rompido, falha de POST de memória, ataque de phishing, superaquecimento de CPU). O jogador deve ter tempo limite por ticket, barra de satisfação dos usuários, pontuação, multiplicador de combo e feedback técnico detalhado explicando a resposta certa."*
- **Resposta da IA:**
  Código inicial do minigame com array de 10 chamados técnicos, sistema de temporizador e pontuação.
- **Validação do Aluno / Decisão:**
  O aluno testou a primeira versão e notou que o jogo precisava de ajustes de usabilidade e áudio, gerando o Prompt 3.

---

### 📝 Prompt 3 (PEDIDO DE CORREÇÃO & MELHORIA): Feedback Sonoro e Balanceamento no Jogo
- **Entrada (Prompt do Usuário):**
  > *"O minigame funciona bem, mas está muito silencioso e a dificuldade no celular ficou desbalanceada porque os botões de opção ficaram pequenos. Solicito as seguintes correções: 1) Adicione efeitos sonoros sintetizados em tempo real via Web Audio API (som de 'sucesso/resolvido', 'erro/falha' e 'tick de relógio'); 2) Melhore a responsividade dos cartões de resposta para telas touch; 3) Adicione uma explicação didática detalhada ao final de cada rodada com opção de salvar o recorde localmente no localStorage."*
- **Resposta da IA:**
  Implementação da classe de síntese sonora com osciladores de áudio nativos, layout responsivo em Grid flexível com área de toque mínima de 48px e sistema de persistência com `localStorage`.
- **Validação do Aluno / Decisão:**
  Correção validada com sucesso, aumentando o engajamento e a acessibilidade.

---

### 📝 Prompt 4 (PEDIDO DE CORREÇÃO & ACESSIBILIDADE): Player de Vídeo e Transcrição Interativa
- **Entrada (Prompt do Usuário):**
  > *"Para atender às diretrizes do edital, o vídeo de pitch precisa ser o próprio aluno (não avatar) e ter legendas e transcrição acessível. O player de vídeo nativo do navegador não combina com a estética cinematográfica do site. Crie um player de vídeo customizado em estilo HUD de TI, com suporte a drag-and-drop de arquivo MP4 local (caso o avaliador queira testar um arquivo próprio), controles customizados, suporte a legendas .vtt e uma transcrição interativa sincronizada ao lado do vídeo, onde clicar em qualquer frase pula o vídeo para o segundo correspondente."*
- **Resposta da IA:**
  Desenvolvimento do componente `video-player.js`, estilização HUD com scanlines selecionáveis, parser de legendas WebVTT e ligação bidirecional entre o `currentTime` do vídeo e a transcrição interativa.
- **Validação do Aluno / Decisão:**
  Testado com vídeo de exemplo e legendas sincronizadas; atende 100% aos requisitos de acessibilidade e edital.

---

### 📝 Prompt 5 (PEDIDO DE EXPANSÃO & VERSÃO IMPRESSA): Ferramentas Interativas e Impressão A4
- **Entrada (Prompt do Usuário):**
  > *"Gostaria de superar o requisito de 2 funcionalidades adicionais e incluir três: 1) Um Terminal CLI interativo com comandos reais de rede (ping, ipconfig, tracert, neofetch e cenário de resolução de pane); 2) Um Laboratório Virtual de Diagnóstico de Bancada; 3) Uma Calculadora de Sub-redes IPv4. Além disso, quando o recrutador clicar em 'Imprimir / Salvar PDF', o site não pode imprimir o tema escuro com animações quebradas: forneça uma folha de estilo print.css com formatação A4 elegante, profissional e pronta para envio a departamentos de RH."*
- **Resposta da IA:**
  Criação dos módulos `terminal.js`, `hardware-lab.js`, `subnet-calc.js` e a folha de estilos `print.css` com regras rigorosas de paginação `@media print`, escondendo elementos de gamificação e exibindo uma versão executiva do currículo.
- **Validação do Aluno / Decisão:**
  Recrutadores agora têm a experiência interativa cinematográfica na web e a versão executiva tradicional em PDF com um único clique.
