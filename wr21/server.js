const express=require("express");
const connectDB=require("./config/db");
const router=require("./routes/bookRoutes");
const app=express();

connectDB();

app.use(express.json());

app.use("/",router);

app.listen(3000,()=>{
    console.log("server is running on http://localhost:3000")
});