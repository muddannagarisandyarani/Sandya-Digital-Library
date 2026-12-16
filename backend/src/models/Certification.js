const mongoose = require('mongoose');

const certFileSchema = new mongoose.Schema(
  {
    gridFsId: String,
    filename: String,
    originalName: String,
    mimetype: String,
    size: Number,
    url: String,
    uploadedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const certificationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    issuingOrganization: { type: String, required: true, trim: true },
    issueDate: { type: String, required: true },
    expirationDate: { type: String, default: '' },
    credentialId: { type: String, default: '', trim: true },
    verificationUrl: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    relatedSkills: [{ type: String, trim: true }],
    certificateFile: { type: certFileSchema, default: null },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Certification', certificationSchema);
