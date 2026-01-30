import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Palette, Video, Globe, Rocket, HeartHandshake } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Target,
    title: 'Brand Strategy',
    description: 'Positioning, messaging, visual direction',
  },
  {
    icon: Palette,
    title: 'Identity Design',
    description: 'Logo, type, color, guidelines',
  },
  {
    icon: Video,
    title: 'Content Production',
    description: 'Reels, ads, stills, captions',
  },
  {
    icon: Globe,
    title: 'Web Design',
    description: 'Responsive sites that convert',
  },
  {
    icon: Rocket,
    title: 'Campaign Systems',
    description: 'Landing pages, testing, optimization',
  },
  {
    icon: HeartHandshake,
    title: 'Ongoing Support',
    description: 'Retainers, updates, reporting',
  },
];

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const cards = cardsRef.current.filter(Boolean);

    if (!section || !header || cards.length === 0) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        header,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: header,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation with stagger
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: index * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative bg-off-white z-[90] py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <span className="font-label font-semibold text-sm uppercase tracking-wider text-black/60 mb-4 block">
            Services
          </span>
          <h2 className="font-display font-bold text-4xl lg:text-6xl text-black mb-6">
            What we do (and do well)
          </h2>
          <p className="font-body text-black/70 text-lg max-w-2xl">
            A small team with a full stack. We keep the process simple, the communication clear, and the output consistent.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={(el) => { cardsRef.current[index] = el; }}
                className="service-card bg-white group cursor-pointer"
              >
                <div className="flex items-start justify-between mb-6">
                  <Icon className="w-8 h-8 text-coral" strokeWidth={2} />
                  <div className="w-8 h-8 rounded-full border-2 border-black/10 flex items-center justify-center group-hover:bg-coral group-hover:border-coral transition-colors">
                    <span className="text-xs font-label font-semibold text-black/40 group-hover:text-white transition-colors">
                      0{index + 1}
                    </span>
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl text-black mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-black/60 text-sm">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
