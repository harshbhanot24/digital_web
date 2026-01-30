import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLImageElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const portrait = portraitRef.current;
    const headline = headlineRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;

    if (!section || !portrait || !headline || !subheadline || !cta) return;

    const ctx = gsap.context(() => {
      // Load animation (auto-play on mount)
      const loadTl = gsap.timeline();

      // Portrait entrance
      loadTl.fromTo(
        portrait,
        { opacity: 0, x: '12vw', scale: 1.06 },
        { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: 'power3.out' },
        0
      );

      // Headline words entrance
      const words = headline.querySelectorAll('.headline-word');
      loadTl.fromTo(
        words,
        { y: '10vh', rotateX: 35, opacity: 0 },
        { y: 0, rotateX: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.06 },
        0.2
      );

      // Subheadline + CTA entrance
      loadTl.fromTo(
        [subheadline, cta],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' },
        0.5
      );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset elements when scrolling back to top
            gsap.set([portrait, headline, subheadline, cta], { opacity: 1, x: 0, y: 0, scale: 1 });
          },
        },
      });

      // EXIT phase (70-100%)
      scrollTl.fromTo(
        portrait,
        { x: 0, scale: 1, opacity: 1 },
        { x: '-18vw', scale: 0.98, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headline,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-pinned bg-lavender z-10"
    >
      {/* Portrait Image */}
      <img
        ref={portraitRef}
        src="/hero_holding_heart.jpg"
        alt="Creative professional"
        className="absolute object-cover"
        style={{
          left: '52vw',
          top: '10vh',
          width: '42vw',
          height: '80vh',
        }}
      />

      {/* Headline */}
      <div
        ref={headlineRef}
        className="absolute"
        style={{
          left: '6vw',
          top: '18vh',
          width: '46vw',
        }}
      >
        <h1 className="text-headline text-black" style={{ fontSize: 'clamp(48px, 9vw, 140px)' }}>
          <span className="headline-word block">CREATIVE</span>
          <span className="headline-word block">THAT</span>
          <span className="headline-word block">CLICKS</span>
        </h1>
      </div>

      {/* Subheadline */}
      <p
        ref={subheadlineRef}
        className="absolute font-body text-black/80 leading-relaxed"
        style={{
          left: '6vw',
          top: '72vh',
          width: '34vw',
          fontSize: 'clamp(14px, 1.3vw, 18px)',
        }}
      >
        Branding, content, and websites for brands that want to be remembered.
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        onClick={scrollToContact}
        className="absolute btn-coral"
        style={{
          left: '6vw',
          top: '84vh',
        }}
      >
        Start a project
      </button>
    </section>
  );
}
