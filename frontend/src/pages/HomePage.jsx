import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI, blogAPI } from '../services/api';
import ProductCard from '../components/products/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FiTrendingUp, FiShield, FiDollarSign, FiSearch } from 'react-icons/fi';

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      productsAPI.getAll({ featured: 'true', limit: 4 }),
      blogAPI.getAll({ limit: 3 }),
    ])
      .then(([prodRes, blogRes]) => {
        setFeatured(prodRes.data.products);
        setPosts(blogRes.data.posts);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight">
              Discover the Best Deals, <span className="text-indigo-200">Curated for You</span>
            </h1>
            <p className="mt-6 text-lg text-indigo-100 max-w-2xl">
              We research, review, and recommend the best products so you can shop with confidence. Save time and money with our expert picks.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
              >
                <FiSearch className="mr-2" /> Browse Products
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors"
              >
                Become an Affiliate
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FiTrendingUp, title: 'Expert Reviews', desc: 'In-depth reviews by industry experts to help you make informed decisions.' },
              { icon: FiShield, title: 'Trusted Merchants', desc: 'We only partner with verified merchants for safe and reliable shopping.' },
              { icon: FiDollarSign, title: 'Best Prices', desc: 'Find exclusive deals and discounts you won\'t find anywhere else.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center p-8 bg-white rounded-xl shadow-sm">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-indigo-100 rounded-xl mb-4">
                  <Icon className="h-7 w-7 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                <p className="mt-2 text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
            <Link to="/products" className="text-indigo-600 hover:text-indigo-700 font-medium">
              View All →
            </Link>
          </div>
          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.map((p) => (
                <ProductCard key={p._id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Blog */}
      {posts.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Latest from the Blog</h2>
              <Link to="/blog" className="text-indigo-600 hover:text-indigo-700 font-medium">
                Read More →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post._id} to={`/blog/${post.slug}`} className="group">
                  <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    {post.coverImage && (
                      <img src={post.coverImage} alt={post.title} className="w-full h-48 object-cover" loading="lazy" />
                    )}
                    <div className="p-5">
                      <span className="text-xs text-indigo-600 font-medium uppercase">{post.category}</span>
                      <h3 className="mt-1 text-lg font-semibold text-gray-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="mt-2 text-sm text-gray-600 line-clamp-3">{post.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 bg-indigo-600">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold text-white">Ready to Start Earning?</h2>
          <p className="mt-4 text-lg text-indigo-100">
            Join our affiliate program and earn commissions by sharing products you love.
          </p>
          <Link
            to="/register"
            className="mt-8 inline-block px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
          >
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  );
}
