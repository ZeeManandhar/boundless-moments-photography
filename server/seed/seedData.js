const Booking = require('../models/Booking');
const ContactMessage = require('../models/ContactMessage');
const GalleryImage = require('../models/GalleryImage');
const PortfolioItem = require('../models/PortfolioItem');
const Service = require('../models/Service');
const TeamMember = require('../models/TeamMember');
const Testimonial = require('../models/Testimonial');
const { ensureDefaultAdmin } = require('../controllers/authController');

const images = {
  wedding: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
  travel: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
  portrait: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
  event: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1000&q=80',
  commercial: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
  nature: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=80',
  child: 'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=80',
  dinner: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
  gallery: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80',
  architecture: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80',
  leaf: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=80',
  arjun: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
  maya: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
  sujan: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
  anusha: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
};

const portfolio = [
  { title: 'Anita & Rahul', category: 'Weddings', imageUrl: images.wedding, featured: true },
  { title: 'Wanderlust Diaries', category: 'Travel', imageUrl: images.travel, featured: true },
  { title: 'Portrait Session', category: 'Portraits', imageUrl: images.portrait, featured: true },
  { title: 'Live in Concert', category: 'Events', imageUrl: images.event, featured: true },
  { title: 'Timeless Elegance', category: 'Commercial', imageUrl: images.commercial },
  { title: 'Peak Perspectives', category: 'Nature', imageUrl: images.nature },
  { title: 'Sneha & Karan', category: 'Weddings', imageUrl: images.wedding },
  { title: 'Pure Joy', category: 'Portraits', imageUrl: images.child },
  { title: 'Corporate Event', category: 'Events', imageUrl: images.dinner }
];

const gallery = [
  { title: 'Urban Geometry', category: 'Commercial', imageUrl: images.architecture, orientation: 'tall' },
  { title: 'Studio Silence', category: 'Commercial', imageUrl: images.gallery, orientation: 'wide' },
  { title: 'Golden Portrait', category: 'Portraits', imageUrl: images.portrait, orientation: 'tall' },
  { title: 'Alpine Blue', category: 'Travel', imageUrl: images.travel },
  { title: 'Beach Promise', category: 'Weddings', imageUrl: images.wedding },
  { title: 'Morning Dew', category: 'Nature', imageUrl: images.leaf },
  { title: 'Wedding Details', category: 'Weddings', imageUrl: images.wedding },
  { title: 'Behind the Camera', category: 'Events', imageUrl: images.gallery },
  { title: 'Cloud Break', category: 'Nature', imageUrl: images.nature }
];

const services = [
  { title: 'Weddings', category: 'Weddings', description: 'From big celebrations to intimate moments, we capture your love story beautifully.', imageUrl: images.wedding, priceFrom: 85000 },
  { title: 'Portraits', category: 'Portraits', description: 'Individual, couple, or family portraits that reflect your personality and connection.', imageUrl: images.portrait, priceFrom: 15000 },
  { title: 'Events', category: 'Events', description: 'Corporate or private events captured with documentary precision.', imageUrl: images.dinner, priceFrom: 45000 },
  { title: 'Travel', category: 'Travel', description: 'Adventures, landscapes, and culture captured in their most authentic form.', imageUrl: images.travel, priceFrom: 60000 },
  { title: 'Commercial', category: 'Commercial', description: 'High-quality visuals for your brand, products, and marketing needs.', imageUrl: images.commercial, priceFrom: 50000 },
  { title: 'Nature', category: 'Nature', description: 'The beauty of nature, captured with patience and passion.', imageUrl: images.nature, priceFrom: 25000 }
];

const team = [
  { name: 'Arjun Rai', role: 'Founder & Lead Photographer', experience: '10+ years', bio: 'Expert in real emotions, weddings, and portraits across Nepal.', imageUrl: images.arjun },
  { name: 'Maya Shrestha', role: 'Senior Photographer', experience: '7+ years', bio: 'Specializes in portrait and event photography with natural light.', imageUrl: images.maya },
  { name: 'Sujan Tamang', role: 'Photography Assistant', experience: '5+ years', bio: 'Keeps shoots flowing smoothly and manages equipment with care.', imageUrl: images.sujan },
  { name: 'Anusha Karki', role: 'Editing Specialist', experience: '4+ years', bio: 'Color grades every image with a refined editorial finish.', imageUrl: images.anusha }
];

const testimonials = [
  {
    clientName: 'Sarah & Michael',
    role: 'Wedding Clients',
    quote: 'Working with Boundless Moments was an amazing experience. They captured our special day so beautifully that we can relive every moment through their photos.',
    rating: 5
  },
  {
    clientName: 'Nisha Gurung',
    role: 'Portrait Client',
    quote: 'The portraits felt elegant, confident, and natural. The team made the entire session comfortable.',
    rating: 5
  }
];

const contacts = [
  {
    name: 'Riya Sharma',
    email: 'riya@example.com',
    phone: '+977 9811111111',
    serviceType: 'Weddings',
    message: 'I want to discuss wedding photography for September.',
    status: 'New'
  },
  {
    name: 'Kiran Lama',
    email: 'kiran@example.com',
    phone: '+977 9822222222',
    serviceType: 'Commercial',
    message: 'We need product photos for a new watch collection.',
    status: 'Read'
  }
];

const bookings = [
  {
    clientName: 'Anita & Rahul',
    email: 'anita@example.com',
    phone: '+977 9833333333',
    serviceType: 'Weddings',
    eventDate: new Date('2026-07-12'),
    location: 'Bhaktapur',
    notes: 'Full-day wedding coverage.',
    status: 'Confirmed'
  },
  {
    clientName: 'Maya KC',
    email: 'maya@example.com',
    phone: '+977 9844444444',
    serviceType: 'Portraits',
    eventDate: new Date('2026-07-22'),
    location: 'Thamel Studio',
    notes: 'Editorial portrait session.',
    status: 'Pending'
  }
];

async function insertIfEmpty(Model, docs) {
  const count = await Model.countDocuments();
  if (count === 0) {
    await Model.insertMany(docs);
  }
}

async function seedDatabase({ wipe = false } = {}) {
  if (wipe) {
    await Promise.all([
      PortfolioItem.deleteMany({}),
      GalleryImage.deleteMany({}),
      Service.deleteMany({}),
      TeamMember.deleteMany({}),
      Testimonial.deleteMany({}),
      ContactMessage.deleteMany({}),
      Booking.deleteMany({})
    ]);
  }

  await ensureDefaultAdmin();
  await Promise.all([
    insertIfEmpty(PortfolioItem, portfolio),
    insertIfEmpty(GalleryImage, gallery),
    insertIfEmpty(Service, services),
    insertIfEmpty(TeamMember, team),
    insertIfEmpty(Testimonial, testimonials),
    insertIfEmpty(ContactMessage, contacts),
    insertIfEmpty(Booking, bookings)
  ]);
}

module.exports = { seedDatabase };
