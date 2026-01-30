import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Starburst } from '../components/graphics';

gsap.registerPlugin(ScrollTrigger);

export function ContentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const starburstRef = useRef<SVGSVGElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const image = imageRef.current;
    const starburst = starburstRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;

    if (!section || !headline || !image || !starburst || !subheadline || !cta) return;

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
        { y: '70vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        image,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        starburst,
        { scale: 0, rotate: -90, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: '5vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      // EXIT (70-100%)
      scrollTl.fromTo(
        headline,
        { x: 0, opacity: 1 },
        { x: '-10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        image,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        starburst,
        { scale: 1, rotate: 0, opacity: 1 },
        { scale: 0.8, rotate: 90, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: 0, opacity: 1 },
        { y: '4vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

      // Continuous rotation for starburst during settle
      gsap.to(starburst, {
        rotate: 25,
        duration: 6,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-mint z-30"
    >
      {/* Starburst */}
      <Starburst
        ref={starburstRef}
        className="absolute"
        size={180}
        strokeWidth={3}
        points={16}
        style={{
          left: '6vw',
          top: '6vh',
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
        <h2 className="text-headline text-black" style={{ fontSize: 'clamp(40px, 8vw, 120px)' }}>
          <span className="block">SCROLL-</span>
          <span className="block">STOPPING</span>
          <span className="block">CONTENT</span>
          <span className="block">MADE EASY</span>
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
        Reels, ads, and posts designed for attention (and algorithms).
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        className="absolute btn-coral"
        style={{
          left: '6vw',
          top: '84vh',
        }}
      >
        Explore content
      </button>

      {/* Creator Image */}
      <img
        ref={imageRef}
        src="/creator_ring_light.jpg"
        alt="Content creator"
        className="absolute object-cover"
        style={{
          left: '52vw',
          top: '10vh',
          width: '42vw',
          height: '80vh',
        }}
      />
    </section>
  );
}
