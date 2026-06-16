const mongoose = require('mongoose');

const statusValues = ['New', 'Read', 'Replied', 'Confirmed', 'Pending', 'Cancelled'];

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, default: '' },
    serviceType: { type: String, required: true },
    message: { type: String, required: true },
    status: { type: String, enum: statusValues, default: 'New' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ContactMessage', contactMessageSchema);
