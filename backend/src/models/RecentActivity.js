const mongoose = require('mongoose');

const recentActivitySchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['subject', 'topic', 'course', 'project', 'certification', 'hackathon', 'career'],
      required: true,
    },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '', trim: true },
    link: { type: String, default: '' },
    isExternal: { type: Boolean, default: false },
    refId: { type: String, default: '' },
    accessedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('RecentActivity', recentActivitySchema);
