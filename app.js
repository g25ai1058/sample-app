const http = require('http');

http.createServer((req, res) => {
    res.write("Hello from Auto-Scaled Cloud VM! This is created for the Assigment 3 of VCC, to be submitted by Harshita Gaur");
    res.end();
}).listen(3000);
