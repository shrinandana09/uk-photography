import { useState } from 'react';
import { Camera, Compass, Film, Heart, MessageSquareQuote, User } from 'lucide-react';
import Button from '../components/Button';
import PhotoFrame from '../components/PhotoFrame';
import Reveal from '../components/Reveal';
import {
  FEATURED_TESTIMONIALS,
  TESTIMONIAL_CATEGORIES,
  getApprovedTestimonials,
} from '../data/testimonialData';

const STUDIO_COMMITMENTS = [
  {
    number: '01',
    title: 'Respect for Traditions',
    description: 'We approach cultural ceremonies with care and respect.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Personal Attention',
    description: 'Every celebration has its own requirements and important moments.',
    icon: Heart,
  },
  {
    number: '03',
    title: 'Thoughtful Coverage',
    description: 'Photography and videography are planned around the occasion.',
    icon: Camera,
  },
  {
    number: '04',
    title: 'Lasting Memories',
    description: 'We aim to preserve meaningful moments through photographs and films.',
    icon: Film,
  },
];

export default function Testimonials() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const allApproved = getApprovedTestimonials('All');
  const filteredApproved = getApprovedTestimonials(selectedCategory);
  const hasPublishedReviews = allApproved.length > 0;

  return (
    <>
      {/* Section 1 – Testimonials Hero */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-7">
            <span className="eyebrow">
              <span className="inline-block h-[1px] w-6 bg-[#651D32]" aria-hidden="true" />
              Client Experiences
            </span>
            <h1 className="display-title mt-4 text-[#101010]">
              Memories Captured. Stories Shared.
            </h1>
            <p className="body-lead mt-5 text-[#77716A]">
              Every celebration is personal. We value the trust families place in us to capture
              their important moments and preserve memories for generations.
            </p>
            <div className="section-rule mt-6" aria-hidden="true" />
            <div className="mt-8">
              <Button to="/portfolio" variant="primary" size="lg">
                Explore Our Work
              </Button>
            </div>
          </Reveal>

          <Reveal immediate delay={0.1} className="lg:col-span-5">
            <PhotoFrame
              variant="editorial"
              priority
              width={1400}
              height={934}
              src="/images/marriage/DSC_2159.JPG"
              imgClassName="object-[50%_20%]"
              alt="Elders and family members gathered during a traditional South Indian marriage ceremony photographed by UK Photography"
            />
          </Reveal>
        </div>
      </section>

      {/* Section 2 – Customer Testimonials */}
      <section className="section-band-surface section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Family Stories</span>
              <h2 className="section-heading">Words from the Families We Have Worked With.</h2>
              <div className="section-rule" aria-hidden="true" />
              <p className="body-muted max-w-2xl text-sm">
                {hasPublishedReviews
                  ? 'Verified reflections shared with permission by families photographed by UK Photography.'
                  : 'Appreciation notes prepared for review and awaiting final wording approval from the named individuals.'}
              </p>
            </div>
          </Reveal>

          {hasPublishedReviews ? (
            filteredApproved.length > 0 ? (
              <div className="grid-cards-3">
                {filteredApproved.map((item, index) => (
                  <Reveal key={item.id} delay={Math.min(index * 0.06, 0.24)}>
                    <article className="flex h-full flex-col justify-between rounded-sm border border-[var(--color-border-gold)] bg-[#fbf8f2] p-6">
                      <div>
                        <MessageSquareQuote
                          size={20}
                          className="text-[#C6A15B]"
                          aria-hidden="true"
                        />
                        <p className="mt-4 text-sm leading-relaxed text-[#101010]">
                          &ldquo;{item.reviewText}&rdquo;
                        </p>
                      </div>

                      <div className="mt-6 flex items-center gap-3.5 border-t border-[var(--color-border-light)] pt-4">
                        {item.customerPhoto ? (
                          <img
                            src={item.customerPhoto}
                            alt={item.customerName}
                            loading="lazy"
                            className="h-11 w-11 rounded-full border border-[var(--color-border-gold)] object-cover"
                          />
                        ) : (
                          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-light)] bg-[#efe8da] text-[#651D32]">
                            <User size={18} aria-hidden="true" />
                          </span>
                        )}
                        <div>
                          <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-[#101010]">
                            {item.customerName}
                          </h3>
                          {item.eventCategory && (
                            <p className="text-xs text-[#651D32]">{item.eventCategory}</p>
                          )}
                          {item.reviewDate && (
                            <p className="text-[11px] text-[#5c5750]">{item.reviewDate}</p>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            ) : (
              <div className="rounded-sm border border-dashed border-[var(--color-border-gold)] bg-[#fbf8f2] p-8 text-center">
                <p className="font-[family-name:var(--font-heading)] text-xl text-[#101010]">
                  No approved testimonials published for {selectedCategory} yet.
                </p>
                <p className="body-muted mt-2 text-sm">
                  Reviews for this category will be added once verified client approval is received.
                </p>
              </div>
            )
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                {FEATURED_TESTIMONIALS.map((item, index) => (
                  <Reveal key={item.id} delay={index * 0.08}>
                    <article className="flex h-full flex-col justify-between rounded-sm border border-[var(--color-border-gold)] bg-[#fbf8f2] p-6 sm:p-8">
                      <div>
                        <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border-light)] pb-4">
                          <h3 className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#101010] sm:text-3xl">
                            {item.customerName}
                          </h3>
                          <MessageSquareQuote
                            size={24}
                            className="shrink-0 text-[#C6A15B]"
                            aria-hidden="true"
                          />
                        </div>

                        <p className="mt-5 text-base leading-relaxed text-[#101010]/90">
                          &ldquo;{item.quote}&rdquo;
                        </p>
                      </div>

                      <p className="mt-6 border-t border-[var(--color-border-light)] pt-3 text-[11px] tracking-[0.08em] text-[#5c5750] uppercase">
                        {item.approvalNote}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>

              {selectedCategory !== 'All' && (
                <div className="rounded-sm border border-dashed border-[var(--color-border-gold)] bg-[#fbf8f2] p-6 text-center">
                  <p className="font-[family-name:var(--font-heading)] text-xl text-[#101010]">
                    No category-specific approved reviews for {selectedCategory} yet.
                  </p>
                  <p className="body-muted mt-1.5 text-sm">
                    Category reviews will be displayed here once approved for publication.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Section 3 – Testimonial Categories */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Occasion Categories</span>
              <h2 className="section-heading">Celebrations We Document.</h2>
              <div className="section-rule" aria-hidden="true" />
              <p className="body-muted max-w-2xl text-sm">
                Our testimonial archive is organised across these traditional South Indian event
                categories. Only verified, approved client feedback is published per category.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TESTIMONIAL_CATEGORIES.map((category, index) => {
              const count = getApprovedTestimonials(category).length;
              const isSelected = selectedCategory === category;

              return (
                <Reveal key={category} delay={Math.min(index * 0.03, 0.24)}>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(isSelected ? 'All' : category)}
                    aria-pressed={isSelected}
                    className={[
                      'flex h-full w-full cursor-pointer flex-col justify-between rounded-sm border p-5 text-left transition-colors duration-200',
                      isSelected
                        ? 'border-[#C6A15B] bg-[#101010] text-[#F7F3EB]'
                        : 'border-[var(--color-border-light)] bg-[#fbf8f2] text-[#101010] hover:border-[#C6A15B]',
                    ].join(' ')}
                  >
                    <h3 className="card-heading text-lg">{category}</h3>
                    <p
                      className={`mt-3 text-xs ${
                        isSelected ? 'text-[#C6A15B]' : 'text-[#77716A]'
                      }`}
                    >
                      {count > 0
                        ? `${count} approved ${count === 1 ? 'review' : 'reviews'}`
                        : 'Awaiting approved reviews'}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4 – Our Commitment */}
      <section className="section-band-surface section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Commitment</span>
              <h2 className="section-heading">Every Celebration Deserves Care and Attention.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="grid-cards-2">
            {STUDIO_COMMITMENTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.number} delay={index * 0.06}>
                  <article className="flex h-full flex-col gap-4 rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-6 sm:flex-row sm:gap-5 sm:p-7">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#C6A15B]/50 bg-[#651D32]/10 text-[#651D32]">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#C6A15B] uppercase">
                        {item.number}
                      </span>
                      <h3 className="card-heading mt-1 text-[#101010]">{item.title}</h3>
                      <p className="body-muted mt-2 text-sm">{item.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 5 – Final CTA */}
      <section className="section-band-dark section-shell border-t border-[#651D32]">
        <div className="container-narrow text-center">
          <Reveal>
            <span className="eyebrow-gold">Explore UK Photography</span>
            <h2 className="display-title mt-4 text-[#F7F3EB]">
              See the Moments Behind the Memories.
            </h2>
            <p className="body-lead mx-auto mt-5 text-[#b9b1a6]">
              Explore photographs and films from celebrations captured by UK Photography.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button to="/portfolio" variant="primary" size="lg" fullWidth>
                View Portfolio
              </Button>
              <Button to="/films" variant="secondary" surface="dark" size="lg" fullWidth>
                Watch Films
              </Button>
              <Button to="/contact" variant="secondary" surface="dark" size="lg" fullWidth>
                Contact Studio
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
