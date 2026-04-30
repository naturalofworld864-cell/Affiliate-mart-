import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { productsAPI, affiliateAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import StarRating from '../components/common/StarRating';
import LoadingSpinner from '../components/common/LoadingSpinner';
import toast from 'react-hot-toast';
import { FiExternalLink, FiShoppingCart, FiTag, FiStar } from 'react-icons/fi';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const { user } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setLoading(true);
    productsAPI
      .getBySlug(slug)
      .then((res) => setProduct(res.data.product))
      .catch(() => toast.error('Product not found'))
      .finally(() => setLoading(false));
  }, [slug]);

  const handleAffiliateClick = async () => {
    try {
      const res = await affiliateAPI.trackClick({
        productId: product._id,
        affiliateCode: new URLSearchParams(window.location.search).get('ref') || '',
      });
      window.open(res.data.affiliateUrl, '_blank');
    } catch {
      window.open(product.affiliateUrl, '_blank');
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please log in to write a review');
    setSubmitting(true);
    try {
      const res = await productsAPI.addReview(product._id, reviewForm);
      setProduct(res.data.product);
      setReviewForm({ rating: 5, comment: '' });
      toast.success('Review added!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add review');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner size="lg" />;
  if (!product) return <div className="text-center py-20 text-gray-500">Product not found</div>;

  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <>
      <Helmet>
        <title>{product.metaTitle || product.name} | AffiliateHub</title>
        <meta name="description" content={product.metaDescription || product.shortDescription} />
      </Helmet>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-indigo-600">Products</Link>
          <span className="mx-2">/</span>
          <Link to={`/products?category=${product.category}`} className="hover:text-indigo-600">{product.category}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div>
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden mb-4">
              <img
                src={product.images?.[selectedImage] || 'https://via.placeholder.com/600'}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images?.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${i === selectedImage ? 'border-indigo-600' : 'border-gray-200'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div>
            <span className="text-sm text-indigo-600 font-medium uppercase">{product.category}</span>
            <h1 className="text-3xl font-bold text-gray-900 mt-2">{product.name}</h1>

            <div className="mt-3 flex items-center gap-4">
              <StarRating rating={product.averageRating} count={product.totalReviews} size="md" />
              <span className="text-sm text-gray-500">by {product.merchant}</span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
              {product.comparePrice && (
                <>
                  <span className="text-xl text-gray-400 line-through">${product.comparePrice.toFixed(2)}</span>
                  <span className="text-sm font-semibold text-green-600">Save {discount}%</span>
                </>
              )}
            </div>

            {product.commissionRate > 0 && (
              <div className="mt-3 flex items-center gap-1 text-sm text-green-600">
                <FiTag /> {product.commissionRate}% affiliate commission
              </div>
            )}

            <p className="mt-6 text-gray-700 leading-relaxed">{product.description}</p>

            {product.tags?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-8 flex gap-4">
              <button
                onClick={handleAffiliateClick}
                className="flex-1 flex items-center justify-center gap-2 bg-indigo-600 text-white py-3 px-6 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
              >
                <FiShoppingCart /> Buy Now
                <FiExternalLink className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Reviews ({product.totalReviews})
          </h2>

          {/* Review form */}
          {user && (
            <form onSubmit={handleReview} className="bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Write a Review</h3>
              <div className="flex items-center gap-2 mb-4">
                <label className="text-sm text-gray-600">Rating:</label>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewForm((prev) => ({ ...prev, rating: star }))}
                    >
                      <FiStar
                        className={`h-6 w-6 ${star <= reviewForm.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <textarea
                rows={3}
                placeholder="Share your experience..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))}
                className="w-full border rounded-lg p-3 text-sm"
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="mt-3 bg-indigo-600 text-white px-6 py-2 rounded-lg text-sm hover:bg-indigo-700 disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          )}

          {/* Review list */}
          <div className="space-y-6">
            {product.reviews?.length === 0 && (
              <p className="text-gray-500">No reviews yet. Be the first to review!</p>
            )}
            {product.reviews?.map((review) => (
              <div key={review._id} className="border-b pb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-medium text-gray-900">{review.name}</span>
                    <StarRating rating={review.rating} />
                  </div>
                  <span className="text-sm text-gray-400">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-2 text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
