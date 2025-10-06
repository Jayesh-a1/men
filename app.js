 const connectdb = require('./DB/db')
 connectdb;
 const express = require('express');
const route = require('./router/productrouter');
 const app = express();
 app.use(express.urlencoded({extended:true}))
 app.use(express.json())
 app.set("view engine","ejs");
 app.use("/",route);
app.listen(5000, () => {
    console.log("running");
    
})