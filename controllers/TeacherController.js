const Teacher = require("../models/Teacher");
const Course = require("../models/Course");

exports.createTeacher = async(req, res) =>{
    try{
        const teacher = await Teacher.create(req.body);
        res.status(201).json(teacher);

    }
    catch (err){
        res.status(500).json({error: err.message});
    }
};


exports.assignTeacher = async(req, res) =>{
    try{
        const {teacherId, courseId} = req.body;
        const teacher = await Teacher.findById(teacherId);
        const course = await Course.findById(courseId);

        if( !teacher || !course){
            return res.status(404).json({message: "Teacher or Course not found"});
        }

        if(teacher.courseAssigned.length >= 5){
           return res.status(400).json({message: " Teacher can be assigned maximum 5 courses"});
        }

        if(teacher.courseAssigned.includes(courseId)){
            return res.status(400).json({message: "Teacher already assigned to a course"});
        }

        teacher.courseAssigned.push(courseId);
        await teacher.save();

        course.teachersAssigned.push(teacherId);
        await course.save();

        res.json({message: "Teacher assigned successfully!"});
    }
    catch(err){
        res.status(500).json({error: err.message});
    }
}