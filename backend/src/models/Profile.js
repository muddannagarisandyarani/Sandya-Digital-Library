const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'primary', unique: true },
    name: { type: String, required: true, trim: true },
    rollNo: { type: String, required: true, trim: true },
    branch: { type: String, default: 'Data Science', trim: true },
    section: { type: String, default: '1', trim: true },
    degree: { type: String, default: 'B.Tech', trim: true },
    college: { type: String, default: 'Mohan Babu University', trim: true },
    graduationYear: { type: String, default: '2028', trim: true },
    assistantProfessor: { type: String, default: 'S.Bosubabu', trim: true },
    quote: { type: String, default: 'Small steps every day lead to big results.', trim: true },
    photo: { type: String, default: '/sandya.jpeg' },
    github: { type: String, default: 'https://github.com/muddannagarisandyarani', trim: true },
    linkedin: { type: String, default: 'https://www.linkedin.com/in/sandya-rani-3b547b378/', trim: true },
    portfolio: { type: String, default: '', trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
