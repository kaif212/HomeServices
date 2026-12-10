import express from 'express';
import { Booking } from '../models/Booking.js';
import { ServiceProvider } from '../models/ServiceProvider.js';
import { protect } from '../middleware/auth.js';
import { calculateBookingPrice } from '../utils/pricing.js';

const router = express.Router();

// GET /api/bookings
router.get('/', protect, async (req, res) => {
  try {
    let query = { customerId: req.user._id };

    if (req.user.role === 'provider') {
      const myListings = await ServiceProvider.find({ userId: req.user._id }).select('_id');
      const ids = myListings.map((p) => p._id);
      if (ids.length > 0) {
        query = { $or: [{ customerId: req.user._id }, { providerId: { $in: ids } }] };
      }
    }

    const bookings = await Booking.find(query)
      .populate('providerId', 'name serviceTitle category city avatar price priceUnit verified')
      .populate('customerId', 'name email phone city')
      .sort({ createdAt: -1 });

    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load bookings.', error: err.message });
  }
});

// POST /api/bookings
router.post('/', protect, async (req, res) => {
  try {
    const { providerId, scheduledDate, timeSlot, address, city, notes = '', promoCode = '' } = req.body;
    if (!providerId || !scheduledDate || !timeSlot || !address) {
      return res.status(400).json({ message: 'Provider, date, time slot, and address are required.' });
    }

    const provider = await ServiceProvider.findById(providerId);
    if (!provider) {
      return res.status(404).json({ message: 'Service provider not found.' });
    }

    const pricing = calculateBookingPrice(provider.price, promoCode);

    const booking = await Booking.create({
      customerId: req.user._id,
      providerId: provider._id,
      serviceTitle: provider.serviceTitle,
      category: provider.category,
      scheduledDate,
      timeSlot,
      address: String(address).trim(),
      city: city || provider.city,
      notes: String(notes).trim(),
      promoCode: pricing.promoCode,
      basePrice: pricing.basePrice,
      discountAmount: pricing.discountAmount,
      totalPrice: pricing.totalPrice,
      status: 'confirmed',
    });

    req.user.notifications.unshift({
      title: 'Booking Confirmed',
      message: `${provider.serviceTitle} with ${provider.name} scheduled on ${scheduledDate} at ${timeSlot}.`,
      read: false,
    });
    await req.user.save();

    const populated = await Booking.findById(booking._id).populate(
      'providerId',
      'name serviceTitle category city avatar price priceUnit verified'
    );

    res.status(201).json({ booking: populated, notifications: req.user.notifications });
  } catch (err) {
    res.status(500).json({ message: 'Failed to create booking.', error: err.message });
  }
});

// PATCH /api/bookings/:id/status
router.patch('/:id/status', protect, async (req, res) => {
  try {
    const { status, scheduledDate, timeSlot } = req.body;
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found.' });
    }

    const isCustomer = booking.customerId.toString() === req.user._id.toString();
    let isProviderOwner = false;
    if (req.user.role === 'provider') {
      const listing = await ServiceProvider.findOne({ _id: booking.providerId, userId: req.user._id });
      isProviderOwner = Boolean(listing);
    }

    if (!isCustomer && !isProviderOwner) {
      return res.status(403).json({ message: 'Not authorized to update this booking.' });
    }

    if (status && ['pending', 'confirmed', 'completed', 'cancelled'].includes(status)) {
      booking.status = status;
    }
    if (scheduledDate) booking.scheduledDate = scheduledDate;
    if (timeSlot) booking.timeSlot = timeSlot;

    await booking.save();

    const populated = await Booking.findById(booking._id).populate(
      'providerId',
      'name serviceTitle category city avatar price priceUnit verified'
    );

    res.json({ booking: populated });
  } catch (err) {
    res.status(500).json({ message: 'Failed to update booking.', error: err.message });
  }
});

export default router;
