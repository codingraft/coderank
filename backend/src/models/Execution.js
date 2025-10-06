const mongoose = require('mongoose');

const executionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  language: {
    type: String,
    required: true,
    enum: ['python', 'java', 'javascript', 'cpp']
  },
  code: {
    type: String,
    required: true
  },
  input: {
    type: String,
    default: ''
  },
  output: {
    type: String
  },
  error: {
    type: String
  },
  executionTime: {
    type: Number
  },
  memoryUsed: {
    type: String
  },
  status: {
    type: String,
    enum: ['success', 'error', 'timeout'],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Execution', executionSchema);
