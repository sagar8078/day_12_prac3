const express = require('express');

const server = express();

server.get('/', (req, res)=>{
    res.send("respnse has been sent");
});


server.get('/contact', (req, res)=>{
    res.send("contact page ");
});

server.listen(9000, ()=>{

    console.log("server running on 9000");
    
});