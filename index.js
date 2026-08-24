const express = require("express");
const mongoose = require("mongoose");
const student = require("./models/student");

const app = express();

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("database connected.")
}).catch((error) => {
  console.log("MongoDB not connected - ", error)
})

app.get('/', (req, res)=>{
  res.send("<h1>Home Page<h1>");
})

app.get("/api/students", async (req, res) => {
  const students = await student.find();
  res.json(students);
})

const PORT = process.env.PORT || 3000
app.listen(PORT, ()=> {
  console.log("Server started on 3000 port");
})