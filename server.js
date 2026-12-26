const http = require('http');

const PORT = 3000;

const routes = {
  '/home': 'Welcome to the home page',
  '/contact-us': 'Contact us',
  '/about': 'about us',
};

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const message = routes[pathname];

  res.writeHead(message ? 200 : 404, { 'Content-Type': 'text/plain' });
  res.end(message || 'Page not found');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
