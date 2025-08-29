
# Royal Perfume Shop

An elegant, full stack perfume shop web application featuring a luxury UI, interactive product catalog, reviews, and a seamless shopping experience.

## Features
- Responsive, animated homepage with luxury branding
- Product cards with images, hover effects, and quick add-to-cart
- Detailed product pages with gallery, sizes, reviews, and share button
- Global cart system with animated sidebar
- Search modal with smooth animation
- Review system (read/add reviews)
- All data fetched from a Node.js + MongoDB backend (no static data)

## Tech Stack
- **Frontend:** React, Tailwind CSS, Framer Motion
- **Backend:** Node.js, Express, MongoDB (Mongoose)

## Getting Started

### 1. Clone the repository
```
git clone <your-repo-url>
cd perfume-shop
```

### 2. Install dependencies
```
npm install
cd backend
npm install
```

### 3. Set up MongoDB
- Create a MongoDB Atlas cluster
- Add your connection string to `backend/.env` as `MONGO_URI`

### 4. Seed the database
```
cd backend
npm run seed
```

### 5. Start the backend server
```
npm run dev
```

### 6. Start the frontend
```
cd ..
npm run dev
```

## Project Structure
- `src/components/` — UI components (Header, Footer, ProductCard, etc.)
- `src/pages/` — Main pages (Home, Shop, Product Detail, About, Contact)
- `backend/` — Express server, models, routes, and seed script

## Screenshots
![Royal Perfume Shop Screenshot](src/assets/brandlogo.png)

## License
This project is for educational/demo purposes.
