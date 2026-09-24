import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Tag, AlertCircle } from 'lucide-react';
import { supabase, type BlogCategory, type BlogPost } from '@/lib/supabase';

type PostWithCategory = BlogPost & { category: BlogCategory | null };

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<PostWithCategory | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    (async () => {
      const { data } = await supabase.from('blog_posts').select('*, category:blog_categories(*)').eq('slug', slug).eq('status', 'published').maybeSingle();
      if (data) {
        const postData = data as BlogPost & { category: BlogCategory | BlogCategory[] | null };
        setPost({ ...postData, category: Array.isArray(postData.category) ? postData.category[0] ?? null : postData.category });
      }
      setLoading(false);
    })();
  }, [slug]);

  if (loading) return <div className="min-h-screen bg-black pt-40 flex justify-center"><div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin" /></div>;

  if (!post) {
    return <div className="min-h-screen bg-black pt-40 px-6 text-center"><AlertCircle className="w-12 h-12 text-gray-600 mx-auto mb-4" /><h1 className="font-display text-3xl text-white mb-4">Article not found</h1><Link to="/blog" className="text-red-500 hover:text-red-400">Back to the journal</Link></div>;
  }

  return (
    <div className="min-h-screen bg-black pt-24">
      <article className="max-w-4xl mx-auto px-6 py-16">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-red-500 mb-10"><ArrowLeft className="w-4 h-4" /> Back to journal</Link>
        {post.cover_image_url && <img src={post.cover_image_url} alt={post.title} className="w-full h-64 md:h-96 object-cover rounded-2xl border border-red-600/20 mb-10" />}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-5">
          <span className="flex items-center gap-2"><Calendar className="w-4 h-4 text-red-500" />{new Date(post.created_at).toLocaleDateString()}</span>
          {post.category && <span className="flex items-center gap-2"><Tag className="w-4 h-4 text-red-500" />{post.category.name}</span>}
        </div>
        <h1 className="font-display text-4xl md:text-6xl text-white leading-tight mb-6">{post.title}</h1>
        {post.excerpt && <p className="text-xl text-gray-400 leading-relaxed border-l-2 border-red-600 pl-5 mb-10">{post.excerpt}</p>}
        <div className="text-gray-300 leading-8 whitespace-pre-wrap text-lg">{post.content}</div>
      </article>
    </div>
  );
}
