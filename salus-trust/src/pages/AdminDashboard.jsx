import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Plus, Edit3, Trash2, LogOut, Save, X, Eye, FileText, Calendar,
  Search, ChevronDown, Upload, LayoutDashboard, FolderOpen, Mail,
  User, Lock, Menu, Tag, MailOpen, Users, Building2, Image,
  LayoutGrid, HelpCircle, Shield, MapPin, Phone, Clock, FileUp,
  Settings, Send,
} from 'lucide-react';
import Papa from 'papaparse';
import Toast from '../components/Toast';
import api from '../services/api';

// ─── Nav Sections ────────────────────────────────────────
const NAV_SECTIONS = [
  {
    label: 'Main',
    items: [
      { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    ],
  },
  {
    label: 'Content',
    items: [
      { key: 'posts',      label: 'Blog Posts',  icon: FileText },
      { key: 'categories', label: 'Categories',  icon: FolderOpen },
      { key: 'faqs',       label: 'FAQs',        icon: HelpCircle },
    ],
  },
  {
    label: 'Operations',
    items: [
      { key: 'team',           label: 'Team Members',   icon: Users },
      { key: 'providers',      label: 'Providers',      icon: Building2 },
      { key: 'provider-types', label: 'Provider Types', icon: Tag },
      { key: 'brands',         label: 'Brands',         icon: Image },
      { key: 'portfolio',      label: 'Portfolio',      icon: LayoutGrid },
    ],
  },
  {
    label: 'Communication',
    items: [
      { key: 'contacts', label: 'Contact Entries', icon: Mail },
    ],
  },
  {
    label: 'Administration',
    items: [
      { key: 'users',    label: 'User Management', icon: Shield, superAdminOnly: true },
      { key: 'settings', label: 'Settings',        icon: Settings, superAdminOnly: true },
      { key: 'account',  label: 'My Account',      icon: User },
    ],
  },
];

const NAV_ITEMS = NAV_SECTIONS.flatMap((s) => s.items);

// ─── Shared Components ───────────────────────────────────
function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
    </div>
  );
}

