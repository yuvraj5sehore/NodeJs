const http = require('http')
const fs = require(fs);
const path = require('path')


const port = 3000;

const server = http.createServer((req , res) =>{
    const filePath = path.join(__dirname, req.url === "/" ? "index.html" : req.url);

    const extName = String(path.extName(filePath)).toLowerCase()

    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'text/javascript',
        '.png': 'text/png',
        
    }

    const contentType = mimeTypes[extName] || 'application/octet-stream';

    fs.readFile(filePath, () =>{
        if(err){
          if(err.code === "ENOENT"){
            res.writeHead(404,{"Content-Type":"text/html"});
            res.end("404: File Not Found BRoooo")
          }
        }else{
            res.writeHead(200,{'Content-Type': contentType})
        }
    })


})

server.listen(port, () =>{
   console.log(`server is listening on port ${port}`)
})