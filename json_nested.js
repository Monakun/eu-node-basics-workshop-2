const http = require('http');

const port = process.argv[2];

const server = http.createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/json-nested') {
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
        !data.user ||
        !Array.isArray(data.user.roles)
      ) {
        res.writeHead(422);
        return res.end();
      }

      const result = {
        name: data.user.name,
        roleCount: data.user.roles.length,
        isAdmin: data.user.roles.includes('admin')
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