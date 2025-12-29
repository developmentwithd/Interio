import mongoose from 'mongoose';
import Professional from '../models/Professional.js';
import User from '../models/User.js';

const sampleProfessionals = [
  {
    name: 'John Doe',
    type: 'contractor',
    specialization: 'Home Renovation',
    experience: 10,
    rating: 4.5,
    projectsCompleted: 50,
    location: {
      type: 'Point',
      coordinates: [73.85210898310483, 18.51287525785897] // Pune coordinates
    },
    address: {
      street: '123 Main Street',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      zipCode: '411001'
    },
    contactInfo: {
      phone: '+91 9876543210',
      email: 'john@example.com',
      website: 'www.johndoe.com'
    },
    services: ['Home Renovation', 'Interior Design', 'Construction'],
    portfolio: ['https://example.com/portfolio1.jpg'],
    isAvailable: true
  },
  {
    name: 'Jane Smith',
    type: 'designer',
    specialization: 'Interior Design',
    experience: 8,
    rating: 4.8,
    projectsCompleted: 35,
    location: {
      type: 'Point',
      coordinates: [73.85210898310483, 18.51287525785897] // Pune coordinates
    },
    address: {
      street: '456 Design Street',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      zipCode: '411002'
    },
    contactInfo: {
      phone: '+91 9876543211',
      email: 'jane@example.com',
      website: 'www.janesmith.com'
    },
    services: ['Interior Design', 'Space Planning', 'Color Consultation'],
    portfolio: ['https://example.com/portfolio2.jpg'],
    isAvailable: true
  }
];

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://127.0.0.1:27017/civil');
    console.log('Connected to MongoDB');

    // Create a test user if it doesn't exist
    const testUser = await User.findOne({ email: 'test@example.com' });
    if (!testUser) {
      const user = await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      });
      console.log('Created test user');
    }

    // Clear existing professionals
    await Professional.deleteMany({});
    console.log('Cleared existing professionals');

    // Add userId to professionals
    const user = await User.findOne({ email: 'test@example.com' });
    const professionalsWithUser = sampleProfessionals.map(prof => ({
      ...prof,
      userId: user._id
    }));

    // Insert sample professionals
    await Professional.insertMany(professionalsWithUser);
    console.log('Added sample professionals');

    console.log('Database seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase(); 