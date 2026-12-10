import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceProvider', required: true },
    serviceTitle: { type: String, required: true },
    category: { type: String, required: true },
    scheduledDate: { type: String, required: true },
    timeSlot: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    notes: { type: String, default: '' },
    promoCode: { type: String, default: '' },
    basePrice: { type: Number, required: true },
    discountAmount: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'confirmed',
    },
    reviewed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Booking = mongoose.model('Booking', bookingSchema);
