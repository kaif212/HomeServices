import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['customer', 'provider'], default: 'customer' },
    phone: { type: String, default: '' },
    city: { type: String, default: 'Bengaluru' },
    address: { type: String, default: '' },
    avatar: { type: String, default: '' },
    bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ServiceProvider' }],
    notifications: [notificationSchema],
  },
  { timestamps: true }
);

export const User = mongoose.model('User', userSchema);
