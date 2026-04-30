import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { blogAPI } from '../services/api';
import ProductCard from '../components/products/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { FiCalendar, FiEye, FiUser } from 'react-icons/fi';

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    blogAPI
      .getBySlug(slug)
      .then((res) => setPost(res.data.post))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <LoadingSpinner size="lg" />;
  if (!post) return <div className="text-center py-20 text-gray-500">Post not found</div>;

  return (
    <>
      <Helmet>
        <title>{post.metaTitle || post.title} | AffiliateHub Blog</title>
        <meta name="description" content={post.metaDescription || post.excerpt} />
      </Helmet>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link to="/" className="hover:text-indigo-600">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/blog" className="hover:text-indigo-600">Blog</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{post.title}</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <span className="text-sm text-indigo-600 font-medium uppercase">{post.category}</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">{post.title}</h1>
          <div className="mt-4 flex items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <FiUser className="h-4 w-4" /> {post.author?.name}
            </span>
            <span className="flex items-center gap-1">
              <FiCalendar className="h-4 w-4" /> {new Date(post.createdAt).toLocaleDateString()}
            </span>
            <span className="flex items-center gap-1">
              <FiEye className="h-4 w-4" /> {post.views} views
            </span>
          </div>
        </header>

        {/* Cover Image */}
        {post.coverImage && (
          <img src={post.coverImage} alt={post.title} className="w-full rounded-xl mb-8 max-h-96 object-cover" />
        )}

        {/* Content */}
        <div className="prose prose-lg max-w-none text-gray-800 leading-relaxed whitespace-pre-line">
          {post.content}
        </div>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Related Products */}
        {post.relatedProducts?.length > 0 && (
          <section className="mt-12 pt-8 border-t">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {post.relatedProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
