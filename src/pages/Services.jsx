import { Link } from 'react-router-dom';
import {
  Aperture,
  ArrowRight,
  Camera,
  Clapperboard,
  Film,
  Heart,
  Layers,
  Navigation,
  Video,
} from 'lucide-react';
import Button from '../components/Button';
import PhotoFrame from '../components/PhotoFrame';
import Reveal from '../components/Reveal';

const PHOTOGRAPHY_SERVICES = [
  {
    id: 'traditional-photography',
    title: 'Traditional Photography',
    description:
      'Capture important ceremonies, rituals, family portraits, and meaningful moments while respecting South Indian customs and traditions.',
    icon: Camera,
    frameTitle: 'Traditional Photography',
    frameSubtitle: 'Original studio photograph placeholder',
  },
  {
    id: 'candid-photography',
    title: 'Candid Photography',
    description:
      'Capture natural expressions, genuine emotions, family interactions, and spontaneous moments without interrupting the celebration.',
    icon: Aperture,
    frameTitle: 'Candid Photography',
    frameSubtitle: 'Original studio photograph placeholder',
  },
  {
    id: 'pre-post-wedding-shoots',
    title: 'Pre-wedding & Post-wedding Shoots',
    description:
      'Create memorable photographs of couples through thoughtfully planned shoots, natural poses, and meaningful locations.',
    icon: Heart,
    frameTitle: 'Couple Portraits',
    frameSubtitle: 'Original studio photograph placeholder',
  },
];

const VIDEOGRAPHY_SERVICES = [
  {
    id: 'traditional-videography',
    title: 'Traditional Videography',
    description:
      'Document wedding ceremonies, sacred rituals, family celebrations, and important events through video.',
    icon: Video,
    frameTitle: 'Traditional Videography',
    frameSubtitle: 'Original studio film placeholder',
    mediaType: 'film',
  },
  {
    id: 'cinematic-highlights',
    title: 'Cinematic Highlights',
    description:
      'Present memorable moments through a cinematic highlight film with thoughtful editing and storytelling.',
    icon: Film,
    frameTitle: 'Cinematic Highlights',
    frameSubtitle: 'Original studio film placeholder',
    mediaType: 'film',
  },
  {
    id: 'gimbal-shoots',
    title: 'Gimbal Shoots',
    description:
      'Capture smooth and stable moving shots that add visual depth to wedding films and special occasions.',
    icon: Clapperboard,
    frameTitle: 'Gimbal Motion',
    frameSubtitle: 'Original studio film placeholder',
    mediaType: 'film',
  },
];

const SPECIALISED_SERVICES = [
  {
    id: 'drone-shoots',
    title: 'Drone Shoots',
    description:
      'Capture suitable outdoor celebrations and venue perspectives from above, subject to permissions, weather, and location restrictions.',
    icon: Navigation,
    frameTitle: 'Aerial Perspectives',
    frameSubtitle: 'Original studio aerial frame placeholder',
  },
  {
    id: 'complete-event-coverage',
    title: 'Complete Event Coverage',
    description:
      'Present photography and videography together as a coordinated coverage option for celebrations, based on the client’s requirements and studio availability.',
    icon: Layers,
    frameTitle: 'Coordinated Coverage',
    frameSubtitle: 'Original studio coverage frame placeholder',
  },
];

const WORKING_APPROACH_STEPS = [
  {
    number: '01',
    title: 'Understand Your Event',
    description:
      'Understand the occasion, schedule, important rituals, and photography requirements.',
  },
  {
    number: '02',
    title: 'Plan the Coverage',
    description:
      'Discuss the coverage requirements, important moments, and suitable photography or videography services.',
  },
  {
    number: '03',
    title: 'Capture the Moments',
    description:
      'Document the celebration with care while respecting traditions and family moments.',
  },
  {
    number: '04',
    title: 'Preserve Your Memories',
    description: 'Deliver the photographs and films according to the agreed scope and timeline.',
  },
];

