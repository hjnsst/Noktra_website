import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GhostButton from '@/components/GhostButton';

gsap.registerPlugin(ScrollTrigger);

interface SolutionData {
  labelEn: string;
  labelJa: string;
  titleEn: string;
  titleJa: string;
  description: string;
  bgText: string;
  image: string;
  bg: string;
}

const solutions: SolutionData[] = [
  {
    labelEn: 'SOLUTION',
    labelJa: 'ソリューション',
    titleEn: 'DX CONSULTING',
    titleJa: 'DXコンサル業務',
    description: 'お客様のデジタル変革を支援するために最適なソリューションを提供します。業務プロセスのデジタル化、最新技術の導入、データ活用による意思決定の強化など、企業の競争力を高めるための戦略を立案し、実行をサポートします。経験豊富な専門家が、お客様のニーズに合わせたカスタマイズされたアプローチで、迅速かつ効果的なDX推進を実現します。',
    bgText: 'DX CONSULTING',
    image: '/images/solution-dx.jpg',
    bg: '#F5F4F2',
  },
  {
    labelEn: 'SOLUTION',
    labelJa: 'ソリューション',
    titleEn: 'PRODUCT・Low-code',
    titleJa: '製品・ローコード',
    description: 'プログラムコードをほとんど使用せずにアプリケーション開発をするプラットフォーム（ローコード：Low-code）により従来のシステム開発と比較しても短い開発期間で、高品質かつ安定したシステム開発を行います。シンメトリクス社ではローコード開発プラットフォーム（PEGA、OutSystems）を用いて生産管理システム開発や業務系システム開発サービスを提供します。',
    bgText: 'PRODUCT',
    image: '/images/solution-lowcode.jpg',
    bg: '#EBEAE8',
  },
  {
    labelEn: 'SOLUTION',
    labelJa: 'ソリューション',
    titleEn: 'SYSTEM SOLUTION',
    titleJa: 'システムソリューション',
    description: 'お客様のビジネスニーズに合わせたカスタマイズされたITシステムの設計・開発を提供します。最新の技術を駆使し、業務効率化、コスト削減、セキュリティ強化など、多岐にわたる課題を解決します。導入から運用・保守まで一貫したサポートを行い、お客様の事業成長を強力に支援します。信頼と実績を持つ当社の専門チームが、最適なシステムソリューションを実現します。',
    bgText: 'SYSTEM SOLUTION',
    image: '/images/solution-system.jpg',
    bg: '#F5F4F2',
  },
  {
    labelEn: 'SOLUTION',
    labelJa: 'ソリューション',
    titleEn: 'DX MANAGEMENT CONSULTING GROWTH SUPPORT',
    titleJa: '成長支援/DX経営コンサル',
    description: 'IPO準備会社・中堅企業・上場会社向けに経営管理支援サービスを提供。最適な知識、幅広い経験や実績を有するコンサルタント/パートナーにより計画立案から実行をご支援させていただきます。初期的な補助から経営管理まで寄り添い定着を見守るサービスにつとめます。',
    bgText: 'GROWTH SUPPORT',
    image: '/images/solution-growth.jpg',
    bg: '#EBEAE8',
  },
];

const SolutionRow: React.FC<{ data: SolutionData; index: number }> = ({ data, index }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const bgWipeRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const isReversed = index % 2 !== 0;

  useEffect(() => {
    if (!rowRef.current) return;

    const ctx = gsap.context(() => {
      // Background wipe
      if (bgWipeRef.current) {
        gsap.fromTo(
          bgWipeRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rowRef.current,
              start: 'top 90%',
              end: 'top 40%',
              scrub: true,
            },
          }
        );
      }

      // Text elements
      const textEls = rowRef.current?.querySelectorAll('.sol-anim');
      if (textEls) {
        gsap.fromTo(
          textEls,
          { opacity: 0, y: 30 },
          {
            opacity: 1, y: 0, stagger: 0.1, duration: 0.8,
            scrollTrigger: { trigger: rowRef.current, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      }

      // Image clip-path reveal
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
          {
            clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
            duration: 0.8,
            delay: 0.15,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: rowRef.current, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );

        // Parallax on image
        const img = imageRef.current.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { y: '10%' },
            {
              y: '-10%',
              ease: 'none',
              scrollTrigger: {
                trigger: rowRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      }
    }, rowRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rowRef}
      className="relative w-full py-16 md:py-20 overflow-hidden"
      style={{ background: data.bg }}
    >
      {/* Background wipe */}
      <div
        ref={bgWipeRef}
        className="absolute inset-0 origin-left"
        style={{ background: data.bg, transform: 'scaleX(0)' }}
      />

      {/* Decorative BG text */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 z-0 pointer-events-none select-none whitespace-nowrap"
        style={{
          fontSize: 'clamp(60px, 10vw, 180px)',
          fontWeight: 700,
          color: 'rgba(40,40,40,0.04)',
          lineHeight: 1,
          transform: `translateY(-50%) translateX(-5%)`,
        }}
      >
        {data.bgText}
      </div>

      <div className="container-main relative z-[1]">
        <div className={`flex flex-col ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-16`}>
          {/* Text */}
          <div className="w-full md:w-[45%] md:max-w-[560px]">
            <div className="sol-anim" style={{ opacity: 0 }}>
              <p className="section-label-eyebrow">{data.labelEn}</p>
              <p className="text-[22px] font-bold text-neutral-900 mt-1">{data.labelJa}</p>
            </div>
            <div className="sol-anim mt-4" style={{ opacity: 0 }}>
              <h3 className="text-2xl md:text-[28px] font-bold text-neutral-900 leading-tight">{data.titleEn}</h3>
              <p className="text-base text-neutral-500 mt-1">{data.titleJa}</p>
            </div>
            <p className="sol-anim mt-5 text-[15px] text-neutral-900 leading-[1.8] max-w-[480px]" style={{ opacity: 0 }}>
              {data.description}
            </p>
            <div className="sol-anim mt-7" style={{ opacity: 0 }}>
              <GhostButton>詳細を見る</GhostButton>
            </div>
          </div>

          {/* Image */}
          <div className="w-full md:w-[50%]">
            <div
              ref={imageRef}
              className="relative overflow-hidden rounded-lg aspect-[4/3]"
              style={{ clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' }}
            >
              <img
                src={data.image}
                alt={data.titleJa}
                className="w-full h-[120%] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SolutionsSection: React.FC = () => {
  return (
    <section id="solutions">
      {solutions.map((sol, index) => (
        <SolutionRow key={index} data={sol} index={index} />
      ))}
    </section>
  );
};

export default SolutionsSection;
