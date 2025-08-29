import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';

dotenv.config();

const products = [
  {
    name: 'Royal Oud',
    description: 'A luxurious blend of oud, rose, and amber for a truly royal experience.',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba',
    gallery: [
      'https://images.unsplash.com/photo-1519681393784-d120267933ba',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
      'https://images.unsplash.com/photo-1464983953574-0892a716854b'
    ],
    category: 'Luxury',
    brand: 'Royal Perfume',
    countInStock: 10,
    sizes: [30, 50, 100],
  },
  {
    name: 'Floral Dream',
    description: 'A bouquet of fresh roses, jasmine, and peony for a dreamy floral scent.',
    price: 99.99,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba',
      'https://images.unsplash.com/photo-1464983953574-0892a716854b'
    ],
    category: 'Floral',
    brand: 'Royal Perfume',
    countInStock: 15,
    sizes: [30, 50, 100],
  },
  {
    name: 'Fresh Nature',
    description: 'Inspired by green leaves and morning dew, this scent is fresh and invigorating.',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b',
    gallery: [
      'https://images.unsplash.com/photo-1464983953574-0892a716854b',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb'
    ],
    category: 'Fresh',
    brand: 'Royal Perfume',
    countInStock: 20,
    sizes: [30, 50, 100],
  },
  {
    name: 'Golden Night',
    description: 'A mysterious and elegant scent with notes of vanilla, musk, and sandalwood.',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
    gallery: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb',
      'https://images.unsplash.com/photo-1464983953574-0892a716854b',
      'https://images.unsplash.com/photo-1519681393784-d120267933ba'
    ],
    category: 'Luxury',
    brand: 'Royal Perfume',
    countInStock: 8,
    sizes: [30, 50, 100],
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Database seeded!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
