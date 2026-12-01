/* ============================================================
   TERMINAL CLI INTERATIVO DE DIAGNÓSTICO DE REDES E SISTEMAS
   Ferramenta Adicional 1: Simulação realista de comandos técnicos
============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const terminalBody = document.getElementById('terminal-output');
  const inputEl = document.getElementById('terminal-input');
  const quickBtns = document.querySelectorAll('.quick-cmd-btn');

  if (!terminalBody || !inputEl) return;

  const history = [];
  let historyIndex = -1;

  function printLine(text, className = '') {
    const line = document.createElement('div');
    if (className) line.className = className;
    line.innerHTML = text;
    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function executeCommand(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    sounds.playBeep(650, 0.04, 'triangle');
    printLine(`<span style="color:#10b981;">admin@noc-terminal:~$</span> <span style="color:#fff;">${cmd}</span>`);

    history.push(cmd);
    historyIndex = history.length;

    const parts = cmd.split(' ');
    const main = parts[0].toLowerCase();
    const arg1 = parts[1] ? parts[1].toLowerCase() : '';

    switch (main) {
      case 'help':
      case 'ajuda':
        printLine(`
<span style="color:#00f0ff;">================= COMANDOS DISPONÍVEIS =================</span>
<span style="color:#e2e8f0;">- <strong>help</strong>: Exibe esta lista de comandos.</span>
<span style="color:#e2e8f0;">- <strong>ipconfig</strong> ou <strong>ipconfig /all</strong>: Exibe configurações de adaptadores IPv4, MAC e Gateway.</span>
<span style="color:#e2e8f0;">- <strong>ping &lt;host&gt;</strong>: Testa latência e conectividade ICMP (ex: ping 8.8.8.8 ou ping gateway).</span>
<span style="color:#e2e8f0;">- <strong>tracert &lt;host&gt;</strong>: Rastreia a rota de pacotes salto a salto pela rede.</span>
<span style="color:#e2e8f0;">- <strong>nslookup &lt;dominio&gt;</strong>: Consulta servidores DNS e registros de domínio.</span>
<span style="color:#e2e8f0;">- <strong>netstat -ano</strong>: Lista conexões de rede e portas TCP/UDP em escuta.</span>
<span style="color:#e2e8f0;">- <strong>neofetch</strong>: Exibe informações visuais do sistema operacional do laboratório.</span>
<span style="color:#e2e8f0;">- <strong>diagnostico</strong>: Inicia simulação interativa de solução de pane de rede.</span>
<span style="color:#e2e8f0;">- <strong>matrix</strong>: Ativa chuva de código digital estilo Matrix.</span>
<span style="color:#e2e8f0;">- <strong>cls</strong> ou <strong>clear</strong>: Limpa a tela do terminal.</span>
        `);
        break;

      case 'ipconfig':
        if (arg1 === '/all' || arg1 === '-all') {
          printLine(`
Configuração de IP do Windows & Linux Subsystem:

Adaptador Ethernet Ethernet0 (Conexão Local de Alta Velocidade):
   Sufixo DNS específico da conexão . : rede.empresa.corp
   Descrição . . . . . . . . . . . . : Intel(R) I219-LM Gigabit Network Connection
   Endereço Físico (MAC) . . . . . . : 70-85-C2-4B-9E-11
   DHCP Habilitado . . . . . . . . . : Sim
   Configuração Automática Habilitada: Sim
   Endereço IPv4. . . . . . . . . . : <span style="color:#00f0ff;">192.168.10.45</span> (Preferencial)
   Máscara de Sub-rede . . . . . . . : 255.255.255.0 (/24)
   Concessão Obtida. . . . . . . . . : Terça-feira, 24 de Novembro de 2026 08:30:00
   Concessão Expira. . . . . . . . . : Quarta-feira, 25 de Novembro de 2026 08:30:00
   Gateway Padrão. . . . . . . . . . : <span style="color:#34d399;">192.168.10.1</span>
   Servidor DHCP . . . . . . . . . . : 192.168.10.1 (pfSense Core Firewall)
   Servidores DNS. . . . . . . . . . : 1.1.1.1, 8.8.8.8, 192.168.10.1
   NetBIOS sobre Tcpip . . . . . . . : Habilitado
          `);
        } else {
          printLine(`
Adaptador Ethernet Conexão Local:
   Endereço IPv4. . . . . . . . . . : 192.168.10.45
   Máscara de Sub-rede . . . . . . . : 255.255.255.0
   Gateway Padrão. . . . . . . . . . : 192.168.10.1
          `);
        }
        break;

      case 'ping':
        const target = arg1 || '8.8.8.8';
        printLine(`Disparando ${target} com 32 bytes de dados:`);
        let count = 0;
        const interval = setInterval(() => {
          count++;
          const latency = Math.floor(Math.random() * 8) + 12;
          printLine(`Resposta de ${target}: bytes=32 tempo=${latency}ms TTL=117`);
          sounds.playBeep(800, 0.02, 'sine', 0.03);

          if (count >= 4) {
            clearInterval(interval);
            printLine(`
Estatísticas do Ping para ${target}:
    Pacotes: Enviados = 4, Recebidos = 4, Perdidos = 0 (0% de perda),
Aproximação dos tempos de ida e volta em milissegundos:
    Mínimo = 12ms, Máximo = 19ms, Média = 15ms
            `);
          }
        }, 350);
        break;

      case 'tracert':
      case 'traceroute':
        const traceTarget = arg1 || 'google.com';
        printLine(`Rastreando a rota para ${traceTarget} com no máximo 30 saltos:\n`);
        const hops = [
          ' 1    <1 ms    <1 ms    <1 ms  192.168.10.1 [gw-pfsense.corp]',
          ' 2    3 ms     2 ms     2 ms  10.200.0.1 [borda-provedor.net]',
          ' 3    8 ms     7 ms     9 ms  172.16.4.254 [backbone-metro.embratel.net]',
          ' 4    14 ms    15 ms    14 ms  142.250.231.78 [google-edge-sp.net]',
          ' 5    15 ms    14 ms    15 ms  dns.google [8.8.8.8]'
        ];
        hops.forEach((h, i) => {
          setTimeout(() => {
            printLine(h);
            sounds.playBeep(900, 0.02, 'sine', 0.02);
            if (i === hops.length - 1) {
              printLine('\nRastreamento concluído com sucesso.');
            }
          }, (i + 1) * 400);
        });
        break;

      case 'nslookup':
        const domain = arg1 || 'google.com';
        printLine(`
Servidor:  cloudflare-dns.com
Address:  1.1.1.1

Nome:    ${domain}
Addresses:  142.250.190.46, 2800:3f0:4001:828::200e
Aliases:  www.${domain}
        `);
        break;

      case 'netstat':
        printLine(`
Conexões Ativas

  Proto  Endereço Local          Endereço Externo        Estado          PID
  TCP    0.0.0.0:80              0.0.0.0:0               LISTENING       1420 (Apache/GLPI)
  TCP    0.0.0.0:443             0.0.0.0:0               LISTENING       1420 (SSL/HTTPS)
  TCP    0.0.0.0:3389            0.0.0.0:0               LISTENING       984  (TermService RDP)
  TCP    0.0.0.0:3306            0.0.0.0:0               LISTENING       1180 (MariaDB)
  TCP    192.168.10.45:51240     142.250.190.46:443      ESTABLISHED     3840 (Navegador)
  UDP    0.0.0.0:53              *:*                                     640  (DNS Resolver)
        `);
        break;

      case 'neofetch':
        printLine(`
<span style="color:#00f0ff;">         _,met$$$$$gg.</span>           <strong style="color:#fff;">aluno@noc-lab-suporte</strong>
<span style="color:#00f0ff;">      ,g#@@@@@@@@@@@@@@p.</span>        ---------------------
<span style="color:#00f0ff;">     g@@@#"'        '"#@@@b.</span>     <strong>SO:</strong> Debian GNU/Linux 12 (Bookworm) x86_64
<span style="color:#00f0ff;">    g@@@'     _      _  '@@@g</span>    <strong>Kernel:</strong> 6.1.0-21-amd64
<span style="color:#00f0ff;">   :@@@:     / \\    / \\   :@@@:</span>  <strong>Uptime:</strong> 18 dias, 4 horas, 32 mins
<span style="color:#00f0ff;">   :@@@:    (   )  (   )  :@@@:</span>  <strong>Pacotes:</strong> 1420 (dpkg)
<span style="color:#00f0ff;">    @@@b     \\_/    \\_/   d@@@</span>   <strong>Shell:</strong> bash 5.2.15
<span style="color:#00f0ff;">    '@@@b.              ,d@@@'</span>   <strong>Resolução:</strong> 1920x1080 @ 144Hz
<span style="color:#00f0ff;">     '#@@@@p.________.d@@@@#'</span>    <strong>CPU:</strong> Intel Core i7-12700H (16) @ 4.700GHz
<span style="color:#00f0ff;">       '#@@@@@@@@@@@@@@@#'</span>       <strong>GPU:</strong> NVIDIA GeForce RTX 3060 Mobile
<span style="color:#00f0ff;">          '"#@@@@@@@@#'"</span>         <strong>Memória:</strong> 8214MiB / 32048MiB (25%)
        `);
        break;

      case 'diagnostico':
        printLine(`
<span style="color:#f59e0b;">[INICIANDO CENÁRIO DE DIAGNÓSTICO INTERATIVO...]</span>
Problema reportado: "Estação de trabalho 192.168.10.72 relata perda de comunicação com o servidor de banco de dados."
Passo 1: Verificando tabela ARP local...
  [OK] Gateway 192.168.10.1 mapeado para MAC 00:08:a2:09:41:c3
Passo 2: Disparando teste de porta TCP 3306 (MySQL/MariaDB)...
  <span style="color:#34d399;">[CONECTADO] Porta 3306 respondendo em 2ms.</span>
Passo 3: Verificando integridade das regras de firewall...
  <span style="color:#00f0ff;">[DIAGNÓSTICO CONCLUÍDO] O serviço está ativo. O erro no cliente era causado por usuário/senha incorretos informados na string ODBC.</span>
        `);
        sounds.playSuccess();
        break;

      case 'matrix':
        printLine('<span style="color:#10b981;">Conectando ao mainframe... Inicializando fluxo criptográfico:</span>');
        for (let i = 0; i < 5; i++) {
          setTimeout(() => {
            const randomHex = Array.from({ length: 48 }, () => Math.floor(Math.random() * 16).toString(16)).join(' ');
            printLine(`<span style="color:#10b981; font-size:0.75rem;">${randomHex}</span>`);
            sounds.playBeep(900 + Math.random() * 500, 0.02, 'square', 0.02);
          }, i * 200);
        }
        break;

      case 'cls':
      case 'clear':
        terminalBody.innerHTML = '';
        printLine('<span style="color:#64748b;">Terminal limpo. Digite <strong>help</strong> para listar os comandos.</span>');
        break;

      default:
        printLine(`<span style="color:#f43f5e;">Comando não reconhecido: "${cmd}". Digite <strong>help</strong> para ver a lista de comandos suportados.</span>`);
        sounds.playError();
        break;
    }
  }

  inputEl.addEventListener('keydown', (e) => {
    sounds.playKeyClick();

    if (e.key === 'Enter') {
      const val = inputEl.value;
      inputEl.value = '';
      executeCommand(val);
    } else if (e.key === 'ArrowUp') {
      if (history.length > 0 && historyIndex > 0) {
        historyIndex--;
        inputEl.value = history[historyIndex];
      }
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < history.length - 1) {
        historyIndex++;
        inputEl.value = history[historyIndex];
      } else {
        historyIndex = history.length;
        inputEl.value = '';
      }
      e.preventDefault();
    }
  });

  quickBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const cmd = btn.getAttribute('data-cmd');
      if (cmd) {
        executeCommand(cmd);
      }
    });
  });

  // Mensagem inicial de boas-vindas do terminal
  printLine(`
<span style="color:#00f0ff;">SISTEMA DE DIAGNÓSTICO NOC v3.4 [Ambiente Suporte N1/N2]</span>
Digite <span style="color:#34d399;">help</span> ou clique nos botões rápidos abaixo para executar os testes de rede.
  `);
});
