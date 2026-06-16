const mongoose = require('mongoose');

const galleryImageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Weddings', 'Portraits', 'Events', 'Travel', 'Commercial', 'Nature']
    },
    imageUrl: { type: String, required: true },
    orientation: { type: String, enum: ['', 'tall', 'wide'], default: '' },
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('GalleryImage', galleryImageSchema);
