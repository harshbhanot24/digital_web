import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Circle } from '../components/graphics';

gsap.registerPlugin(ScrollTrigger);

export function GenZSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const circleRef = useRef<SVGSVGElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const image = imageRef.current;
    const circle = circleRef.current;
    const subheadline = subheadlineRef.current;
    const cta = ctaRef.current;

    if (!section || !headline || !image || !circle || !subheadline || !cta) return;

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
        circle,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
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
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        image,
        { x: 0, scale: 1, opacity: 1 },
        { x: '-14vw', scale: 0.98, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        circle,
        { scale: 1, opacity: 1 },
        { scale: 0.8, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [subheadline, cta],
        { y: 0, opacity: 1 },
        { y: '4vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

      // Subtle pulse for circle during settle
      gsap.to(circle, {
        scale: 1.04,
        duration: 4,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToTeam = () => {
    const element = document.getElementById('team');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-lavender z-[60]"
    >
      {/* Circle */}
      <Circle
        ref={circleRef}
        className="absolute"
        size={180}
        strokeWidth={3}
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
          <span className="block">MADE FOR</span>
          <span className="block">THE SCROLL</span>
          <span className="block">GENERATION</span>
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
        Trend-aware, platform-native, and always optimized for mobile.
      </p>

      {/* CTA Button */}
      <button
        ref={ctaRef}
        onClick={scrollToTeam}
        className="absolute btn-coral"
        style={{
          left: '6vw',
          top: '84vh',
        }}
      >
        Meet the team
      </button>

      {/* Team Image */}
      <img
        ref={imageRef}
        src="/team_collab_desk.jpg"
        alt="Gen Z team"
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
