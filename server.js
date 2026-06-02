const http = require('http');
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Bravo, ton serveur Node.js dans Docker fonctionne a merveille !');
});
server.listen(3000);
console.log('Serveur demarre sur le port 3000');