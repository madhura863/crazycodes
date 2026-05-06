const express = require('express');
const router = express.Router();
const Employee = require('../models/employeeModel');

router.get("/add" , async (req, res) => {
    await Employee.create({
        name : "abc",
        email : "abc@example.com",
        number :12245466656,
        dept : "IT",
        salary :50000
    });
    res.send("Employee Added");
});

router.get("/employees" , async (req, res) => {
    const employees = await Employee.find();
    res.send(employees);
})

router.get("/update", async (req, res) => {
    await Employee.updateOne(
        { name: "Rahul" },
        { salary: 70000 }
    );
    res.send("Employee Updated");
});

router.get('/delete', async (req, res) => {
    await Employee.deleteOne({ name : "abc"});

    res. send("Employee Deleted ");
})

module.exports = router;