import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { User } from '../models/User.js';
import { ServiceProvider } from '../models/ServiceProvider.js';
import { Review } from '../models/Review.js';
import { Booking } from '../models/Booking.js';
import { Message } from '../models/Message.js';

const PROVIDERS_SEED = [
  {
    name: 'Rajesh Sharma',
    serviceTitle: 'Expert Plumbing',
    category: 'Plumber',
    categorySlug: 'plumber',
    city: 'Bengaluru',
    price: 499,
    priceUnit: '(per visit)',
    rating: 4.9,
    reviewCount: 130,
    verified: true,
    popular: true,
    avatar: '/images/provider-plumber.svg',
    heroImage: '/images/provider-plumber.svg',
    about:
      "Hi! I'm a certified plumbing technician with 9+ years of experience across Indiranagar and Koramangala. I focus on delivering fast, clean, and dependable solutions for all types of pipe leaks, bathroom fittings, and motor installations.",
    gallery: ['/images/gallery-plumbing-1.svg', '/images/gallery-plumbing-2.svg', '/images/gallery-plumbing-3.svg'],
  },
  {
    name: 'Vikram Patel',
    serviceTitle: 'Electrical Services',
    category: 'Electrician',
    categorySlug: 'electrician',
    city: 'Mumbai',
    price: 449,
    priceUnit: '/day',
    rating: 4.9,
    reviewCount: 210,
    verified: true,
    popular: true,
    avatar: '/images/provider-electrician.svg',
    heroImage: '/images/provider-electrician.svg',
    about:
      'Licensed Master Electrician in Mumbai specializing in MCB panel upgrades, inverter wiring, AC point setup, and smart home lighting installations with 100% safety checks.',
    gallery: ['/images/gallery-plumbing-2.svg', '/images/gallery-plumbing-3.svg', '/images/gallery-plumbing-1.svg'],
  },
  {
    name: 'Meera Nair',
    serviceTitle: 'Deep Home Cleaning',
    category: 'Cleaner',
    categorySlug: 'cleaner',
    city: 'Delhi NCR',
    price: 799,
    priceUnit: '/session',
    rating: 4.8,
    reviewCount: 145,
    verified: true,
    popular: true,
    avatar: '/images/provider-cleaner.svg',
    heroImage: '/images/provider-cleaner.svg',
    about:
      'Eco-friendly deep home, kitchen chimney, and sofa sanitization expert. Our trained crew leaves every corner spotless using hospital-grade non-toxic solutions.',
    gallery: ['/images/gallery-plumbing-1.svg', '/images/gallery-plumbing-2.svg', '/images/gallery-plumbing-3.svg'],
  },
  {
    name: 'Arjun Verma',
    serviceTitle: 'Furniture Painting',
    category: 'Painter',
    categorySlug: 'painter',
    city: 'Pune',
    price: 599,
    priceUnit: '/day',
    rating: 4.7,
    reviewCount: 165,
    verified: true,
    popular: true,
    avatar: '/images/provider-painter.svg',
    heroImage: '/images/provider-painter.svg',
    about:
      'Precision interior wall textures, waterproof exterior coatings, and wooden furniture polish expert across Pune. Clean masking, zero mess, and timely handover.',
    gallery: ['/images/gallery-plumbing-3.svg', '/images/gallery-plumbing-1.svg', '/images/gallery-plumbing-2.svg'],
  },
  {
    name: 'Suresh Yadav',
    serviceTitle: 'Custom Carpentry & Repair',
    category: 'Carpenter',
    categorySlug: 'carpenter',
    city: 'Hyderabad',
    price: 549,
    priceUnit: '/visit',
    rating: 4.8,
    reviewCount: 98,
    verified: true,
    popular: true,
    avatar: '/images/provider-carpenter.jpg',
    heroImage: '/images/provider-carpenter.jpg',
    about:
      'Skilled woodworker for modular wardrobe alignment, door lock fitting, kitchen cabinet hinges, and custom teakwood restoration in Hyderabad.',
    gallery: ['/images/gallery-plumbing-2.svg', '/images/gallery-plumbing-1.svg', '/images/gallery-plumbing-3.svg'],
  },
  {
    name: 'Imran Khan',
    serviceTitle: 'Tile & Masonry Work',
    category: 'Mason',
    categorySlug: 'mason',
    city: 'Jaipur',
    price: 699,
    priceUnit: '/day',
    rating: 4.6,
    reviewCount: 84,
    verified: true,
    popular: false,
    avatar: '/images/provider-mason.jpg',
    heroImage: '/images/provider-mason.jpg',
    about:
      'Experienced civil mason handling bathroom tile grouting, granite countertop fixing, damp-proof plastering, and courtyard stonework across Jaipur.',
    gallery: ['/images/gallery-plumbing-1.svg', '/images/gallery-plumbing-3.svg', '/images/gallery-plumbing-2.svg'],
  },
  {
    name: 'Harpreet Singh',
    serviceTitle: 'Gate & Grill Welding',
    category: 'Welder',
    categorySlug: 'welder',
    city: 'Delhi NCR',
    price: 649,
    priceUnit: '/visit',
    rating: 4.8,
    reviewCount: 76,
    verified: true,
    popular: false,
    avatar: '/images/provider-welder.jpg',
    heroImage: '/images/provider-welder.jpg',
    about:
      'Portable arc and MIG welding specialist for balcony safety grills, main gate hinges, steel staircases, and terrace shed fabrication.',
    gallery: ['/images/gallery-plumbing-2.svg', '/images/gallery-plumbing-3.svg', '/images/gallery-plumbing-1.svg'],
  },
  {
    name: 'Kiran Deshmukh',
    serviceTitle: 'Terrace Waterproofing & Roof',
    category: 'Roofer',
    categorySlug: 'roofer',
    city: 'Mumbai',
    price: 899,
    priceUnit: '/visit',
    rating: 4.7,
    reviewCount: 112,
    verified: true,
    popular: true,
    avatar: '/images/provider-roofer.svg',
    heroImage: '/images/provider-roofer.svg',
    about:
      'Monsoon-ready roof sealing, heat-reflective terrace coatings, and pergola roofing expert protecting homes across Mumbai and Thane.',
    gallery: ['/images/gallery-plumbing-3.svg', '/images/gallery-plumbing-2.svg', '/images/gallery-plumbing-1.svg'],
  },
];

