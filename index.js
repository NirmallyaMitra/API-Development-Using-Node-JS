const express = require("express");
const mongoose = require("mongoose");
const student = require("./models/student");
require("dotenv").config();

const app = express();

mongoose.connect(process.env.MONGO_URI).then(() => {
  console.log("database connected.")
}).catch((error) => {
  console.log("MongoDB not connected - ", error)
})

app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res)=>{
  res.send("<h1>Home Page<h1>");
})

app.get("/api/students", async (req, res) => {
  const students = await student.find();
  res.json(students);
})

// Show a Specific Students Detail
app.get("/api/show-student/:id", async (req, res) => {
  const stu = await student.findById(req.params.id);
  res.json(stu);
});

// Create a New Student
app.post("/api/add-student", async (req, res) => {
  const stu = await student.insertOne(req.body);
  res.json({message: "Student Record Saved Successfully."});
});

app.post("/api/update-student/:id", async (req, res) => {
  await student.findByIdAndUpdate(req.params.id, req.body);
  res.json({message: "Student Record Updated Successfully."});
});

// Delete a student
app.delete("/api/delete-student/:id", async (req, res) => {
  await student.deleteOne({ _id: req.params.id });
  res.json({message: "Student record deleted Successfully."});
});

const PORT = process.env.PORT || 3000
app.listen(PORT, ()=> {
  console.log("Server started on 3000 port");
})