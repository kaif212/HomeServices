import express from 'express';
import { Message } from '../models/Message.js';
import { ServiceProvider } from '../models/ServiceProvider.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// GET /api/messages/threads
router.get('/threads', protect, async (req, res) => {
  try {
    const messages = await Message.find({ customerId: req.user._id })
      .populate('providerId', 'name serviceTitle category city avatar verified')
      .sort({ createdAt: -1 });

    const threadMap = new Map();
    for (const msg of messages) {
      if (!msg.providerId) continue;
      const pid = msg.providerId._id.toString();
      if (!threadMap.has(pid)) {
        threadMap.set(pid, {
          provider: msg.providerId,
          lastMessage: msg.text,
          lastRole: msg.senderRole,
          updatedAt: msg.createdAt,
        });
      }
    }

    res.json({ threads: Array.from(threadMap.values()) });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load chat threads.', error: err.message });
  }
});

// GET /api/messages/:providerId
router.get('/:providerId', protect, async (req, res) => {
  try {
    const provider = await ServiceProvider.findById(req.params.providerId);
    if (!provider) {
      return res.status(404).json({ message: 'Service provider not found.' });
    }

    const messages = await Message.find({
      customerId: req.user._id,
      providerId: provider._id,
    }).sort({ createdAt: 1 });

    res.json({ provider, messages });
  } catch (err) {
    res.status(500).json({ message: 'Failed to load messages.', error: err.message });
  }
});

// POST /api/messages/:providerId
router.post('/:providerId', protect, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !String(text).trim()) {
      return res.status(400).json({ message: 'Message text cannot be empty.' });
    }

    const provider = await ServiceProvider.findById(req.params.providerId);
    if (!provider) {
      return res.status(404).json({ message: 'Service provider not found.' });
    }

    const customerMessage = await Message.create({
      customerId: req.user._id,
      providerId: provider._id,
      senderRole: 'customer',
      senderName: req.user.name,
      text: String(text).trim(),
    });

    // If this is a seeded/unlinked provider, generate a helpful immediate acknowledgment
    let autoReply = null;
    if (!provider.userId) {
      autoReply = await Message.create({
        customerId: req.user._id,
        providerId: provider._id,
        senderRole: 'provider',
        senderName: provider.name,
        text: `Namaste ${req.user.name.split(' ')[0]}! Thanks for reaching out regarding ${provider.serviceTitle}. I am available in ${provider.city} — please share your preferred slot or tap Book Now.`,
      });
    }

    res.status(201).json({
      message: customerMessage,
      autoReply,
    });
  } catch (err) {
    res.status(500).json({ message: 'Failed to send message.', error: err.message });
  }
});

export default router;
