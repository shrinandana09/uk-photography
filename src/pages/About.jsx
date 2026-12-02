import { Link } from 'react-router-dom';
import {
  Aperture,
  ArrowRight,
  Camera,
  Clapperboard,
  Compass,
  Film,
  Flame,
  Heart,
  Navigation,
  Sun,
  Users,
  Video,
} from 'lucide-react';
import Button from '../components/Button';
import InstagramIcon from '../components/InstagramIcon';
import PhotoFrame from '../components/PhotoFrame';
import Reveal from '../components/Reveal';
import { BRAND_ASSETS, GALLERY_CATEGORIES, STUDIO_CONTACT } from '../data/galleryData';

const PHILOSOPHY_BLOCKS = [
  {
    id: 'preserving-traditions',
    title: 'Preserving Traditions',
    description:
      'Every South Indian ritual carries meaning passed across generations. We document each custom with cultural attentiveness so nothing essential is overlooked.',
    icon: Compass,
  },
  {
    id: 'genuine-emotions',
    title: 'Capturing Genuine Emotions',
    description:
      'Quiet glances, joyful laughter, and heartfelt blessings unfold naturally when families feel comfortable in front of the lens.',
    icon: Heart,
  },
  {
    id: 'sacred-ceremonies',
    title: 'Honouring Sacred Ceremonies',
    description:
      'From the serenity of early morning homams to auspicious Muhurtham moments, our coverage respects the sanctity and rhythm of every ceremony.',
    icon: Flame,
  },
  {
    id: 'family-connections',
    title: 'Celebrating Family Connections',
    description:
      'Weddings and rites of passage bring generations together. We focus on the warmth shared between elders, parents, children, and loved ones.',
    icon: Users,
  },
];

const CULTURAL_OCCASION_SLUGS = [
  'wedding',
  'engagement',
  'marriage',
  'brahmopadesha',
  'baby-shower',
  'housewarming',
  'birthday',
  'reception',
];

const VERIFIED_SERVICES = [
  {
    id: 'traditional-photography',
    title: 'Traditional Photography',
    description: 'Complete ceremonial documentation and timeless family portraits.',
    icon: Camera,
  },
  {
    id: 'candid-photography',
    title: 'Candid Photography',
    description: 'Unscripted expressions and intimate moments captured naturally.',
    icon: Aperture,
  },
  {
    id: 'traditional-videography',
    title: 'Traditional Videography',
    description: 'Full-ceremony video recording preserving chants, music, and rituals.',
    icon: Video,
  },
  {
    id: 'cinematic-highlights',
    title: 'Cinematic Highlights',
    description: 'Thoughtfully paced highlight films reflecting the spirit of the celebration.',
    icon: Film,
  },
  {
    id: 'pre-wedding-shoots',
    title: 'Pre-wedding Shoots',
    description: 'Natural-light couple sessions celebrating your journey before the ceremony.',
    icon: Heart,
  },
  {
    id: 'post-wedding-shoots',
    title: 'Post-wedding Shoots',
    description: 'Relaxed heirloom portraits set in serene outdoor or architectural spaces.',
    icon: Sun,
  },
  {
    id: 'gimbal-shoots',
    title: 'Gimbal Shoots',
    description: 'Smooth stabilized motion sequences for processions and entrances.',
    icon: Clapperboard,
  },
  {
    id: 'drone-shoots',
    title: 'Drone Shoots',
    description: 'Aerial perspectives capturing mandapams, venues, and open-air gatherings.',
    icon: Navigation,
  },
];

const APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understanding the ceremony and its significance',
    description:
      'Learning the sequence of rituals and family preferences ahead of the occasion so coverage flows calmly alongside the proceedings.',
  },
  {
    number: '02',
    title: 'Respecting cultural traditions',
    description:
      'Working quietly and thoughtfully around sacred spaces, elders, and Vedic priests without disrupting ceremonial moments.',
  },
  {
    number: '03',
    title: 'Capturing meaningful details',
    description:
      'Noticing Kanjeevaram weaves, floral garlands, temple lamps, and symbolic offerings that shape the atmosphere of the day.',
  },
  {
    number: '04',
    title: 'Documenting family interactions',
    description:
      'Framing genuine bonds between parents, grandparents, siblings, and guests alongside formal ceremonial milestones.',
  },
  {
    number: '05',
    title: 'Preserving memories through photographs and films',
    description:
      'Delivering cohesive still photography and motion keepsakes meant to be revisited by generations to come.',
  },
];

export default function About() {
  const culturalOccasions = CULTURAL_OCCASION_SLUGS.map((slug) =>
    GALLERY_CATEGORIES.find((category) => category.slug === slug)
  ).filter(Boolean);

  const flagshipOccasions = culturalOccasions.slice(0, 2);
  const familyOccasions = culturalOccasions.slice(2);

  return (
    <>
      {/* Section 1 – About Hero */}
      <section className="section-band-dark section-shell">
        <div className="container-studio grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-7">
            <span className="eyebrow-gold">
              <span className="inline-block h-[1px] w-6 bg-[#C6A15B]" aria-hidden="true" />
              About UK Photography
            </span>
            <h1 className="display-title mt-5 text-[#F7F3EB]">
              Behind Every Photograph, There Is a Story.
            </h1>
            <p className="body-lead mt-6 text-[#b9b1a6]">
              We believe every celebration holds a story worth preserving. Through photography and
              videography, we document South Indian traditions, sacred ceremonies and meaningful
              family moments.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button to="/portfolio" variant="primary" size="lg" fullWidth>
                Explore Portfolio
              </Button>
              <Button to="/contact" variant="secondary" surface="dark" size="lg" fullWidth>
                Contact Studio
              </Button>
            </div>
          </Reveal>

          <Reveal immediate delay={0.1} className="lg:col-span-5">
            <PhotoFrame
              variant="portrait"
              surface="dark"
              priority
              width={1400}
              height={2100}
              src="/images/outdoor/DSC_7565.JPG"
              imgClassName="object-[50%_18%]"
              alt="South Indian couple in traditional attire photographed outdoors by UK Photography"
            />
          </Reveal>
        </div>
      </section>

      {/* Section 2 – About UK Photography & Founder Profile */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <div className="grid-editorial items-center">
            <Reveal className="lg:col-span-6">
              <PhotoFrame
                variant="editorial"
                width={BRAND_ASSETS.founderWidth}
                height={BRAND_ASSETS.founderHeight}
                src={BRAND_ASSETS.founderPhoto}
                imgClassName="object-[50%_58%]"
                alt={BRAND_ASSETS.founderAlt}
              />
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="section-header mb-0">
                <span className="eyebrow">Mangalore Studio</span>
                <h2 className="section-heading">About UK Photography</h2>
                <div className="section-rule" aria-hidden="true" />
              </div>

              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#101010]/90">
                <p>
                  Based in the heart of Mangalore, UK Photography is dedicated to turning your most
                  meaningful moments into timeless visual stories.
                </p>
                <p>
                  Founded and led by{' '}
                  <strong className="font-semibold text-[#101010]">Udaneshwara Bhat</strong>, we
                  bring a blend of artistic vision, technical precision, and local cultural warmth to
                  every frame we capture.
                </p>
                <p className="text-[#5c5750]">
                  Whether it is the vibrant traditions of a coastal wedding, the quiet emotion of an
                  engagement ceremony, a lively community gathering, or a timeless personal portrait,
                  our goal is simple: to preserve genuine emotions as they naturally unfold.
                </p>
                <p className="text-[#5c5750]">
                  At UK Photography, we believe great photography isn&apos;t just about posing—it&apos;s
                  about storytelling. From candid smiles to grand celebrations, we are honored to be
                  a part of your special milestones across Mangalore and beyond.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Founder Profile */}
          <Reveal delay={0.12}>
            <div className="mt-12 rounded-sm border border-[var(--color-border-gold)] bg-[#fbf8f2] p-6 sm:p-8 lg:mt-16 lg:p-10">
              <div className="grid items-center gap-8 md:grid-cols-12">
                <div className="md:col-span-4 lg:col-span-3">
                  <div className="overflow-hidden rounded-sm border border-[var(--color-border-gold)] bg-[#101010]">
                    <img
                      src={BRAND_ASSETS.founderPhoto}
                      alt={BRAND_ASSETS.founderAlt}
                      width={BRAND_ASSETS.founderWidth}
                      height={BRAND_ASSETS.founderHeight}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="md:col-span-8 lg:col-span-9">
                  <span className="eyebrow">Founder Profile</span>
                  <h3 className="mt-3 font-[family-name:var(--font-heading)] text-3xl font-semibold text-[#101010] sm:text-4xl">
                    {BRAND_ASSETS.founderName}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold tracking-[0.14em] text-[#651D32] uppercase">
                    {BRAND_ASSETS.founderRole}
                  </p>
                  <div className="section-rule mt-4" aria-hidden="true" />
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#5c5750]">
                    Leading UK Photography in Mangalore with a focus on authentic storytelling,
                    respect for local cultural traditions, and genuine human emotion.
                  </p>
                  <div className="mt-6">
                    <a
                      href={STUDIO_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-[var(--color-border-gold)] bg-[#F7F3EB] px-4 py-2.5 text-sm font-medium text-[#101010] transition-colors duration-200 hover:border-[#651D32] hover:text-[#651D32]"
                    >
                      <InstagramIcon size={16} className="text-[#651D32]" aria-hidden="true" />
                      <span>{STUDIO_CONTACT.instagramHandle}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3 – Our Photography Philosophy */}
      <section className="section-band-surface section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Photography Philosophy</span>
              <h2 className="section-heading">More Than Photographs. Memories for Generations.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="grid-cards-2">
            {PHILOSOPHY_BLOCKS.map((block, index) => {
              const Icon = block.icon;
              return (
                <Reveal key={block.id} delay={index * 0.06}>
                  <article className="flex h-full flex-col gap-4 rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-6 sm:flex-row sm:gap-5 sm:p-8">
                    <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[#C6A15B]/50 bg-[#651D32]/10 text-[#651D32]">
                      <Icon size={20} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="card-heading text-[#101010]">{block.title}</h3>
                      <p className="body-muted mt-2.5 text-sm">{block.description}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4 – Our Cultural Focus */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Cultural Focus</span>
              <h2 className="section-heading">Celebrating South Indian Heritage.</h2>
              <div className="section-rule" aria-hidden="true" />
              <p className="body-muted max-w-2xl">
                Every stage of family life carries its own sacred customs—from wedding vows and
                early-childhood rites to joyful household milestones.
              </p>
            </div>
          </Reveal>

          <div className="grid-cards-2">
            {flagshipOccasions.map((category, index) => (
              <Reveal key={category.id} delay={index * 0.05}>
                <article className="group flex h-full flex-col rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-5 transition-colors duration-200 hover:border-[#C6A15B]">
                  <Link
                    to={`/portfolio#${category.slug}`}
                    className="block rounded-sm"
                    aria-label={`View ${category.name} in portfolio`}
                  >
                    <PhotoFrame
                      variant="landscape"
                      src={category.coverImage}
                      alt={category.coverAlt}
                      title={category.name}
                      subtitle="Original studio photograph placeholder"
                    />
                  </Link>
                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="card-heading text-[#101010] transition-colors group-hover:text-[#651D32]">
                        {category.name}
                      </h3>
                      <p className="body-muted mt-2 text-sm">{category.description}</p>
                    </div>
                    <Link
                      to={`/portfolio#${category.slug}`}
                      className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#651D32] uppercase transition-colors hover:text-[#101010]"
                    >
                      <span>View Category</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
            {familyOccasions.map((category, index) => (
              <Reveal key={category.id} delay={Math.min(index * 0.04, 0.24)}>
                <article className="group flex h-full flex-col rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-4 transition-colors duration-200 hover:border-[#C6A15B]">
                  <Link
                    to={`/portfolio#${category.slug}`}
                    className="block rounded-sm"
                    aria-label={`View ${category.name} in portfolio`}
                  >
                    <PhotoFrame
                      variant="landscape"
                      src={category.coverImage}
                      alt={category.coverAlt}
                      title={category.name}
                      subtitle="Placeholder frame"
                    />
                  </Link>
                  <h3 className="card-heading mt-4 text-lg text-[#101010] transition-colors group-hover:text-[#651D32]">
                    {category.name}
                  </h3>
                  <p className="body-muted mt-1.5 text-xs leading-relaxed">
                    {category.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 – Photography & Videography */}
      <section className="section-band-dark section-shell">
        <div className="container-studio grid-editorial items-start">
          <Reveal className="lg:col-span-5">
            <div className="section-header mb-0">
              <span className="eyebrow-gold">Photography &amp; Videography</span>
              <h2 className="section-heading text-[#F7F3EB]">
                Every Moment, Beautifully Documented.
              </h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
            <p className="body-muted mt-5 text-[#b9b1a6]">
              Thoughtful still photography paired with traditional and cinematic motion coverage so
              both quiet rituals and grand celebrations live on seamlessly.
            </p>
            <div className="mt-7">
              <PhotoFrame
                variant="editorial"
                surface="dark"
                width={1400}
                height={934}
                src="/images/engagement/DSC_0068.JPG"
                imgClassName="object-[50%_20%]"
                alt="South Indian couple engagement portrait captured by UK Photography"
              />
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button to="/services" variant="primary">
                View All Services
              </Button>
              <Button to="/films" variant="secondary" surface="dark">
                Explore Films
              </Button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {VERIFIED_SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.id} delay={Math.min(index * 0.04, 0.24)}>
                  <article className="flex h-full flex-col rounded-sm border border-[var(--color-border-dark)] bg-[#161514] p-5 transition-colors duration-200 hover:border-[#C6A15B]/65">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#C6A15B]/40 bg-[#651D32]/30 text-[#C6A15B]">
                        <Icon size={17} aria-hidden="true" />
                      </span>
                      <h3 className="card-heading text-lg text-[#F7F3EB]">{service.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#b9b1a6]">
                      {service.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 6 – Our Approach */}
      <section className="section-band-surface section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Our Approach</span>
              <h2 className="section-heading">A Thoughtful Approach to Every Celebration.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="divide-y divide-[var(--color-border-light)] rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2]">
            {APPROACH_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.05}>
                <div className="grid gap-3 p-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:p-7">
                  <span className="font-[family-name:var(--font-heading)] text-2xl font-semibold text-[#C6A15B] sm:col-span-1">
                    {step.number}
                  </span>
                  <h3 className="card-heading text-[#101010] sm:col-span-5">{step.title}</h3>
                  <p className="body-muted text-sm sm:col-span-6">{step.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7 – Contact CTA */}
      <section className="section-band-dark section-shell border-t border-[#651D32]">
        <div className="container-narrow text-center">
          <Reveal>
            <span className="eyebrow-gold">Connect With UK Photography</span>
            <h2 className="display-title mt-4 text-[#F7F3EB]">
              Let Us Preserve Your Special Moments.
            </h2>
            <p className="body-lead mx-auto mt-5 text-[#b9b1a6]">
              Planning a South Indian wedding or family celebration? Connect with UK Photography to
              discuss your photography requirements.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button to="/contact" variant="primary" size="lg" fullWidth>
                Contact Studio
              </Button>
              <Button to="/portfolio" variant="secondary" surface="dark" size="lg" fullWidth>
                Explore Portfolio
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
