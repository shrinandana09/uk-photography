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
import PhotoFrame from '../components/PhotoFrame';
import Reveal from '../components/Reveal';
import { GALLERY_CATEGORIES } from '../data/galleryData';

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
  'annaprashana',
  'brahmopadesha',
  'baby-shower',
  'naming-ceremony',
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

      {/* Section 2 – Studio Introduction */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio grid-editorial items-center">
          <Reveal className="lg:col-span-6">
            <PhotoFrame
              variant="editorial"
              width={1400}
              height={934}
              src="/images/wedding/DSC_5537.JPG"
              imgClassName="object-[50%_20%]"
              alt="South Indian wedding couple in traditional attire and jasmine garlands by UK Photography"
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="section-header mb-0">
              <span className="eyebrow">Studio Identity</span>
              <h2 className="section-heading">Rooted in South Indian Traditions.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
            <p className="body-lead mt-5 text-[#101010]/90">
              UK Photography is a South Indian traditional photography and videography studio
              dedicated to documenting weddings, Vedic ceremonies, and milestone family
              celebrations.
            </p>
            <p className="body-muted mt-4">
              Our visual storytelling centres on authentic cultural traditions, sacred rituals,
              classical silk attire, and the warmth of family gatherings—preserving meaningful
              memories with timeless restraint.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-2.5 border-t border-[var(--color-border-light)] pt-5 text-sm text-[#101010] sm:grid-cols-2">
              {[
                'Cultural traditions',
                'Sacred rituals',
                'Traditional attire',
                'Family celebrations',
                'Meaningful memories',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <span
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#651D32]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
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

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-8 lg:grid-cols-4">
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
