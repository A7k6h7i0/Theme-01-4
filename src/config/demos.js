// Demo configuration
export const demos = [
  {
    id: 'restaurant',
    name: 'Restaurant',
    description: 'Elegant dining experiences with mouth-watering menus',
    path: '/demo/restaurant',
    color: '#ff6b6b',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    category: 'Food & Beverage',
    features: ['Menu Pages', 'Reservations', 'Gallery', 'Contact Forms']
  },
  {
    id: 'agency',
    name: 'Creative Agency',
    description: 'Modern portfolio and service showcases',
    path: '/demo/agency',
    color: '#4ecdc4',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    category: 'Business',
    features: ['Portfolio', 'Services', 'Team', 'Case Studies']
  },
  {
    id: 'medical',
    name: 'Medical',
    description: 'Healthcare services with trust and professionalism',
    path: '/demo/medical',
    color: '#45b7d1',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
    category: 'Healthcare',
    features: ['Services', 'Doctors', 'Appointments', 'Departments']
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    description: 'Property listings with stunning visuals',
    path: '/demo/realestate',
    color: '#f9ca24',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80',
    category: 'Real Estate',
    features: ['Property Listings', 'Search Filters', 'Agent Profiles', 'Virtual Tours']
  },
  {
    id: 'construction',
    name: 'Construction',
    description: 'Building projects and contractor services',
    path: '/demo/construction',
    color: '#f39c12',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80',
    category: 'Construction',
    features: ['Project Showcase', 'Services', 'Team', 'Testimonials']
  },
  {
    id: 'travel',
    name: 'Travel',
    description: 'Wanderlust-inspiring destinations and tours',
    path: '/demo/travel',
    color: '#6c5ce7',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
    category: 'Travel & Tourism',
    features: ['Destinations', 'Tour Packages', 'Booking', 'Travel Guides']
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Learning platforms and course offerings',
    path: '/demo/education',
    color: '#a29bfe',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    category: 'Education',
    features: ['Course Catalog', 'Instructors', 'Enrollment', 'Student Portal']
  },
  {
    id: 'law',
    name: 'Law Firm',
    description: 'Legal services with authority and expertise',
    path: '/demo/law',
    color: '#2d3436',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80',
    category: 'Legal',
    features: ['Practice Areas', 'Attorneys', 'Case Results', 'Consultations']
  },
  {
    id: 'fitness',
    name: 'Fitness',
    description: 'Gyms and wellness centers that motivate',
    path: '/demo/fitness',
    color: '#00b894',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
    category: 'Health & Fitness',
    features: ['Classes', 'Trainers', 'Membership', 'Schedule']
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    description: 'Online stores with seamless shopping',
    path: '/demo/ecommerce',
    color: '#d63031',
    image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80',
    category: 'E-commerce',
    features: ['Product Catalog', 'Shopping Cart', 'Checkout', 'User Accounts']
  }
]

export const categories = [
  'All',
  'Business',
  'Healthcare',
  'Real Estate',
  'Construction',
  'Travel & Tourism',
  'Education',
  'Legal',
  'Health & Fitness',
  'E-commerce',
  'Food & Beverage'
]

export const getDemoById = (id) => demos.find(demo => demo.id === id)

export const getDemosByCategory = (category) => {
  if (category === 'All') return demos
  return demos.filter(demo => demo.category === category)
}
