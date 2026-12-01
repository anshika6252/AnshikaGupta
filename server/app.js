const http = require('http'); // built-in module in node.js for creating HTTP servers
// require to import the built-in 'http' module in Node.js, which provides functionality for creating HTTP servers and
//  handling HTTP requests and responses.

const server = http.createServer((req, res) => { //createserver
    res.end("we are running server on prot 8080"); //this line sends a response back to the client with the message "we are running server on port 8080"
});
server.listen(8080, () => {    //listen on port 8080
    console.log("running in 8080");  //8080 is the port number on which the server is listening for incoming requests
});


 // the callback sunction will rum whenever a request comes to the server, and it will send a response back to the client with the message "we are running server on port 8080". The server will listen for incoming requests on port 8080, and when it starts listening, it will log "running in 8080" to the console.
 // it receives two important objects:
 // req and res