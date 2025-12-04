const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    courseId: {
        type: String,
        unique: true,
        required: true
    },
    courseName:{
        type: String,
        required: true
    },
    studentsEnrolled:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student"
    }],
    teachersAssigned: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teacher"
    }]

})

module.exports = mongoose.model("Course", courseSchema);
