import { Link } from 'react-router-dom';
import StarRating from '../common/StarRating';

export default function ProductCard({ product }) {
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 overflow-hidden group">
      <Link to={`/products/${product.slug}`}>
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          <img
            src={product.images?.[0] || 'https://via.placeholder.com/400'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          {discount > 0 && (
            <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              -{discount}%
            </span>
          )}
          {product.isFeatured && (
            <span className="absolute top-3 right-3 bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              Featured
            </span>
          )}
        </div>
      </Link>

      <div className="p-4">
        <span className="text-xs text-indigo-600 font-medium uppercase tracking-wide">
          {product.category}
        </span>
        <Link to={`/products/${product.slug}`}>
          <h3 className="mt-1 text-sm font-semibold text-gray-900 line-clamp-2 hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2">
          <StarRating rating={product.averageRating} count={product.totalReviews} />
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.comparePrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.comparePrice.toFixed(2)}
              </span>
            )}
          </div>
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="mt-3 block w-full text-center bg-indigo-600 text-white text-sm py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          View Deal
        </Link>
      </div>
    </div>
  );
}
