import { FiStar } from 'react-icons/fi';

export default function StarRating({ rating, count, size = 'sm' }) {
  const sizes = { sm: 'h-4 w-4', md: 'h-5 w-5' };
  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <FiStar
          key={star}
          className={`${sizes[size]} ${star <= Math.round(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
        />
      ))}
      {count !== undefined && (
        <span className="text-sm text-gray-500 ml-1">({count})</span>
      )}
    </div>
  );
}
