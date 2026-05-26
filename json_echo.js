const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/json-echo') {
    res.writeHead(404);
    return res.end('Not Found');
  }

  let body = '';

  req.on('data', chunk => {
    body += chunk;
  });

  req.on('end', () => {
    if (!body) {
      res.writeHead(400);
      return res.end();
    }

    try {
      const json = JSON.parse(body);

      res.writeHead(200, {
        'Content-Type': 'application/json'
      });

      res.end(JSON.stringify(json));
    } catch {
      res.writeHead(400, {
        'Content-Type': 'text/plain'
      });

      res.end('Invalid JSON');
    }
  });
});

server.listen(port);