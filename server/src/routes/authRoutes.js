import express from 'express';
import bcrypt from 'bcryptjs';
import { User } from '../models/User.js';
import { ServiceProvider } from '../models/ServiceProvider.js';
import { protect, signToken } from '../middleware/auth.js';

const router = express.Router();

function sanitizeUser(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    phone: user.phone,
    city: user.city,
    address: user.address,
    avatar: user.avatar,
    bookmarks: user.bookmarks,
    notifications: user.notifications,
  };
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, role = 'customer', phone = '', city = 'Bengaluru', address = '' } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const allowedRole = role === 'provider' ? 'provider' : 'customer';

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
      role: allowedRole,
      phone,
      city,
      address,
      avatar: '/images/avatar-user.jpg',
      notifications: [
        {
          title: 'Save 25% Today!',
          message: 'Use promo code SAVE25 on your first home service booking.',
          read: false,
        },
        {
          title: 'Welcome to HomeServe India',
          message: 'Verified professionals near you are ready to help.',
          read: false,
        },
      ],
    });

    // If registering as provider, create an initial ServiceProvider listing if details provided
    if (allowedRole === 'provider' && req.body.serviceTitle && req.body.category) {
      const category = req.body.category;
      await ServiceProvider.create({
        userId: user._id,
        name: user.name,
        serviceTitle: req.body.serviceTitle,
        category,
        categorySlug: category.toLowerCase(),
        city: user.city || 'Bengaluru',
        price: Number(req.body.price) || 499,
        priceUnit: req.body.priceUnit || '(per visit)',
        about:
          req.body.about ||
          `Hi! I'm ${user.name}, a certified ${category.toLowerCase()} specialist committed to clean and reliable service.`,
        avatar: '/images/provider-plumber.svg',
        heroImage: '/images/provider-plumber.svg',
        gallery: ['/images/gallery-plumbing-1.svg', '/images/gallery-plumbing-2.svg', '/images/gallery-plumbing-3.svg'],
      });
    }

    const token = signToken(user._id);
    res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create account.', error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = signToken(user._id);
    res.json({ token, user: sanitizeUser(user) });
  } catch (err) {
    res.status(500).json({ message: 'Login failed.', error: err.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
});

// PUT /api/auth/profile
router.put('/profile', protect, async (req, res) => {
  try {
    const { name, phone, city, address } = req.body;
    if (name) req.user.name = String(name).trim();
    if (phone !== undefined) req.user.phone = String(phone).trim();
    if (city) req.user.city = String(city).trim();
    if (address !== undefined) req.user.address = String(address).trim();
    await req.user.save();
    res.json({ user: sanitizeUser(req.user) });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update profile.', error: err.message });
  }
});

// POST /api/auth/bookmarks/:providerId
router.post('/bookmarks/:providerId', protect, async (req, res) => {
  try {
    const { providerId } = req.params;
    const exists = req.user.bookmarks.some((id) => id.toString() === providerId);
    if (exists) {
      req.user.bookmarks = req.user.bookmarks.filter((id) => id.toString() !== providerId);
    } else {
      req.user.bookmarks.push(providerId);
    }
    await req.user.save();
    res.json({ bookmarked: !exists, bookmarks: req.user.bookmarks });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update bookmark.', error: err.message });
  }
});

// PATCH /api/auth/notifications/read
router.patch('/notifications/read', protect, async (req, res) => {
  try {
    req.user.notifications = req.user.notifications.map((n) => ({
      ...n.toObject(),
      read: true,
    }));
    await req.user.save();
    res.json({ notifications: req.user.notifications });
  } catch (err) {
    res.status(500).json({ message: 'Failed to mark notifications read.', error: err.message });
  }
});

export default router;
