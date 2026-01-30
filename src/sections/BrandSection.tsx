import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DonutRing } from '../components/graphics';

gsap.registerPlugin(ScrollTrigger);

export function BrandSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const donutRef = useRef<SVGSVGElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const image = imageRef.current;
    const donut = donutRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;

    if (!section || !headline || !image || !donut || !subheadline || !cta) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0-30%)
      scrollTl.fromTo(
        headline,
        { x: '-60vw', rotate: -3, opacity: 0 },
        { x: 0, rotate: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        image,
        { x: '60vw', scale: 1.08, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        donut,
        { scale: 0, rotate: -120, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.05
      );

      // SETTLE (30-70%) - elements hold position

      // EXIT (70-100%)
      scrollTl.fromTo(
        headline,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        image,
        { x: 0, scale: 1, opacity: 1 },
        { x: '-14vw', scale: 0.98, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        donut,
        { scale: 1, rotate: 0, opacity: 1 },
        { scale: 0.85, rotate: 90, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: 0, opacity: 1 },
        { y: '4vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

      // Continuous rotation for donut during settle
      gsap.to(donut, {
        rotate: 8,
        duration: 4,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const element = document.getElementById('work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className="section-pinned bg-lavender z-20"
    >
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
        <h2 className="text-headline text-black" style={{ fontSize: 'clamp(40px, 8vw, 120px)' }}>
          <span className="block">WE BUILD</span>
          <span className="block">BRANDS</span>
          <span className="block">THAT STAND</span>
          <span className="block">OUT</span>
        </h2>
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
        Strategy, identity, and storytelling—built to stay relevant.
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        onClick={scrollToWork}
        className="absolute btn-coral"
        style={{
          left: '6vw',
          top: '84vh',
        }}
      >
        See our work
      </button>

      {/* Team Image */}
      <img
        ref={imageRef}
        src="/team_collab_desk.jpg"
        alt="Team collaboration"
        className="absolute object-cover"
        style={{
          left: '52vw',
          top: '10vh',
          width: '42vw',
          height: '80vh',
        }}
      />

      {/* Donut Ring */}
      <DonutRing
        ref={donutRef}
        className="absolute"
        size={280}
        strokeWidth={4}
        style={{
          left: '46vw',
          top: '58vh',
        }}
      />
    </section>
  );
}
