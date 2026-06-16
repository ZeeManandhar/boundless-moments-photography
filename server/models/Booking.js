const mongoose = require('mongoose');

const statusValues = ['New', 'Read', 'Replied', 'Confirmed', 'Pending', 'Cancelled'];

const bookingSchema = new mongoose.Schema(
  {
    clientName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, default: '' },
    serviceType: { type: String, required: true },
    eventDate: { type: Date },
    location: { type: String, default: '' },
    notes: { type: String, default: '' },
    status: { type: String, enum: statusValues, default: 'Pending' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
