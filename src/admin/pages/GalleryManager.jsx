import { useState, useEffect, useMemo } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  Pencil,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
  RotateCcw,
  X,
  Save,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { uploadToCloudinary } from '../../lib/cloudinary';
import { useSiteContent } from '../../context/ContentContext';
import { defaultGalleryImages, GALLERY_CATEGORIES } from '../../data/gallery';

const EDITABLE_CATEGORIES = GALLERY_CATEGORIES.filter((c) => c !== 'All');

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read selected image.'));
    reader.readAsDataURL(file);
  });
}

export default function GalleryManager() {
  const { sections, saveSectionDirect } = useSiteContent();
  const [uploadedAssets, setUploadedAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [uploadCategory, setUploadCategory] = useState('Admin Uploads');
  const [statusMsg, setStatusMsg] = useState('');

  // Edit modal state (works for both Admin-added and Built-in Showcase photos)
  const [editingItem, setEditingItem] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('Admin Uploads');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [replacingPhoto, setReplacingPhoto] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  const galleryConfig = sections?.gallery_config?.extra_data || {};
  const hiddenIds = useMemo(
    () => (Array.isArray(galleryConfig.hiddenIds) ? galleryConfig.hiddenIds : []),
    [galleryConfig.hiddenIds]
  );
  const overrides = useMemo(
    () => (galleryConfig.overrides && typeof galleryConfig.overrides === 'object' ? galleryConfig.overrides : {}),
    [galleryConfig.overrides]
  );

  const fetchGalleryAssets = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('media_assets')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        setUploadedAssets(data);
      }
    } catch (err) {
      console.warn('Gallery fetch note:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGalleryAssets();
  }, []);

  const visibleShowcaseImages = useMemo(() => {
    return defaultGalleryImages
      .filter((img) => !hiddenIds.includes(img.id))
      .map((img) => {
        const override = overrides[img.id];
        return override
          ? {
              ...img,
              title: override.title || img.title,
              category: override.category || img.category,
              src: override.src || img.src,
            }
          : img;
      });
  }, [hiddenIds, overrides]);

  const persistGalleryConfig = async (nextConfig) => {
    await saveSectionDirect('gallery_config', {
      section_id: 'gallery_config',
      title: 'Gallery Configuration',
      is_visible: true,
      extra_data: nextConfig,
    });
  };

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setStatusMsg('');

    try {
      for (const file of files) {
        let imageUrl = '';
        let publicId = '';
        let format = file.name.split('.').pop()?.toLowerCase() || 'jpg';

        try {
          const res = await uploadToCloudinary(file, 'mami_gallery');
          imageUrl = res.url;
          publicId = res.public_id;
          format = res.format || format;
        } catch {
          imageUrl = await readFileAsDataUrl(file);
          publicId = `local-${Date.now()}`;
        }

        const displayName =
          files.length === 1 && customTitle.trim()
            ? customTitle.trim()
            : file.name.replace(/\.[^/.]+$/, '');

        const { error: insertErr } = await supabase.from('media_assets').insert([
          {
            name: displayName,
            public_id: publicId,
            url: imageUrl,
            format,
            size_bytes: file.size,
            folder: uploadCategory === 'Admin Uploads' ? 'mami_gallery' : uploadCategory,
          },
        ]);

        if (insertErr) {
          throw new Error(insertErr.message);
        }
      }

      setCustomTitle('');
      setStatusMsg(
        `Uploaded ${files.length} photo(s) successfully! Now live in the main website Gallery.`
      );
      await fetchGalleryAssets();
    } catch (err) {
      setStatusMsg('Upload notice: ' + err.message);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDeleteUploaded = async (id) => {
    if (!confirm('Are you sure you want to delete this photo from the website Gallery?')) return;
    try {
      const { error } = await supabase.from('media_assets').delete().eq('id', id);
      if (!error) {
        setUploadedAssets((prev) => prev.filter((item) => item.id !== id));
        setStatusMsg('Photo deleted and removed from the website Gallery.');
        if (editingItem?.type === 'uploaded' && editingItem.id === id) {
          setEditingItem(null);
        }
      }
    } catch (err) {
      alert('Failed to delete photo: ' + err.message);
    }
  };

  const handleDeleteShowcase = async (id) => {
    if (!confirm('Remove this showcase photo from the website Gallery?')) return;
    try {
      const nextHidden = Array.from(new Set([...hiddenIds, id]));
      await persistGalleryConfig({ ...galleryConfig, hiddenIds: nextHidden, overrides });
      setStatusMsg('Photo deleted and removed from the website Gallery.');
      if (editingItem?.type === 'showcase' && editingItem.id === id) {
        setEditingItem(null);
      }
    } catch (err) {
      alert('Failed to delete photo: ' + err.message);
    }
  };

  const handleRestoreShowcase = async () => {
    if (!confirm('Restore all removed built-in showcase photos back into the Gallery?')) return;
    try {
      await persistGalleryConfig({ ...galleryConfig, hiddenIds: [], overrides });
      setStatusMsg('All built-in showcase photos have been restored to the Gallery.');
    } catch (err) {
      alert('Failed to restore photos: ' + err.message);
    }
  };

  const openEditModal = (type, item) => {
    if (type === 'uploaded') {
      const folderCat =
        item.folder && item.folder !== 'mami_media' && item.folder !== 'mami_gallery'
          ? item.folder
          : 'Admin Uploads';
      setEditingItem({ type: 'uploaded', id: item.id });
      setEditTitle(item.name || '');
      setEditCategory(folderCat);
      setEditImageUrl(item.url || '');
    } else {
      setEditingItem({ type: 'showcase', id: item.id });
      setEditTitle(item.title || '');
      setEditCategory(item.category || 'Services');
      setEditImageUrl(item.src || '');
    }
  };

  const handleReplaceEditPhoto = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReplacingPhoto(true);
    try {
      let nextUrl = '';
      try {
        const res = await uploadToCloudinary(file, 'mami_gallery');
        nextUrl = res.url;
      } catch {
        nextUrl = await readFileAsDataUrl(file);
      }
      setEditImageUrl(nextUrl);
    } catch (err) {
      alert('Failed to upload replacement photo: ' + err.message);
    } finally {
      setReplacingPhoto(false);
      e.target.value = '';
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);
    try {
      if (editingItem.type === 'uploaded') {
        const folderVal = editCategory === 'Admin Uploads' ? 'mami_gallery' : editCategory;
        const { error } = await supabase
          .from('media_assets')
          .update({
            name: editTitle.trim() || 'MAMI Gallery Photo',
            folder: folderVal,
            url: editImageUrl,
          })
          .eq('id', editingItem.id);

        if (error) throw new Error(error.message);

        setUploadedAssets((prev) =>
          prev.map((a) =>
            a.id === editingItem.id
              ? { ...a, name: editTitle.trim() || a.name, folder: folderVal, url: editImageUrl }
              : a
          )
        );
      } else {
        const nextOverrides = {
          ...overrides,
          [editingItem.id]: {
            title: editTitle.trim() || 'MAMI Showcase Photo',
            category: editCategory,
            src: editImageUrl,
          },
        };
        await persistGalleryConfig({ ...galleryConfig, hiddenIds, overrides: nextOverrides });
      }
      setStatusMsg('Gallery post updated and published live to website!');
      setEditingItem(null);
    } catch (err) {
      alert('Failed to save changes: ' + err.message);
    } finally {
      setSavingEdit(false);
    }
  };

  const totalCount = uploadedAssets.length + visibleShowcaseImages.length;

  return (
    <div className="space-y-6">
      {/* Header & Upload Action */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-[#0B3566]">
            Website Gallery Manager ({totalCount} Photos)
          </h2>
          <p className="text-xs text-gray-500">
            Add, edit, or delete any photo in the Gallery. Changes appear immediately on the main website (/gallery).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="text"
            value={customTitle}
            onChange={(e) => setCustomTitle(e.target.value)}
            placeholder="Optional photo title..."
            className="px-3.5 py-2 text-xs bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
          />
          <select
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value)}
            className="px-3 py-2 text-xs font-semibold bg-white border border-gray-200 rounded-xl text-[#0B3566] focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
          >
            {EDITABLE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={fetchGalleryAssets}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>

          <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0799A8] to-[#007C91] text-white text-xs font-bold shadow-md cursor-pointer hover:shadow-lg transition-all">
            <Upload className="w-4 h-4" />
            <span>{uploading ? 'Uploading...' : 'Add Gallery Photos'}</span>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleUpload}
              className="hidden"
              disabled={uploading}
            />
          </label>
        </div>
      </div>

      {statusMsg && (
        <div className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      {/* Admin Uploaded Gallery Photos */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-[#0B3566]">
            Admin Added Photos ({uploadedAssets.length})
          </h3>
          <span className="text-[11px] font-semibold text-[#0799A8]">
            Live on Website Gallery
          </span>
        </div>

        {loading ? (
          <div className="py-8 text-center text-xs text-gray-400">
            Loading uploaded gallery photos...
          </div>
        ) : uploadedAssets.length === 0 ? (
          <div className="py-8 text-center text-xs text-gray-500 border-2 border-dashed border-gray-200 rounded-2xl">
            No custom photos uploaded yet. Use &quot;Add Gallery Photos&quot; above to publish new pictures directly to the website.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {uploadedAssets.map((asset) => {
              const catLabel =
                asset.folder && asset.folder !== 'mami_media' && asset.folder !== 'mami_gallery'
                  ? asset.folder
                  : 'Admin Uploads';
              return (
                <div
                  key={asset.id}
                  className="rounded-2xl border border-gray-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs"
                >
                  <div className="aspect-square bg-gray-100 relative overflow-hidden">
                    <img
                      src={asset.url}
                      alt={asset.name}
                      className="w-full h-full object-cover"
                    />
                    <a
                      href={asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-white/90 text-[#0B3566] hover:bg-[#0799A8] hover:text-white shadow-xs"
                      title="Open Full Image"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <div className="p-3 space-y-2.5">
                    <div>
                      <p className="text-[10px] font-bold text-[#0799A8] uppercase truncate">
                        {catLabel}
                      </p>
                      <p className="text-xs font-bold text-[#0B3566] truncate">
                        {asset.name}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={() => openEditModal('uploaded', asset)}
                        className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-[#EAFBFD] text-[#0B3566] hover:bg-[#0799A8] hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteUploaded(asset.id)}
                        className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* All Built-in Website Gallery Photos (Now Editable & Deletable!) */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-black text-[#0B3566]">
            Website Showcase Photos ({visibleShowcaseImages.length})
          </h3>
          <div className="flex items-center gap-3">
            {hiddenIds.length > 0 && (
              <button
                type="button"
                onClick={handleRestoreShowcase}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold hover:bg-amber-100 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Restore Deleted ({hiddenIds.length})</span>
              </button>
            )}
            <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-1">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Included in /gallery</span>
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {visibleShowcaseImages.map((img) => (
            <div
              key={img.id}
              className="rounded-2xl border border-gray-200 bg-white overflow-hidden flex flex-col justify-between shadow-xs"
            >
              <div className="aspect-square bg-[#EAFBFD] overflow-hidden">
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 space-y-2.5">
                <div>
                  <p className="text-[10px] font-bold text-[#0799A8] uppercase truncate">
                    {img.category}
                  </p>
                  <p className="text-xs font-bold text-[#0B3566] truncate">
                    {img.title}
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => openEditModal('showcase', img)}
                    className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-[#EAFBFD] text-[#0B3566] hover:bg-[#0799A8] hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteShowcase(img.id)}
                    className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Edit Gallery Post Modal */}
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
              <h3 className="text-base font-black text-[#0B3566]">Edit Gallery Post</h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video rounded-2xl overflow-hidden bg-[#EAFBFD] border border-[#CFEFF3] relative">
              <img
                src={editImageUrl}
                alt={editTitle}
                className="w-full h-full object-contain"
              />
              <label className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 text-[#0B3566] text-xs font-bold shadow-md hover:bg-[#0799A8] hover:text-white cursor-pointer transition-colors">
                <Upload className="w-3.5 h-3.5" />
                <span>{replacingPhoto ? 'Uploading...' : 'Change Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleReplaceEditPhoto}
                  className="hidden"
                  disabled={replacingPhoto}
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Photo Title / Caption
              </label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B3566] mb-1">
                Category
              </label>
              <select
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#0799A8]"
              >
                {EDITABLE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t">
              <button
                type="button"
                onClick={() =>
                  editingItem.type === 'uploaded'
                    ? handleDeleteUploaded(editingItem.id)
                    : handleDeleteShowcase(editingItem.id)
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Photo</span>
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
                  disabled={savingEdit || replacingPhoto}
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
    </div>
  );
}
