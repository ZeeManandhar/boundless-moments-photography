# Boundless Moments Photography

A complete MERN Stack photography portfolio management website for the college assignment **Boundless Moments Photography**.

## Tech Stack

- Frontend: React.js, React Router, Vite, CSS
- Backend: Node.js, Express.js
- Database: MongoDB with Mongoose
- Authentication: JWT admin login
- Image Uploads: Multer local uploads with a cloud-storage-ready middleware comment

## Run the Project

```bash
npm install
npm run dev
```

Frontend: `http://localhost:5173`  
Backend API: `http://localhost:5000/api`

## Environment Setup

Copy `.env.example` to `.env` and adjust values:

```bash
MONGO_URI=mongodb://127.0.0.1:27017/boundless_moments
JWT_SECRET=replace_this_with_a_long_random_secret
PORT=5000
CLIENT_URL=http://localhost:5173
AUTO_SEED=true
```

Important places to edit:

- MongoDB URI: `.env` `MONGO_URI`, also noted in `server/config/db.js`
- JWT secret: `.env` `JWT_SECRET`, also noted in `server/controllers/authController.js`
- Image upload settings: `server/middleware/upload.js`

## Demo Admin Login

When MongoDB is running and `AUTO_SEED` is not set to `false`, the app creates demo data and this admin account:

```text
Email: jeshika_admin@boundless.com
Password: jess@123
```

You can also reseed demo data manually:

```bash
npm run seed
```

## Main Pages

- Home Page
- Portfolio Page
- Gallery Page
- Experience Page
- Contact Page
- Admin Panel

## Admin Features

- Login/logout admin
- Add, edit, delete portfolio items
- Add, edit, delete gallery images
- View and update contact inquiries
- View and update bookings
- Add, edit, delete team members
- Add, edit, delete testimonials
- Add, edit, delete services
- Manage statuses: New, Read, Replied, Confirmed, Pending, Cancelled

## API Routes

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET|POST|PUT|DELETE /api/portfolio`
- `GET|POST|PUT|DELETE /api/gallery`
- `GET|POST|PUT|DELETE /api/contacts`
- `GET|POST|PUT|DELETE /api/bookings`
- `GET|POST|PUT|DELETE /api/team`
- `GET|POST|PUT|DELETE /api/testimonials`
- `GET|POST|PUT|DELETE /api/services`
- `GET /api/dashboard`

Create, update, and delete routes are protected with JWT where appropriate.
