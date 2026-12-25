const Student = require('../models/Student');

const listStudents = async ({ search = '', className = '', page = 1, limit = 10 }) => {
  const filter = {};
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: 'i' } },
      { email: { $regex: search, $options: 'i' } },
      { studentId: { $regex: search, $options: 'i' } },
    ];
  }
  if (className) filter.className = className;

  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.max(1, Math.min(100, Number(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [items, total] = await Promise.all([
    Student.find(filter)
      .populate('course', 'code title')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum),
    Student.countDocuments(filter),
  ]);
  return { items, total, page: pageNum, limit: limitNum, pages: Math.ceil(total / limitNum) };
};

const getStudent = async (id) => {
  const student = await Student.findById(id).populate('course', 'code title');
  if (!student) {
    const err = new Error('Student not found');
    err.statusCode = 404;
    throw err;
  }
  return student;
};

const createStudent = async (data) => {
  const student = await Student.create(data);
  return student.populate('course', 'code title');
};

const updateStudent = async (id, data) => {
  const student = await Student.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  }).populate('course', 'code title');
  if (!student) {
    const err = new Error('Student not found');
    err.statusCode = 404;
    throw err;
  }
  return student;
};

const deleteStudent = async (id) => {
  const student = await Student.findByIdAndDelete(id);
  if (!student) {
    const err = new Error('Student not found');
    err.statusCode = 404;
    throw err;
  }
  return student;
};

module.exports = { listStudents, getStudent, createStudent, updateStudent, deleteStudent };
