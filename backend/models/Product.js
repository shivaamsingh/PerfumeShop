import mongoose from 'mongoose';


const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String, required: true },
  gallery: [{ type: String }],
  category: { type: String, required: true },
  brand: { type: String, required: true },
  countInStock: { type: Number, required: true },
  sizes: [{ type: Number }],
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }],
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);
export default Product;
