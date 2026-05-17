const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8080;

http.createServer((req, res) => {
  let filePath = '.' + req.url;
  if (filePath === './') filePath = './index.html';
  
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'text/javascript'
  };
  
  const type = types[ext] || 'application/octet-stream';
  
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404);
      res.end('Page non trouvée');
    } else {
      res.writeHead(200, { 'Content-Type': type });
      res.end(content, 'utf-8');
    }
  });
}).listen(port);

console.log(`Serveur LinkRob Wiki en ligne sur http://localhost:${port}`);