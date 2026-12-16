const mongoose = require('mongoose');

const careerProgressSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'primary', unique: true },
    exploredRoles: [{ type: String }],
    targetRoles: [{ type: String }],
    completedRoadmapSteps: { type: Map, of: [String], default: {} },
    notes: { type: Map, of: String, default: {} },
  },
  { timestamps: true }
);

module.exports = mongoose.model('CareerProgress', careerProgressSchema);
