//Import express module
const express = require('express');
//Create an app instance of express
const app = express();
const port = 8080;

//Define a route handler
app.get("/", (req, res) => {
    res.send("Hello World!");
});
app.get("/ip", (req, res) => {
    res.send(`My IP Address is:
            IPv4: 88.97.164.72 `);
});
app.get("/About", (req, res) => {
    res.send(`My name is: Ojo Mu'adh.`);
});
//Start the server
app.listen(port,() => {
    console.log(`Server is running on port ${port}`)
});


