const express = require("express");
const router = express.Router();

const {
    createTeacher,
    assignTeacher
} = require("../controllers/TeacherController");

router.post("/create", createTeacher);

router.post("/assign", assignTeacher);

module.exports = router;