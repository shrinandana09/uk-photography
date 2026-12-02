import { Link } from 'react-router-dom';
import {
  Aperture,
  ArrowRight,
  Camera,
  Clapperboard,
  Film,
  Heart,
  Navigation,
  Sun,
  Video,
} from 'lucide-react';
import Button from '../components/Button';
import InstagramIcon from '../components/InstagramIcon';
import PhotoFrame from '../components/PhotoFrame';
import Reveal from '../components/Reveal';
import { BRAND_ASSETS, GALLERY_CATEGORIES, STUDIO_CONTACT } from '../data/galleryData';

const STUDIO_SERVICES = [
  {
    id: 'traditional-photography',
    title: 'Traditional Photography',
    description:
      'Complete, respectful documentation of every Vedic ritual, family blessing, and classical portrait.',
    icon: Camera,
  },
  {
    id: 'candid-photography',
    title: 'Candid Photography',
    description:
      'Natural, unscripted expressions, quiet glances, and heartfelt emotions captured unobtrusively.',
    icon: Aperture,
  },
  {
    id: 'traditional-videography',
    title: 'Traditional Videography',
    description:
      'Full-ceremony video coverage preserving mantras, nadaswaram melodies, and timeless family moments.',
    icon: Video,
  },
  {
    id: 'cinematic-highlights',
    title: 'Cinematic Highlights',
    description:
      'Thoughtfully edited highlight films weaving ceremony rituals, music, and storytelling together.',
    icon: Film,
  },
  {
    id: 'pre-wedding-shoots',
    title: 'Pre-wedding Shoots',
    description:
      'Graceful, natural-light couple portraits celebrating your bond ahead of the wedding festivities.',
    icon: Heart,
  },
  {
    id: 'post-wedding-shoots',
    title: 'Post-wedding Shoots',
    description:
      'Relaxed heirloom portrait sessions set in heritage architecture or serene outdoor landscapes.',
    icon: Sun,
  },
  {
    id: 'gimbal-shoots',
    title: 'Gimbal Shoots',
    description:
      'Fluid, stabilized motion sequences that bring cinematic movement to processions and entrances.',
    icon: Clapperboard,
  },
  {
    id: 'drone-shoots',
    title: 'Drone Shoots',
    description:
      'Elevated aerial perspectives showcasing temple mandapams, heritage venues, and outdoor gatherings.',
    icon: Navigation,
  },
];

const WHY_CHOOSE_PILLARS = [
  {
    number: '01',
    title: 'Respect for South Indian Traditions',
    description:
      'Deep familiarity with regional customs, Muhurtham timings, and Vedic rituals ensures every sacred step is photographed with cultural reverence.',
  },
  {
    number: '02',
    title: 'Attention to Meaningful Moments',
    description:
      'From subtle gestures between elders and children to joyous ceremonial details, our framing honours the emotion behind every ritual.',
  },
  {
    number: '03',
    title: 'Photography & Videography Services',
    description:
      'Coordinated still photography and motion teams work harmoniously so traditional coverage and cinematic storytelling stay seamlessly aligned.',
  },
  {
    number: '04',
    title: 'Family Celebrations & Cultural Ceremonies',
    description:
      'Beyond weddings, we preserve milestone family occasions including Brahmopadesha, Seemantham, Birthday celebrations, and Gruhapravesha.',
  },
];

