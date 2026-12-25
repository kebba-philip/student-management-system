const Course = require('../models/Course');

const listCourses = async ({ search = '', page = 1, limit = 10 }) => {
  const filter = {};
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { code: { $regex: search, $options: 'i' } },
      { teacherName: { $regex: search, $options: 'i' } },
    ];
  }
  const pageNum = Math.max(1, Number(page));
  const limitNum = Math.max(1, Math.min(100, Number(limit)));
  const skip = (pageNum - 1) * limitNum;

  const [items, total] = await Promise.all([
    Course.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limitNum),
    Course.countDocuments(filter),
  ]);
  return { items, total, page: pageNum, limit: limitNum, pages: Math.ceil(total / limitNum) };
};

const getCourse = async (id) => {
  const course = await Course.findById(id);
  if (!course) {
    const err = new Error('Course not found');
    err.statusCode = 404;
    throw err;
  }
  return course;
};

const createCourse = async (data) => Course.create(data);

const updateCourse = async (id, data) => {
  const course = await Course.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
  if (!course) {
    const err = new Error('Course not found');
    err.statusCode = 404;
    throw err;
  }
  return course;
};

const deleteCourse = async (id) => {
  const course = await Course.findByIdAndDelete(id);
  if (!course) {
    const err = new Error('Course not found');
    err.statusCode = 404;
    throw err;
  }
  return course;
};

module.exports = { listCourses, getCourse, createCourse, updateCourse, deleteCourse };
