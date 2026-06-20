import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import GhostButton from '@/components/GhostButton';

gsap.registerPlugin(ScrollTrigger);

interface NewsItem {
  date: string;
  category: string;
  title: string;
}

const newsData: NewsItem[] = [
  { date: '2026/05/25', category: '新着情報', title: '健康増進と親睦を深める！「ウォーキング＆BBQイベント」を開催しました！' },
  { date: '2026/04/06', category: '新着情報', title: '2026年度 第20期 キックオフ大会を開催しました！' },
  { date: '2025/12/15', category: '新着情報', title: '2025年度 研修旅行レポート：四国横断2泊3日の旅' },
  { date: '2025/10/31', category: '新着情報', title: '2025年度上期マネージャー会議を開催しました' },
  { date: '2025/07/15', category: 'ビジネス', title: 'TikTok広告運用代行を開始しました！' },
];

const categories = ['新着情報', 'お知らせ', 'ビジネス', '教育/HR', 'イベント', 'SDGs', 'レポート'];

const NewsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('新着情報');
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filteredNews = activeCategory === '新着情報'
    ? newsData
    : newsData.filter(item => item.category === activeCategory);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tabsRef.current?.children || [],
        { opacity: 0, y: 15 },
        {
          opacity: 1, y: 0, stagger: 0.05, duration: 0.5,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!listRef.current) return;
    gsap.fromTo(
      listRef.current.children,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, stagger: 0.08, duration: 0.6 }
    );
  }, [activeCategory]);

  return (
    <section ref={sectionRef} className="w-full py-16 pb-24" style={{ background: '#F5F4F2' }}>
      <div className="container-main">
        {/* Category Tabs */}
        <div ref={tabsRef} className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-pill px-5 py-2 text-[13px] transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-orange text-white border border-orange'
                  : 'border border-neutral-300 text-neutral-500 hover:border-neutral-900 hover:text-neutral-900 bg-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* News List */}
        <div
          ref={listRef}
          className="flex gap-0 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-4"
        >
          {filteredNews.map((item, index) => (
            <a
              key={index}
              href="#"
              className="min-w-[320px] max-w-[320px] snap-start px-6 py-5 border-b border-neutral-300 hover:bg-neutral-200/50 transition-colors group shrink-0"
            >
              <div className="flex items-center gap-3">
                <span className="text-[13px] text-neutral-500">{item.date}</span>
                <span className="inline-block border border-orange text-orange text-[11px] px-2.5 py-0.5 rounded-pill">
                  {item.category}
                </span>
              </div>
              <p className="mt-3 text-[15px] text-neutral-900 leading-[1.5] line-clamp-2 group-hover:text-teal transition-colors">
                {item.title}
              </p>
            </a>
          ))}
        </div>

        {/* View More */}
        <div className="text-center mt-10">
          <GhostButton>View More</GhostButton>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;
