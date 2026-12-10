# FoodPoint Frontend

Updated Next.js frontend for the FoodPoint restaurant project.

## Main changes
- Added Login and Sign Up pages.
- Added Account page with a working front-end logout flow.
- Fixed Home navigation: Book a Table → `/reservation`, Explore Menu → `/menu`, Contact → `/contact`.
- Removed the public Gallery/Pages/Analytics navigation.
- Added a proper checkout page with customer details, order type, delivery address, payment method, order summary and order confirmation.
- Cart is saved in `localStorage` so it survives navigation to checkout.
- Fixed menu API URL from `/api/food` to `/api/foods`.
- Added real API-driven admin dashboard overview.
- Added working admin screens for Orders, Menu Management, Table Reservations, Offers and Staff.

## Run

1. Start the FoodPoint backend on port 5000.
2. Copy `.env.example` to `.env.local` if needed.
3. Run:

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

### Important
The Login/Sign Up flow in this frontend is a local demo using browser `localStorage`. It is suitable for the current UI workflow, but it is **not secure production authentication**. For real authentication, add a User model plus password hashing and JWT/session authentication to the backend.
