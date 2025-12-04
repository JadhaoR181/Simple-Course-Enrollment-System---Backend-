const Student = require("../models/Student");
const Course = require("../models/Course");

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.enrollStudent = async (req, res) => {
    try {
        const {studentId, courseId} = req.body;
        const student = await Student.findById(studentId);
        const course = await Course.findById(courseId);

        if(!student || !course){
            return res.status(404).json({message: "Student or Course not found"});
        }

        if(course.studentsEnrolled.length >= 30){
            return res.status(400).json({message: "Maximum Student Enrollment Limit is reached (30)"});
        }

        if(student.courseList.includes(courseId)){
            return res.status(400).json({message: "Student Already Enrolled"})
        }

        student.courseList.push(courseId);
        await student.save();

        course.studentsEnrolled.push(studentId);
        await course.save();

        res.json({message: "Student Enrolled Successfully!"});
    }
    catch (err){
        res.status(500).json({error: err.message});
    }
};