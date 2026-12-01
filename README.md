# ⚡ Currículo Digital Cinematográfico • Operador de Suporte Técnico

Projeto desenvolvido para atender integralmente ao edital de criação de currículo interativo e cinematográfico para **Operador de Suporte Técnico / Help Desk N1 & N2**, unindo design de ponta, animações e efeitos audiovisuais à demonstração prática de conhecimentos técnicos reais com **Inteligência Artificial aplicada em todas as etapas**.

---

## 🌟 Destaques do Projeto & Conformidade com o Edital

| Requisito do Edital | Como Foi Implementado no Projeto |
| :--- | :--- |
| **Identidade Visual & Efeitos Especiais** | Design no estilo Centro de Operações de Rede (NOC), canvas com partículas e topologia de nós de rede, glassmorphism e sintetizador de áudio procedural via Web Audio API (sem dependência de MP3 externos). |
| **Vídeo Pessoal (45 a 90s)** | Player de vídeo customizado estilo HUD, legendas WebVTT (`legendas.vtt`), transcrição interativa sincronizada (clique na frase para pular no vídeo), dropzone para carregar o MP4 real do aluno e tela de simulação em tempo real. |
| **Linha do Tempo de Evolução** | 5 marcos cronológicos com os módulos do curso: Hardware, Sistemas Operacionais, Redes de Computadores, Cibersegurança e Atendimento ITIL/GLPI. |
| **Conhecimentos Reais Verificáveis** | Matriz com filtros interativos em 5 áreas de atuação, medidores de proficiência prática e botões de inspeção de evidências técnicas. |
| **Pelo Menos 2 Trabalhos Práticos** | 1) Implantação de Central GLPI 10 & Inventário OCS; 2) Infraestrutura de Rede Corporativa & File Server Samba com VLANs e RAID 1; 3) Script de Automação de Manutenção em PowerShell. |
| **Minigame de Suporte Técnico** | *Help Desk Rush*: jogo com chamados reais (APIPA, DNS, Ransomware, bipes de POST de memória RAM, aquecimento de CPU e impressoras de rede), controle de tempo de SLA, satisfação do cliente, multiplicador de combo e feedback educativo. |
| **Pelo Menos 2 Funcionalidades Extras** | **3 funcionalidades entregues:** 1) Terminal CLI com comandos reais (`ping`, `ipconfig /all`, `tracert`, `nslookup`, `netstat`, `neofetch`, `matrix` e `diagnostico`); 2) Laboratório Virtual de Bancada de Hardware; 3) Calculadora de Sub-redes IPv4 CIDR. |
| **Imprimir ou Salvar em PDF** | Botão dedicado e folha de estilos `@media print` (`css/print.css`) que oculta os elementos do site e gera um currículo tradicional A4 contendo apenas as informações do candidato. |
| **Registro de Pelo Menos 5 Prompts IA** | Seção e modal documentando 5 prompts detalhados, contendo pedidos de correção de usabilidade, balanceamento sonoro, acessibilidade e expansão de ferramentas (`assets/docs/prompts-ia.md`). |
| **Responsividade & Acessibilidade** | Compatível com computadores, tablets e smartphones, com navegação fluida e teclas de atalho. |

---

## 📁 Estrutura de Arquivos do Projeto

```text
curriculo-suporte-tecnico/
├── index.html                   # Página principal com todas as seções, HUD e modais
├── README.md                    # Documentação do projeto e instruções de uso
├── css/
│   ├── style.css                # Sistema de design cyber, HUD e layout responsivo
│   ├── animations.css           # Keyframes de brilho, pulso neon, scanlines e equalizador
│   └── print.css                # Folha de estilo A4 executiva para impressão e PDF
├── js/
│   ├── app.js                   # Inicialização, sintetizador Web Audio API e navegação
│   ├── video-player.js          # Player de vídeo, sincronização de transcrição e dropzone
│   ├── minigame.js              # Lógica completa do jogo "Help Desk Rush"
│   ├── terminal.js              # Terminal CLI interativo de comandos de rede
│   ├── hardware-lab.js          # Laboratório virtual de diagnósticos de bancada
│   ├── subnet-calc.js           # Calculadora de sub-redes IPv4 e conversor CIDR
│   └── admin.js                 # Painel do aluno, autenticação (1234) e upload de foto
└── assets/
    ├── docs/
    │   └── prompts-ia.md        # Registro formal dos prompts utilizados com IA
    └── video/
        └── legendas.vtt         # Legendas no padrão WebVTT sincronizadas
```

---

## 🚀 Como Executar o Projeto Localmente

O projeto foi construído em **HTML5, CSS3 e JavaScript Moderno (Vanilla)**, o que significa que ele possui **zero dependências externas e não exige instalação de pacotes npm**:

1. Dê dois cliques no arquivo `index.html` para abri-lo diretamente em qualquer navegador moderno (Google Chrome, Microsoft Edge, Firefox, Brave, Safari).
2. Se preferir rodar em um servidor web local (Live Server no VS Code ou extensão similar), aponte para a pasta raiz `curriculo-suporte-tecnico/`.

---

## 🔒 Área do Aluno & Painel de Edição (Senha: 1234)

Para separar a experiência do público (visitantes e recrutadores) da sua área de personalização, o currículo conta com um **Painel de Edição Restrito**:

1. Clique no botão **`🔒 Área do Aluno`** no topo da página.
2. Digite a senha: **`1234`** (pelo teclado ou usando o teclado numérico virtual na tela).
3. No painel que abrir, você pode:
   - 📸 **Carregar sua foto de perfil real:** selecione qualquer imagem do seu computador; ela será exibida no card holográfico com moldura neon e salva no seu navegador (`localStorage`).
   - ✏️ **Alterar seus dados pessoais:** edite seu nome, cargo, resumo profissional, WhatsApp, e-mail, LinkedIn e GitHub.
   - 💾 **Salvar:** clique em *"Salvar e Atualizar Currículo"*; os dados são atualizados imediatamente tanto no site quanto na versão para impressão em PDF!
   - 🔒 **Bloquear / Sair:** retorna à visualização pública padrão.

---

## 🎬 Como Carregar seu Vídeo Pessoal (Pitch de 45 a 90s)

1. Grave seu vídeo na horizontal (16:9), falando com calma e naturalidade.
2. Para visualizá-lo no site:
   - **Opção A:** Arraste o arquivo `.mp4` diretamente para a caixa tracejada abaixo do player no site.
   - **Opção B:** Salve o arquivo com o nome `pitch-demo.mp4` dentro da pasta `assets/video/`.

---

## ✏️ Como Personalizar Seus Dados Pessoais

Abra o arquivo `index.html` em qualquer editor de texto (como VS Code ou Bloco de Notas) e substitua:
- O nome `"Alexandre Silva"` pelo **seu nome completo**.
- O e-mail `"contato.alexandre@email.com"` pelo **seu e-mail real**.
- O telefone `"(11) 98765-4321"` pelo **seu WhatsApp com DDD**.
- Os links de **LinkedIn** e **GitHub** pelos seus perfis.

---

## 🌐 Como Publicar Gratuitamente na Internet

Você pode disponibilizar seu currículo online em poucos minutos:
- **GitHub Pages:** Suba esta pasta para um repositório no seu GitHub, vá em *Settings > Pages* e ative o branch `main`.
- **Vercel ou Netlify:** Basta arrastar a pasta do projeto diretamente para o painel da Vercel ou Netlify para receber um link HTTPS público instantaneamente.
