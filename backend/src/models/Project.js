const mongoose = require('mongoose');

const screenshotSchema = new mongoose.Schema(
  {
    gridFsId: String,
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    url: String,
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const projectSchema = new mongoose.Schema(
  {
    seedKey: { type: String, default: '', trim: true, index: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    problemStatement: { type: String, default: '', trim: true },
    technologies: [{ type: String, trim: true }],
    category: { type: String, default: 'General', trim: true },
    githubUrl: { type: String, default: '', trim: true },
    liveUrl: { type: String, default: '', trim: true },
    keyFeatures: [{ type: String, trim: true }],
    achievement: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['Planned', 'In Progress', 'Completed', 'On Hold'],
      default: 'In Progress',
    },
    outcomes: { type: String, default: '', trim: true },
    screenshots: [screenshotSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
