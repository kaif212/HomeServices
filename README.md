# HomeServe India — MERN Stack Home Service Web Application

A responsive mobile-first & desktop-adapted **MERN Stack** (MongoDB, Express, React, Node.js) home service booking web application built with **plain CSS** (no external CSS frameworks).

## Features
- **JWT Authentication Gate**: Strict Login & Create Account flow supporting both `Customer` and `Service Provider` roles (with 1-click demo credential fill buttons).
- **Home Dashboard**: Personalized greeting, notification center with unread badge, search & filter modal, `SAVE25` 25% discount promo banner, 8-category "Most Booked Services" grid, and "Popular Near You" provider cards.
- **Most Popular Services Catalog**: Category filter pills (`All`, `Plumber`, `Cleaner`, `Electrician`, `Painter`, `Carpenter`, `Mason`, `Welder`, `Roofer`), search, city & price sorting.
- **Technician Profile**: Studio hero header with back & bookmark buttons, Indian city location, INR (₹) pricing, About Me, interactive work Gallery with lightbox, verified reviews, and sticky `Message` / `Book Now` actions.
- **Book Now Flow**: Date & time-slot picker, address input, `SAVE25` promo discount calculator, and instant MongoDB persistence.
- **My Bookings, Messages & Profile**: Track/cancel/complete bookings, submit star reviews, chat with service specialists, manage saved professionals, and publish services (for Provider accounts).

## Setup Instructions

### 1. Configure MongoDB
Open `server/.env` and set your MongoDB Atlas or local MongoDB URI:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_super_secret_key
CLIENT_URL=http://localhost:5173
```

### 2. Install Dependencies & Seed Database
```bash
# Backend
cd server
npm install
npm run seed

# Frontend
cd ../client
npm install
```

### 3. Run Both Servers
```bash
# Terminal 1 (Backend API on http://localhost:5000)
cd server
npm run dev

# Terminal 2 (Frontend Vite on http://localhost:5173)
cd client
npm run dev
```

### Demo Credentials (after `npm run seed`)
- **Customer**: `aarav@homeserve.in` / `password123`
- **Service Provider**: `rajesh@homeserve.in` / `password123`
