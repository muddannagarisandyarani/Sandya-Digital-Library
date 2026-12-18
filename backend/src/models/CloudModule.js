const mongoose = require('mongoose');

const cloudTopicSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '', trim: true },
    status: {
      type: String,
      enum: ['Not Started', 'In Progress', 'Completed'],
      default: 'Not Started',
    },
    isPlaceholder: { type: Boolean, default: false },
  },
  { _id: true, timestamps: true }
);

const cloudModuleSchema = new mongoose.Schema(
  {
    moduleNumber: { type: Number, required: true, min: 1, max: 5, unique: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    topics: { type: [cloudTopicSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CloudModule', cloudModuleSchema);
