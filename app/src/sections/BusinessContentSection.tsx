import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BusinessContentSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !titleRef.current) return;

    const ctx = gsap.context(() => {
      const chars = titleRef.current?.querySelectorAll('.biz-char');
      if (chars) {
        // "B" in orange
        const bChar = chars[0];
        gsap.fromTo(bChar, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.1,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        });

        // Rest of characters
        gsap.fromTo(
          Array.from(chars).slice(1),
          { opacity: 0, x: -20 },
          {
            opacity: 1, x: 0, stagger: 0.02, duration: 0.5, delay: 0.2,
            scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none none' },
          }
        );
      }

      // Japanese subtitle
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1, y: 0, duration: 0.5, delay: 0.4,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const titleText = 'BUSINESS CONTENT';

  return (
    <section ref={sectionRef} className="w-full py-8 relative overflow-visible" style={{ background: '#F5F4F2' }}>
      <div className="container-main">
        <h2
          ref={titleRef}
          className="text-business-title text-neutral-900 whitespace-nowrap relative"
        >
          {titleText.split('').map((char, i) => (
            <span
              key={i}
              className="biz-char inline-block"
              style={{ color: i === 0 ? '#F96302' : '#282828' }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h2>
        <span
          ref={subtitleRef}
          className="inline-block text-xl font-bold text-neutral-900 mt-2 px-3 py-1"
          style={{ background: '#F5F4F2' }}
        >
          事業内容
        </span>
      </div>
    </section>
  );
};

export default BusinessContentSection;
