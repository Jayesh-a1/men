const express = require('express');
const { show, addproduct, deleteproduct } = require('../controller/productcontroller');
const route = express.Router();
route.get("/", show);
route.get("/add",(req,resp) => {
    resp.render("add")
})
route.post("/addproduct",addproduct);
route.get("/delete/:id", deleteproduct);
module.exports=route;