async function seed() {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    ServiceProvider.deleteMany({}),
    Review.deleteMany({}),
    Booking.deleteMany({}),
    Message.deleteMany({}),
  ]);

  const customerPassword = await bcrypt.hash('password123', 10);
  const providerPassword = await bcrypt.hash('password123', 10);

  const customer = await User.create({
    name: 'Aarav Mehta',
    email: 'aarav@homeserve.in',
    passwordHash: customerPassword,
    role: 'customer',
    phone: '+91 98765 43210',
    city: 'Bengaluru',
    address: '42, 12th Main Road, Indiranagar, Bengaluru 560038',
    avatar: '/images/avatar-user.jpg',
    notifications: [
      {
        title: 'Save 25% Today!',
        message: 'Apply code SAVE25 on any home service booking today.',
        read: false,
      },
      {
        title: 'Booking Reminder',
        message: 'Rajesh Sharma (Expert Plumbing) is available in your area today.',
        read: false,
      },
    ],
  });

  const providerUser = await User.create({
    name: 'Rajesh Sharma',
    email: 'rajesh@homeserve.in',
    passwordHash: providerPassword,
    role: 'provider',
    phone: '+91 98111 22334',
    city: 'Bengaluru',
    address: 'HSR Layout Sector 2, Bengaluru 560102',
    avatar: '/images/provider-plumber.svg',
    notifications: [
      {
        title: 'New Customer Inquiry',
        message: 'You have new service requests in Indiranagar, Bengaluru.',
        read: false,
      },
    ],
  });

  const providersToInsert = PROVIDERS_SEED.map((p, idx) => ({
    ...p,
    userId: idx === 0 ? providerUser._id : null,
  }));

  const insertedProviders = await ServiceProvider.insertMany(providersToInsert);
  const firstProvider = insertedProviders[0];
  const secondProvider = insertedProviders[1];

  customer.bookmarks = [firstProvider._id];
  await customer.save();

  await Review.insertMany([
    {
      providerId: firstProvider._id,
      customerId: customer._id,
      customerName: 'Priya Iyer',
      rating: 5,
      comment: 'Arrived right on time in Indiranagar and fixed the kitchen sink leak within 30 minutes. Super neat work!',
    },
    {
      providerId: firstProvider._id,
      customerId: customer._id,
      customerName: 'Rohan Kapoor',
      rating: 5,
      comment: 'Transparent ₹499 pricing with zero hidden charges. Highly recommended.',
    },
    {
      providerId: secondProvider._id,
      customerId: customer._id,
      customerName: 'Ananya Rao',
      rating: 5,
      comment: 'Vikram resolved our MCB tripping issue cleanly and checked all earthing points.',
    },
  ]);

  await Booking.create({
    customerId: customer._id,
    providerId: firstProvider._id,
    serviceTitle: firstProvider.serviceTitle,
    category: firstProvider.category,
    scheduledDate: '2026-12-08',
    timeSlot: '11:30 AM',
    address: customer.address,
    city: customer.city,
    notes: 'Bathroom mixer tap replacement and under-sink check.',
    promoCode: 'SAVE25',
    basePrice: 499,
    discountAmount: 125,
    totalPrice: 374,
    status: 'confirmed',
  });

  await Message.insertMany([
    {
      customerId: customer._id,
      providerId: firstProvider._id,
      senderRole: 'customer',
      senderName: customer.name,
      text: 'Hi Rajesh, are you available tomorrow morning for a kitchen tap repair?',
    },
    {
      customerId: customer._id,
      providerId: firstProvider._id,
      senderRole: 'provider',
      senderName: firstProvider.name,
      text: 'Namaste Aarav! Yes, I have an 11:30 AM slot open in Indiranagar. I will bring standard washers and tape.',
    },
  ]);

  console.log('Seeded HomeServe India database successfully!');
  console.log('Demo Customer -> email: aarav@homeserve.in | password: password123');
  console.log('Demo Provider -> email: rajesh@homeserve.in | password: password123');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
