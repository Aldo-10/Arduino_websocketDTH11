const { WebSocketServer } = require('ws');

// Railway asigna automáticamente un puerto en la variable de entorno PORT
const PORT = process.env.PORT || 8080;
const wss = new WebSocketServer({ port: PORT });

console.log(`Servidor WebSocket corriendo en el puerto ${PORT}`);

wss.on('connection', (ws) => {
  console.log('Nuevo cliente conectado (Arduino o Web)');

  ws.on('message', (message) => {
    // Convertir el mensaje buffer a texto plano
    const dataString = message.toString();
    console.log('Mensaje recibido:', dataString);

    // Reenviar el mensaje a todos los clientes conectados menos al que lo envió
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === 1) {
        client.send(dataString);
      }
    });
  });

  ws.on('close', () => {
    console.log('Cliente desconectado');
  });
});
