import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DiagonalSeparator: React.FC = () => {
  return (
    <div className="absolute bottom-0 left-0 w-full z-[4] pointer-events-none overflow-hidden" style={{ height: '60px' }}>
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="diagonal-line"
          style={{
            clipPath: `polygon(${i * 14.5}% 0%, ${(i + 1) * 14.5 - 1}% 0%, ${(i + 1) * 14.5 + 4}% 100%, ${i * 14.5 + 5}% 100%)`,
            bottom: 0,
            height: '60px',
          }}
        />
      ))}
    </div>
  );
};

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const companyRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const cardLeftRef = useRef<HTMLDivElement>(null);
  const cardRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Video entrance
      gsap.fromTo(
        videoRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2 }
      );

      // Video slow zoom
      gsap.to(videoRef.current, {
        scale: 1.05,
        duration: 20,
        repeat: -1,
        yoyo: true,
        ease: 'none',
      });

      // COMPANY text - character stagger
      const chars = companyRef.current?.querySelectorAll('.hero-char');
      if (chars) {
        gsap.fromTo(
          chars,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.04,
            ease: 'power3.out',
            delay: 0.3,
          }
        );
      }

      // Subtitle
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.8 }
      );

      // Cards
      gsap.fromTo(
        cardLeftRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 1.0 }
      );
      gsap.fromTo(
        cardRightRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 1.2 }
      );

      // Hero pin + fade on scroll
      const heroContent = sectionRef.current?.querySelector('.hero-content');
      if (heroContent) {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=200%',
          pin: true,
          scrub: true,
          animation: gsap.to(heroContent, {
            scale: 0.92,
            opacity: 0,
            ease: 'none',
          }),
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const companyText = 'COMPANY';

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen overflow-hidden"
    >
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0 }}
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/15 to-black/35 z-[1]" />

      {/* Hero Content */}
      <div className="hero-content relative z-[2] w-full h-full flex flex-col items-center justify-center">
        {/* COMPANY 3D Text */}
        <div className="hero-3d-text">
          <div
            ref={companyRef}
            className="hero-3d-text-inner flex justify-center"
          >
            {companyText.split('').map((char, i) => (
              <span
                key={i}
                className="hero-char inline-block text-display-xl"
                style={{
                  color: 'transparent',
                  WebkitTextStroke: '2px rgba(255,255,255,0.9)',
                  textShadow: '0 4px 30px rgba(0,0,0,0.4)',
                  transform: `translateY(${i % 2 === 0 ? '0' : '-4'}px)`,
                }}
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mt-6 text-base text-white/85 text-center"
          style={{ textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}
        >
          対話力・人間力・技術力でともにあゆみます
        </p>

        {/* Glass Cards */}
        <div className="absolute bottom-[18%] left-1/2 -translate-x-1/2 flex gap-6 z-[3] max-w-[90vw]">
          {/* Left Card */}
          <div
            ref={cardLeftRef}
            className="glass-card w-[260px] md:w-[280px] p-5 shrink-0"
            style={{ opacity: 0 }}
          >
            <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/70">
              対話
            </p>
            <h3 className="text-lg font-bold text-white mt-2">
              シンメトリーな対話で
            </h3>
            <p className="text-[13px] text-white/80 mt-3 leading-relaxed">
              みなさまの課題に真摯に耳を傾け、最適なソリューションを共に創出します。
            </p>
          </div>

          {/* Right Card */}
          <div
            ref={cardRightRef}
            className="glass-card w-[260px] md:w-[280px] p-5 shrink-0 hidden sm:block"
            style={{ opacity: 0, marginTop: '40px' }}
          >
            <p className="text-[11px] font-bold tracking-[0.15em] uppercase text-white/70">
              解決
            </p>
            <h3 className="text-lg font-bold text-white mt-2">
              シンメトリーな解決策を
            </h3>
            <p className="text-[13px] text-white/80 mt-3 leading-relaxed">
              技術力と人間力を融合し、持続可能なデジタル変革を実現します。
            </p>
          </div>
        </div>
      </div>

      {/* Diagonal Separator */}
      <DiagonalSeparator />
    </section>
  );
};

export default HeroSection;
