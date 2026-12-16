import { useState, useEffect, useMemo } from 'react';
import {
  Camera,
  Video,
  Upload,
  Trash2,
  X,
  Search,
  RefreshCw,
  CheckCircle2,
  Play,
  ZoomIn,
  CalendarDays,
  Pencil,
  Save,
} from 'lucide-react';
import {
  listRecords,
  insertRecord,
  updateRecord,
  deleteRecord,
} from '../../lib/diariesStorage';

const MEETING_CATEGORIES = [
  'Client Meeting Photos',
  'Client Meeting Videos',
  'Hospital Meeting Photos',
  'Hospital Meeting Videos',
  'General Photos',
  'General Videos',
];

function uploadMediaToCloudinary(file) {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || 'dctgsrki';
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'ml-default';
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);
  formData.append('folder', 'mami_meeting_gallery');

  return fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
    method: 'POST',
    body: formData,
  }).then(async (res) => {
    if (!res.ok) throw new Error('Cloudinary upload rejected');
    const data = await res.json();
    return {
      url: data.secure_url || data.url,
      public_id: data.public_id || '',
      format: data.format || '',
      bytes: data.bytes || file.size,
    };
  });
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });
}

export default function ClientMeetingGallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [previewItem, setPreviewItem] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  // Upload Form State
  const [uploadOpen, setUploadOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [meetingName, setMeetingName] = useState('');
  const [category, setCategory] = useState('Client Meeting Photos');
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Edit Modal State
  const [editingItem, setEditingItem] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('Client Meeting Photos');
  const [editMeetingName, setEditMeetingName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editFile, setEditFile] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const openEditModal = (item) => {
    setEditingItem(item);
    setEditTitle(item.title || '');
    setEditCategory(item.category || 'Client Meeting Photos');
    setEditMeetingName(item.meeting_name || '');
    setEditDescription(item.description || '');
    setEditFile(null);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);
    try {
      let nextUrl = editingItem.url;
      let nextMediaType = editingItem.media_type;
      let nextPublicId = editingItem.public_id || '';
      let nextFormat = editingItem.format || '';
      let nextBytes = editingItem.size_bytes || 0;

      if (editFile) {
        const isVideo =
          editFile.type.startsWith('video/') ||
          /\.(mp4|mov|webm|avi|mkv)$/i.test(editFile.name);
        nextMediaType = isVideo ? 'video' : 'image';
        nextFormat = editFile.name.split('.').pop()?.toLowerCase() || '';
        nextBytes = editFile.size;
        try {
          const res = await uploadMediaToCloudinary(editFile);
          nextUrl = res.url;
          nextPublicId = res.public_id;
          nextFormat = res.format || nextFormat;
          nextBytes = res.bytes || nextBytes;
        } catch {
          nextUrl = await readAsDataUrl(editFile);
          nextPublicId = `local-${Date.now()}`;
        }
      }

      await updateRecord('client_meeting_gallery', editingItem.id, {
        title: editTitle.trim() || editingItem.title,
        category: editCategory,
        meeting_name: editMeetingName.trim(),
        description: editDescription.trim(),
        media_type: nextMediaType,
        url: nextUrl,
        public_id: nextPublicId,
        format: nextFormat,
        size_bytes: nextBytes,
      });

      setStatusMsg('Meeting media post updated successfully!');
      setEditingItem(null);
      await loadItems();
    } catch (err) {
      alert('Failed to update post: ' + err.message);
    } finally {
      setSavingEdit(false);
    }
  };

  const loadItems = async () => {
    setLoading(true);
    try {
      const data = await listRecords('client_meeting_gallery');
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setStatusMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      const catOk = selectedCategory === 'All' || item.category === selectedCategory;
      const searchOk =
        !q ||
        String(item.title || '').toLowerCase().includes(q) ||
        String(item.meeting_name || '').toLowerCase().includes(q) ||
        String(item.description || '').toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [items, selectedCategory, search]);

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!selectedFile) return;

    setUploading(true);
    setStatusMsg('');

    const isVideo =
      selectedFile.type.startsWith('video/') ||
      /\.(mp4|mov|webm|avi|mkv)$/i.test(selectedFile.name);
    const mediaType = isVideo ? 'video' : 'image';

    try {
      let url = '';
      let publicId = '';
      let format = selectedFile.name.split('.').pop()?.toLowerCase() || '';
      let bytes = selectedFile.size;

      try {
        const res = await uploadMediaToCloudinary(selectedFile);
        url = res.url;
        publicId = res.public_id;
        format = res.format || format;
        bytes = res.bytes || bytes;
      } catch {
        url = await readAsDataUrl(selectedFile);
        publicId = `local-${Date.now()}`;
      }

      await insertRecord('client_meeting_gallery', {
        title: title.trim() || selectedFile.name.replace(/\.[^/.]+$/, ''),
        description: description.trim(),
        category,
        meeting_name: meetingName.trim(),
        media_type: mediaType,
        url,
        public_id: publicId,
        format,
        size_bytes: bytes,
      });

      setStatusMsg('Meeting media uploaded and saved permanently!');
      setTitle('');
      setDescription('');
      setMeetingName('');
      setSelectedFile(null);
      setUploadOpen(false);
      await loadItems();
    } catch (err) {
      setStatusMsg('Upload error: ' + err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this meeting media item permanently?')) return;
    try {
      await deleteRecord('client_meeting_gallery', id);
      setItems((prev) => prev.filter((i) => i.id !== id));
      if (previewItem?.id === id) setPreviewItem(null);
      setStatusMsg('Meeting media deleted.');
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-[#0B3566]">
            Client Meeting Gallery ({items.length})
          </h2>
          <p className="text-xs text-gray-500">
            Dedicated private vault for Client &amp; Hospital Meeting Photos and Videos — kept strictly separate from public website images.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadItems}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={() => setUploadOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0799A8] to-[#007C91] text-white text-xs font-bold shadow-md hover:shadow-lg cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            <span>Upload Photo / Video</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 shadow-xs space-y-3">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title, meeting name, or description..."
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['All', ...MEETING_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#0799A8] text-white shadow-xs'
                  : 'bg-gray-100 text-[#0B3566] hover:bg-[#EAFBFD]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-xs">
        {loading ? (
          <div className="py-12 text-center text-xs text-gray-400">Loading meeting gallery...</div>
        ) : filteredItems.length === 0 ? (
          <div className="py-12 text-center text-xs text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl space-y-2">
            <Camera className="w-8 h-8 text-[#0799A8] mx-auto opacity-60" />
            <p className="font-bold text-[#0B3566]">No meeting photos or videos in this category yet.</p>
            <p>Click &quot;Upload Photo / Video&quot; to add client or hospital meeting media.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-gray-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setPreviewItem(item)}
                  className="relative aspect-[4/3] w-full bg-[#0B2545] overflow-hidden group cursor-pointer"
                >
                  {item.media_type === 'video' ? (
                    <>
                      <video
                        src={item.url}
                        className="w-full h-full object-cover opacity-85"
                        muted
                      />
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-12 h-12 rounded-full bg-white/95 text-[#0B3566] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" />
                        </span>
                      </span>
                    </>
                  ) : (
                    <>
                      <img
                        src={item.url}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10 rounded-full bg-white/95 text-[#0B3566] flex items-center justify-center shadow-md">
                          <ZoomIn className="w-5 h-5" />
                        </span>
                      </span>
                    </>
                  )}
                  <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/90 text-[#0B3566] text-[10px] font-extrabold shadow-xs">
                    {item.media_type === 'video' ? (
                      <Video className="w-3 h-3 text-[#0799A8]" />
                    ) : (
                      <Camera className="w-3 h-3 text-[#0799A8]" />
                    )}
                    <span>{item.media_type === 'video' ? 'Video' : 'Photo'}</span>
                  </span>
                </button>

                <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0799A8]">
                      {item.category}
                    </span>
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#0B3566] line-clamp-1">
                      {item.title}
                    </h4>
                    {item.meeting_name && (
                      <p className="text-[11px] text-gray-600 flex items-center gap-1">
                        <CalendarDays className="w-3 h-3 text-[#0799A8]" />
                        <span className="truncate">{item.meeting_name}</span>
                      </p>
                    )}
                    {item.description && (
                      <p className="text-[11px] text-gray-500 line-clamp-2">{item.description}</p>
                    )}
                  </div>

                  <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewItem(item)}
                      className="text-[11px] font-bold text-[#0799A8] hover:underline cursor-pointer"
                    >
                      Preview
                    </button>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#EAFBFD] text-[#0B3566] hover:bg-[#0799A8] hover:text-white text-[11px] font-bold cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[11px] font-bold cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upload Modal */}
      {uploadOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setUploadOpen(false)}
        >
          <form
            onSubmit={handleUploadSubmit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black text-[#0B3566]">
                Upload Client / Hospital Meeting Media
              </h3>
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              >
                {MEETING_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">Title *</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Dubai Hospital HR Meeting"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Meeting / Client Name (Optional)
              </label>
              <input
                type="text"
                value={meetingName}
                onChange={(e) => setMeetingName(e.target.value)}
                placeholder="e.g., Al Zahra Hospital Delegation"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Description (Optional)
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief notes about this meeting..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Select Photo or Video File *
              </label>
              <input
                type="file"
                required
                accept="image/*,video/*"
                onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                className="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[#EAFBFD] file:text-[#0B3566] file:font-bold cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => setUploadOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={uploading || !selectedFile}
                className="px-5 py-2 text-xs font-bold text-white bg-[#0799A8] hover:bg-[#007C91] rounded-xl shadow-xs disabled:opacity-50 cursor-pointer"
              >
                {uploading ? 'Uploading...' : 'Upload & Save'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Edit Meeting Media Modal */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setEditingItem(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-200 space-y-4"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="text-base font-black text-[#0B3566]">Edit Meeting Post</h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">Category *</label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              >
                {MEETING_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">Title *</label>
              <input
                type="text"
                required
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Meeting / Client Name (Optional)
              </label>
              <input
                type="text"
                value={editMeetingName}
                onChange={(e) => setEditMeetingName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Description (Optional)
              </label>
              <textarea
                rows={2}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Replace Photo / Video (Optional)
              </label>
              <input
                type="file"
                accept="image/*,video/*"
                onChange={(e) => setEditFile(e.target.files?.[0] || null)}
                className="w-full text-xs file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-[#EAFBFD] file:text-[#0B3566] file:font-bold cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t">
              <button
                type="button"
                onClick={() => handleDelete(editingItem.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-xs font-bold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-100 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#0799A8] hover:bg-[#007C91] rounded-xl shadow-xs disabled:opacity-50 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingEdit ? 'Saving...' : 'Save Changes'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* Preview Lightbox */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative"
          >
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/95 text-[#0B3566] flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#0B2545] flex items-center justify-center max-h-[72vh] overflow-hidden">
              {previewItem.media_type === 'video' ? (
                <video
                  src={previewItem.url}
                  controls
                  autoPlay
                  className="max-h-[72vh] w-full object-contain"
                />
              ) : (
                <img
                  src={previewItem.url}
                  alt={previewItem.title}
                  className="max-h-[72vh] w-auto object-contain"
                />
              )}
            </div>
            <div className="p-5 bg-white space-y-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0799A8]">
                {previewItem.category}
                {previewItem.meeting_name ? ` • ${previewItem.meeting_name}` : ''}
              </span>
              <h3 className="text-base font-black text-[#0B3566]">{previewItem.title}</h3>
              {previewItem.description && (
                <p className="text-xs text-gray-600">{previewItem.description}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
