import express from 'express';
import { ServiceProvider } from '../models/ServiceProvider.js';
import { Review } from '../models/Review.js';
import { Booking } from '../models/Booking.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// GET /api/providers
router.get('/', async (req, res) => {
  try {
    const { search = '', category = 'All', city = '', minRating = 0, maxPrice = 0, sort = 'popular' } = req.query;
    const filter = {};

    if (category && category !== 'All') {
      filter.$or = [
        { category: { $regex: `^${String(category)}$`, $options: 'i' } },
        { categorySlug: String(category).toLowerCase() },
      ];
    }

    if (city && city !== 'All') {
      filter.city = { $regex: String(city), $options: 'i' };
    }

    if (Number(minRating) > 0) {
      filter.rating = { $gte: Number(minRating) };
    }

    if (Number(maxPrice) > 0) {
      filter.price = { $lte: Number(maxPrice) };
    }

    if (search && String(search).trim()) {
      const q = String(search).trim();
      const searchCond = {
        $or: [
          { name: { $regex: q, $options: 'i' } },
          { serviceTitle: { $regex: q, $options: 'i' } },
          { category: { $regex: q, $options: 'i' } },
          { city: { $regex: q, $options: 'i' } },
        ],
      };
      if (filter.$or) {
        filter.$and = [{ $or: filter.$or }, searchCond];
        delete filter.$or;
      } else {
        Object.assign(filter, searchCond);
      }
    }

    let sortObj = { rating: -1, reviewCount: -1 };
    if (sort === 'price_asc') sortObj = { price: 1 };
    if (sort === 'price_desc') sortObj = { price: -1 };
    if (sort === 'rating') sortObj = { rating: -1 };

    const providers = await ServiceProvider.find(filter).sort(sortObj);
    res.json({ providers });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load service providers.', error: err.message });
  }
});

// GET /api/providers/:id
router.get('/:id', async (req, res) => {
  try {
    const provider = await ServiceProvider.findById(req.params.id);
    if (!provider) {
      return res.status(404).json({ message: 'Service provider not found.' });
    }
    const reviews = await Review.find({ providerId: provider._id }).sort({ createdAt: -1 }).limit(15);
    res.json({ provider, reviews });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load provider profile.', error: err.message });
  }
});

// POST /api/providers (for logged-in providers to publish/update a service)
router.post('/', protect, async (req, res) => {
  try {
    if (req.user.role !== 'provider') {
      return res.status(403).json({ message: 'Only provider accounts can create service listings.' });
    }
    const { serviceTitle, category, city, price, priceUnit, about } = req.body;
    if (!serviceTitle || !category || !price || !about) {
      return res.status(400).json({ message: 'Service title, category, price, and about are required.' });
    }

    const provider = await ServiceProvider.create({
      userId: req.user._id,
      name: req.user.name,
      serviceTitle: String(serviceTitle).trim(),
      category,
      categorySlug: String(category).toLowerCase(),
      city: city || req.user.city || 'Bengaluru',
      price: Number(price),
      priceUnit: priceUnit || '(per visit)',
      about: String(about).trim(),
      avatar: '/images/provider-plumber.svg',
      heroImage: '/images/provider-plumber.svg',
      gallery: ['/images/gallery-plumbing-1.svg', '/images/gallery-plumbing-2.svg', '/images/gallery-plumbing-3.svg'],
    });

    res.status(201).json({ provider });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create service listing.', error: err.message });
  }
});

// POST /api/providers/:id/reviews
router.post('/:id/reviews', protect, async (req, res) => {
  try {
    const { rating, comment, bookingId } = req.body;
    const numericRating = Number(rating);
    if (!numericRating || numericRating < 1 || numericRating > 5 || !comment) {
      return res.status(400).json({ message: 'Rating (1-5) and comment are required.' });
    }

    const provider = await ServiceProvider.findById(req.params.id);
    if (!provider) {
      return res.status(404).json({ message: 'Service provider not found.' });
    }

    const review = await Review.create({
      providerId: provider._id,
      customerId: req.user._id,
      bookingId: bookingId || null,
      customerName: req.user.name,
      rating: numericRating,
      comment: String(comment).trim(),
    });

    const totalScore = provider.rating * provider.reviewCount + numericRating;
    provider.reviewCount += 1;
    provider.rating = Number((totalScore / provider.reviewCount).toFixed(1));
    await provider.save();

    if (bookingId) {
      await Booking.findOneAndUpdate(
        { _id: bookingId, customerId: req.user._id },
        { reviewed: true }
      );
    }

    res.status(201).json({ review, provider });
  } catch (err) {
    res.status(500).json({ message: 'Failed to submit review.', error: err.message });
  }
});

export default router;
