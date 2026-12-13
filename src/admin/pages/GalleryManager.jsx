import { useState, useEffect } from 'react';
import {
  Image as ImageIcon,
  Upload,
  Trash2,
  ExternalLink,
  RefreshCw,
  CheckCircle2,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { uploadToCloudinary } from '../../lib/cloudinary';
import { defaultGalleryImages } from '../../data/gallery';

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read selected image.'));
    reader.readAsDataURL(file);
  });
}

export default function GalleryManager() {
  const [uploadedAssets, setUploadedAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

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
            folder: 'mami_gallery',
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

  const handleDelete = async (id) => {
    if (!confirm('Remove this photo from the website Gallery?')) return;
    try {
      const { error } = await supabase.from('media_assets').delete().eq('id', id);
      if (!error) {
        setUploadedAssets((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (err) {
      alert('Failed to remove photo: ' + err.message);
    }
  };

  const totalCount = uploadedAssets.length + defaultGalleryImages.length;

  return (
    <div className="space-y-6">
      {/* Header & Upload Action */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-[#0B3566]">
            Website Gallery Manager ({totalCount} Photos)
          </h2>
          <p className="text-xs text-gray-500">
            All photos shown here appear in the main website Gallery (/gallery). Any new picture you add here becomes visible immediately on the website.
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
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {uploadedAssets.map((asset) => (
              <div
                key={asset.id}
                className="group rounded-2xl border border-gray-200 bg-gray-50 overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-square bg-gray-100 relative overflow-hidden">
                  <img
                    src={asset.url}
                    alt={asset.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <a
                      href={asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white text-[#0B3566] hover:bg-[#0799A8] hover:text-white"
                      title="Open Image"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDelete(asset.id)}
                      className="p-2 rounded-lg bg-white text-red-600 hover:bg-red-600 hover:text-white cursor-pointer"
                      title="Delete Photo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="p-2.5 bg-white">
                  <p className="text-[11px] font-bold text-[#0B3566] truncate">
                    {asset.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* All Built-in Website Gallery Photos */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-[#0B3566]">
            Website Showcase Photos ({defaultGalleryImages.length})
          </h3>
          <span className="text-[11px] font-semibold text-gray-500 flex items-center gap-1">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Included in /gallery</span>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {defaultGalleryImages.map((img) => (
            <div
              key={img.id}
              className="rounded-2xl border border-gray-200 bg-gray-50 overflow-hidden"
            >
              <div className="aspect-square bg-[#EAFBFD] overflow-hidden">
                <img
                  src={img.src}
                  alt={img.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-2 bg-white">
                <p className="text-[10px] font-bold text-[#0799A8] uppercase truncate">
                  {img.category}
                </p>
                <p className="text-[11px] font-bold text-[#0B3566] truncate">
                  {img.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
