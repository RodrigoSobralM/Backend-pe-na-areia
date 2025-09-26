const http = require('http');
const { createApp } = require('./app');
const { setupWs } = require('./websocket/wsServer');

async function start() {
  const app = await createApp();
  const server = http.createServer(app);

  setupWs(server);

  const port = 3000
  
  server.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

start().catch(err => {
  console.error('Failed to start server', err);
  process.exit(1);
});