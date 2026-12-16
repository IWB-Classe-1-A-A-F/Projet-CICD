const test = require('node:test');
const assert = require('node:assert');
const app = require('../app');

test('GET /health renvoie 200', async () => {
  const server = app.listen(0);
  try {
    const { port } = server.address();
    const res = await fetch(`http://localhost:${port}/health`);
    assert.strictEqual(res.status, 200); 
  } finally {
    server.close();                        
  }
});