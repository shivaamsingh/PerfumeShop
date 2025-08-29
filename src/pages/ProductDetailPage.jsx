import React, { useState, useEffect } from 'react';
import { Share2 } from 'lucide-react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { useToast } from '../context/ToastContext';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reviewForm, setReviewForm] = useState({ name: '', rating: 5, comment: '' });
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState(null);
  const [reviewSuccess, setReviewSuccess] = useState(false);
  const { showToast } = useToast();
  // Gallery state for zoom/swipe
  const [activeImg, setActiveImg] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  // Share handler
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href
      });
    } else {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(product.name + ' - ' + product.description)}&url=${encodeURIComponent(window.location.href)}`);
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch product details.");
        setLoading(false);
        console.error("Error fetching product:", err);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <span className="animate-spin rounded-full border-8 border-brand-gold border-t-transparent h-16 w-16 mb-4"></span>
        <div className="text-xl font-sans text-brand-dark-gray">Loading product details...</div>
      </div>
    );
  }

  if (error) {
    return <div className="text-center py-20 text-xl font-sans text-red-600">Error: {error}</div>;
  }

  if (!product) {
    return <div className="text-center py-20 text-xl font-sans text-gray-500">Product not found.</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container mx-auto px-6 py-12 bg-brand-light-gray font-sans"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Image Gallery with Zoom/Swipe */}
        <div className="space-y-4">
          <motion.div
            className={`relative w-full h-96 rounded-lg shadow-lg overflow-hidden bg-white flex items-center justify-center cursor-zoom-in ${zoomed ? 'z-50 fixed inset-0 bg-black/80 cursor-zoom-out' : ''}`}
            style={zoomed ? { top: 0, left: 0 } : {}}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            onClick={() => setZoomed(!zoomed)}
          >
            <img
              src={product.gallery && product.gallery.length > 0 ? product.gallery[activeImg] : product.image}
              alt={product.name}
              className={`object-contain w-full h-full transition-transform duration-300 ${zoomed ? 'scale-150' : ''}`}
              style={zoomed ? { maxHeight: '90vh', maxWidth: '90vw' } : {}}
            />
            {/* Swipe arrows */}
            {product.gallery && product.gallery.length > 1 && !zoomed && (
              <>
                <button
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-brand-gold text-brand-gold hover:text-white rounded-full p-2 shadow"
                  onClick={e => { e.stopPropagation(); setActiveImg(i => (i - 1 + product.gallery.length) % product.gallery.length); }}
                  aria-label="Previous image"
                >
                  &#8592;
                </button>
                <button
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-brand-gold text-brand-gold hover:text-white rounded-full p-2 shadow"
                  onClick={e => { e.stopPropagation(); setActiveImg(i => (i + 1) % product.gallery.length); }}
                  aria-label="Next image"
                >
                  &#8594;
                </button>
              </>
            )}
            {/* Zoom hint */}
            {!zoomed && <span className="absolute bottom-2 right-4 text-xs bg-white/80 px-3 py-1 rounded-full text-brand-gold font-bold shadow">Click to Zoom</span>}
            {zoomed && <span className="absolute top-4 right-4 text-xs bg-white/80 px-3 py-1 rounded-full text-brand-gold font-bold shadow">Click to Close</span>}
          </motion.div>
          {product.gallery && product.gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-3">
              {product.gallery.map((img, index) => (
                <motion.img
                  key={index}
                  src={img}
                  alt={`${product.name} gallery image ${index + 1}`}
                  className={`w-full h-24 object-cover rounded-md cursor-pointer border-2 transition-all ${activeImg === index ? 'border-brand-gold' : 'border-transparent'} hover:border-brand-gold`}
                  whileHover={{ scale: 1.05 }}
                  onClick={e => { e.stopPropagation(); setActiveImg(index); }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div>
          <h1 className="text-5xl font-serif font-bold text-brand-deep-blue mb-4">{product.name}</h1>
          <p className="text-2xl font-sans font-semibold text-brand-gold mb-6">${product.price.toFixed(2)}</p>
          
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-gray-700 leading-relaxed">{product.description}</p>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Sizes</h2>
            <div className="flex space-x-3">
              {product.sizes && product.sizes.map((size, index) => (
                <span key={index} className="bg-white border border-gray-300 px-4 py-2 rounded-full text-sm hover:bg-brand-gold hover:text-white transition-colors cursor-pointer">
                  {size}ml
                </span>
              ))}
            </div>
          </div>


          <div className="flex gap-4 mb-4">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="flex-1 bg-brand-gold hover:bg-opacity-90 text-white font-bold py-4 px-6 rounded-full text-lg shadow-xl transition-all duration-300"
            >
              Add to Bag
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08, backgroundColor: '#fffbe6', color: '#bfa14a' }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-5 py-4 rounded-full border-2 border-brand-gold text-brand-gold font-bold shadow hover:bg-brand-gold hover:text-white transition-all"
              onClick={handleShare}
            >
              <Share2 size={22} /> Share
            </motion.button>
          </div>

          {/* Review Section */}
          <div className="mt-10 pt-8 border-t border-gray-200">
            <h2 className="text-2xl font-serif font-bold text-brand-deep-blue mb-6">Customer Reviews</h2>
            {/* Review Form */}
            <form
              className="bg-white p-6 rounded-lg shadow mb-8"
              onSubmit={async (e) => {
                e.preventDefault();
                setReviewLoading(true);
                setReviewError(null);
                setReviewSuccess(false);
                try {
                  await axios.post(`http://localhost:5000/api/reviews/${product._id}`, reviewForm);
                  setReviewForm({ name: '', rating: 5, comment: '' });
                  setReviewSuccess(true);
                  // Refetch product to show new review
                  const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                  setProduct(data);
                } catch (err) {
                  setReviewError('Failed to submit review.');
                }
                setReviewLoading(false);
              }}
            >
              <div className="mb-3">
                <label className="block font-semibold mb-1">Your Name</label>
                <input type="text" className="w-full border px-3 py-2 rounded" required value={reviewForm.name} onChange={e => setReviewForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div className="mb-3">
                <label className="block font-semibold mb-1">Rating</label>
                <select className="w-full border px-3 py-2 rounded" value={reviewForm.rating} onChange={e => setReviewForm(f => ({ ...f, rating: Number(e.target.value) }))}>
                  {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Star{r>1?'s':''}</option>)}
                </select>
              </div>
              <div className="mb-3">
                <label className="block font-semibold mb-1">Comment</label>
                <textarea className="w-full border px-3 py-2 rounded" required rows={3} value={reviewForm.comment} onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))} />
              </div>
              <button type="submit" className="bg-brand-gold text-white font-bold px-6 py-2 rounded shadow hover:bg-opacity-90 transition-all" disabled={reviewLoading}>{reviewLoading ? 'Submitting...' : 'Submit Review'}</button>
              {reviewError && <div className="text-red-500 mt-2">{reviewError}</div>}
              {reviewSuccess && showToast('Review submitted!', 'success')}
            </form>
            {/* Reviews List */}
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((review, index) => (
                <motion.div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-md mb-4 flex items-start gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  {/* Avatar */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-brand-gold/20 flex items-center justify-center font-bold text-brand-gold text-xl uppercase">
                    {review.name ? review.name[0] : '?'}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-brand-dark-gray">{review.name}</p>
                      {/* Star rating */}
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-5 h-5 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.18c.969 0 1.371 1.24.588 1.81l-3.385 2.46a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.385-2.46a1 1 0 00-1.175 0l-3.385 2.46c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.045 9.394c-.783-.57-.38-1.81.588-1.81h4.18a1 1 0 00.95-.69l1.286-3.967z" /></svg>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-700 italic mt-1">"{review.comment}"</p>
                    <p className="text-gray-500 text-sm mt-2">{new Date(review.createdAt).toLocaleDateString()}</p>
                  </div>
                </motion.div>
              ))
            ) : (
              <p className="text-gray-600">No reviews yet. Be the first to review this product!</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetailPage;