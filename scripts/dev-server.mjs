import http from 'node:http';
import { Readable } from 'node:stream';
import worker from '../worker/index.js';

const port = Number(process.env.PORT || 3000);
const server = http.createServer(async (incoming, outgoing) => {
  try {
    const origin = `http://localhost:${port}`;
    const options = { method: incoming.method, headers: incoming.headers };
    if (!['GET', 'HEAD'].includes(incoming.method)) {
      options.body = Readable.toWeb(incoming);
      options.duplex = 'half';
    }
    const response = await worker.fetch(new Request(new URL(incoming.url, origin), options), process.env);
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    if (response.body) Readable.fromWeb(response.body).pipe(outgoing);
    else outgoing.end();
  } catch (err) {
    console.error('Local request failed:', err.message);
    if (!outgoing.headersSent) outgoing.writeHead(500, { 'content-type': 'text/plain' });
    outgoing.end('Local server error');
  }
});
const host = process.env.RENDER ? '0.0.0.0' : '127.0.0.1';
server.listen(port, host, () => console.log(`FaceFinish listening on ${host}:${port}`));
