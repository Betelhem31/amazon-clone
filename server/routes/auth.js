const express = require("express"); //import express module

const authRouter = express.Router(); //create a new router instance

authRouter.post('/api/signup', (req, res) => {
    console.log(req.body); //log the request body to the console
    //get the data from client 
    //post to the database
    //then return to user -- sucess messae
});

module.exports = authRouter; //export the auth router can be used anywhere