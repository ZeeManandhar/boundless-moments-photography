const mongoose = require('mongoose');

const portfolioItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Weddings', 'Portraits', 'Events', 'Travel', 'Commercial', 'Nature']
    },
    description: { type: String, default: '' },
    imageUrl: { type: String, required: true },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('PortfolioItem', portfolioItemSchema);
