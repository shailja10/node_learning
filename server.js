const http = require('http');

const server = http.createServer((req,res) => {
    if(req.url === "/test") {
       return res.end("This a test response"); 
    }
    return res.end("Hello World this is shailja's server");
});
server.listen("2000");

