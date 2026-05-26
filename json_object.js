const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/json-object') {
    res.writeHead(404);
    return res.end();
  }

  let body = '';

  req.on('data', chunk => {
    body += chunk;
  });

  req.on('end', () => {
    try {
      const data = JSON.parse(body);

      if (
        data.name === undefined ||
        data.age === undefined ||
        typeof data.age !== 'number'
      ) {
        res.writeHead(422);
        return res.end();
      }

      const result = {
        greeting: `Hello ${data.name}`,
        isAdult: data.age >= 18
      };

      res.writeHead(200, {
        'Content-Type': 'application/json'
      });

      res.end(JSON.stringify(result));
    } catch {
      res.writeHead(400);
      res.end();
    }
  });
});

server.listen(port);