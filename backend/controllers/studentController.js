const asyncHandler = require('express-async-handler');
const studentService = require('../services/studentService');

const list = asyncHandler(async (req, res) => {
  const result = await studentService.listStudents(req.query);
  res.status(200).json(result);
});

const getOne = asyncHandler(async (req, res) => {
  const student = await studentService.getStudent(req.params.id);
  res.status(200).json(student);
});

const create = asyncHandler(async (req, res) => {
  const student = await studentService.createStudent(req.body);
  res.status(201).json(student);
});

const update = asyncHandler(async (req, res) => {
  const student = await studentService.updateStudent(req.params.id, req.body);
  res.status(200).json(student);
});

const remove = asyncHandler(async (req, res) => {
  await studentService.deleteStudent(req.params.id);
  res.status(200).json({ message: 'Student deleted' });
});

module.exports = { list, getOne, create, update, remove };
