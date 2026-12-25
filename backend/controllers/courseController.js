const asyncHandler = require('express-async-handler');
const courseService = require('../services/courseService');

const list = asyncHandler(async (req, res) => {
  const result = await courseService.listCourses(req.query);
  res.status(200).json(result);
});

const getOne = asyncHandler(async (req, res) => {
  const course = await courseService.getCourse(req.params.id);
  res.status(200).json(course);
});

const create = asyncHandler(async (req, res) => {
  const course = await courseService.createCourse(req.body);
  res.status(201).json(course);
});

const update = asyncHandler(async (req, res) => {
  const course = await courseService.updateCourse(req.params.id, req.body);
  res.status(200).json(course);
});

const remove = asyncHandler(async (req, res) => {
  await courseService.deleteCourse(req.params.id);
  res.status(200).json({ message: 'Course deleted' });
});

module.exports = { list, getOne, create, update, remove };
