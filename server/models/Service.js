const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Weddings', 'Portraits', 'Events', 'Travel', 'Commercial', 'Nature']
    },
    description: { type: String, default: '' },
    imageUrl: { type: String, required: true },
    priceFrom: { type: Number, default: 0 },
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);
