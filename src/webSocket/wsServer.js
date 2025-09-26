const WebSocket = require('ws');

function setupWs(server) {
  // Criando servidor WebSocket atrelado ao servidor HTTP existente
  const wss = new WebSocket.Server({ server });

  wss.on('connection', (ws) => {
    console.log('Novo cliente WebSocket conectado');

    ws.on('message', (message) => {
      console.log('Mensagem recebida do cliente:', message.toString());

      // Aqui você pode enviar algo de volta
      ws.send(`Servidor recebeu: ${message}`);
    });

    ws.on('close', () => {
      console.log('Cliente WebSocket desconectado');
    });

    ws.send('Conexão WebSocket estabelecida com sucesso!');
  });

  return wss;
}

module.exports = { setupWs };