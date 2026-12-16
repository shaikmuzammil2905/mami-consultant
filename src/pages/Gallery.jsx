import { useState, useEffect, useMemo } from 'react';
import { Image as ImageIcon, X, ZoomIn } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { supabase } from '../lib/supabase';
import { useSiteContent } from '../context/ContentContext';
import { defaultGalleryImages, GALLERY_CATEGORIES } from '../data/gallery';

export default function Gallery() {
  const { sections, refreshContent } = useSiteContent();
  const [uploadedImages, setUploadedImages] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const galleryConfig = sections?.gallery_config?.extra_data || {};
  const hiddenIds = useMemo(
    () => (Array.isArray(galleryConfig.hiddenIds) ? galleryConfig.hiddenIds : []),
    [galleryConfig.hiddenIds]
  );
  const overrides = useMemo(
    () => (galleryConfig.overrides && typeof galleryConfig.overrides === 'object' ? galleryConfig.overrides : {}),
    [galleryConfig.overrides]
  );

  const fetchUploadedImages = async () => {
    try {
      const { data, error } = await supabase
        .from('media_assets')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data)) {
        const mapped = data
          .filter((item) => item.url)
          .map((item) => ({
            id: `db-${item.id}`,
            title: item.name || 'MAMI Gallery Photo',
            category:
              item.folder && item.folder !== 'mami_media' && item.folder !== 'mami_gallery'
                ? item.folder
                : 'Admin Uploads',
            src: item.url,
            isAdminUpload: true,
          }));
        setUploadedImages(mapped);
      }
    } catch (err) {
      console.warn('Gallery fetch notice:', err);
    }
  };

  useEffect(() => {
    fetchUploadedImages();

    const channel = supabase
      .channel('public_gallery_media_realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'media_assets' },
        () => {
          fetchUploadedImages();
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'website_sections' },
        () => {
          refreshContent?.();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const allImages = useMemo(() => {
    const visibleBuiltIn = defaultGalleryImages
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
    return [...uploadedImages, ...visibleBuiltIn];
  }, [uploadedImages, hiddenIds, overrides]);

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'All') return allImages;
    if (selectedCategory === 'Admin Uploads') {
      return allImages.filter((img) => img.isAdminUpload);
    }
    return allImages.filter((img) => img.category === selectedCategory);
  }, [allImages, selectedCategory]);

  return (
    <>
      <PageSEO
        title="Gallery | MAMI Career Consultant"
        description="Explore MAMI Career Consultant gallery featuring our leadership team, certifications, awards, Dubai healthcare opportunities, and consultancy moments."
      />

      <PageHero
        badge="MAMI Visual Showcase"
        title="Our Gallery"
        subtitle="Explore our team, international certifications, awards, healthcare career milestones, and Dubai opportunities."
        breadcrumbs={[{ label: 'Gallery' }]}
      />

      <section className="py-10 sm:py-14 bg-[#F4FCFD]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0799A8] text-white shadow-sm'
                      : 'bg-white text-[#0B3566] border border-[#CFEFF3] hover:bg-[#EAFBFD]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Photo Grid */}
          {filteredImages.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#CFEFF3] p-12 text-center space-y-3">
              <ImageIcon className="w-10 h-10 text-[#0799A8] mx-auto opacity-60" />
              <p className="text-sm font-bold text-[#0B3566]">
                No photos found in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredImages.map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => setLightboxImage(img)}
                  className="group bg-white rounded-2xl border border-[#CFEFF3] overflow-hidden shadow-xs hover:shadow-lg transition-all text-left flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#EAFBFD] overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-[#0B3566]/0 group-hover:bg-[#0B3566]/25 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10 rounded-full bg-white/95 text-[#0B3566] flex items-center justify-center shadow-md">
                        <ZoomIn className="w-5 h-5" />
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5 space-y-1">
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider text-[#0799A8]">
                      {img.category}
                    </span>
                    <h3 className="text-xs sm:text-sm font-bold text-[#0B3566] line-clamp-2">
                      {img.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.title}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close Preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-[#0799A8] text-[#0B3566] hover:text-white flex items-center justify-center shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="bg-[#0B2545] flex items-center justify-center max-h-[75vh] overflow-hidden">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
            <div className="p-4 sm:p-5 flex items-center justify-between gap-4 bg-white">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0799A8]">
                  {lightboxImage.category}
                </p>
                <h3 className="text-base font-extrabold text-[#0B3566]">
                  {lightboxImage.title}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
