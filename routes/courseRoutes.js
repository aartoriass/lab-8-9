const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

// CREATE course
router.post("/", async (req, res) => {
  const course = await Course.create(req.body);
  res.json(course);
});

// READ all courses
router.get("/", async (req, res) => {
  const courses = await Course.find();
  res.json(courses);
});

// READ course by id
router.get("/:id", async (req, res) => {
  const course = await Course.findById(req.params.id);
  res.json(course);
});

// UPDATE course
router.put("/:id", async (req, res) => {
  await Course.updateOne(
    { _id: req.params.id },
    req.body
  );
  res.json({ message: "Course updated" });
});

// DELETE course
router.delete("/:id", async (req, res) => {
  await Course.deleteOne({ _id: req.params.id });
  res.json({ message: "Course deleted" });
});

module.exports = router;
