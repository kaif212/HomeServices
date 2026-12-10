import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export function signToken(userId) {
  const secret = process.env.JWT_SECRET || 'dev_fallback_secret';
  return jwt.sign({ id: userId }, secret, { expiresIn: '7d' });
}

export async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Authentication required. Please log in.' });
    }

    const token = authHeader.slice(7).trim();
    const secret = process.env.JWT_SECRET || 'dev_fallback_secret';
    const decoded = jwt.verify(token, secret);

    const user = await User.findById(decoded.id).select('-passwordHash');
    if (!user) {
      return res.status(401).json({ message: 'User account not found.' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired session token.' });
  }
}
