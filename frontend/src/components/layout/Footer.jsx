import { Link } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <FiShoppingBag className="h-6 w-6 text-indigo-400" />
              <span className="text-lg font-bold text-white">AffiliateHub</span>
            </div>
            <p className="text-sm text-gray-400 max-w-md">
              Your trusted source for product reviews, comparisons, and deals. We help you find the best products at the best prices.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products" className="hover:text-white transition-colors">Products</Link></li>
              <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Become an Affiliate</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/products?category=Electronics" className="hover:text-white transition-colors">Electronics</Link></li>
              <li><Link to="/products?category=Books" className="hover:text-white transition-colors">Books</Link></li>
              <li><Link to="/products?category=Sports" className="hover:text-white transition-colors">Sports</Link></li>
              <li><Link to="/products?category=Health+%26+Beauty" className="hover:text-white transition-colors">Health & Beauty</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} AffiliateHub. All rights reserved.</p>
          <p className="mt-1">
            Affiliate Disclosure: We may earn a commission from qualifying purchases at no extra cost to you.
          </p>
        </div>
      </div>
    </footer>
  );
}
