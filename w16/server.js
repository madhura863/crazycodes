const express = require("express");
const fs = require("fs");


const app = express();
//app.use(express.json());

app.use(express.static("public"));


app.get("/data", (req, res) => {
  try {
    const d = fs.readFileSync("data.json", "utf8");
    res.json(JSON.parse(d));
  } catch (error) {
    res.status(500).send("Error reading file");
  }
});

app.listen(3000, () => {
  console.log(`Server running on port http://localhost:3000 `);
});
