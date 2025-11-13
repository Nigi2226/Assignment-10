const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Job title is required'],
    trim: true,
    maxLength: 100,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    maxLength: 1000,
  },
  salary: {
    type: Number,
    required: [true, 'Salary is required'],
    min: 0,
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    match: [/^\S+@\S+\.\S+$/, 'Please add a valid email'],
  },
  deadline: {
    type: Date,
    required: [true, 'Deadline is required'],
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Job', JobSchema);