import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionLabel from '@/components/SectionLabel';
import GhostButton from '@/components/GhostButton';

gsap.registerPlugin(ScrollTrigger);

interface ProductSlide {
  number: string;
  titleEn: string;
  titleJa: string;
  description: string;
  image: string;
}

const products: ProductSlide[] = [
  {
    number: '01',
    titleEn: 'ATTENDANCE MANAGEMENT SYSTEM',
    titleJa: '勤怠管理システム',
    description: '出勤時刻、退勤時刻を入力するだけで、休憩時間を除いた勤務時間が自動計算され、さらに普通残業、深夜残業、休日残業も自動計算される、すぐれた勤怠管理システムです。',
    image: '/images/product-01.jpg',
  },
  {
    number: '02',
    titleEn: 'SALES SUPPORT ANALYSIS SYSTEM',
    titleJa: '営業支援分析システム',
    description: '業務プロセスの電子化、見積・注文・請求書一元管理実現、非効率なファイル伝票のデータDB化一括管理、見積・売上金額・履歴を全て蓄積・集計可能。業績データのリンクで集計手間とミスをなくします。',
    image: '/images/product-02.jpg',
  },
  {
    number: '03',
    titleEn: 'SALES SUPPORT TRANSMISSION TOOL',
    titleJa: '営業支援自動送信ツール',
    description: 'EXCELベースで顧客やBPリストの一元管理・一括送信を実現。OutlookによるBBC送信で労力の軽減。顧客担当者ごとに担当者を指定し、一括個別送信可能です。',
    image: '/images/product-03.jpg',
  },
  {
    number: '04',
    titleEn: 'APPLICATION CASE',
    titleJa: 'アプリケーション事例',
    description: 'モバイルアプリケーション事例、iPadアプリケーション事例、Webアプリケーション事例をご紹介します。',
    image: '/images/product-04.jpg',
  },
];

const ProductSection: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const slideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!slideRef.current) return;
    const els = slideRef.current.querySelectorAll('.prod-anim');
    gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.1, duration: 0.6 });
  }, [activeSlide]);

  return (
    <section ref={sectionRef} id="product" className="w-full py-24" style={{ background: '#F5F4F2' }}>
      <div className="container-main">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16" style={{ opacity: 0 }}>
          <SectionLabel eyebrow="PRODUCT" title="プロダクト" centered />
        </div>

        {/* Carousel */}
        <div ref={slideRef} className="relative">
          {products.map((product, index) => (
            <div
              key={index}
              className={`transition-opacity duration-500 ${
                activeSlide === index ? 'opacity-100 relative' : 'opacity-0 absolute inset-0 pointer-events-none'
              }`}
            >
              <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
                {/* Text Side */}
                <div className="w-full md:w-1/2 relative">
                  {/* Decorative number */}
                  <span
                    className="absolute -top-8 -left-4 md:-left-8 text-product-number leading-none select-none pointer-events-none z-0"
                    style={{ color: 'rgba(249,99,2,0.15)' }}
                  >
                    {product.number}
                  </span>
                  <div className="relative z-[1]">
                    <p className="prod-anim text-lg font-bold tracking-[0.05em] uppercase text-neutral-900">
                      {product.titleEn}
                    </p>
                    <h3 className="prod-anim text-[22px] font-bold text-neutral-900 mt-2">
                      {product.titleJa}
                    </h3>
                    <p className="prod-anim mt-4 text-sm text-neutral-900 leading-[1.75] max-w-[480px]">
                      {product.description}
                    </p>
                    <div className="prod-anim mt-6">
                      <GhostButton>詳細を見る</GhostButton>
                    </div>
                  </div>
                </div>

                {/* Image Side */}
                <div className="w-full md:w-1/2">
                  <div className="rounded-lg overflow-hidden aspect-[4/3]">
                    <img
                      src={product.image}
                      alt={product.titleJa}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dot Pagination */}
        <div className="flex justify-center gap-3 mt-12">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                activeSlide === index ? 'bg-orange scale-110' : 'bg-neutral-300 hover:bg-neutral-400'
              }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
