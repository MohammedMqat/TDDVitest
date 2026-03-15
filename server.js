  import http from 'http'
  import router from './router'
module.exports = server
const server = http.createServer(router);
const port = 3000;
server.listen(port, () => {
  console.log(`server is listening on port ${port} .Ready
     to accept requests!`);
});
  export default server