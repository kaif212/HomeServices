import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
  {
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    providerId: { type: mongoose.Schema.Types.ObjectId, ref: 'ServiceProvider', required: true },
    senderRole: { type: String, enum: ['customer', 'provider'], required: true },
    senderName: { type: String, required: true },
    text: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

messageSchema.index({ customerId: 1, providerId: 1, createdAt: 1 });

export const Message = mongoose.model('Message', messageSchema);
