const express=require("express");
const router=express.Router();
const Book=require("../models/bookModel");

router.get("/add", async(req , res) => {
    const book=new Book({
        title : "abc",
        author : "xyz",
        price :500,
        type : "pqr"
    });
    await book.save();
    res.send("Book Added");
});

router.get("/books" , async(req, res) =>{
    const books= await Book.find();
    res.send(books);
});

router.get("/update", async(req, res)=>{
    await  Book.updateOne(
        {title : "xyz"},
        {price : 700}
    );
    res.send("Book Updated");
});

router.get("/delete" , async(req, res) => {
    await Book.deleteOne({title : "xyz"})
    res.send("Book deleted");
});

module.exports=router;