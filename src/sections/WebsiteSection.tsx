import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Arc } from '../components/graphics';

gsap.registerPlugin(ScrollTrigger);

export function WebsiteSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const arcRef = useRef<SVGSVGElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const image = imageRef.current;
    const arc = arcRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;

    if (!section || !headline || !image || !arc || !subheadline || !cta) return;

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
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        image,
        { x: '60vw', scale: 1.06, opacity: 0 },
        { x: 0, scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        arc,
        { y: '-30vh', rotate: -45, opacity: 0 },
        { y: 0, rotate: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: '6vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.08
      );

      // EXIT (70-100%)
      scrollTl.fromTo(
        headline,
        { y: 0, opacity: 1 },
        { y: '-10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        image,
        { x: 0, scale: 1, opacity: 1 },
        { x: '-14vw', scale: 0.98, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        arc,
        { y: 0, rotate: 0, opacity: 1 },
        { y: '-20vh', rotate: 45, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: 0, opacity: 1 },
        { y: '4vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

      // Subtle rotation for arc during settle
      gsap.to(arc, {
        rotate: 10,
        duration: 5,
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
      className="section-pinned bg-sky z-40"
    >
      {/* Arc */}
      <Arc
        ref={arcRef}
        className="absolute"
        size={220}
        strokeWidth={4}
        style={{
          right: '6vw',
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
          <span className="block">WEBSITES</span>
          <span className="block">THAT SELL</span>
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
        Fast, responsive, and built to turn visits into action.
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
        View web work
      </button>

      {/* Workspace Image */}
      <img
        ref={imageRef}
        src="/workspace_pointing.jpg"
        alt="Web design collaboration"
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
