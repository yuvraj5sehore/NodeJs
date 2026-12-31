const http = require('http')
const fs = require(fs);
const path = require('path')


const port = 3000

const server = http.createServer((req , res) =>{
    req.url === '/' => 'index.html'
})

server.listen(port, () =>{
   console.log(`server is listening on port ${port}`)
})