const express = require("express");
const mongoose = require("mongoose");
const studentsRoute = require("./routes/StudentRoutes");
const teacherRoute = require("./routes/TeacherRoutes");
const courseRoute = require("./routes/CourseRoutes");


require("dotenv").config();

const app = express();
app.use(express.json());

app.get("/", (req, res) =>{
    res.status(201).json({
        message: "API is running!"
    });
});
app.use("/api/students", studentsRoute);
app.use("/api/teachers", teacherRoute);
app.use("/api/courses", courseRoute);


mongoose.connect(
    process.env.MONGO_URL,{
    }
).then(()=> console.log("MongoDB Connected Successfully"))
.catch((err)=> console.log("Connection Failed", err));

const PORT = 5000;
app.listen(PORT, ()=>{
    console.log(`Server Running Successfull on http://localhost:${PORT}`);
})
