const http = require('http');

const port = 3027;

const server = http.createServer((req,res)=>{
    res.writeHead(200,{'Content-Type' : 'text/plain'});
    res.end('Aqui se muestra un texto plano de tarea');

});

server.listen(port,()=>{
    console.log(`Servidor: http://127.0.0.1:${port}`);

});