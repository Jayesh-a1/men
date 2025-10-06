const mongoose = require('mongoose');
const productschema = mongoose.Schema({
    productname:String,
    category:String,
    price:Number
})
const productmodel=mongoose.model("productdata",productschema);
module.exports=productmodel;