const express = require('express');

const app = express();
const port = process.env.PORT || 3000;

app.disable('x-powered-by');

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/\//g, '&#x2F;');
}

app.get('/safe-api', (req, res) => {
  res.type('text/plain').send(`Data received safely: ${escapeHtml(req.query.data)}`);
});

app.get('/', (req, res) => {
  res.send('Hello DevSecOps World!!');
});

app.start = function start(portOverride) {
  if (!process.env.APP_SECRET) {
    console.warn('Warning: APP_SECRET is not set');
  }

  const listenPort = portOverride === undefined ? port : portOverride;
  const server = app.listen(listenPort, () => {
    console.log(`App listening at http://localhost:${server.address().port}`);
  });

  return server;
};

module.exports = app;
