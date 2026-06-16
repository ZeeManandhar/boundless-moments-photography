const mongoose = require('mongoose');

const teamMemberSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    experience: { type: String, default: '' },
    bio: { type: String, default: '' },
    imageUrl: { type: String, required: true },
    instagram: { type: String, default: '' },
    facebook: { type: String, default: '' },
    email: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('TeamMember', teamMemberSchema);
