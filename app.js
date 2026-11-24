const express = require("express");
const app = express()
const DbConnection = require("./src/utils/DBConnection")
DbConnection() //function call

//routes require
const userRoutes = require("./src/routes/UserRoutes")
app.use(userRoutes)




const PORT = 3000;
//server create
app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});
