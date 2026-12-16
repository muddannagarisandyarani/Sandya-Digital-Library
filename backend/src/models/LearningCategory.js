const mongoose = require('mongoose');

const learningCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    description: { type: String, default: '', trim: true },
    isDefault: { type: Boolean, default: false },
    order: { type: Number, default: 100 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('LearningCategory', learningCategorySchema);
