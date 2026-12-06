import React, { useEffect, useMemo, useState } from 'react';
import { User } from 'firebase/auth';
import { addDoc, collection, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { Camera, ChevronLeft, ChevronRight, Plus, Trash2, X } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { PRESET_IMAGE_ASSETS } from '../data/defaultCelebration';
import {
  BLUEPRINT_LIMITS,
  GALLERY_CATEGORIES,
  GalleryCategory,
  IMAGE_URL_REGEX,
  PhotoMemoryItem,
} from '../types/birthday';

interface PhotoGalleryProps {
  celebrationId: string;
  photos: PhotoMemoryItem[];
  loading: boolean;
  user: User | null;
  canEditGallery: boolean;
  onRequireSignIn: () => Promise<User | null>;
}

type FilterTab = 'All Moments' | GalleryCategory;

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  celebrationId,
  photos,
  loading,
  user,
  canEditGallery,
  onRequireSignIn,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All Moments');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [showAddModal, setShowAddModal] = useState(false);

  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState(PRESET_IMAGE_ASSETS[1].url);
  const [year, setYear] = useState('2026');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState<GalleryCategory>('Adventures');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'All Moments') return photos;
    return photos.filter((item) => item.category === activeFilter);
  }, [photos, activeFilter]);

  const lightboxPhotos = useMemo(
    () => filteredPhotos.filter((item) => !item.isTypographicCard && item.imageUrl),
    [filteredPhotos]
  );

  const activeLightboxPhoto =
    lightboxIndex !== null && lightboxPhotos[lightboxIndex]
      ? lightboxPhotos[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % lightboxPhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, lightboxPhotos.length]);

  const handleOpenAdd = async () => {
    setFormError(null);
    if (!user) {
      await onRequireSignIn();
    }
    setShowAddModal(true);
  };

  const handleAddPhoto = async (event: React.FormEvent) => {
    event.preventDefault();
    setFormError(null);

    const activeUser = user ?? (await onRequireSignIn());
    if (!activeUser) {
      setFormError('Please sign in with Google to save a photo to the gallery.');
      return;
    }

    const cleanTitle = title.trim().slice(0, BLUEPRINT_LIMITS.photoTitleMax);
    const cleanCaption = caption.trim().slice(0, BLUEPRINT_LIMITS.photoCaptionMax);
    const cleanUrl = imageUrl.trim().slice(0, BLUEPRINT_LIMITS.photoUrlMax);
    const cleanYear = year.trim().slice(0, BLUEPRINT_LIMITS.photoYearMax);
    const cleanLocation = location.trim().slice(0, BLUEPRINT_LIMITS.photoLocationMax);

    if (!cleanTitle || !cleanCaption || !cleanYear || !cleanLocation) {
      setFormError('Please fill in the title, year, location, and memory caption.');
      return;
    }

    if (!IMAGE_URL_REGEX.test(cleanUrl)) {
      setFormError('Photo URL must begin with https:// or use one of the curated presets.');
      return;
    }

    setSubmitting(true);
    const path = `celebrations/${celebrationId}/photos`;
    try {
      await addDoc(collection(db, path), {
        title: cleanTitle,
        caption: cleanCaption,
        imageUrl: cleanUrl,
        year: cleanYear,
        location: cleanLocation,
        category,
        isPublic: true,
        ownerId: activeUser.uid,
        createdAt: serverTimestamp(),
      });
      setTitle('');
      setCaption('');
      setLocation('');
      setShowAddModal(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    const path = `celebrations/${celebrationId}/photos/${photoId}`;
    try {
      await deleteDoc(doc(db, 'celebrations', celebrationId, 'photos', photoId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const filterTabs: FilterTab[] = ['All Moments', ...GALLERY_CATEGORIES];

  return (
    <section
      id="gallery"
      className="bg-[#060911] py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-[#F5C451]">
              <span>Favorite Photos</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{photos.length} Memories</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white headline-balance">
              20 Golden Years · Moments Worth Keeping
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filter photo memories"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#0C1324] border border-white/10 rounded-lg"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] ${
                      isActive
                        ? 'bg-[#F5C451] text-[#060911]'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {canEditGallery && (
              <button
                type="button"
                onClick={handleOpenAdd}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#F5C451] text-[#060911] rounded-lg hover:bg-[#F7D06B] transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                Add Photo
              </button>
            )}
          </div>
        </div>

        {loading && photos.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="aspect-[4/3] rounded-2xl bg-[#0C1324] border border-white/10 animate-pulse"
              />
            ))}
          </div>
        ) : filteredPhotos.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#0C1324] p-12 text-center space-y-2">
            <p className="font-display text-lg font-medium text-white">
              No photos in this chapter yet
            </p>
            <p className="text-sm text-white/65">
              Switch tabs above to browse all favorite moments.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((item) => {
              if (item.isTypographicCard || !item.imageUrl) {
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl border border-[#F5C451]/25 bg-gradient-to-br from-[#0F172A] to-[#080D1A] p-7 flex flex-col justify-between gap-6 min-h-[260px]"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs text-white/65">
                        <span className="font-mono tabular-nums text-[#F5C451]">{item.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.category}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold tracking-tight text-white">
                        {item.title}
                      </h3>
                      {item.quoteExcerpt && (
                        <blockquote className="font-display italic text-base text-[#F5C451] leading-relaxed">
                          {item.quoteExcerpt}
                        </blockquote>
                      )}
                    </div>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {item.caption}
                    </p>
                  </article>
                );
              }

              const isWide = item.aspect === 'wide' && activeFilter === 'All Moments';
              const lbIdx = lightboxPhotos.findIndex((p) => p.id === item.id);
              const imgFailed = failedImages[item.id];
              const canDelete = !item.isDefault && canEditGallery;

              return (
                <article
                  key={item.id}
                  className={`group rounded-2xl border border-white/10 bg-[#0C1324] overflow-hidden flex flex-col hover:border-[#F5C451]/45 transition-colors ${
                    isWide ? 'md:col-span-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(lbIdx)}
                    aria-label={`Open photo ${item.title} in fullscreen viewer`}
                    className={`relative w-full overflow-hidden bg-[#080D1A] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F5C451] ${
                      isWide ? 'aspect-[16/10]' : 'aspect-[4/5]'
                    }`}
                  >
                    {imgFailed ? (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-6 bg-gradient-to-br from-[#0F172A] to-[#080D1A] text-white/70">
                        <Camera className="w-6 h-6 text-[#F5C451]" aria-hidden="true" />
                        <span className="text-xs font-medium text-center">{item.title}</span>
                      </div>
                    ) : (
                      <img
                        src={item.imageUrl}
                        alt={`${item.title} — ${item.location} (${item.year})`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className={`w-full h-full object-cover ${
                          item.objectPosition === 'center' ? 'object-center' : 'object-top'
                        } transition-transform duration-300 group-hover:scale-[1.03]`}
                      />
                    )}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-5"
                    >
                      <span className="text-xs font-medium text-[#F5C451]">
                        Click to enlarge memory
                      </span>
                    </div>
                  </button>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-white/60">
                          <span className="font-mono tabular-nums text-[#F5C451]">{item.year}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.location}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.category}</span>
                        </div>
                        {canDelete && (
                          <button
                            type="button"
                            onClick={() => handleDeletePhoto(item.id)}
                            aria-label={`Remove ${item.title}`}
                            className="p-1.5 text-white/60 hover:text-red-400 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-semibold tracking-tight text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-sm text-white/75 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {activeLightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxPhoto.title}
          className="fixed inset-0 z-50 bg-[#04060C]/95 text-white flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 text-xs text-white/75">
              <span className="font-mono tabular-nums text-[#F5C451]">{activeLightboxPhoto.year}</span>
              <span aria-hidden="true">·</span>
              <span>{activeLightboxPhoto.location}</span>
              <span aria-hidden="true">·</span>
              <span>{activeLightboxPhoto.category}</span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo lightbox"
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative max-w-5xl w-full mx-auto my-4 flex-1 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxPhotos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null
                      ? 0
                      : (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length
                  )
                }
                aria-label="Previous photo"
                className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white mr-4 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}

            <div className="max-h-[70vh] w-full flex items-center justify-center overflow-hidden rounded-xl border border-white/15">
              <img
                src={activeLightboxPhoto.imageUrl}
                alt={activeLightboxPhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain rounded-xl"
              />
            </div>

            {lightboxPhotos.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? 0 : (prev + 1) % lightboxPhotos.length
                  )
                }
                aria-label="Next photo"
                className="hidden sm:flex items-center justify-center w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white ml-4 shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            className="max-w-3xl w-full mx-auto text-center space-y-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
              {activeLightboxPhoto.title}
            </h3>
            <p className="text-sm text-white/80 leading-relaxed">
              {activeLightboxPhoto.caption}
            </p>
          </div>
        </div>
      )}

      {/* Add Photo Modal */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-photo-heading"
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-[#0C1324] text-white border border-white/15 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between gap-4">
              <h3
                id="add-photo-heading"
                className="font-display text-xl font-semibold text-white"
              >
                Add a Favorite Photo
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Close modal"
                className="p-2 rounded-lg text-white/65 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleAddPhoto} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-white/85 mb-1.5">
                  Photo Title
                </label>
                <input
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.photoTitleMax}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Monsoon Drive to Lonavala"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-white/85 mb-1.5">
                    Year
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={BLUEPRINT_LIMITS.photoYearMax}
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    placeholder="2025"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/85 mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as GalleryCategory)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                  >
                    {GALLERY_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/85 mb-1.5">
                  Location
                </label>
                <input
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.photoLocationMax}
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g., Marine Drive"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/85 mb-1.5">
                  Photo URL (https://)
                </label>
                <input
                  type="text"
                  required
                  maxLength={BLUEPRINT_LIMITS.photoUrlMax}
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PRESET_IMAGE_ASSETS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setImageUrl(preset.url)}
                      className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 border border-white/15 text-white/75 hover:text-white transition-colors"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-white/85 mb-1.5">
                  Memory Caption
                </label>
                <textarea
                  required
                  rows={3}
                  maxLength={BLUEPRINT_LIMITS.photoCaptionMax}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  placeholder="What makes this photo a favorite?"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#060911] text-white border border-white/15 rounded-lg focus:outline-none focus:border-[#F5C451]"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-red-400">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-white/70 hover:text-white min-h-[40px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 text-xs font-semibold bg-[#F5C451] text-[#060911] rounded-lg hover:bg-[#F7D06B] disabled:opacity-50 transition-colors min-h-[40px]"
                >
                  {submitting ? 'Saving Photo...' : 'Save Photo Memory'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