function ServiceCard({ service, index, surface = 'light' }) {
  const Icon = service.icon;
  const isDark = surface === 'dark';

  return (
    <Reveal delay={Math.min(index * 0.06, 0.24)}>
      <article
        className={[
          'group flex h-full flex-col rounded-sm border p-5 transition-colors duration-200',
          isDark
            ? 'border-[var(--color-border-dark)] bg-[#161514] hover:border-[#C6A15B]/65'
            : 'border-[var(--color-border-light)] bg-[#fbf8f2] hover:border-[#C6A15B]',
        ].join(' ')}
      >
        <PhotoFrame
          variant="landscape"
          surface={surface}
          mediaType={service.mediaType ?? 'photo'}
          title={service.frameTitle}
          subtitle={service.frameSubtitle}
          alt={`${service.title} placeholder for UK Photography`}
        />

        <div className="mt-5 flex flex-1 flex-col justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span
                className={[
                  'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border',
                  isDark
                    ? 'border-[#C6A15B]/40 bg-[#651D32]/30 text-[#C6A15B]'
                    : 'border-[#C6A15B]/50 bg-[#651D32]/10 text-[#651D32]',
                ].join(' ')}
              >
                <Icon size={17} aria-hidden="true" />
              </span>
              <h3 className={`card-heading ${isDark ? 'text-[#F7F3EB]' : 'text-[#101010]'}`}>
                {service.title}
              </h3>
            </div>
            <p
              className={`mt-3 text-sm leading-relaxed ${
                isDark ? 'text-[#b9b1a6]' : 'text-[#77716A]'
              }`}
            >
              {service.description}
            </p>
          </div>

          <Link
            to="/contact"
            className={[
              'mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors duration-200',
              isDark
                ? 'text-[#C6A15B] hover:text-[#F7F3EB]'
                : 'text-[#651D32] hover:text-[#101010]',
            ].join(' ')}
          >
            <span>Contact Studio</span>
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

export default function Services() {
  return (
    <>
      {/* Section 1 – Services Hero */}
      <section className="section-band-dark section-shell">
        <div className="container-studio grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal immediate className="lg:col-span-7">
            <span className="eyebrow-gold">
              <span className="inline-block h-[1px] w-6 bg-[#C6A15B]" aria-hidden="true" />
              Our Services
            </span>
            <h1 className="display-title mt-5 text-[#F7F3EB]">
              Every Moment Deserves to Be Remembered.
            </h1>
            <p className="body-lead mt-6 text-[#b9b1a6]">
              From traditional wedding photography to cinematic films, we capture meaningful
              celebrations and preserve the moments that matter most.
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
              src="/images/brahmopadesha/DSC_8671.JPG"
              imgClassName="object-top"
              alt="South Indian family standing beneath a floral mandapam during a Brahmopadesha ceremony photographed by UK Photography"
            />
          </Reveal>
        </div>
      </section>

      {/* Section 2 – Photography Services */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Still Photography</span>
              <h2 className="section-heading">Photography That Preserves Every Emotion.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="grid-cards-3">
            {PHOTOGRAPHY_SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} surface="light" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 – Videography Services */}
      <section className="section-band-dark section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow-gold">Motion &amp; Films</span>
              <h2 className="section-heading text-[#F7F3EB]">Stories That Come Alive on Film.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="grid-cards-3">
            {VIDEOGRAPHY_SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} surface="dark" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 – Specialised Coverage */}
      <section className="section-band-surface section-shell">
        <div className="container-studio">
          <Reveal>
            <div className="section-header">
              <span className="eyebrow">Specialised Coverage</span>
              <h2 className="section-heading">More Ways to Capture Your Celebration.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="grid-cards-2">
            {SPECIALISED_SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} surface="light" />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 – Our Working Approach */}
      <section className="section-band-ivory section-shell border-b border-[var(--color-border-light)]">
        <div className="container-studio">
          <Reveal>
            <div className="section-header-center">
              <span className="eyebrow">Our Working Approach</span>
              <h2 className="section-heading">A Simple Process. Meaningful Memories.</h2>
              <div className="section-rule" aria-hidden="true" />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKING_APPROACH_STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-sm border border-[var(--color-border-light)] bg-[#fbf8f2] p-6">
                  <span className="font-[family-name:var(--font-heading)] text-3xl font-semibold text-[#C6A15B]">
                    {step.number}
                  </span>
                  <h3 className="card-heading mt-3 text-[#101010]">{step.title}</h3>
                  <p className="body-muted mt-2.5 text-sm">{step.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6 – Final CTA */}
      <section className="section-band-dark section-shell border-t border-[#651D32]">
        <div className="container-narrow text-center">
          <Reveal>
            <span className="eyebrow-gold">Enquire With Us</span>
            <h2 className="display-title mt-4 text-[#F7F3EB]">
              Let&apos;s Capture Your Next Celebration.
            </h2>
            <p className="body-lead mx-auto mt-5 text-[#b9b1a6]">
              Tell us about your special occasion. We would be happy to discuss photography and
              videography options for your event.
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
