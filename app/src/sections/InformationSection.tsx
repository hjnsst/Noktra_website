import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GhostButton from '@/components/GhostButton';

gsap.registerPlugin(ScrollTrigger);

const InformationSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Number count-up
      const counter = { val: 0 };
      gsap.to(counter, {
        val: 1,
        duration: 1.2,
        ease: 'power2.out',
        snap: { val: 1 },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
        onUpdate: () => {
          if (numberRef.current) {
            numberRef.current.textContent = `0${Math.round(counter.val)}`;
          }
        },
      });

      // Label
      gsap.fromTo(
        labelRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        }
      );

      // Text
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.15,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full py-24 relative overflow-hidden"
      style={{ background: '#F5F4F2' }}
    >
      {/* Parallax background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle, #282828 1px, transparent 1px)',
          backgroundSize: '30px 30px',
          backgroundAttachment: 'fixed',
        }}
      />

      <div className="container-main relative z-[1]">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-10 md:gap-16">
          {/* Large Number */}
          <div className="shrink-0">
            <span
              ref={numberRef}
              className="text-display-l text-neutral-900/[0.08] leading-none select-none"
            >
              00
            </span>
          </div>

          {/* Text Content */}
          <div className="flex-1">
            <div ref={labelRef} style={{ opacity: 0 }}>
              <p className="section-label-eyebrow">INFORMATION</p>
              <h3 className="section-label-title">お知らせ</h3>
            </div>
            <div ref={textRef} className="mt-8 max-w-[640px]" style={{ opacity: 0 }}>
              <p className="text-base leading-[1.75] text-neutral-900">
                シンメトリクスの最新情報、イベントレポート、ビジネスニュース、採用情報などをお届けします。
                デジタル変革の最前線で活動する私たちの取り組みや、社内の活発な文化を発信しています。
              </p>
              <div className="mt-8">
                <GhostButton>View More</GhostButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InformationSection;
