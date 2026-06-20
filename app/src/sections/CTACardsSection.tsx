import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface CTACardData {
  eyebrow: string;
  title: string;
  image: string;
  href: string;
}

const cards: CTACardData[] = [
  {
    eyebrow: 'PARTNER',
    title: 'パートナー募集',
    image: '/images/cta-partner.jpg',
    href: '#partner',
  },
  {
    eyebrow: 'RECRUIT',
    title: '求人募集',
    image: '/images/cta-recruit.jpg',
    href: '#',
  },
];

const CTACard: React.FC<{ data: CTACardData; animDelay: number }> = ({ data, animDelay }) => {
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!cardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, delay: animDelay,
          scrollTrigger: { trigger: cardRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        }
      );
    });

    return () => ctx.revert();
  }, [animDelay]);

  return (
    <a
      ref={cardRef}
      href={data.href}
      className="group relative block flex-1 h-[320px] md:h-[400px] overflow-hidden"
      style={{ opacity: 0 }}
    >
      {/* Background Image */}
      <img
        src={data.image}
        alt={data.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/45 transition-all duration-500 group-hover:bg-black/35" />
      {/* Content */}
      <div className="relative z-[1] h-full flex flex-col items-center justify-center text-center">
        <p className="text-sm font-bold tracking-[0.1em] uppercase text-white/80">
          {data.eyebrow}
        </p>
        <h3 className="text-2xl font-bold text-white mt-2">
          {data.title}
        </h3>
      </div>
    </a>
  );
};

const CTACardsSection: React.FC = () => {
  return (
    <section className="w-full flex flex-col md:flex-row" id="partner">
      {cards.map((card, index) => (
        <CTACard key={index} data={card} animDelay={index * 0.15} />
      ))}
    </section>
  );
};

export default CTACardsSection;
