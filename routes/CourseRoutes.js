const express = require("express");
const router = express.Router();

const {
    createCourse,
    getAllCourse,
    getCourseById
} = require("../controllers/CourseController");

router.post("/create", createCourse);

router.get("/", getAllCourse);

router.get("/:id", getCourseById);

module.exports = router;