function DeleteModal({ title, message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full animate-fade-in-up">
        <h3 className="text-lg font-bold text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-6">{message}</p>
        <div className="flex gap-3">
          <button onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer">
            Cancel
          </button>
          <button onClick={onConfirm}
            className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors cursor-pointer">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Sidebar ─────────────────────────────────────────────
function Sidebar({ activeView, onNavigate, onLogout, user, mobileOpen, onCloseMobile }) {
  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onCloseMobile} />
      )}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-slate-100 shadow-sm z-50
          transform transition-transform duration-200
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        <div className="h-16 flex items-center px-5 border-b border-slate-100">
          <img src="/salus-logo.png" alt="Salus Trust" className="h-8" />
          <span className="ml-3 text-sm font-bold text-slate-800">Admin</span>
        </div>
        <nav className="p-3 space-y-4 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 140px)' }}>
          {NAV_SECTIONS.map((section) => {
            const visibleItems = section.items.filter(
              (item) => !item.superAdminOnly || user.role === 'super_admin'
            );
            if (visibleItems.length === 0) return null;
            return (
              <div key={section.label}>
                <p className="px-4 pt-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                  {section.label}
                </p>
                <div className="space-y-0.5">
                  {visibleItems.map(({ key, label, icon: Icon }) => (
                    <button
                      key={key}
                      onClick={() => { onNavigate(key); onCloseMobile(); }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                        activeView === key
                          ? 'bg-primary-50 text-primary-700'
                          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800'
                      }`}
                    >
                      <Icon size={18} />
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-100">
          <p className="text-xs text-slate-500 truncate mb-2">{user.name || user.email}</p>
          <button onClick={onLogout}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-red-600 transition-colors cursor-pointer">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </aside>
    </>
  );
}

// ─── Dashboard Home (Stats) ──────────────────────────────
function DashboardHome() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboardStats()
      .then(setStats)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  const cards = [
    { label: 'Total Posts',     value: stats?.posts_count ?? 0,           icon: FileText,   bg: 'bg-primary-50',   text: 'text-primary-600' },
    { label: 'Published Posts', value: stats?.published_posts_count ?? 0, icon: Eye,        bg: 'bg-accent-50',    text: 'text-accent-600' },
    { label: 'Categories',      value: stats?.categories_count ?? 0,      icon: FolderOpen, bg: 'bg-secondary-50', text: 'text-secondary-600' },
    { label: 'Contact Entries', value: stats?.contact_entries_count ?? 0, icon: Mail,       bg: 'bg-primary-50',   text: 'text-primary-600' },
    { label: 'Unread Messages', value: stats?.unread_entries_count ?? 0,  icon: MailOpen,   bg: 'bg-secondary-50', text: 'text-secondary-600' },
    { label: 'Team Members',    value: stats?.team_members_count ?? 0,    icon: Users,      bg: 'bg-accent-50',    text: 'text-accent-600' },
    { label: 'Providers',       value: stats?.providers_count ?? 0,       icon: Building2,  bg: 'bg-primary-50',   text: 'text-primary-600' },
    { label: 'Brands',          value: stats?.brands_count ?? 0,          icon: Image,      bg: 'bg-secondary-50', text: 'text-secondary-600' },
    { label: 'Portfolio Items', value: stats?.portfolio_count ?? 0,       icon: LayoutGrid, bg: 'bg-accent-50',    text: 'text-accent-600' },
    { label: 'FAQs',            value: stats?.faqs_count ?? 0,            icon: HelpCircle, bg: 'bg-primary-50',   text: 'text-primary-600' },
    { label: 'Total Users',     value: stats?.users_count ?? 0,           icon: Shield,     bg: 'bg-secondary-50', text: 'text-secondary-600' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {cards.map(({ label, value, icon: Icon, bg, text }) => (
        <div key={label} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">{label}</p>
              <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
            </div>
            <div className={`w-11 h-11 rounded-lg ${bg} ${text} flex items-center justify-center`}>
              <Icon size={22} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── Post Editor ─────────────────────────────────────────
function PostEditor({ post, onSave, onCancel, saving }) {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    title: '', excerpt: '', category: '', image_url: '', content: '', status: 'draft',
    meta_title: '', meta_description: '',
    ...post,
  });
  const [imagePreview, setImagePreview] = useState(post?.image_url || '');
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    api.getCategories()
      .then((data) => {
        setCategories(data);
        if (!post?.id && data.length > 0 && !form.category) {
          setForm((prev) => ({ ...prev, category: data[0].name }));
        }
      })
      .catch(() => {
        setCategories([
          { name: 'Health Tips' }, { name: 'Insurance' }, { name: 'Wellness' },
          { name: 'News' }, { name: 'Corporate' },
        ]);
      });
  }, []);

  const handleChange = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      handleChange('image_url', '');
    }
  };

  const handleSubmit = (status) => {
    if (!form.title.trim() || !form.content.trim()) return;
    onSave({ ...form, status }, imageFile);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
        <h2 className="text-lg font-bold text-slate-800 font-[var(--font-heading)]">
          {post?.id ? 'Edit Post' : 'Create New Post'}
        </h2>
        <button onClick={onCancel} className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
          <X size={20} />
        </button>
      </div>
      <div className="p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Title *</label>
          <input type="text" value={form.title} onChange={(e) => handleChange('title', e.target.value)}
            placeholder="Enter article title"
            className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
            <div className="relative">
              <select value={form.category} onChange={(e) => handleChange('category', e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm appearance-none bg-white">
                {categories.map((cat) => (
                  <option key={cat.name || cat.id} value={cat.name}>{cat.name}</option>
                ))}
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Excerpt</label>
            <input type="text" value={form.excerpt} onChange={(e) => handleChange('excerpt', e.target.value)}
              placeholder="Brief summary of the article"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Featured Image</label>
          <div className="flex gap-4 items-start">
            <div className="flex-1">
              <input type="text" value={form.image_url}
                onChange={(e) => { handleChange('image_url', e.target.value); setImagePreview(e.target.value); setImageFile(null); }}
                placeholder="Image URL or upload a file"
                className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
              <label className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer text-sm text-slate-600">
                <Upload size={16} /> Upload Image
                <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
              </label>
            </div>
            {imagePreview && (
              <div className="w-24 h-24 rounded-lg overflow-hidden border-2 border-slate-200 shrink-0">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              </div>
            )}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Article Content *</label>
          <p className="text-xs text-slate-400 mb-2">
            Use **bold text** for headings. Separate paragraphs with blank lines.
          </p>
          <textarea value={form.content} onChange={(e) => handleChange('content', e.target.value)}
            placeholder="Write your article content here..." rows={16}
            className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm leading-relaxed resize-y font-mono" />
        </div>

        {/* SEO Fields */}
        <div className="border-t border-slate-100 pt-5">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">SEO Settings (Optional)</p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Meta Title</label>
              <input type="text" value={form.meta_title || ''} onChange={(e) => handleChange('meta_title', e.target.value)}
                placeholder="Custom page title for search engines (defaults to post title)"
                maxLength={70}
                className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
              <p className="text-xs text-slate-400 mt-1">{(form.meta_title || '').length}/70 characters</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Meta Description</label>
              <textarea value={form.meta_description || ''} onChange={(e) => handleChange('meta_description', e.target.value)}
                placeholder="Custom description for search results (defaults to excerpt)"
                maxLength={160} rows={2}
                className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm resize-none" />
              <p className="text-xs text-slate-400 mt-1">{(form.meta_description || '').length}/160 characters</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button onClick={() => handleSubmit('draft')}
            disabled={saving || !form.title.trim() || !form.content.trim()}
            className="flex-1 px-6 py-3 rounded-lg border-2 border-primary-600 text-primary-600 font-semibold hover:bg-primary-50 transition-all text-sm inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
            <Save size={16} /> Save as Draft
          </button>
          <button onClick={() => handleSubmit('published')}
            disabled={saving || !form.title.trim() || !form.content.trim()}
            className="flex-1 px-6 py-3 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-all text-sm inline-flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed">
            {saving ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
            ) : (
              <><Eye size={16} /> Publish</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Posts View ──────────────────────────────────────────
function PostsView({ showToast }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchPosts(); }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setPosts(await api.getPosts());
    } catch { showToast('Failed to load posts.', 'error'); }
    finally { setLoading(false); }
  };

  const handleSave = async (formData, imageFile) => {
    setSaving(true);
    try {
      let data;
      if (editing?.id) {
        data = await api.updatePost(editing.id, formData, imageFile);
        setPosts((prev) => prev.map((p) => (p.id === data.id ? data : p)));
        showToast('Post updated successfully!');
      } else {
        data = await api.createPost(formData, imageFile);
        setPosts((prev) => [data, ...prev]);
        showToast('Post created successfully!');
      }
      setEditing(null);
    } catch (err) { showToast(err.message || 'Failed to save post.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      showToast('Post deleted.');
      setDeleteConfirm(null);
    } catch { showToast('Failed to delete post.', 'error'); }
  };

  const filtered = posts.filter(
    (p) => p.title.toLowerCase().includes(search.toLowerCase()) ||
           p.category.toLowerCase().includes(search.toLowerCase())
  );

  if (editing !== null) {
    return <PostEditor post={editing === 'new' ? null : editing} onSave={handleSave} onCancel={() => setEditing(null)} saving={saving} />;
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <p className="text-sm text-slate-500">{posts.length} post{posts.length !== 1 ? 's' : ''} total</p>
        <button onClick={() => setEditing('new')}
          className="bg-primary-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-700 transition-all text-sm inline-flex items-center gap-2 cursor-pointer shadow-md">
          <Plus size={18} /> New Post
        </button>
      </div>
      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search posts by title or category..."
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
      </div>
      {loading ? <LoadingSpinner /> : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <FileText size={48} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-lg font-semibold text-slate-700 mb-1">No posts yet</h3>
          <p className="text-sm text-slate-500 mb-6">{search ? 'No posts match your search.' : 'Create your first blog post.'}</p>
          {!search && <button onClick={() => setEditing('new')} className="btn-primary text-sm"><Plus size={16} /> Create Post</button>}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((post) => (
            <div key={post.id} className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all p-4 md:p-5">
              <div className="flex gap-4">
                {post.image_url && (
                  <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0 hidden sm:block">
                    <img src={post.image_url} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-slate-800 text-sm md:text-base truncate">{post.title}</h3>
                      <div className="flex flex-wrap items-center gap-2 mt-1.5">
                        <span className="bg-primary-50 text-primary-600 px-2.5 py-0.5 rounded-md text-xs font-medium">{post.category}</span>
                        <span className={`px-2.5 py-0.5 rounded-md text-xs font-medium ${
                          post.status === 'published' ? 'bg-accent-50 text-accent-600' : 'bg-secondary-50 text-secondary-600'
                        }`}>{post.status === 'published' ? 'Published' : 'Draft'}</span>
                        <span className="flex items-center gap-1 text-xs text-slate-400">
                          <Calendar size={12} />
                          {new Date(post.created_at).toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button onClick={() => setEditing(post)} className="p-2 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition-colors cursor-pointer" title="Edit">
                        <Edit3 size={16} />
                      </button>
                      <button onClick={() => setDeleteConfirm(post.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer" title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && (
        <DeleteModal title="Delete Post?" message="This action cannot be undone. The post will be permanently removed."
          onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />
      )}
    </>
  );
}

// ─── Categories View ─────────────────────────────────────
function CategoriesView({ showToast }) {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [newName, setNewName] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setCategories(await api.getCategories());
    } catch { showToast('Failed to load categories.', 'error'); }
    finally { setLoading(false); }
  };

  const handleCreate = async () => {
    if (!newName.trim() || saving) return;
    setSaving(true);
    try {
      const cat = await api.createCategory(newName.trim());
      setCategories((prev) => [...prev, cat].sort((a, b) => a.name.localeCompare(b.name)));
      setNewName('');
      showToast('Category created.');
    } catch (err) { showToast(err.message || 'Failed to create.', 'error'); }
    finally { setSaving(false); }
  };

  const handleUpdate = async (id) => {
    if (!editName.trim() || saving) return;
    setSaving(true);
    try {
      const cat = await api.updateCategory(id, editName.trim());
      setCategories((prev) => prev.map((c) => (c.id === id ? cat : c)));
      setEditingId(null);
      showToast('Category updated.');
    } catch (err) { showToast(err.message || 'Failed to update.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteCategory(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
      setDeleteConfirm(null);
      showToast('Category deleted.');
    } catch (err) {
      showToast(err.message || 'Cannot delete category.', 'error');
      setDeleteConfirm(null);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 mb-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Add New Category</h3>
        <div className="flex gap-3">
          <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)}
            placeholder="Category name" onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          <button onClick={handleCreate} disabled={!newName.trim() || saving}
            className="px-5 py-2.5 rounded-lg bg-primary-600 text-white font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2">
            <Plus size={16} /> Add
          </button>
        </div>
      </div>

      {loading ? <LoadingSpinner /> : categories.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <FolderOpen size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500">No categories yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-center justify-between gap-3">
              {editingId === cat.id ? (
                <div className="flex-1 flex gap-2">
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleUpdate(cat.id)}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" autoFocus />
                  <button onClick={() => handleUpdate(cat.id)} disabled={saving}
                    className="px-3 py-2 rounded-lg bg-primary-600 text-white text-sm hover:bg-primary-700 cursor-pointer">
                    <Save size={14} />
                  </button>
                  <button onClick={() => setEditingId(null)}
                    className="px-3 py-2 rounded-lg border border-slate-200 text-slate-500 text-sm hover:bg-slate-50 cursor-pointer">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <Tag size={16} className="text-primary-400" />
                    <span className="text-sm font-medium text-slate-700">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => { setEditingId(cat.id); setEditName(cat.name); }}
                      className="p-2 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition-colors cursor-pointer">
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => setDeleteConfirm(cat.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && (
        <DeleteModal title="Delete Category?" message="This will only work if no posts use this category."
          onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />
      )}
    </>
  );
}

// ─── Provider Types View ────────────────────────────────
function ProviderTypesView({ showToast }) {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [newName, setNewName] = useState('');
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchTypes(); }, []);

  const fetchTypes = async () => {
    try {
      setLoading(true);
      setTypes(await api.getProviderTypes());
    } catch { showToast('Failed to load provider types.', 'error'); }
    finally { setLoading(false); }
  };

  const handleCreate = async () => {
    if (!newName.trim() || saving) return;
    setSaving(true);
    try {
      const pt = await api.createProviderType(newName.trim());
      setTypes((prev) => [...prev, pt].sort((a, b) => a.name.localeCompare(b.name)));
      setNewName('');
      showToast('Provider type created.');
    } catch (err) { showToast(err.message || 'Failed to create.', 'error'); }
    finally { setSaving(false); }
  };

  const handleUpdate = async (id) => {
    if (!editName.trim() || saving) return;
    setSaving(true);
    try {
      const pt = await api.updateProviderType(id, editName.trim());
      setTypes((prev) => prev.map((t) => (t.id === id ? pt : t)));
      setEditingId(null);
      showToast('Provider type updated. Existing providers have been updated.');
    } catch (err) { showToast(err.message || 'Failed to update.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteProviderType(id);
      setTypes((prev) => prev.filter((t) => t.id !== id));
      setDeleteConfirm(null);
      showToast('Provider type deleted.');
    } catch (err) {
      showToast(err.message || 'Cannot delete provider type.', 'error');
      setDeleteConfirm(null);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 mb-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Add New Provider Type</h3>
        <div className="flex gap-3">
          <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)}
            placeholder="Provider type name" onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          <button onClick={handleCreate} disabled={!newName.trim() || saving}
            className="px-5 py-2.5 rounded-lg bg-primary-600 text-white font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2">
            <Plus size={16} /> Add
          </button>
        </div>
      </div>

      {loading ? <LoadingSpinner /> : types.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <Tag size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500">No provider types yet.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {types.map((pt) => (
            <div key={pt.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-center justify-between gap-3">
              {editingId === pt.id ? (
                <div className="flex-1 flex gap-2">
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleUpdate(pt.id)}
                    className="flex-1 px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" autoFocus />
                  <button onClick={() => handleUpdate(pt.id)} disabled={saving}
                    className="px-3 py-2 rounded-lg bg-primary-600 text-white text-sm hover:bg-primary-700 cursor-pointer">
                    <Save size={14} />
                  </button>
                  <button onClick={() => setEditingId(null)}
                    className="px-3 py-2 rounded-lg border border-slate-200 text-slate-500 text-sm hover:bg-slate-50 cursor-pointer">
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3">
                    <Building2 size={16} className="text-primary-400" />
                    <span className="text-sm font-medium text-slate-700">{pt.name}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button onClick={() => { setEditingId(pt.id); setEditName(pt.name); }}
                      className="p-2 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 transition-colors cursor-pointer">
                      <Edit3 size={15} />
                    </button>
                    <button onClick={() => setDeleteConfirm(pt.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && (
        <DeleteModal title="Delete Provider Type?" message="This will only work if no providers use this type."
          onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />
      )}
    </>
  );
}

// ─── Contacts View ───────────────────────────────────────
function ContactsView({ showToast }) {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchEntries(); }, []);

  const fetchEntries = async () => {
    try {
      setLoading(true);
      setEntries(await api.getContactEntries());
    } catch { showToast('Failed to load entries.', 'error'); }
    finally { setLoading(false); }
  };

  const handleExpand = async (entry) => {
    const newId = expandedId === entry.id ? null : entry.id;
    setExpandedId(newId);
    if (newId && !entry.is_read) {
      try {
        const updated = await api.markContactEntryRead(entry.id);
        setEntries((prev) => prev.map((e) => (e.id === entry.id ? updated : e)));
      } catch {}
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteContactEntry(id);
      setEntries((prev) => prev.filter((e) => e.id !== id));
      setDeleteConfirm(null);
      showToast('Entry deleted.');
    } catch { showToast('Failed to delete.', 'error'); }
  };

  const subjectLabels = {
    enrolment: 'Enrolment', individual: 'Individual Plan', student: 'Student Plan',
    corporate: 'Corporate Plan', claims: 'Claims', provider: 'Provider', partnership: 'Partnership', other: 'Other',
  };

  return (
    <>
      <p className="text-sm text-slate-500 mb-6">
        {entries.length} entr{entries.length !== 1 ? 'ies' : 'y'} total
        {entries.filter((e) => !e.is_read).length > 0 &&
          <span className="ml-2 text-primary-600 font-medium">({entries.filter((e) => !e.is_read).length} unread)</span>
        }
      </p>
      {loading ? <LoadingSpinner /> : entries.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <Mail size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500">No contact form entries yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry.id}
              className={`bg-white rounded-xl border shadow-sm transition-all overflow-hidden ${
                !entry.is_read ? 'border-l-4 border-l-primary-500 border-slate-100' : 'border-slate-100'
              }`}
            >
              <div className="p-4 flex items-start justify-between gap-3 cursor-pointer" onClick={() => handleExpand(entry)}>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-sm font-semibold ${!entry.is_read ? 'text-slate-900' : 'text-slate-700'}`}>
                      {entry.name}
                    </span>
                    {!entry.is_read && <span className="w-2 h-2 rounded-full bg-primary-500 shrink-0" />}
                  </div>
                  <p className="text-xs text-slate-500">{entry.email}{entry.phone ? ` • ${entry.phone}` : ''}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="bg-primary-50 text-primary-600 px-2 py-0.5 rounded text-xs font-medium">
                      {subjectLabels[entry.subject] || entry.subject}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(entry.created_at).toLocaleDateString('en-NG', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
                <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm(entry.id); }}
                  className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors cursor-pointer shrink-0">
                  <Trash2 size={15} />
                </button>
              </div>
              {expandedId === entry.id && (
                <div className="px-4 pb-4 pt-0 border-t border-slate-100">
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line mt-3">{entry.message}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && (
        <DeleteModal title="Delete Entry?" message="This contact form entry will be permanently removed."
          onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />
      )}
    </>
  );
}

// ─── Settings View ──────────────────────────────────────
function SettingsView({ showToast }) {
  const [settings, setSettings] = useState({
    smtp_host: '', smtp_port: '587', smtp_username: '', smtp_password: '',
    smtp_encryption: 'tls', smtp_from_address: '', smtp_from_name: '',
  });
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [testEmail, setTestEmail] = useState('');
  const [sendingTest, setSendingTest] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await api.getSettings();
        setSettings((prev) => ({
          ...prev,
          ...Object.fromEntries(Object.entries(data).filter(([, v]) => v !== null)),
        }));
      } catch {
        showToast('Failed to load settings', 'error');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await api.updateSettings(settings);
      showToast('Settings saved successfully');
    } catch (err) {
      showToast(err.message || 'Failed to save settings', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleTestEmail = async () => {
    if (!testEmail) return;
    setSendingTest(true);
    try {
      const data = await api.sendTestEmail(testEmail);
      showToast(data.message || 'Test email sent');
    } catch (err) {
      showToast(err.message || 'Failed to send test email', 'error');
    } finally {
      setSendingTest(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const inputClass = 'w-full border-2 border-slate-200 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none';

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Settings</h1>

      {/* SMTP Configuration */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-6">
          <Mail size={20} className="text-primary-600" />
          <h2 className="text-lg font-semibold text-slate-800">SMTP Email Configuration</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">SMTP Host</label>
            <input
              type="text"
              className={inputClass}
              placeholder="smtp.gmail.com"
              value={settings.smtp_host}
              onChange={(e) => setSettings({ ...settings, smtp_host: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">SMTP Port</label>
            <input
              type="number"
              className={inputClass}
              placeholder="587"
              value={settings.smtp_port}
              onChange={(e) => setSettings({ ...settings, smtp_port: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
            <input
              type="text"
              className={inputClass}
              placeholder="your-email@gmail.com"
              value={settings.smtp_username}
              onChange={(e) => setSettings({ ...settings, smtp_username: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
              type="password"
              className={inputClass}
              placeholder="App password or SMTP password"
              value={settings.smtp_password}
              onChange={(e) => setSettings({ ...settings, smtp_password: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Encryption</label>
            <select
              className={inputClass}
              value={settings.smtp_encryption || 'none'}
              onChange={(e) => setSettings({ ...settings, smtp_encryption: e.target.value })}
            >
              <option value="tls">TLS</option>
              <option value="ssl">SSL</option>
              <option value="none">None</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">From Email Address</label>
            <input
              type="email"
              className={inputClass}
              placeholder="info@salustrustng.com"
              value={settings.smtp_from_address}
              onChange={(e) => setSettings({ ...settings, smtp_from_address: e.target.value })}
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">From Name</label>
            <input
              type="text"
              className={inputClass}
              placeholder="Salus Trust"
              value={settings.smtp_from_name}
              onChange={(e) => setSettings({ ...settings, smtp_from_name: e.target.value })}
            />
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={handleSave}
            disabled={saving}
            className="bg-primary-600 text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center gap-2 cursor-pointer"
          >
            <Save size={16} />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>

      {/* Send Test Email */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Send size={20} className="text-primary-600" />
          <h2 className="text-lg font-semibold text-slate-800">Send Test Email</h2>
        </div>
        <p className="text-sm text-slate-500 mb-4">
          Verify your SMTP configuration by sending a test email.
        </p>
        <div className="flex gap-3">
          <input
            type="email"
            className={`${inputClass} max-w-sm`}
            placeholder="recipient@example.com"
            value={testEmail}
            onChange={(e) => setTestEmail(e.target.value)}
          />
          <button
            onClick={handleTestEmail}
            disabled={sendingTest || !testEmail}
            className="bg-accent-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-accent-700 transition-colors disabled:opacity-50 flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Send size={16} />
            {sendingTest ? 'Sending...' : 'Send Test'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Account View ────────────────────────────────────────
function AccountView({ showToast }) {
  const storedUser = JSON.parse(localStorage.getItem('admin_user') || '{}');
  const [profile, setProfile] = useState({ name: storedUser.name || '', email: storedUser.email || '' });
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const handleProfileSave = async () => {
    if (!profile.name.trim() || !profile.email.trim()) return;
    setSavingProfile(true);
    try {
      const data = await api.updateProfile(profile.name, profile.email);
      localStorage.setItem('admin_user', JSON.stringify(data.user));
      showToast('Profile updated.');
    } catch (err) { showToast(err.message || 'Failed to update profile.', 'error'); }
    finally { setSavingProfile(false); }
  };

  const handlePasswordSave = async () => {
    if (passwords.new !== passwords.confirm) {
      showToast('New passwords do not match.', 'error');
      return;
    }
    if (passwords.new.length < 8) {
      showToast('Password must be at least 8 characters.', 'error');
      return;
    }
    setSavingPassword(true);
    try {
      await api.updatePassword(passwords.current, passwords.new, passwords.confirm);
      setPasswords({ current: '', new: '', confirm: '' });
      showToast('Password changed successfully.');
    } catch (err) { showToast(err.message || 'Failed to change password.', 'error'); }
    finally { setSavingPassword(false); }
  };

  const inputClass = 'w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm';

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <User size={18} /> Profile Information
          </h2>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
            <input type="text" value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
            <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className={inputClass} />
          </div>
          <button onClick={handleProfileSave} disabled={savingProfile}
            className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2">
            {savingProfile ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</>
              : <><Save size={16} /> Save Changes</>}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
            <Lock size={18} /> Change Password
          </h2>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Current Password</label>
            <input type="password" value={passwords.current}
              onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">New Password</label>
            <input type="password" value={passwords.new}
              onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Confirm New Password</label>
            <input type="password" value={passwords.confirm}
              onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} className={inputClass} />
          </div>
          <button onClick={handlePasswordSave} disabled={savingPassword || !passwords.current || !passwords.new || !passwords.confirm}
            className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center gap-2">
            {savingPassword ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Changing...</>
              : <><Lock size={16} /> Change Password</>}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Team Members View ──────────────────────────────────
function TeamMembersView({ showToast }) {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [tab, setTab] = useState('board');

  useEffect(() => { fetchMembers(); }, []);

  const fetchMembers = async () => {
    try { setLoading(true); setMembers(await api.getTeamMembers()); }
    catch { showToast('Failed to load team members.', 'error'); }
    finally { setLoading(false); }
  };

  const handleSave = async (form, imageFile) => {
    setSaving(true);
    try {
      let data;
      if (editing?.id) {
        data = await api.updateTeamMember(editing.id, form, imageFile);
        setMembers((prev) => prev.map((m) => (m.id === data.id ? data : m)));
        showToast('Team member updated.');
      } else {
        data = await api.createTeamMember(form, imageFile);
        setMembers((prev) => [...prev, data]);
        showToast('Team member added.');
      }
      setEditing(null);
    } catch (err) { showToast(err.message || 'Failed to save.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteTeamMember(id);
      setMembers((prev) => prev.filter((m) => m.id !== id));
      setDeleteConfirm(null);
      showToast('Team member removed.');
    } catch { showToast('Failed to delete.', 'error'); }
  };

  const filtered = members.filter((m) => m.category === tab);
  const initials = (name) => name.split(' ').map((w) => w[0]).join('').substring(0, 2).toUpperCase();

  if (editing !== null) {
    const item = editing === 'new' ? null : editing;
    const form = { name: '', role: '', category: tab, sort_order: 0, image_url: '', ...item };
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">{item?.id ? 'Edit Member' : 'Add Team Member'}</h2>
          <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X size={20} /></button>
        </div>
        <TeamMemberForm initial={form} saving={saving} onSave={handleSave} />
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex gap-2">
          {['board', 'management'].map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${tab === t ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              {t === 'board' ? 'Board of Directors' : 'Management'}
            </button>
          ))}
        </div>
        <button onClick={() => setEditing('new')}
          className="bg-primary-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all inline-flex items-center gap-2 cursor-pointer shadow-md">
          <Plus size={18} /> Add Member
        </button>
      </div>
      {loading ? <LoadingSpinner /> : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <Users size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500">No {tab === 'board' ? 'board members' : 'management team members'} yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((m) => (
            <div key={m.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 text-center">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-primary-100 to-primary-50 flex items-center justify-center border-2 border-primary-200 overflow-hidden">
                {m.image_url ? <img src={m.image_url} alt={m.name} className="w-full h-full object-cover" /> :
                  <span className="text-lg font-bold text-primary-600">{initials(m.name)}</span>}
              </div>
              <h4 className="font-semibold text-sm text-slate-800">{m.name}</h4>
              <p className="text-xs text-slate-500 mb-3">{m.role}</p>
              <div className="flex justify-center gap-1">
                <button onClick={() => setEditing(m)} className="p-2 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 cursor-pointer"><Edit3 size={15} /></button>
                <button onClick={() => setDeleteConfirm(m.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && <DeleteModal title="Remove Member?" message="This team member will be permanently removed."
        onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />}
    </>
  );
}

function TeamMemberForm({ initial, saving, onSave }) {
  const [form, setForm] = useState(initial);
  const [imageFile, setImageFile] = useState(null);
  const handleChange = (f, v) => setForm((p) => ({ ...p, [f]: v }));
  const inputClass = 'w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm';

  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Name *</label>
          <input type="text" value={form.name} onChange={(e) => handleChange('name', e.target.value)} className={inputClass} placeholder="Full name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Role *</label>
          <input type="text" value={form.role} onChange={(e) => handleChange('role', e.target.value)} className={inputClass} placeholder="e.g. Chairman, MD/CEO" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
          <select value={form.category} onChange={(e) => handleChange('category', e.target.value)} className={inputClass}>
            <option value="board">Board of Directors</option>
            <option value="management">Management</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Sort Order</label>
          <input type="number" value={form.sort_order} onChange={(e) => handleChange('sort_order', parseInt(e.target.value) || 0)} className={inputClass} />
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Photo</label>
        <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer text-sm text-slate-600">
          <Upload size={16} /> Upload Photo
          <input type="file" accept="image/*" onChange={(e) => { if (e.target.files[0]) setImageFile(e.target.files[0]); }} className="hidden" />
        </label>
        {imageFile && <span className="ml-3 text-xs text-slate-500">{imageFile.name}</span>}
      </div>
      <button onClick={() => { if (form.name.trim() && form.role.trim()) onSave(form, imageFile); }} disabled={saving || !form.name.trim() || !form.role.trim()}
        className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer shadow-md disabled:opacity-50 inline-flex items-center gap-2">
        {saving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : <><Save size={16} /> Save</>}
      </button>
    </div>
  );
}

// ─── Providers View ─────────────────────────────────────
function ProvidersView({ showToast }) {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [providerTypes, setProviderTypes] = useState([]);
  const [showImport, setShowImport] = useState(false);
  const [importing, setImporting] = useState(false);

  useEffect(() => {
    fetchProviders();
    api.getProviderTypes()
      .then(setProviderTypes)
      .catch(() => setProviderTypes([{ name: 'Hospital' }, { name: 'Clinic' }, { name: 'Pharmacy' }]));
  }, []);

  const fetchProviders = async () => {
    try { setLoading(true); setProviders(await api.getProviders()); }
    catch { showToast('Failed to load providers.', 'error'); }
    finally { setLoading(false); }
  };

  const handleSave = async (form) => {
    setSaving(true);
    try {
      let data;
      if (editing?.id) {
        data = await api.updateProvider(editing.id, form);
        setProviders((prev) => prev.map((p) => (p.id === data.id ? data : p)));
        showToast('Provider updated.');
      } else {
        data = await api.createProvider(form);
        setProviders((prev) => [...prev, data]);
        showToast('Provider added.');
      }
      setEditing(null);
    } catch (err) { showToast(err.message || 'Failed to save.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteProvider(id);
      setProviders((prev) => prev.filter((p) => p.id !== id));
      setDeleteConfirm(null);
      showToast('Provider deleted.');
    } catch { showToast('Failed to delete.', 'error'); }
  };

  const handleImport = async (rows) => {
    setImporting(true);
    try {
      const result = await api.importProviders(rows);
      showToast(result.message);
      setShowImport(false);
      fetchProviders();
    } catch (err) { showToast(err.message || 'Import failed.', 'error'); }
    finally { setImporting(false); }
  };

  const typeNames = providerTypes.map((t) => t.name);

  const filtered = providers.filter((p) => {
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.specialty.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || p.type === typeFilter;
    return matchSearch && matchType;
  });

  if (editing !== null) {
    const item = editing === 'new' ? null : editing;
    const defaultType = typeNames[0] || 'Hospital';
    const form = { name: '', type: defaultType, specialty: '', address: '', state: '', phone: '', hours: '', in_network: true, sort_order: 0, ...item };
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">{item?.id ? 'Edit Provider' : 'Add Provider'}</h2>
          <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X size={20} /></button>
        </div>
        <ProviderForm initial={form} saving={saving} onSave={handleSave} />
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          {['All', ...typeNames].map((t) => (
            <button key={t} onClick={() => setTypeFilter(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${typeFilter === t ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              {t === 'All' ? 'All Types' : t + 's'}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowImport(true)}
            className="bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-slate-50 transition-all inline-flex items-center gap-2 cursor-pointer">
            <FileUp size={18} /> Import CSV
          </button>
          <button onClick={() => setEditing('new')}
            className="bg-primary-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all inline-flex items-center gap-2 cursor-pointer shadow-md">
            <Plus size={18} /> Add Provider
          </button>
        </div>
      </div>
      <div className="relative mb-6">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search providers..."
          className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
      </div>
      {loading ? <LoadingSpinner /> : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <Building2 size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500">No providers found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => (
            <div key={p.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-sm text-slate-800">{p.name}</h3>
                  <span className="bg-primary-50 text-primary-600 px-2 py-0.5 rounded text-xs font-medium">{p.type}</span>
                  {p.in_network && <span className="bg-accent-50 text-accent-600 px-2 py-0.5 rounded text-xs font-medium">In-Network</span>}
                </div>
                <p className="text-xs text-slate-500">{p.specialty}</p>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><MapPin size={12} /> {p.address}</span>
                  <span className="flex items-center gap-1"><Phone size={12} /> {p.phone}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {p.hours}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => setEditing(p)} className="p-2 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 cursor-pointer"><Edit3 size={15} /></button>
                <button onClick={() => setDeleteConfirm(p.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && <DeleteModal title="Delete Provider?" message="This provider will be permanently removed."
        onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />}
      {showImport && <ImportModal onImport={handleImport} onCancel={() => setShowImport(false)} importing={importing} />}
    </>
  );
}

function ImportModal({ onImport, onCancel, importing }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState([]);
  const [parseError, setParseError] = useState('');

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setFile(f);
    setParseError('');

    Papa.parse(f, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          setParseError('File has parsing errors. Please check the format.');
          setPreview([]);
          return;
        }
        const rows = results.data.map((row) => {
          const normalized = {};
          Object.keys(row).forEach((key) => {
            const k = key.trim().toLowerCase().replace(/\s+/g, '_');
            normalized[k] = row[key]?.trim() || '';
          });
          return {
            name: normalized.name || '',
            type: normalized.type || '',
            specialty: normalized.specialty || '',
            address: normalized.address || '',
            state: normalized.state || '',
            phone: normalized.phone || '',
            hours: normalized.hours || '',
            in_network: normalized.in_network !== undefined ? normalized.in_network : 'true',
            sort_order: normalized.sort_order || '0',
          };
        }).filter((r) => r.name);
        setPreview(rows);
      },
      error: () => {
        setParseError('Failed to parse file.');
        setPreview([]);
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col animate-fade-in-up">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-800">Import Providers from CSV</h3>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6 overflow-y-auto flex-1">
          <p className="text-sm text-slate-500 mb-4">
            Upload a CSV file with columns: <strong>name, type, specialty, address, state, phone, hours</strong> (optional: in_network, sort_order)
          </p>
          <label className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer text-sm text-slate-600 mb-4">
            <FileUp size={16} /> Choose CSV File
            <input type="file" accept=".csv,.txt" onChange={handleFileChange} className="hidden" />
          </label>
          {file && <p className="text-xs text-slate-400 mb-2">File: {file.name}</p>}
          {parseError && <p className="text-sm text-red-600 mb-4">{parseError}</p>}
          {preview.length > 0 && (
            <>
              <p className="text-sm text-slate-600 mb-2 font-medium">{preview.length} row(s) found:</p>
              <div className="overflow-x-auto border border-slate-200 rounded-lg mb-4">
                <table className="w-full text-xs">
                  <thead className="bg-slate-50">
                    <tr>
                      {['#', 'Name', 'Type', 'Specialty', 'Address', 'State', 'Phone', 'Hours'].map((h) => (
                        <th key={h} className="px-3 py-2 text-left font-medium text-slate-600">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {preview.slice(0, 20).map((row, i) => (
                      <tr key={i} className="border-t border-slate-100">
                        <td className="px-3 py-2 text-slate-400">{i + 1}</td>
                        <td className="px-3 py-2">{row.name}</td>
                        <td className="px-3 py-2">{row.type}</td>
                        <td className="px-3 py-2">{row.specialty}</td>
                        <td className="px-3 py-2">{row.address}</td>
                        <td className="px-3 py-2">{row.state}</td>
                        <td className="px-3 py-2">{row.phone}</td>
                        <td className="px-3 py-2">{row.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {preview.length > 20 && (
                  <p className="text-xs text-slate-400 p-3">...and {preview.length - 20} more row(s)</p>
                )}
              </div>
            </>
          )}
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-slate-100">
          <button onClick={onCancel}
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 cursor-pointer">
            Cancel
          </button>
          <button onClick={() => onImport(preview)} disabled={importing || preview.length === 0}
            className="flex-1 px-4 py-2.5 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2">
            {importing ? (
              <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Importing...</>
            ) : (
              <><FileUp size={16} /> Import {preview.length} Provider{preview.length !== 1 ? 's' : ''}</>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function ProviderForm({ initial, saving, onSave }) {
  const [form, setForm] = useState(initial);
  const [providerTypes, setProviderTypes] = useState([]);
  const handleChange = (f, v) => setForm((p) => ({ ...p, [f]: v }));
  const inputClass = 'w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm';

  useEffect(() => {
    api.getProviderTypes()
      .then((data) => {
        setProviderTypes(data);
        if (!initial?.id && data.length > 0 && !form.type) {
          setForm((prev) => ({ ...prev, type: data[0].name }));
        }
      })
      .catch(() => {
        setProviderTypes([{ name: 'Hospital' }, { name: 'Clinic' }, { name: 'Pharmacy' }]);
      });
  }, []);

  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Name *</label>
          <input type="text" value={form.name} onChange={(e) => handleChange('name', e.target.value)} className={inputClass} placeholder="Provider name" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Type *</label>
          <select value={form.type} onChange={(e) => handleChange('type', e.target.value)} className={inputClass}>
            {providerTypes.map((pt) => (
              <option key={pt.name} value={pt.name}>{pt.name}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Specialty *</label>
        <input type="text" value={form.specialty} onChange={(e) => handleChange('specialty', e.target.value)} className={inputClass} placeholder="e.g. General & Emergency Medicine" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Address *</label>
        <input type="text" value={form.address} onChange={(e) => handleChange('address', e.target.value)} className={inputClass} placeholder="Full address" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">State *</label>
          <input type="text" value={form.state} onChange={(e) => handleChange('state', e.target.value)} className={inputClass} placeholder="e.g. Lagos" />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone *</label>
          <input type="text" value={form.phone} onChange={(e) => handleChange('phone', e.target.value)} className={inputClass} placeholder="+234..." />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Hours *</label>
          <input type="text" value={form.hours} onChange={(e) => handleChange('hours', e.target.value)} className={inputClass} placeholder="e.g. Open 24/7" />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
          <input type="checkbox" checked={form.in_network} onChange={(e) => handleChange('in_network', e.target.checked)} className="rounded border-slate-300" />
          In-Network
        </label>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-700">Sort Order:</label>
          <input type="number" value={form.sort_order} onChange={(e) => handleChange('sort_order', parseInt(e.target.value) || 0)}
            className="w-20 px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
        </div>
      </div>
      <button onClick={() => { if (form.name.trim() && form.specialty.trim() && form.address.trim()) onSave(form); }}
        disabled={saving || !form.name.trim() || !form.specialty.trim()}
        className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer shadow-md disabled:opacity-50 inline-flex items-center gap-2">
        {saving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : <><Save size={16} /> Save</>}
      </button>
    </div>
  );
}

// ─── Brands View ────────────────────────────────────────
function BrandsView({ showToast }) {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [newLogo, setNewLogo] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchBrands(); }, []);

  const fetchBrands = async () => {
    try { setLoading(true); setBrands(await api.getBrands()); }
    catch { showToast('Failed to load brands.', 'error'); }
    finally { setLoading(false); }
  };

  const handleCreate = async () => {
    if (!newName.trim() || saving) return;
    setSaving(true);
    try {
      const brand = await api.createBrand({ name: newName.trim(), sort_order: brands.length + 1 }, newLogo);
      setBrands((prev) => [...prev, brand]);
      setNewName(''); setNewLogo(null);
      showToast('Brand added.');
    } catch (err) { showToast(err.message || 'Failed to create.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteBrand(id);
      setBrands((prev) => prev.filter((b) => b.id !== id));
      setDeleteConfirm(null);
      showToast('Brand deleted.');
    } catch { showToast('Failed to delete.', 'error'); }
  };

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5 mb-6">
        <h3 className="text-sm font-semibold text-slate-700 mb-3">Add New Brand</h3>
        <div className="flex flex-col sm:flex-row gap-3">
          <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Brand name"
            onKeyDown={(e) => e.key === 'Enter' && handleCreate()}
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer text-sm text-slate-600 shrink-0">
            <Upload size={16} /> {newLogo ? newLogo.name.substring(0, 15) : 'Logo Image'}
            <input type="file" accept="image/*" onChange={(e) => setNewLogo(e.target.files[0] || null)} className="hidden" />
          </label>
          <button onClick={handleCreate} disabled={!newName.trim() || saving}
            className="px-5 py-2.5 rounded-lg bg-primary-600 text-white font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer disabled:opacity-50 inline-flex items-center gap-2 shrink-0">
            <Plus size={16} /> Add
          </button>
        </div>
      </div>
      {loading ? <LoadingSpinner /> : brands.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <Image size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500">No brands yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {brands.map((b) => (
            <div key={b.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-center gap-4">
              <div className="w-14 h-14 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                {b.logo_url ? <img src={b.logo_url} alt={b.name} className="w-full h-full object-contain p-1" /> :
                  <span className="text-xs font-bold text-slate-400">{b.name.substring(0, 3).toUpperCase()}</span>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-700 truncate">{b.name}</p>
              </div>
              <button onClick={() => setDeleteConfirm(b.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer shrink-0">
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && <DeleteModal title="Delete Brand?" message="This brand will be permanently removed."
        onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />}
    </>
  );
}

// ─── Portfolio View ─────────────────────────────────────
function PortfolioView({ showToast }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchItems(); }, []);

  const fetchItems = async () => {
    try { setLoading(true); setItems(await api.getPortfolioItems()); }
    catch { showToast('Failed to load portfolio items.', 'error'); }
    finally { setLoading(false); }
  };

  const handleSave = async (form, imageFile) => {
    setSaving(true);
    try {
      let data;
      if (editing?.id) {
        data = await api.updatePortfolioItem(editing.id, form, imageFile);
        setItems((prev) => prev.map((i) => (i.id === data.id ? data : i)));
        showToast('Portfolio item updated.');
      } else {
        data = await api.createPortfolioItem(form, imageFile);
        setItems((prev) => [...prev, data]);
        showToast('Portfolio item added.');
      }
      setEditing(null);
    } catch (err) { showToast(err.message || 'Failed to save.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deletePortfolioItem(id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      setDeleteConfirm(null);
      showToast('Portfolio item deleted.');
    } catch { showToast('Failed to delete.', 'error'); }
  };

  if (editing !== null) {
    const item = editing === 'new' ? null : editing;
    const form = { title: '', description: '', image_url: '', sort_order: 0, ...item };
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">{item?.id ? 'Edit Item' : 'Add Portfolio Item'}</h2>
          <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X size={20} /></button>
        </div>
        <PortfolioForm initial={form} saving={saving} onSave={handleSave} />
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-500">{items.length} item{items.length !== 1 ? 's' : ''}</p>
        <button onClick={() => setEditing('new')}
          className="bg-primary-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all inline-flex items-center gap-2 cursor-pointer shadow-md">
          <Plus size={18} /> Add Item
        </button>
      </div>
      {loading ? <LoadingSpinner /> : items.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <LayoutGrid size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500">No portfolio items yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              {item.image_url && (
                <div className="h-40 overflow-hidden">
                  <img src={item.image_url} alt={item.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-4">
                <h4 className="font-semibold text-sm text-slate-800 mb-1">{item.title}</h4>
                <p className="text-xs text-slate-500 line-clamp-2">{item.description}</p>
                <div className="flex justify-end gap-1 mt-3">
                  <button onClick={() => setEditing(item)} className="p-2 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 cursor-pointer"><Edit3 size={15} /></button>
                  <button onClick={() => setDeleteConfirm(item.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && <DeleteModal title="Delete Item?" message="This portfolio item will be permanently removed."
        onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />}
    </>
  );
}

function PortfolioForm({ initial, saving, onSave }) {
  const [form, setForm] = useState(initial);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(initial.image_url || '');
  const handleChange = (f, v) => setForm((p) => ({ ...p, [f]: v }));
  const inputClass = 'w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm';

  return (
    <div className="p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Title *</label>
        <input type="text" value={form.title} onChange={(e) => handleChange('title', e.target.value)} className={inputClass} placeholder="Item title" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Description *</label>
        <textarea value={form.description} onChange={(e) => handleChange('description', e.target.value)} rows={3} className={inputClass} placeholder="Brief description" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Image</label>
        <div className="flex gap-3 items-start">
          <input type="text" value={form.image_url}
            onChange={(e) => { handleChange('image_url', e.target.value); setImagePreview(e.target.value); setImageFile(null); }}
            placeholder="Image URL or upload" className={`flex-1 ${inputClass}`} />
          <label className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer text-sm text-slate-600 shrink-0">
            <Upload size={16} /> Upload
            <input type="file" accept="image/*" onChange={(e) => { const f = e.target.files[0]; if (f) { setImageFile(f); setImagePreview(URL.createObjectURL(f)); handleChange('image_url', ''); } }} className="hidden" />
          </label>
        </div>
        {imagePreview && <img src={imagePreview} alt="Preview" className="mt-2 w-32 h-20 object-cover rounded-lg border border-slate-200" />}
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Sort Order</label>
        <input type="number" value={form.sort_order} onChange={(e) => handleChange('sort_order', parseInt(e.target.value) || 0)} className="w-24 px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
      </div>
      <button onClick={() => { if (form.title.trim() && form.description.trim()) onSave(form, imageFile); }}
        disabled={saving || !form.title.trim() || !form.description.trim()}
        className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer shadow-md disabled:opacity-50 inline-flex items-center gap-2">
        {saving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : <><Save size={16} /> Save</>}
      </button>
    </div>
  );
}

// ─── FAQs View ──────────────────────────────────────────
function FaqsView({ showToast }) {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const FAQ_CATEGORIES = ['General', 'Plans & Enrolment', 'Coverage & Benefits', 'Provider Network'];

  useEffect(() => { fetchFaqs(); }, []);

  const fetchFaqs = async () => {
    try { setLoading(true); setFaqs(await api.getFaqs()); }
    catch { showToast('Failed to load FAQs.', 'error'); }
    finally { setLoading(false); }
  };

  const handleSave = async (form) => {
    setSaving(true);
    try {
      let data;
      if (editing?.id) {
        data = await api.updateFaq(editing.id, form);
        setFaqs((prev) => prev.map((f) => (f.id === data.id ? data : f)));
        showToast('FAQ updated.');
      } else {
        data = await api.createFaq(form);
        setFaqs((prev) => [...prev, data]);
        showToast('FAQ added.');
      }
      setEditing(null);
    } catch (err) { showToast(err.message || 'Failed to save.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteFaq(id);
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      setDeleteConfirm(null);
      showToast('FAQ deleted.');
    } catch { showToast('Failed to delete.', 'error'); }
  };

  const filtered = categoryFilter === 'All' ? faqs : faqs.filter((f) => f.category === categoryFilter);

  if (editing !== null) {
    const item = editing === 'new' ? null : editing;
    const form = { question: '', answer: '', category: categoryFilter === 'All' ? 'General' : categoryFilter, sort_order: 0, ...item };
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">{item?.id ? 'Edit FAQ' : 'Add FAQ'}</h2>
          <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X size={20} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
            <select value={form.category} onChange={(e) => { form.category = e.target.value; setEditing({ ...editing, category: e.target.value }); }}
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm">
              {FAQ_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <FaqForm initial={form} saving={saving} onSave={handleSave} categories={FAQ_CATEGORIES} />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex gap-2 flex-wrap">
          {['All', ...FAQ_CATEGORIES].map((c) => (
            <button key={c} onClick={() => setCategoryFilter(c)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${categoryFilter === c ? 'bg-primary-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}>
              {c}
            </button>
          ))}
        </div>
        <button onClick={() => setEditing('new')}
          className="bg-primary-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all inline-flex items-center gap-2 cursor-pointer shadow-md shrink-0">
          <Plus size={18} /> Add FAQ
        </button>
      </div>
      {loading ? <LoadingSpinner /> : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
          <HelpCircle size={48} className="mx-auto text-slate-300 mb-4" />
          <p className="text-sm text-slate-500">No FAQs found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((faq) => (
            <div key={faq.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="bg-primary-50 text-primary-600 px-2 py-0.5 rounded text-xs font-medium">{faq.category}</span>
                  </div>
                  <h4 className="font-semibold text-sm text-slate-800 mb-1">{faq.question}</h4>
                  <p className="text-xs text-slate-500 line-clamp-2">{faq.answer}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button onClick={() => setEditing(faq)} className="p-2 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 cursor-pointer"><Edit3 size={15} /></button>
                  <button onClick={() => setDeleteConfirm(faq.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"><Trash2 size={15} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && <DeleteModal title="Delete FAQ?" message="This FAQ will be permanently removed."
        onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />}
    </>
  );
}

function FaqForm({ initial, saving, onSave, categories }) {
  const [form, setForm] = useState(initial);
  const handleChange = (f, v) => setForm((p) => ({ ...p, [f]: v }));
  const inputClass = 'w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm';

  return (
    <>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
        <select value={form.category} onChange={(e) => handleChange('category', e.target.value)} className={inputClass}>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Question *</label>
        <input type="text" value={form.question} onChange={(e) => handleChange('question', e.target.value)} className={inputClass} placeholder="Enter the question" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Answer *</label>
        <textarea value={form.answer} onChange={(e) => handleChange('answer', e.target.value)} rows={5} className={inputClass} placeholder="Enter the answer" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Sort Order</label>
        <input type="number" value={form.sort_order} onChange={(e) => handleChange('sort_order', parseInt(e.target.value) || 0)}
          className="w-24 px-3 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
      </div>
      <button onClick={() => { if (form.question.trim() && form.answer.trim()) onSave(form); }}
        disabled={saving || !form.question.trim() || !form.answer.trim()}
        className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer shadow-md disabled:opacity-50 inline-flex items-center gap-2">
        {saving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : <><Save size={16} /> Save</>}
      </button>
    </>
  );
}

// ─── Users View ─────────────────────────────────────────
function UsersView({ showToast, currentUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try { setLoading(true); setUsers(await api.getUsers()); }
    catch { showToast('Failed to load users.', 'error'); }
    finally { setLoading(false); }
  };

  if (currentUser.role !== 'super_admin') {
    return (
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-12 text-center">
        <Shield size={48} className="mx-auto text-slate-300 mb-4" />
        <h3 className="text-lg font-semibold text-slate-700 mb-1">Access Denied</h3>
        <p className="text-sm text-slate-500">Only super admins can manage users.</p>
      </div>
    );
  }

  const handleSave = async (form) => {
    setSaving(true);
    try {
      let data;
      if (editing?.id) {
        data = await api.updateUser(editing.id, { name: form.name, email: form.email, role: form.role });
        setUsers((prev) => prev.map((u) => (u.id === data.id ? data : u)));
        showToast('User updated.');
      } else {
        data = await api.createUser(form);
        setUsers((prev) => [...prev, data]);
        showToast('User created.');
      }
      setEditing(null);
    } catch (err) { showToast(err.message || 'Failed to save.', 'error'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      setDeleteConfirm(null);
      showToast('User deleted.');
    } catch (err) { showToast(err.message || 'Cannot delete user.', 'error'); setDeleteConfirm(null); }
  };

  if (editing !== null) {
    const item = editing === 'new' ? null : editing;
    const form = { name: '', email: '', password: '', role: 'admin', ...item };
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden max-w-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <h2 className="text-lg font-bold text-slate-800">{item?.id ? 'Edit User' : 'Create User'}</h2>
          <button onClick={() => setEditing(null)} className="text-slate-400 hover:text-slate-600 cursor-pointer"><X size={20} /></button>
        </div>
        <UserForm initial={form} isNew={!item?.id} saving={saving} onSave={handleSave} />
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-500">{users.length} user{users.length !== 1 ? 's' : ''}</p>
        <button onClick={() => setEditing('new')}
          className="bg-primary-600 text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all inline-flex items-center gap-2 cursor-pointer shadow-md">
          <Plus size={18} /> Create User
        </button>
      </div>
      {loading ? <LoadingSpinner /> : (
        <div className="space-y-3">
          {users.map((u) => (
            <div key={u.id} className="bg-white rounded-xl border border-slate-100 shadow-sm p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                  <User size={18} className="text-primary-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{u.name}</p>
                  <p className="text-xs text-slate-500 truncate">{u.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                  u.role === 'super_admin' ? 'bg-secondary-50 text-secondary-600' : 'bg-primary-50 text-primary-600'
                }`}>{u.role === 'super_admin' ? 'Super Admin' : 'Admin'}</span>
                {u.id !== currentUser.id && (
                  <div className="flex items-center gap-1">
                    <button onClick={() => setEditing(u)} className="p-2 rounded-lg hover:bg-primary-50 text-slate-400 hover:text-primary-600 cursor-pointer"><Edit3 size={15} /></button>
                    <button onClick={() => setDeleteConfirm(u.id)} className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"><Trash2 size={15} /></button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
      {deleteConfirm && <DeleteModal title="Delete User?" message="This user will be permanently removed and their sessions invalidated."
        onConfirm={() => handleDelete(deleteConfirm)} onCancel={() => setDeleteConfirm(null)} />}
    </>
  );
}

function UserForm({ initial, isNew, saving, onSave }) {
  const [form, setForm] = useState(initial);
  const handleChange = (f, v) => setForm((p) => ({ ...p, [f]: v }));
  const inputClass = 'w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm';

  return (
    <div className="p-6 space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
        <input type="text" value={form.name} onChange={(e) => handleChange('name', e.target.value)} className={inputClass} placeholder="Full name" />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Email *</label>
        <input type="email" value={form.email} onChange={(e) => handleChange('email', e.target.value)} className={inputClass} placeholder="email@example.com" />
      </div>
      {isNew && (
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Password *</label>
          <input type="password" value={form.password} onChange={(e) => handleChange('password', e.target.value)} className={inputClass} placeholder="Min 8 characters" />
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1.5">Role</label>
        <select value={form.role} onChange={(e) => handleChange('role', e.target.value)} className={inputClass}>
          <option value="admin">Admin</option>
          <option value="super_admin">Super Admin</option>
        </select>
      </div>
      <button onClick={() => { if (form.name.trim() && form.email.trim() && (isNew ? form.password.length >= 8 : true)) onSave(form); }}
        disabled={saving || !form.name.trim() || !form.email.trim() || (isNew && form.password.length < 8)}
        className="bg-primary-600 text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-all cursor-pointer shadow-md disabled:opacity-50 inline-flex items-center gap-2">
        {saving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...</> : <><Save size={16} /> {isNew ? 'Create User' : 'Save Changes'}</>}
      </button>
    </div>
  );
}

// ─── Main Dashboard ──────────────────────────────────────
export default function AdminDashboard() {
  const [activeView, setActiveView] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('admin_user') || '{}'));
  const navigate = useNavigate();

  useEffect(() => {
    if (!localStorage.getItem('admin_token')) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = async () => {
    try { await api.logout(); } catch {}
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
    navigate('/admin/login');
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setUser(JSON.parse(localStorage.getItem('admin_user') || '{}'));
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':  return <DashboardHome />;
      case 'posts':      return <PostsView showToast={showToast} />;
      case 'categories': return <CategoriesView showToast={showToast} />;
      case 'contacts':   return <ContactsView showToast={showToast} />;
      case 'team':       return <TeamMembersView showToast={showToast} />;
      case 'providers':      return <ProvidersView showToast={showToast} />;
      case 'provider-types': return <ProviderTypesView showToast={showToast} />;
      case 'brands':         return <BrandsView showToast={showToast} />;
      case 'portfolio':  return <PortfolioView showToast={showToast} />;
      case 'faqs':       return <FaqsView showToast={showToast} />;
      case 'users':      return <UsersView showToast={showToast} currentUser={user} />;
      case 'settings':   return <SettingsView showToast={showToast} />;
      case 'account':    return <AccountView showToast={showToast} />;
      default:           return <DashboardHome />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        activeView={activeView}
        onNavigate={setActiveView}
        onLogout={handleLogout}
        user={user}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />
      <div className="lg:ml-64">
        <header className="bg-white border-b border-slate-100 sticky top-0 z-30 h-16 flex items-center px-4 md:px-8">
          <button onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-800 cursor-pointer mr-3">
            <Menu size={20} />
          </button>
          <h1 className="text-lg font-bold text-slate-800 font-[var(--font-heading)]">
            {NAV_ITEMS.find((n) => n.key === activeView)?.label || 'Dashboard'}
          </h1>
        </header>
        <main className="p-4 md:p-8">
          {renderView()}
        </main>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}
