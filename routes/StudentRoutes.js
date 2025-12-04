const express = require("express");
const router = express.Router();

const{
    createStudent,
    enrollStudent,
} = require("../controllers/StudentController");

router.post("/create", createStudent);

router.post("/enroll", enrollStudent);

module.exports = router;