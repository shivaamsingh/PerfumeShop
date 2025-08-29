import express from 'express';
import Review from '../models/Review.js';

const router = express.Router();

// Get reviews for a product
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ product: req.params.productId });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add a review to a product
router.post('/:productId', async (req, res) => {
  try {
    const { name, rating, comment } = req.body;
    const review = new Review({
      product: req.params.productId,
      name,
      rating,
      comment
    });
    const created = await review.save();
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
