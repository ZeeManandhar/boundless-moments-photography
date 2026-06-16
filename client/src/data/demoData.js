export const categories = ['All', 'Weddings', 'Portraits', 'Events', 'Travel', 'Commercial', 'Nature'];

export const imageSet = {
  heroMountain:
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85',
  heroForest:
    'https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1800&q=85',
  contactHero:
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1800&q=85',
  galleryHero:
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1800&q=85',
  studio:
    'https://images.unsplash.com/photo-1519638399535-1b036603ac77?auto=format&fit=crop&w=1200&q=80',
  wedding:
    'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
  travel:
    'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=80',
  portrait:
    'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80',
  event:
    'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=1000&q=80',
  commercial:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=80',
  nature:
    'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1000&q=80',
  child:
    'https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=80',
  dinner:
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80',
  architecture:
    'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80',
  leaf:
    'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=1000&q=80',
  photographer:
    'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=80'
};

export const portfolioItems = [
  { _id: 'p1', title: 'Anita & Rahul', category: 'Weddings', imageUrl: imageSet.wedding, featured: true },
  { _id: 'p2', title: 'Wanderlust Diaries', category: 'Travel', imageUrl: imageSet.travel, featured: true },
  { _id: 'p3', title: 'Portrait Session', category: 'Portraits', imageUrl: imageSet.portrait, featured: true },
  { _id: 'p4', title: 'Live in Concert', category: 'Events', imageUrl: imageSet.event, featured: true },
  { _id: 'p5', title: 'Timeless Elegance', category: 'Commercial', imageUrl: imageSet.commercial },
  { _id: 'p6', title: 'Peak Perspectives', category: 'Nature', imageUrl: imageSet.nature },
  { _id: 'p7', title: 'Sneha & Karan', category: 'Weddings', imageUrl: imageSet.studio },
  { _id: 'p8', title: 'Pure Joy', category: 'Portraits', imageUrl: imageSet.child },
  { _id: 'p9', title: 'Corporate Event', category: 'Events', imageUrl: imageSet.dinner }
];

export const galleryImages = [
  { _id: 'g1', title: 'Urban Geometry', category: 'Commercial', imageUrl: imageSet.architecture, orientation: 'tall' },
  { _id: 'g2', title: 'Studio Silence', category: 'Commercial', imageUrl: imageSet.galleryHero, orientation: 'wide' },
  { _id: 'g3', title: 'Golden Portrait', category: 'Portraits', imageUrl: imageSet.portrait, orientation: 'tall' },
  { _id: 'g4', title: 'Alpine Blue', category: 'Travel', imageUrl: imageSet.travel },
  { _id: 'g5', title: 'Beach Promise', category: 'Weddings', imageUrl: imageSet.studio },
  { _id: 'g6', title: 'Morning Dew', category: 'Nature', imageUrl: imageSet.leaf },
  { _id: 'g7', title: 'Wedding Details', category: 'Weddings', imageUrl: imageSet.wedding },
  { _id: 'g8', title: 'Behind the Camera', category: 'Events', imageUrl: imageSet.photographer },
  { _id: 'g9', title: 'Cloud Break', category: 'Nature', imageUrl: imageSet.nature }
];

export const services = [
  { _id: 's1', title: 'Weddings', category: 'Weddings', description: 'From intimate ceremonies to grand celebrations, we capture your love story beautifully.', imageUrl: imageSet.wedding },
  { _id: 's2', title: 'Portraits', category: 'Portraits', description: 'Individual, couple, or family portraits that reflect your personality and connection.', imageUrl: imageSet.portrait },
  { _id: 's3', title: 'Events', category: 'Events', description: 'Corporate or private events captured with documentary precision.', imageUrl: imageSet.dinner },
  { _id: 's4', title: 'Travel', category: 'Travel', description: 'Adventures, landscapes, and culture captured in their most authentic form.', imageUrl: imageSet.travel },
  { _id: 's5', title: 'Commercial', category: 'Commercial', description: 'High-quality visuals for your brand, products, and marketing needs.', imageUrl: imageSet.commercial },
  { _id: 's6', title: 'Nature', category: 'Nature', description: 'The beauty of nature, captured with patience and passion.', imageUrl: imageSet.nature }
];

export const teamMembers = [
  {
    _id: 't1',
    name: 'Arjun Rai',
    role: 'Founder & Lead Photographer',
    experience: '10+ years',
    bio: 'Expert in real emotions, weddings, and portraits across Nepal.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'
  },
  {
    _id: 't2',
    name: 'Maya Shrestha',
    role: 'Senior Photographer',
    experience: '7+ years',
    bio: 'Specializes in portrait and event photography with natural light.',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'
  },
  {
    _id: 't3',
    name: 'Sujan Tamang',
    role: 'Photography Assistant',
    experience: '5+ years',
    bio: 'Keeps shoots flowing smoothly and manages equipment with care.',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80'
  },
  {
    _id: 't4',
    name: 'Anusha Karki',
    role: 'Editing Specialist',
    experience: '4+ years',
    bio: 'Color grades every image with a refined editorial finish.',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
  }
];

export const testimonials = [
  {
    _id: 'x1',
    clientName: 'Sarah & Michael',
    role: 'Wedding Clients',
    quote:
      'Working with Boundless Moments was an amazing experience. They captured our special day so beautifully that we can relive every moment through their photos.',
    rating: 5
  },
  {
    _id: 'x2',
    clientName: 'Nisha Gurung',
    role: 'Portrait Client',
    quote: 'The portraits felt elegant, confident, and natural. The team made the entire session comfortable.',
    rating: 5
  }
];
