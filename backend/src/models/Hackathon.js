const mongoose = require('mongoose');

const fileAttachmentSchema = new mongoose.Schema(
  {
    gridFsId: String,
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    url: String,
    category: { type: String, enum: ['certificate', 'document', 'image'], default: 'document' },
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const hackathonSchema = new mongoose.Schema(
  {
    slotNumber: { type: Number, default: null },
    isEmpty: { type: Boolean, default: true },
    name: { type: String, default: '', trim: true },
    organizer: { type: String, default: '', trim: true },
    problemStatement: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    theme: { type: String, default: '', trim: true },
    teamMembers: [{ type: String, trim: true }],
    technologies: [{ type: String, trim: true }],
    participationDate: { type: String, default: '' },
    projectDeveloped: { type: String, default: '', trim: true },
    outcome: { type: String, default: '', trim: true },
    certificates: [fileAttachmentSchema],
    documents: [fileAttachmentSchema],
    images: [fileAttachmentSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hackathon', hackathonSchema);
