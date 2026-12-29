/* eslint-disable @typescript-eslint/no-require-imports */
// Startup file for hosts that run a Node app from a single file
// (for example cPanel "Setup Node.js App"). Same as `npm start`.
const { createServer } = require("http");
const next = require("next");

process.env.NODE_ENV = "production";
const port = process.env.PORT || 3000; // a number, or a socket path given by the host

const app = next({ dev: false, dir: __dirname });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, () => {
    console.log(`> Ali Programmers website running on ${port}`);
  });
});