function CategoryCard({ category, index }) {
  return (
    <Reveal delay={Math.min(index * 0.03, 0.22)}>
      <article className="group flex h-full flex-col rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-5 transition-colors duration-200 hover:border-[#C6A15B]">
        <Link
          to={`/portfolio#${category.slug}`}
          className="block rounded-sm"
          aria-label={`View ${category.name} portfolio category`}
        >
          <PhotoFrame
            variant="landscape"
            src={category.coverImage}
            alt={category.coverAlt}
            title={category.name}
            subtitle="Original studio photograph placeholder"
          />
        </Link>

        <div className="mt-5 flex flex-1 flex-col justify-between">
          <div>
            <h3 className="card-heading text-[#101010] transition-colors duration-200 group-hover:text-[#651D32]">
              {category.name}
            </h3>
            <p className="body-muted mt-2 text-sm">{category.description}</p>
          </div>

          <Link
            to={`/portfolio#${category.slug}`}
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#651D32] uppercase transition-colors duration-200 hover:text-[#101010]"
          >
            <span>Explore Category</span>
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      {/* 1. Hero Section */}
      <section className="section-band-dark section-shell">
        <div className="container-studio grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-7">
            <img
              src={BRAND_ASSETS.logo}
              alt={BRAND_ASSETS.logoAlt}
              width={BRAND_ASSETS.logoWidth}
              height={BRAND_ASSETS.logoHeight}
              loading="eager"
              fetchPriority="high"
              className="mb-5 h-20 w-auto max-w-full object-contain sm:h-24"
            />
            <span className="eyebrow-gold">
              <span className="inline-block h-[1px] w-6 bg-[#C6A15B]" aria-hidden="true" />
              South Indian Traditions
            </span>
            <h1 className="display-title mt-5 text-[#F7F3EB]">Every Tradition Has a Story.</h1>
            <p className="body-lead mt-6 text-[#b9b1a6]">
              UK Photography is a traditional South Indian photography and videography studio
              dedicated to preserving weddings, sacred Vedic ceremonies, and cherished family
              milestones with quiet elegance and timeless grace.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Button to="/portfolio" variant="primary" size="lg" fullWidth>
                Explore Our Work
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
              src="/images/marriage/DSC_4627.JPG"
              imgClassName="object-top"
              alt="South Indian bride in traditional red Kanjeevaram silk saree and temple gold jewelry photographed by UK Photography"
            />
          </Reveal>
        </div>
      </section>

      {/* 2. Studio Introduction */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio grid-editorial items-center">
          <Reveal className="lg:col-span-6">
            <PhotoFrame
              variant="editorial"
              width={1400}
              height={934}
              src="/images/wedding/DSC_5164.JPG"
              imgClassName="object-[50%_20%]"
              alt="Sacred South Indian wedding ceremony ritual at the mandapam documented by UK Photography"
            />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <div className="section-header mb-0">
              <span className="eyebrow">The Studio</span>
              <h2 className="section-heading">Rooted in Authentic South Indian Heritage</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
            <p className="body-lead mt-5 text-[#101010]/90">
              Based in the heart of Mangalore, UK Photography approaches every celebration as a
              living family heirloom—honouring the sanctity of coastal and South Indian rituals,
              traditional attire, and heartfelt togetherness.
            </p>
            <p className="body-muted mt-4">
              From early-morning Muhurtham blessings and temple ceremonies to intimate family
              gatherings, our work balances classical composure with natural storytelling.
            </p>

            {/* Founder Introduction Card */}
            <div className="mt-6 flex items-center gap-4 rounded-sm border border-[var(--color-border-gold)] bg-[#fbf8f2] p-4">
              <div className="w-20 shrink-0 overflow-hidden rounded-sm border border-[var(--color-border-gold)] bg-[#efe8da] aspect-[4/5]">
                <img
                  src={BRAND_ASSETS.founderPhoto}
                  alt={BRAND_ASSETS.founderAlt}
                  width={BRAND_ASSETS.founderWidth}
                  height={BRAND_ASSETS.founderHeight}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-heading)] text-xl font-semibold text-[#101010]">
                  {BRAND_ASSETS.founderName}
                </p>
                <p className="text-xs font-semibold tracking-[0.14em] text-[#651D32] uppercase">
                  {BRAND_ASSETS.founderRole}
                </p>
                <a
                  href={STUDIO_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#5c5750] transition-colors hover:text-[#651D32]"
                >
                  <InstagramIcon size={13} aria-hidden="true" />
                  <span>{STUDIO_CONTACT.instagramHandle}</span>
                </a>
              </div>
            </div>

            <div className="mt-7">
              <Button to="/about" variant="secondary" surface="light">
                About Us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Featured Photography Categories */}
      <section className="section-band-surface section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Sacred Ceremonies &amp; Milestones</span>
              <h2 className="section-heading">Featured Photography Categories</h2>
              <div className="section-rule" aria-hidden="true" />
              <p className="body-muted max-w-2xl">
                Curated photography collections celebrating South Indian weddings, Vedic rites of
                passage, and cherished family gatherings.
              </p>
            </div>
          </Reveal>

          <div className="grid-cards-3">
            {GALLERY_CATEGORIES.map((category, index) => (
              <CategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section className="section-band-dark section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow-gold">Craft &amp; Coverage</span>
              <h2 className="section-heading text-[#F7F3EB]">Our Services</h2>
              <div className="section-rule" aria-hidden="true" />
              <p className="body-muted max-w-2xl text-[#b9b1a6]">
                Thoughtful still photography and cinematic film services tailored for traditional
                South Indian celebrations.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.id} delay={Math.min(index * 0.04, 0.24)}>
                  <article className="flex h-full flex-col rounded-sm border border-[var(--color-border-dark)] bg-[#161514] p-6 transition-colors duration-200 hover:border-[#C6A15B]/65">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#C6A15B]/40 bg-[#651D32]/30 text-[#C6A15B]">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <h3 className="card-heading mt-5 text-[#F7F3EB]">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#b9b1a6]">
                      {service.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Selected Portfolio */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="section-header mb-0">
                <span className="eyebrow">Visual Archive</span>
                <h2 className="section-heading">Selected Portfolio</h2>
                <div className="section-rule" aria-hidden="true" />
                <p className="body-muted max-w-xl">
                  An editorial preview pairing portrait, landscape, and square compositions from
                  UK Photography’s South Indian ceremony archive.
                </p>
              </div>
              <Button to="/portfolio" variant="secondary" surface="light">
                View Full Portfolio
              </Button>
            </div>
          </Reveal>

          <div className="grid-editorial mt-10 items-start">
            <Reveal className="lg:col-span-5">
              <PhotoFrame
                variant="portrait"
                width={1400}
                height={2100}
                src="/images/marriage/DSC_4648.JPG"
                imgClassName="object-[50%_22%]"
                caption="Traditional South Indian Marriage • Portrait Frame"
                alt="South Indian bridal portrait in traditional silk saree and gold jhumkas by UK Photography"
              />
            </Reveal>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <Reveal delay={0.08}>
                <PhotoFrame
                  variant="landscape"
                  width={1400}
                  height={934}
                  src="/images/wedding/DSC_5813.JPG"
                  imgClassName="object-[50%_20%]"
                  caption="Sacred Mandapam Rituals • Landscape Frame"
                  alt="South Indian bride and groom beneath the floral wedding mandapam by UK Photography"
                />
              </Reveal>

              <div className="grid-cards-2">
                <Reveal delay={0.12}>
                  <PhotoFrame
                    variant="square"
                    width={1400}
                    height={2100}
                    src="/images/engagement/DSC_0037.JPG"
                    imgClassName="object-[50%_20%]"
                    caption="Engagement Traditions • Square Frame"
                    alt="South Indian couple engagement portrait with traditional silk saree by UK Photography"
                  />
                </Reveal>
                <Reveal delay={0.16}>
                  <PhotoFrame
                    variant="square"
                    width={1400}
                    height={2100}
                    src="/images/brahmopadesha/DSC_8579.JPG"
                    imgClassName="object-[50%_22%]"
                    caption="Brahmopadesha Rituals • Square Frame"
                    alt="Traditional Brahmopadesha family ceremony captured by UK Photography"
                  />
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose UK Photography */}
      <section className="section-band-surface section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header-center">
              <span className="eyebrow">Our Approach</span>
              <h2 className="section-heading">Why Choose UK Photography</h2>
              <div className="section-rule" aria-hidden="true" />
              <p className="body-muted">
                Guided by cultural respect, attentive storytelling, and genuine care for every
                family we photograph.
              </p>
            </div>
          </Reveal>

          <div className="grid-cards-2">
            {WHY_CHOOSE_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.number} delay={index * 0.06}>
                <article className="flex h-full flex-col gap-3 rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-6 sm:flex-row sm:gap-5 sm:p-7">
                  <span className="font-[family-name:var(--font-heading)] text-3xl font-semibold text-[#C6A15B]">
                    {pillar.number}
                  </span>
                  <div>
                    <h3 className="card-heading text-[#101010]">{pillar.title}</h3>
                    <p className="body-muted mt-2 text-sm">{pillar.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Studio Enquiry CTA */}
      <section className="section-band-dark section-shell border-t border-[#651D32]">
        <div className="container-narrow text-center">
          <Reveal>
            <span className="eyebrow-gold">Studio Bookings</span>
            <h2 className="display-title mt-4 text-[#F7F3EB]">Let Us Capture Your Story.</h2>
            <p className="body-lead mx-auto mt-5 text-[#b9b1a6]">
              Planning a South Indian wedding, sacred family ceremony, or milestone celebration?
              Connect with UK Photography to discuss your dates and coverage needs.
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
