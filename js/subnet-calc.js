/* ============================================================
   CALCULADORA DE SUB-REDES IPV4 PARA TÉCNICOS DE SUPORTE
   Ferramenta Adicional 3: Cálculo preciso de redes e máscaras
============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const ipInput = document.getElementById('calc-ip-input');
  const maskSelect = document.getElementById('calc-cidr-select');
  const calcBtn = document.getElementById('calc-subnet-btn');

  const resNet = document.getElementById('res-network-ip');
  const resBroadcast = document.getElementById('res-broadcast-ip');
  const resFirstHost = document.getElementById('res-first-host');
  const resLastHost = document.getElementById('res-last-host');
  const resUsable = document.getElementById('res-usable-hosts');
  const resNetmaskDec = document.getElementById('res-netmask-dec');
  const resNetmaskBin = document.getElementById('res-netmask-bin');
  const resClass = document.getElementById('res-net-class');

  if (!ipInput || !maskSelect || !calcBtn) return;

  function ipToInt(ipStr) {
    return ipStr.split('.').reduce((acc, octet) => (acc << 8) + parseInt(octet, 10), 0) >>> 0;
  }

  function intToIp(intVal) {
    return [
      (intVal >>> 24) & 255,
      (intVal >>> 16) & 255,
      (intVal >>> 8) & 255,
      intVal & 255
    ].join('.');
  }

  function intToBinaryStr(intVal) {
    return [
      ((intVal >>> 24) & 255).toString(2).padStart(8, '0'),
      ((intVal >>> 16) & 255).toString(2).padStart(8, '0'),
      ((intVal >>> 8) & 255).toString(2).padStart(8, '0'),
      (intVal & 255).toString(2).padStart(8, '0')
    ].join('.');
  }

  function calculateSubnet() {
    const rawIp = ipInput.value.trim();
    const cidr = parseInt(maskSelect.value, 10);

    // Validação de formato IPv4
    const ipPattern = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipPattern.test(rawIp)) {
      alert('Por favor, informe um endereço IPv4 válido (ex: 192.168.1.100).');
      return;
    }

    const octets = rawIp.split('.').map(Number);
    if (octets.some(o => o < 0 || o > 255)) {
      alert('Cada octeto do IPv4 deve estar entre 0 e 255.');
      return;
    }

    const ipInt = ipToInt(rawIp);
    const maskInt = cidr === 0 ? 0 : (~0 << (32 - cidr)) >>> 0;
    const networkInt = (ipInt & maskInt) >>> 0;
    const broadcastInt = (networkInt | (~maskInt >>> 0)) >>> 0;

    const firstHostInt = cidr >= 31 ? networkInt : networkInt + 1;
    const lastHostInt = cidr >= 31 ? broadcastInt : broadcastInt - 1;

    let usableHosts = 0;
    if (cidr === 32) usableHosts = 1;
    else if (cidr === 31) usableHosts = 2; // Ponto-a-ponto RFC 3021
    else usableHosts = Math.pow(2, 32 - cidr) - 2;

    // Determinar Classe
    let ipClass = 'Privado / Custom';
    const firstOctet = octets[0];
    if (firstOctet >= 1 && firstOctet <= 126) ipClass = 'Classe A';
    else if (firstOctet === 127) ipClass = 'Loopback (127.0.0.1)';
    else if (firstOctet >= 128 && firstOctet <= 191) ipClass = 'Classe B';
    else if (firstOctet >= 192 && firstOctet <= 223) ipClass = 'Classe C';
    else if (firstOctet >= 224 && firstOctet <= 239) ipClass = 'Classe D (Multicast)';
    else if (firstOctet >= 240 && firstOctet <= 255) ipClass = 'Classe E (Experimental)';

    // Atualizar tabela de resultados
    if (resNet) resNet.textContent = `${intToIp(networkInt)} /${cidr}`;
    if (resBroadcast) resBroadcast.textContent = intToIp(broadcastInt);
    if (resFirstHost) resFirstHost.textContent = intToIp(firstHostInt);
    if (resLastHost) resLastHost.textContent = intToIp(lastHostInt);
    if (resUsable) resUsable.textContent = usableHosts.toLocaleString('pt-BR');
    if (resNetmaskDec) resNetmaskDec.textContent = intToIp(maskInt);
    if (resNetmaskBin) resNetmaskBin.textContent = intToBinaryStr(maskInt);
    if (resClass) resClass.textContent = ipClass;

    sounds.playBeep(900, 0.05, 'triangle');
  }

  calcBtn.addEventListener('click', calculateSubnet);
  maskSelect.addEventListener('change', calculateSubnet);
  ipInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') calculateSubnet();
  });

  // Executar cálculo padrão na inicialização
  calculateSubnet();
});
