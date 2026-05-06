const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema(
    {
        name : String , 
        email : String,
        number : Number , 
        dept : String,
        salary : Number 
    }
);

const Employee = mongoose .model("Employee" , employeeSchema);

module.exports = Employee; 