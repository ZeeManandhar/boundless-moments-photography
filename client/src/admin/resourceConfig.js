export const resourceConfig = {
  portfolio: {
    title: 'Portfolio',
    endpoint: 'portfolio',
    imageUpload: true,
    fields: [
      { name: 'title', label: 'Title', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['Weddings', 'Portraits', 'Events', 'Travel', 'Commercial', 'Nature'], required: true },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'imageUrl', label: 'Image URL' },
      { name: 'featured', label: 'Featured', type: 'checkbox' }
    ],
    columns: ['title', 'category', 'featured']
  },
  gallery: {
    title: 'Gallery',
    endpoint: 'gallery',
    imageUpload: true,
    fields: [
      { name: 'title', label: 'Title', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['Weddings', 'Portraits', 'Events', 'Travel', 'Commercial', 'Nature'], required: true },
      { name: 'imageUrl', label: 'Image URL' },
      { name: 'orientation', label: 'Masonry Size', type: 'select', options: ['standard', 'tall', 'wide'] },
      { name: 'featured', label: 'Featured', type: 'checkbox' }
    ],
    columns: ['title', 'category', 'orientation']
  },
  team: {
    title: 'Team Members',
    endpoint: 'team',
    imageUpload: true,
    fields: [
      { name: 'name', label: 'Name', required: true },
      { name: 'role', label: 'Role', required: true },
      { name: 'experience', label: 'Experience' },
      { name: 'bio', label: 'Short Bio', type: 'textarea' },
      { name: 'imageUrl', label: 'Image URL' },
      { name: 'instagram', label: 'Instagram URL' },
      { name: 'facebook', label: 'Facebook URL' },
      { name: 'email', label: 'Email' }
    ],
    columns: ['name', 'role', 'experience']
  },
  testimonials: {
    title: 'Testimonials',
    endpoint: 'testimonials',
    fields: [
      { name: 'clientName', label: 'Client Name', required: true },
      { name: 'role', label: 'Role' },
      { name: 'quote', label: 'Quote', type: 'textarea', required: true },
      { name: 'rating', label: 'Rating', type: 'number' },
      { name: 'featured', label: 'Featured', type: 'checkbox' }
    ],
    columns: ['clientName', 'role', 'rating']
  },
  services: {
    title: 'Services',
    endpoint: 'services',
    imageUpload: true,
    fields: [
      { name: 'title', label: 'Title', required: true },
      { name: 'category', label: 'Category', type: 'select', options: ['Weddings', 'Portraits', 'Events', 'Travel', 'Commercial', 'Nature'], required: true },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'imageUrl', label: 'Image URL' },
      { name: 'priceFrom', label: 'Price From', type: 'number' },
      { name: 'active', label: 'Active', type: 'checkbox' }
    ],
    columns: ['title', 'category', 'active']
  }
};
