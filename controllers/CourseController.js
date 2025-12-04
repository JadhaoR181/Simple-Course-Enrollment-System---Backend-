const Course = require("../models/Course");

exports.createCourse = async(req, res) =>{
    try{
        const course = await Course.create(req.body);
        res.status(201).json(course);

    }
    catch(err){
        res.status(500).json({error: err.message});
    }
};

exports.getAllCourse = async(req, res) =>{
    try{
        const courses = await Course.find()
        .populate("studentsEnrolled")
        .populate("teachersAssigned");

        res.json(courses);
    }
    catch(err){
        res.status(500).json({error: err.message});
    }
};

exports.getCourseById = async(req, res) =>{
    try{
        const course = await Course.findById(req.params.id)
        .populate("studentsEnrolled")
        .populate("teachersAssigned");

        if(!course){
            return res.status(404).json({message: "Course Not Found"});
        }

        res.json(course);
    }
    catch(err){
        res.status(500).json({error: err.message});
    }
};