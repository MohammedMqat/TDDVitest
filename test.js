

import request from 'supertest'
  import server from './server.js'
import { test,expect } from 'vitest'
test('GET /elephant returns 404' , () => {
  request (server)
.get('/elephant')
.expect (404)
  .end(function(err, res) {
    if (err) throw err;})
})