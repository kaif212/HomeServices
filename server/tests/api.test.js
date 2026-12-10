import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { calculateBookingPrice } from '../src/utils/pricing.js';
import { signToken } from '../src/middleware/auth.js';
import { createApp } from '../src/app.js';

test('calculateBookingPrice applies SAVE25 25% discount properly', () => {
  const result = calculateBookingPrice(499, 'save25');
  assert.equal(result.basePrice, 499);
  assert.equal(result.promoCode, 'SAVE25');
  assert.equal(result.discountAmount, 125);
  assert.equal(result.totalPrice, 374);
});

test('calculateBookingPrice ignores unknown promo codes', () => {
  const result = calculateBookingPrice(799, 'INVALID99');
  assert.equal(result.promoCode, '');
  assert.equal(result.discountAmount, 0);
  assert.equal(result.totalPrice, 799);
});

test('signToken generates a valid 3-part JWT string', () => {
  const token = signToken('507f1f77bcf86cd799439011');
  assert.equal(token.split('.').length, 3);
});

test('Express app health endpoint responds 200 and protected routes reject missing token', async () => {
  const app = createApp();
  const server = http.createServer(app);

  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();

  try {
    const healthRes = await fetch(`http://127.0.0.1:${port}/api/health`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.ok, true);

    const bookingsRes = await fetch(`http://127.0.0.1:${port}/api/bookings`);
    assert.equal(bookingsRes.status, 401);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
