//imports from package 
const express = require("express"); //import

//import from other files
const authRouter = require("./routes/auth"); //import auth router

//init
const PORT = 3000; //port number
const app = express(); //creating an instance of express 

//middle ware
//client - middleware - server - client -- not real time communication
app.use(authRouter)






app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
