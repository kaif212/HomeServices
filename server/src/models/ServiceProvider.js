import mongoose from 'mongoose';

const serviceProviderSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    name: { type: String, required: true, trim: true },
    serviceTitle: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mason', 'Welder', 'Roofer', 'Cleaner'],
    },
    categorySlug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    city: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    priceUnit: { type: String, default: '(per visit)' },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0, min: 0 },
    verified: { type: Boolean, default: true },
    popular: { type: Boolean, default: true },
    avatar: { type: String, default: '' },
    heroImage: { type: String, default: '' },
    about: { type: String, required: true },
    gallery: [{ type: String }],
    availableSlots: {
      type: [String],
      default: ['09:00 AM', '11:30 AM', '02:30 PM', '05:00 PM'],
    },
  },
  { timestamps: true }
);

serviceProviderSchema.index({ name: 'text', serviceTitle: 'text', category: 'text', city: 'text' });

export const ServiceProvider = mongoose.model('ServiceProvider', serviceProviderSchema);
