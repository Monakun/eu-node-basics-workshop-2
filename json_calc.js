const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/json-calc') {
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
        data.a === undefined ||
        data.b === undefined ||
        data.operation === undefined
      ) {
        res.writeHead(422);
        return res.end();
      }

      let result;

      switch (data.operation) {
        case 'add':
          result = data.a + data.b;
          break;

        case 'subtract':
          result = data.a - data.b;
          break;

        case 'multiply':
          result = data.a * data.b;
          break;

        case 'divide':
          if (data.b === 0) {
            res.writeHead(400);
            return res.end();
          }
          result = data.a / data.b;
          break;

        default:
          res.writeHead(400);
          return res.end();
      }

      res.writeHead(200, {
        'Content-Type': 'application/json'
      });

      res.end(JSON.stringify({ result }));
    } catch {
      res.writeHead(400);
      res.end();
    }
  });
});

server.listen(port);