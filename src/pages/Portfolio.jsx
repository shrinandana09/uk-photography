import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Expand } from 'lucide-react';
import Button from '../components/Button';
import Lightbox from '../components/Lightbox';
import PhotoFrame from '../components/PhotoFrame';
import Reveal from '../components/Reveal';
import { GALLERY_CATEGORIES, getCategoryBySlug } from '../data/galleryData';

export default function Portfolio() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const activeCategoryObj = useMemo(() => {
    if (!hash) return null;
    return getCategoryBySlug(hash.slice(1)) ?? null;
  }, [hash]);

  const activeSlug = activeCategoryObj ? activeCategoryObj.slug : 'all';

  const allImagesWithCategory = useMemo(
    () =>
      GALLERY_CATEGORIES.flatMap((category) =>
        category.images.map((image) => ({
          ...image,
          categoryName: category.name,
        }))
      ),
    []
  );

  const visibleImages = useMemo(() => {
    if (activeSlug === 'all') return allImagesWithCategory;
    return allImagesWithCategory.filter((img) => img.category === activeSlug);
  }, [activeSlug, allImagesWithCategory]);

  const placeholderCategories = useMemo(() => {
    if (activeSlug === 'all') {
      return GALLERY_CATEGORIES.filter((cat) => cat.images.length === 0);
    }
    if (activeCategoryObj && activeCategoryObj.images.length === 0) {
      return [activeCategoryObj];
    }
    return [];
  }, [activeSlug, activeCategoryObj]);

  const handleSelectCategory = (slug) => {
    setLightboxIndex(null);
    if (slug === 'all') {
      navigate('/portfolio', { replace: true });
    } else {
      navigate(`/portfolio#${slug}`, { replace: true });
    }
  };

  const featuredHeroCategory = GALLERY_CATEGORIES[0];

  return (
    <>
      {/* Portfolio Hero */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-7">
            <span className="eyebrow">
              <span className="inline-block h-[1px] w-6 bg-[#651D32]" aria-hidden="true" />
              Our Portfolio
            </span>
            <h1 className="display-title mt-4 text-[#101010]">Every Celebration Has a Story.</h1>
            <p className="body-lead mt-5 text-[#77716A]">
              Explore moments of tradition, emotion, and togetherness captured through the lens of
              UK Photography.
            </p>
            <div className="section-rule mt-6" aria-hidden="true" />
          </Reveal>

          <Reveal immediate delay={0.08} className="lg:col-span-5">
            <PhotoFrame
              variant="editorial"
              priority
              width={1400}
              height={934}
              src={featuredHeroCategory.coverImage}
              alt={featuredHeroCategory.coverAlt}
              title={featuredHeroCategory.name}
              subtitle="UK Photography Archive"
            />
          </Reveal>
        </div>
      </section>

      {/* Category Navigation & Gallery Grid */}
      <section className="section-band-surface section-shell">
        <div className="container-studio">
          {/* Category Filter Bar */}
          <nav
            aria-label="Portfolio Categories"
            className="flex gap-2.5 overflow-x-auto pb-3 lg:flex-wrap lg:overflow-visible"
          >
            <button
              type="button"
              onClick={() => handleSelectCategory('all')}
              aria-pressed={activeSlug === 'all'}
              className={[
                'shrink-0 cursor-pointer rounded-sm border px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200',
                activeSlug === 'all'
                  ? 'border-[#C6A15B] bg-[#101010] text-[#C6A15B]'
                  : 'border-[var(--color-border-light)] bg-[#fbf8f2] text-[#101010] hover:border-[#C6A15B] hover:text-[#651D32]',
              ].join(' ')}
            >
              All ({allImagesWithCategory.length})
            </button>

            {GALLERY_CATEGORIES.map((category) => {
              const isActive = activeSlug === category.slug;
              return (
                <button
                  key={category.id}
                  id={category.slug}
                  type="button"
                  onClick={() => handleSelectCategory(category.slug)}
                  aria-pressed={isActive}
                  className={[
                    'shrink-0 cursor-pointer scroll-mt-24 rounded-sm border px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200',
                    isActive
                      ? 'border-[#C6A15B] bg-[#101010] text-[#C6A15B]'
                      : 'border-[var(--color-border-light)] bg-[#fbf8f2] text-[#101010] hover:border-[#C6A15B] hover:text-[#651D32]',
                  ].join(' ')}
                >
                  {category.name}
                </button>
              );
            })}
          </nav>

          {/* Active Category Context Header */}
          {activeCategoryObj && (
            <div className="mt-8 border-b border-[var(--color-border-light)] pb-6">
              <h2 className="subsection-heading text-[#101010]">{activeCategoryObj.name}</h2>
              <p className="body-muted mt-2 max-w-2xl text-sm">{activeCategoryObj.description}</p>
            </div>
          )}

          {/* Masonry-Inspired Gallery Grid */}
          {visibleImages.length > 0 && (
            <div className="mt-8 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
              {visibleImages.map((photo, index) => (
                <article
                  key={photo.id}
                  className="group break-inside-avoid overflow-hidden rounded-sm border border-[var(--color-border-gold)]/70 bg-[#fbf8f2] transition-colors duration-200 hover:border-[#C6A15B]"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="relative block w-full cursor-pointer overflow-hidden text-left focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
                    aria-label={`Open ${photo.alt} in lightbox`}
                  >
                    <div
                      className="w-full overflow-hidden bg-[#efe8da]"
                      style={
                        photo.width && photo.height
                          ? { aspectRatio: `${photo.width} / ${photo.height}` }
                          : undefined
                      }
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.025]"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3 border-t border-[var(--color-border-light)] px-4 py-3">
                      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#651D32] uppercase">
                        {photo.categoryName}
                      </span>
                      <Expand
                        size={14}
                        className="shrink-0 text-[#77716A] transition-colors group-hover:text-[#101010]"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}

          {/* Neutral Placeholders for Categories Awaiting Accessible Original Images */}
          {placeholderCategories.length > 0 && (
            <div className={visibleImages.length > 0 ? 'mt-12' : 'mt-8'}>
              {visibleImages.length > 0 && (
                <div className="mb-6 border-t border-[var(--color-border-light)] pt-8">
                  <span className="eyebrow">Archive Pending</span>
                  <h2 className="card-heading mt-2 text-[#101010]">
                    Categories Awaiting Original Drive Access
                  </h2>
                </div>
              )}

              <div className="grid-cards-2">
                {placeholderCategories.map((category) => (
                  <article
                    key={category.id}
                    className="rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-5"
                  >
                    <PhotoFrame
                      variant="landscape"
                      title={category.name}
                      subtitle="Original photographs for this category could not be retrieved from the linked archive folder yet."
                      alt={category.coverAlt}
                    />
                    <h3 className="card-heading mt-4 text-[#101010]">{category.name}</h3>
                    <p className="body-muted mt-1.5 text-sm">{category.description}</p>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-band-dark section-shell border-t border-[#651D32]">
        <div className="container-narrow text-center">
          <Reveal>
            <span className="eyebrow-gold">Capture Your Story</span>
            <h2 className="display-title mt-4 text-[#F7F3EB]">
              Your Special Moments Deserve to Be Remembered.
            </h2>
            <p className="body-lead mx-auto mt-5 text-[#b9b1a6]">
              Planning a celebration? Let us discuss how we can capture your meaningful moments.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button to="/contact" variant="primary" size="lg" fullWidth>
                Contact Studio
              </Button>
              <Button to="/services" variant="secondary" surface="dark" size="lg" fullWidth>
                Explore Our Services
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Accessible Lightbox */}
      <Lightbox
        images={visibleImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
