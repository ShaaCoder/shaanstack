import { useEffect, useState } from 'react';
import { supabase, type BlogCategory, type BlogPost } from '@/lib/supabase';
import { AlertCircle, Calendar, Edit, Eye, FileText, ImagePlus, Plus, Search, Trash2, X } from 'lucide-react';

const statuses = ['draft', 'published'];

type FormState = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category_id: string;
  status: string;
  cover_image_url: string;
};

const emptyForm: FormState = {
  title: '', slug: '', excerpt: '', content: '', category_id: '', status: 'draft', cover_image_url: '',
};

function makeSlug(title: string) {
  return title.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export default function AdminBlog() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<BlogCategory[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [error, setError] = useState('');

  const fetchData = async () => {
    setLoading(true);
    const [postsResult, categoriesResult] = await Promise.all([
      supabase.from('blog_posts').select('*').order('created_at', { ascending: false }),
      supabase.from('blog_categories').select('*').order('name'),
    ]);
    setPosts(postsResult.data ?? []);
    setCategories(categoriesResult.data ?? []);
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setImageFile(null);
    setImagePreview('');
    setError('');
    setShowForm(true);
  };

  const openEdit = (post: BlogPost) => {
    setEditing(post);
    setForm({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt ?? '',
      content: post.content ?? '',
      category_id: post.category_id ?? '',
      status: post.status,
      cover_image_url: post.cover_image_url ?? '',
    });
    setImageFile(null);
    setImagePreview(post.cover_image_url ?? '');
    setError('');
    setShowForm(true);
  };

  const handleImageChange = (file: File | undefined) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
      setError('Please choose a JPG, PNG, WebP, or GIF image.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Images must be 5 MB or smaller.');
      return;
    }
    setError('');
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const uploadImage = async (file: File) => {
    const extension = file.name.split('.').pop()?.toLowerCase() ?? 'jpg';
    const path = `${crypto.randomUUID()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from('blog-images').upload(path, file, {
      contentType: file.type,
      cacheControl: '3600',
      upsert: false,
    });
    if (uploadError) throw uploadError;
    const { data } = supabase.storage.from('blog-images').getPublicUrl(path);
    return data.publicUrl;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    try {
      let coverImageUrl = form.cover_image_url || null;
      if (imageFile) coverImageUrl = await uploadImage(imageFile);

      const payload = {
        title: form.title.trim(),
        slug: makeSlug(form.slug || form.title),
        excerpt: form.excerpt.trim() || null,
        content: form.content.trim() || null,
        category_id: form.category_id || null,
        status: form.status,
        cover_image_url: coverImageUrl,
      };

      if (editing) {
        const { error: updateError } = await supabase.from('blog_posts').update(payload).eq('id', editing.id);
        if (updateError) throw updateError;
      } else {
        const { data: userData } = await supabase.auth.getUser();
        const { error: insertError } = await supabase.from('blog_posts').insert({ ...payload, author_email: userData.user?.email ?? null });
        if (insertError) throw insertError;
      }
      setShowForm(false);
      await fetchData();
    } catch (cause) {
      console.error('blog post save failed', cause);
      setError('Could not save this post. Check the details and try again.');
    } finally {
      setSaving(false);
    }
  };

  const deletePost = async (post: BlogPost) => {
    const { error: deleteError } = await supabase.from('blog_posts').delete().eq('id', post.id);
    if (deleteError) {
      setError('Could not delete this post. Please try again.');
      return;
    }
    setPosts(posts.filter((item) => item.id !== post.id));
  };

  const categoryName = (categoryId: string | null) => categories.find((category) => category.id === categoryId)?.name ?? 'Uncategorized';
  const filteredPosts = posts.filter((post) => !search || post.title.toLowerCase().includes(search.toLowerCase()) || post.status.includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search posts..." className="w-full bg-black/50 border border-gray-800 rounded-lg pl-11 pr-4 py-3 text-white focus:border-red-600 focus:outline-none" />
        </div>
        <button onClick={openCreate} className="btn-primary px-5 py-3 rounded-lg flex items-center justify-center gap-2"><Plus className="w-5 h-5" /> New Post</button>
      </div>

      {error && !showForm && <div className="flex items-center gap-2 p-3 rounded-lg border border-red-600/20 bg-red-600/10 text-red-400 text-sm"><AlertCircle className="w-4 h-4" />{error}</div>}

      {loading ? (
        <div className="flex justify-center py-16"><div className="w-8 h-8 border-4 border-red-600 border-t-transparent rounded-full animate-spin" /></div>
      ) : filteredPosts.length === 0 ? (
        <div className="card-gradient rounded-2xl py-16 text-center"><FileText className="w-10 h-10 text-gray-600 mx-auto mb-3" /><p className="text-gray-400">No blog posts yet. Create your first article.</p></div>
      ) : (
        <div className="card-gradient rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-gray-800 text-left"><th className="px-6 py-4 text-xs text-gray-400 uppercase">Post</th><th className="px-6 py-4 text-xs text-gray-400 uppercase hidden md:table-cell">Category</th><th className="px-6 py-4 text-xs text-gray-400 uppercase">Status</th><th className="px-6 py-4 text-xs text-gray-400 uppercase hidden lg:table-cell">Updated</th><th className="px-6 py-4 text-xs text-gray-400 uppercase">Actions</th></tr></thead>
              <tbody>{filteredPosts.map((post) => (
                <tr key={post.id} className="border-b border-gray-800/50 hover:bg-gray-900/50">
                  <td className="px-6 py-4"><div className="flex items-center gap-3"><div className="w-12 h-12 rounded-lg bg-gray-900 overflow-hidden flex items-center justify-center">{post.cover_image_url ? <img src={post.cover_image_url} alt="" className="w-full h-full object-cover" /> : <FileText className="w-5 h-5 text-red-500" />}</div><div><div className="text-white text-sm font-medium">{post.title}</div><div className="text-gray-500 text-xs">/{post.slug}</div></div></div></td>
                  <td className="px-6 py-4 hidden md:table-cell text-sm text-gray-400">{categoryName(post.category_id)}</td>
                  <td className="px-6 py-4"><span className={`px-3 py-1 rounded-full text-xs font-medium border ${post.status === 'published' ? 'bg-green-600/20 text-green-400 border-green-600/30' : 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30'}`}>{post.status}</span></td>
                  <td className="px-6 py-4 hidden lg:table-cell text-sm text-gray-400">{new Date(post.updated_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4"><div className="flex items-center gap-3">{post.status === 'published' && <a href={`/blog/${post.slug}`} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-red-500"><Eye className="w-4 h-4" /></a>}<button onClick={() => openEdit(post)} className="text-gray-500 hover:text-red-500"><Edit className="w-4 h-4" /></button><button onClick={() => deletePost(post)} className="text-gray-500 hover:text-red-500"><Trash2 className="w-4 h-4" /></button></div></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-6" onClick={() => setShowForm(false)}>
          <div className="card-gradient rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(event) => event.stopPropagation()}>
            <div className="flex items-center justify-between mb-6"><div><h2 className="font-display text-2xl text-white">{editing ? 'Edit Article' : 'New Article'}</h2><p className="text-sm text-gray-500 mt-1">Write, preview, and publish your next insight.</p></div><button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-white"><X className="w-5 h-5" /></button></div>
            {error && <div className="flex items-center gap-2 mb-4 p-3 rounded-lg border border-red-600/20 bg-red-600/10 text-red-400 text-sm"><AlertCircle className="w-4 h-4" />{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div><label className="block text-sm text-gray-400 mb-2">Title *</label><input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value, slug: form.slug || makeSlug(event.target.value) })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" placeholder="How AI is changing web development" /></div>
              <div><label className="block text-sm text-gray-400 mb-2">URL Slug *</label><input required value={form.slug} onChange={(event) => setForm({ ...form, slug: makeSlug(event.target.value) })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none" /></div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4"><div><label className="block text-sm text-gray-400 mb-2">Category</label><select value={form.category_id} onChange={(event) => setForm({ ...form, category_id: event.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none"><option value="">Uncategorized</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div><div><label className="block text-sm text-gray-400 mb-2">Status</label><select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none">{statuses.map((status) => <option key={status} value={status}>{status}</option>)}</select></div></div>
              <div><label className="block text-sm text-gray-400 mb-2">Excerpt</label><textarea rows={3} value={form.excerpt} onChange={(event) => setForm({ ...form, excerpt: event.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none resize-none" placeholder="A short summary for the journal card..." /></div>
              <div><label className="block text-sm text-gray-400 mb-2">Article Content</label><textarea rows={12} value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} className="w-full bg-black/50 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-red-600 focus:outline-none resize-y" placeholder="Write your article here..." /></div>
              <div><label className="block text-sm text-gray-400 mb-2">Cover Image</label><label className="block border border-dashed border-gray-700 rounded-xl overflow-hidden cursor-pointer hover:border-red-600/50 transition-colors">{imagePreview ? <img src={imagePreview} alt="Cover preview" className="w-full h-56 object-cover" /> : <div className="h-40 flex flex-col items-center justify-center text-gray-500"><ImagePlus className="w-8 h-8 mb-2 text-red-500" /><span className="text-sm">Choose an image from your computer</span><span className="text-xs mt-1">JPG, PNG, WebP, or GIF up to 5 MB</span></div>}<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(event) => handleImageChange(event.target.files?.[0])} className="sr-only" /></label></div>
              <button type="submit" disabled={saving} className="btn-primary w-full py-3 rounded-lg disabled:opacity-50">{saving ? 'Saving...' : editing ? 'Update Article' : 'Save Article'}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
