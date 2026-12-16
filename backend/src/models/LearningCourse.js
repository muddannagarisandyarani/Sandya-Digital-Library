const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    url: { type: String, required: true, trim: true },
  },
  { _id: true }
);

const subtopicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
  },
  { _id: true }
);

const topicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    resources: [resourceSchema],
    subtopics: [subtopicSchema],
    status: {
      type: String,
      enum: ['Not Started', 'In Progress', 'Completed'],
      default: 'Not Started',
    },
    progress: { type: Number, min: 0, max: 100, default: 0 },
    startDate: { type: String, default: '' },
    completionDate: { type: String, default: '' },
    notes: { type: String, default: '' },
    updatedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const learningCourseSchema = new mongoose.Schema(
  {
    categoryId: { type: String, required: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    resources: [resourceSchema],
    subtopics: [subtopicSchema],
    status: {
      type: String,
      enum: ['Not Started', 'In Progress', 'Completed'],
      default: 'Not Started',
    },
    completionPercentage: { type: Number, min: 0, max: 100, default: 0 },
    startDate: { type: String, default: '' },
    completionDate: { type: String, default: '' },
    notes: { type: String, default: '' },
    topics: [topicSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('LearningCourse', learningCourseSchema);
