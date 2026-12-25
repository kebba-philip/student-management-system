const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: [true, 'Student ID is required'],
      unique: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    age: {
      type: Number,
      required: [true, 'Age is required'],
      min: [5, 'Age must be at least 5'],
      max: [100, 'Age must be at most 100'],
    },
    className: {
      type: String,
      required: [true, 'Class name is required'],
      trim: true,
    },
    guardianContact: {
      type: String,
      required: [true, 'Guardian contact is required'],
      trim: true,
      match: [/^[+\d][\d\s\-()]{6,}$/, 'Invalid phone format'],
    },
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Course',
      required: [true, 'Course is required'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
