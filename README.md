# LOADLINK — Smart Return-Load Truck Booking and Logistics Marketplace

**"Every Return Journey Deserves a Load."**

LOADLINK connects truck owners returning empty after an outbound delivery with shopkeepers and businesses who need reliable, affordable cargo transport along the same highway corridor.

---

## Key Features Implemented

- **Two Independent User Portals + Admin Portal**:
  - **Truck Owner Portal**: OTP registration, vehicle registration, private RC/Insurance/Fitness/Permit/Licence uploads, return journey publishing, incoming booking approval/price confirmation, live location sharing & status updates, earnings overview.
  - **Shopkeeper Portal**: OTP registration, Smart Route Matching truck search, route compatibility %, cargo booking workflow, advance/balance payment flow, live tracking, post-delivery ratings.
  - **Administrator Portal**: Fleet & document verification queue, user activation/suspension, booking oversight, and support/complaint ticket resolution.
- **Smart Return-Load Route Matching Engine** (`server/services/routeMatcher.js`):
  - Computes geometric highway corridor projection, detour distance, forward direction alignment, capacity fit, and date alignment (with optional Google Maps Directions API integration).
- **Animated Logistics UI**:
  - Interactive animated Truck Loading, Truck Unloading, and Return Journey Highway scenes (`EMPTY TRUCK -> AVAILABLE RETURN LOAD -> BOOKED TRUCK -> EARNING JOURNEY`).
  - "See How LOADLINK Works" 5-stage animated sequence.
  - Custom truck-loading forklift and orange warehouse truck visuals.
- **MongoDB + Automatic Local Demo Store**:
  - Full Mongoose schemas for all 12 collections (`Users`, `TruckOwners`, `Shopkeepers`, `Vehicles`, `ReturnJourneys`, `CargoRequests`, `Bookings`, `Payments`, `Documents`, `Notifications`, `Reviews`, `Reports`).
  - When `MONGODB_URI` is not set, seamlessly persists to `server/data/loadlink-db.json` with pre-seeded hackathon demo data.

---

## Installation & Running Locally

1. **Install dependencies** (backend & frontend):
   ```bash
   npm run install:all
   ```
2. **Build the frontend**:
   ```bash
   npm run build
   ```
3. **Start the full-stack application**:
   ```bash
   npm start
   ```
4. Open in your browser: **http://localhost:5000**

---

## Hackathon Demo Accounts (Pre-seeded)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Truck Owner** | `owner@loadlink.in` | `Loadlink@123` |
| **Shopkeeper** | `shop@loadlink.in` | `Loadlink@123` |
| **Admin** | `admin@loadlink.in` | `Admin@123` |

*Note: On the Login page, 1-click demo buttons are also provided for instant presentation.*
