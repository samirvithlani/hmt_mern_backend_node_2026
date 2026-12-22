const express = require("express");
const app = express()
require("dotenv").config()
app.use(express.json()) //allowing json data in request
const DbConnection = require("./src/utils/DBConnection")
DbConnection() //function call

//routes require
const userRoutes = require("./src/routes/UserRoutes")
app.use(userRoutes)





//const PORT = 3000;
const PORT = process.env.PORT | 3000;
//server create
app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});
