const http = require ("http");
const server = http.createServer((req,res) => {
    if(req.url == "/") {
        res.end("Welcome to HomePage");
    }
    else if(req.url == "/about"){
        res.end("Welcome to About Page");
    }
    else if(req.url == "/cart"){ 
        res.end("Welcome to Cart Page");
    }
});

server.listen(8081, () => {
    console.log("running in 8081");
}
);