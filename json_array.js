const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/json-array') {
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

      if (!Array.isArray(data.numbers)) {
        res.writeHead(422);
        return res.end();
      }

      if (!data.numbers.every(n => typeof n === 'number')) {
        res.writeHead(422);
        return res.end();
      }

      const count = data.numbers.length;
      const sum = data.numbers.reduce((a, b) => a + b, 0);
      const average = count === 0 ? 0 : sum / count;

      res.writeHead(200, {
        'Content-Type': 'application/json'
      });

      res.end(JSON.stringify({
        count,
        sum,
        average
      }));
    } catch {
      res.writeHead(400);
      res.end();
    }
  });
});

server.listen(port);