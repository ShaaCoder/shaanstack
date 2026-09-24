import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, BookOpen, AlertCircle } from 'lucide-react';
import { supabase, type BlogCategory, type BlogPost } from '@/lib/supabase';

type PostWithCategory = BlogPost & { category: BlogCategory | null };

export default function Blog() {
  const [posts, setPosts] = useState<PostWithCategory[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [postsResult, categoriesResult] = await Promise.all([
        supabase.from('blog_posts').select('*, category:blog_categories(*)').eq('status', 'published').order('created_at', { ascending: false }),
        supabase.from('blog_categories').select('*').order('name'),
      ]);

      const postData = (postsResult.data ?? []) as Array<BlogPost & { category: BlogCategory | BlogCategory[] | null }>;
      setPosts(postData.map((post) => ({
        ...post,
        category: Array.isArray(post.category) ? post.category[0] ?? null : post.category,
      })));
      setCategories(categoriesResult.data ?? []);
      setLoading(false);
    })();
  }, []);

  const filteredPosts = activeCategory === 'all'
    ? posts
    : posts.filter((post) => post.category?.id === activeCategory);

  return (
    <div className="min-h-screen bg-black pt-24">
      <section className="py-20 spider-web-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-red-500 font-medium text-sm uppercase tracking-widest mb-3">Insights & Ideas</p>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            The <span className="text-red-500 text-glow-red">WebSpider</span> Journal
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Practical ideas about web development, AI, custom software, and growing a digital business.
          </p>
        </div>
      </section>

      <section className="py-8 bg-black border-y border-red-600/10">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeCategory === 'all' ? 'btn-primary' : 'bg-gray-900 text-gray-400 hover:text-white'}`}
          >
            All Posts
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${activeCategory === category.id ? 'btn-primary' : 'bg-gray-900 text-gray-400 hover:text-white'}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </section>

      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="flex justify-center py-20"><div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin" /></div>
          ) : filteredPosts.length === 0 ? (
            <div className="card-gradient rounded-2xl py-20 text-center">
              <AlertCircle className="w-10 h-10 text-gray-600 mx-auto mb-4" />
              <h2 className="font-display text-2xl text-white mb-2">No published posts yet</h2>
              <p className="text-gray-400">Check back soon for fresh ideas from our team.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article key={post.id} className="card-gradient rounded-2xl overflow-hidden group">
                  <div className="h-52 bg-gradient-to-br from-red-600/20 via-black to-gray-900 relative overflow-hidden">
                    {post.cover_image_url ? (
                      <img src={post.cover_image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="absolute inset-0 web-pattern flex items-center justify-center">
                        <BookOpen className="w-16 h-16 text-red-600/30" />
                      </div>
                    )}
                    {post.category && <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/75 border border-red-600/30 text-xs text-red-400">{post.category.name}</span>}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-3"><Calendar className="w-3.5 h-3.5" />{new Date(post.created_at).toLocaleDateString()}</div>
                    <h2 className="font-display text-xl text-white mb-3 group-hover:text-red-500 transition-colors">{post.title}</h2>
                    <p className="text-sm text-gray-400 leading-relaxed mb-5">{post.excerpt ?? 'Read the latest from WebSpider.'}</p>
                    <Link to={`/blog/${post.slug}`} className="inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-400">Read article <ArrowRight className="w-4 h-4" /></Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
