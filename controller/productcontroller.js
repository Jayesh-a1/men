const mongoose = require('mongoose');
const productmodel = require('../model/productmodel');
const addproduct = async ( req,resp) => {
     try {
        const data = new productmodel({
        productname:req.body.productname,
        category:req.body.category,
        price:req.body.price
    })
   const result=await data.save();
   resp.redirect("/") 
     } catch (error) {
        console.log(error);
        
     }
}

const show = async ( req,resp) => {
    try {
         const view = await productmodel.find()
    resp.render("look",{view});
    } catch (error) {
        console.log(error);
        
    }
}

 const deleteproduct =async ( req,resp) => {
 try {
        const del =  await productmodel.findByIdAndDelete(req.params.id )
resp.redirect("/")
 } catch (error) {
    console.log(error);
    
 }}


 module.exports={show,deleteproduct,addproduct,deleteproduct}