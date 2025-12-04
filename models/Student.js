const mongoose = require("mongoose");

const studentSchema =  new mongoose.Schema({
    name:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        trim: true
    },
    courseList:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course"

    }],
    userType:{
    type: String,
    default: "student"

    }
})

module.exports = mongoose.model("Student", studentSchema);