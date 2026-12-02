import { useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import Button from '../components/Button';
import PhotoFrame from '../components/PhotoFrame';
import Reveal from '../components/Reveal';
import { getFilmsByCategory } from '../data/filmData';

/**
 * Reusable film presentation card supporting local HTML5 <video> and verified Drive/YouTube embeds.
 * Starts on a poster frame so videos never autoplay with sound on load.
 */
function FilmCard({ film, isPlaying, onPlay, onStop, featured = false, surface = 'light' }) {
  const isDark = surface === 'dark';

  return (
    <article
      className={[
        'flex h-full flex-col overflow-hidden rounded-sm border transition-colors duration-200',
        isDark
          ? 'border-[var(--color-border-dark)] bg-[#161514] hover:border-[#C6A15B]/65'
          : 'border-[var(--color-border-light)] bg-[#fbf8f2] hover:border-[#C6A15B]',
      ].join(' ')}
    >
      <div className="relative aspect-video w-full overflow-hidden bg-[#101010]">
        {isPlaying ? (
          <>
            {film.type === 'local' ? (
              <video
                src={film.videoUrl}
                poster={film.thumbnail ?? undefined}
                controls
                playsInline
                preload="metadata"
                aria-label={film.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <iframe
                src={film.videoUrl}
                title={film.title}
                allow="fullscreen"
                allowFullScreen
                loading="lazy"
                className="h-full w-full border-0"
              />
            )}

            <button
              type="button"
              onClick={onStop}
              aria-label={`Close video player for ${film.title}`}
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm border border-[#C6A15B]/60 bg-[#101010]/90 text-[#F7F3EB] transition-colors hover:bg-[#651D32]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`Play ${film.title}`}
            className="group relative block h-full w-full cursor-pointer text-left focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
          >
            {film.thumbnail ? (
              <img
                src={film.thumbnail}
                alt={film.alt}
                width={1400}
                height={934}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <PhotoFrame
                variant="landscape"
                surface="dark"
                mediaType="film"
                title={film.title}
                subtitle="Original UK Photography Film"
                alt={film.alt}
              />
            )}

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#101010]/85 via-[#101010]/25 to-transparent transition-opacity duration-200 group-hover:opacity-90"
            />

            <span
              className={[
                'absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C6A15B] bg-[#101010]/80 text-[#C6A15B] transition-all duration-200 group-hover:scale-105 group-hover:bg-[#C6A15B] group-hover:text-[#101010]',
                featured ? 'h-16 w-16 sm:h-20 sm:w-20' : 'h-14 w-14',
              ].join(' ')}
            >
              <Play size={featured ? 26 : 20} className="ml-0.5" aria-hidden="true" />
            </span>

            <span className="absolute bottom-3 left-4 rounded-sm border border-[#C6A15B]/45 bg-[#101010]/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#C6A15B] uppercase">
              {film.categoryLabel}
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3
            className={`card-heading ${featured ? 'text-2xl sm:text-3xl' : ''} ${
              isDark ? 'text-[#F7F3EB]' : 'text-[#101010]'
            }`}
          >
            {film.title}
          </h3>
          <p
            className={`mt-2.5 text-sm leading-relaxed ${
              isDark ? 'text-[#b9b1a6]' : 'text-[#77716A]'
            }`}
          >
            {film.description}
          </p>
        </div>

        <div
          className={`mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
            isDark ? 'border-[var(--color-border-dark)]' : 'border-[var(--color-border-light)]'
          }`}
        >
          <button
            type="button"
            onClick={isPlaying ? onStop : onPlay}
            className={`inline-flex cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
              isDark ? 'text-[#C6A15B] hover:text-[#F7F3EB]' : 'text-[#651D32] hover:text-[#101010]'
            }`}
          >
            <Play size={13} aria-hidden="true" />
            <span>{isPlaying ? 'Stop Playback' : 'Watch Film'}</span>
          </button>

          {film.driveViewUrl && (
            <a
              href={film.driveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 text-xs transition-colors ${
                isDark ? 'text-[#b9b1a6] hover:text-[#C6A15B]' : 'text-[#77716A] hover:text-[#101010]'
              }`}
            >
              <span>Open Source</span>
              <ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Films() {
  const [activeFilmId, setActiveFilmId] = useState(null);

  const featuredFilms = getFilmsByCategory('featured');
  const weddingFilms = getFilmsByCategory('wedding');
  const celebrationFilms = getFilmsByCategory('celebration');
  const ceremonyFilms = getFilmsByCategory('ceremony');

  const leadFeaturedFilm = featuredFilms[0];
  const secondaryFeaturedFilms = featuredFilms.slice(1);

  return (
    <>
      {/* 1. Films Hero */}
      <section className="section-band-dark section-shell border-b border-[var(--color-border-dark)]">
        <div className="container-studio grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-7">
            <span className="eyebrow-gold">
              <span className="inline-block h-[1px] w-6 bg-[#C6A15B]" aria-hidden="true" />
              UK Photography Films
            </span>
            <h1 className="display-title mt-5 text-[#F7F3EB]">
              Stories That Move Beyond Photographs.
            </h1>
            <p className="body-lead mt-6 text-[#b9b1a6]">
              Every celebration has moments worth reliving. Explore our collection of wedding
              films, traditional ceremonies, and cinematic memories.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href="#featured-films" variant="primary" size="lg" fullWidth>
                Watch Featured Films
              </Button>
              <Button to="/contact" variant="secondary" surface="dark" size="lg" fullWidth>
                Contact Studio
              </Button>
            </div>
          </Reveal>

          <Reveal immediate delay={0.1} className="lg:col-span-5">
            <PhotoFrame
              variant="editorial"
              surface="dark"
              priority
              width={1400}
              height={934}
              src="/images/wedding/DSC_4760.JPG"
              alt="Traditional South Indian wedding film moment by UK Photography"
              caption="UK Photography — South Indian Wedding & Ceremony Films"
            />
          </Reveal>
        </div>
      </section>

      {/* 2. Featured Films */}
      <section id="featured-films" className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Cinematic Highlights</span>
              <h2 className="section-heading">Featured Wedding Films.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="space-y-8">
            {leadFeaturedFilm && (
              <Reveal>
                <FilmCard
                  film={leadFeaturedFilm}
                  featured
                  surface="light"
                  isPlaying={activeFilmId === leadFeaturedFilm.id}
                  onPlay={() => setActiveFilmId(leadFeaturedFilm.id)}
                  onStop={() => setActiveFilmId(null)}
                />
              </Reveal>
            )}

            {secondaryFeaturedFilms.length > 0 && (
              <div className="grid-cards-2">
                {secondaryFeaturedFilms.map((film, index) => (
                  <Reveal key={film.id} delay={index * 0.08}>
                    <FilmCard
                      film={film}
                      surface="light"
                      isPlaying={activeFilmId === film.id}
                      onPlay={() => setActiveFilmId(film.id)}
                      onStop={() => setActiveFilmId(null)}
                    />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Traditional Wedding Films */}
      <section className="section-band-dark section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow-gold">Traditional Wedding Highlights</span>
              <h2 className="section-heading text-[#F7F3EB]">Traditions Captured in Motion.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="grid-cards-3">
            {weddingFilms.map((film, index) => (
              <Reveal key={film.id} delay={index * 0.06}>
                <FilmCard
                  film={film}
                  surface="dark"
                  isPlaying={activeFilmId === film.id}
                  onPlay={() => setActiveFilmId(film.id)}
                  onStop={() => setActiveFilmId(null)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engagement & Celebration Films */}
      {celebrationFilms.length > 0 && (
        <section className="section-band-surface section-shell border-b border-[var(--color-border-light)]">
          <div className="container-studio">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Engagement &amp; Family Celebrations</span>
                <h2 className="section-heading">Every Celebration Has Its Own Story.</h2>
                <div className="section-rule" aria-hidden="true" />
              </div>
            </Reveal>

            <div className="grid-editorial items-start">
              {celebrationFilms.map((film) => (
                <Reveal key={film.id} className="lg:col-span-7">
                  <FilmCard
                    film={film}
                    surface="light"
                    isPlaying={activeFilmId === film.id}
                    onPlay={() => setActiveFilmId(film.id)}
                    onStop={() => setActiveFilmId(null)}
                  />
                </Reveal>
              ))}

              <Reveal delay={0.08} className="lg:col-span-5">
                <PhotoFrame
                  variant="landscape"
                  mediaType="film"
                  title="Reception & Celebration Reels"
                  subtitle="Additional reception and celebration films will be published here as original video files are curated from the studio archive."
                  alt="Placeholder for upcoming reception and celebration films"
                />
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 5. Traditional Ceremony Videos */}
      {ceremonyFilms.length > 0 && (
        <section className="section-band-ivory section-shell">
          <div className="container-studio">
            <Reveal>
              <div className="section-header">
                <span className="eyebrow">Sacred Ceremonies</span>
                <h2 className="section-heading">Honouring Every Important Occasion.</h2>
                <div className="section-rule" aria-hidden="true" />
                <p className="body-muted max-w-2xl">
                  Currently featuring verified Brahmopadesha ceremony highlights from UK
                  Photography’s archive. Additional ceremony reels (Annaprashana, Seemantham,
                  Naming Ceremony, and Housewarming) will be added only as verified videos are
                  supplied.
                </p>
              </div>
            </Reveal>

            <div className="grid-cards-2">
              {ceremonyFilms.map((film) => (
                <Reveal key={film.id}>
                  <FilmCard
                    film={film}
                    surface="light"
                    isPlaying={activeFilmId === film.id}
                    onPlay={() => setActiveFilmId(film.id)}
                    onStop={() => setActiveFilmId(null)}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Final CTA */}
      <section className="section-band-dark section-shell border-t border-[#651D32]">
        <div className="container-narrow text-center">
          <Reveal>
            <span className="eyebrow-gold">Wedding &amp; Ceremony Films</span>
            <h2 className="display-title mt-4 text-[#F7F3EB]">
              Let&apos;s Create a Film Worth Remembering.
            </h2>
            <p className="body-lead mx-auto mt-5 text-[#b9b1a6]">
              Tell us about your upcoming celebration and let&apos;s discuss how we can capture it.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button to="/contact" variant="primary" size="lg" fullWidth>
                Contact Studio
              </Button>
              <Button to="/portfolio" variant="secondary" surface="dark" size="lg" fullWidth>
                Explore Photography
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
