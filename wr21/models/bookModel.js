const mongoose=require("mongoose");

const bookschema=new mongoose.Schema({
    title : String,
    author : String,
    price : Number,
    type : String
});

module.exports=mongoose.model("Book", bookschema);