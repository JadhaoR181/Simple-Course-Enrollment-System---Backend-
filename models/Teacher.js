const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  courseAssigned: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course",
  }],
  userType: {
    type: String,
    default: "Teacher",
  },
});

module.exports = mongoose.model("Teacher", teacherSchema);
