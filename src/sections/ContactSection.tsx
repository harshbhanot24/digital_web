import { useRef, useLayoutEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Linkedin, Globe, Mail, MapPin, ArrowRight } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    const content = contentRef.current;

    if (!section || !headline || !content) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headline,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headline,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        content,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          delay: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative bg-off-white z-[100] py-24 lg:py-32"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="max-w-4xl">
          {/* Headline */}
          <h2
            ref={headlineRef}
            className="font-display font-bold text-5xl lg:text-7xl text-black mb-8"
          >
            Ready when you are.
          </h2>

          {/* Content */}
          <div ref={contentRef}>
            <p className="font-body text-black/70 text-lg mb-12 max-w-xl">
              Tell us what you're building. We'll reply within 2 business days.
            </p>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-8 mb-12">
              <a
                href="mailto:hello@miliz.co"
                className="flex items-center gap-3 group"
              >
                <div className="w-12 h-12 bg-lavender flex items-center justify-center group-hover:bg-coral transition-colors">
                  <Mail className="w-5 h-5 text-black" />
                </div>
                <div>
                  <span className="font-label font-semibold text-xs uppercase tracking-wider text-black/50 block">
                    Email
                  </span>
                  <span className="font-body text-black group-hover:text-coral transition-colors">
                    hello@miliz.co
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-mint flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-black" />
                </div>
                <div>
                  <span className="font-label font-semibold text-xs uppercase tracking-wider text-black/50 block">
                    Location
                  </span>
                  <span className="font-body text-black">
                    Remote-first • worldwide
                  </span>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => setDialogOpen(true)}
              className="btn-coral inline-flex items-center gap-3 group"
            >
              Start a project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="w-full px-6 lg:px-12 mt-24 pt-12 border-t border-black/10">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          {/* Logo */}
          <div className="font-display font-bold text-xl text-black">
            Miliz
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border-2 border-black/10 flex items-center justify-center hover:bg-coral hover:border-coral transition-colors group"
            >
              <Instagram className="w-4 h-4 text-black group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://behance.net"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border-2 border-black/10 flex items-center justify-center hover:bg-coral hover:border-coral transition-colors group"
            >
              <Globe className="w-4 h-4 text-black group-hover:text-white transition-colors" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 border-2 border-black/10 flex items-center justify-center hover:bg-coral hover:border-coral transition-colors group"
            >
              <Linkedin className="w-4 h-4 text-black group-hover:text-white transition-colors" />
            </a>
          </div>

          {/* Copyright */}
          <div className="font-body text-sm text-black/50">
            © {new Date().getFullYear()} Miliz Digital Media
          </div>
        </div>
      </footer>

      {/* Contact Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-off-white border-2 border-black max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display font-bold text-2xl text-black">
              Start a Project
            </DialogTitle>
            <DialogDescription className="font-body text-black/60">
              Fill out the details below and we'll get back to you within 2 business days.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div>
              <label className="font-label font-semibold text-xs uppercase tracking-wider text-black/60 block mb-2">
                Your Name
              </label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-white border-2 border-black/10 font-body text-black focus:border-coral focus:outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="font-label font-semibold text-xs uppercase tracking-wider text-black/60 block mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-4 py-3 bg-white border-2 border-black/10 font-body text-black focus:border-coral focus:outline-none transition-colors"
                placeholder="john@company.com"
              />
            </div>
            <div>
              <label className="font-label font-semibold text-xs uppercase tracking-wider text-black/60 block mb-2">
                Project Details
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 bg-white border-2 border-black/10 font-body text-black focus:border-coral focus:outline-none transition-colors resize-none"
                placeholder="Tell us about your project..."
              />
            </div>
            <button
              onClick={() => setDialogOpen(false)}
              className="w-full btn-coral flex items-center justify-center gap-2"
            >
              Send Message
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
