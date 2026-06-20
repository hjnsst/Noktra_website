import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-footer-bg text-white" id="contact">
      <div className="container-main pt-20 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Company */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">会社案内</h4>
            <ul className="space-y-0">
              {['会社概要', '社長メッセージ', '会社沿革', '企業責任', '組織図', '個人情報保護方針', '情報セキュリティ基本方針', '労働者派遣事業マージン率', 'MySkiBar特定商取引法の表示'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[13px] leading-[2.2] text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Recruitment */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">採用情報</h4>
            <ul className="space-y-0">
              {['採用トピックス', '新卒採用', '中途採用', '社内イベント'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[13px] leading-[2.2] text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">ソリューション</h4>
            <ul className="space-y-0">
              {['DXコンサル業務', '製品・ローコード', 'システムソリューション', '成長支援/DX経営コンサル'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[13px] leading-[2.2] text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">プロダクト</h4>
            <ul className="space-y-0">
              {['スキー場ITプラットフォーム(SaaS)', '勤怠管理ARMS', '営業支援分析システム', '営業支援自動送信システム', 'アプリケーション製品'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[13px] leading-[2.2] text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners, SDGs, Contact */}
          <div>
            <ul className="space-y-0 mb-6">
              {['パートナー募集', 'SDGs', 'お問い合わせ', 'アクセス'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-[13px] leading-[2.2] text-white/70 hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            {/* Certification badges */}
            <div className="flex gap-3 flex-wrap">
              <div className="bg-white rounded p-1.5 w-[60px] h-[50px] flex items-center justify-center">
                <svg viewBox="0 0 60 40" className="w-full h-full">
                  <rect x="2" y="2" width="56" height="36" rx="3" fill="none" stroke="#F96302" strokeWidth="1.5"/>
                  <text x="30" y="18" textAnchor="middle" fontSize="7" fill="#666" fontWeight="bold">CERTIFIED</text>
                  <text x="30" y="30" textAnchor="middle" fontSize="9" fill="#F96302" fontWeight="bold">ISO 27001</text>
                </svg>
              </div>
              <div className="bg-white rounded p-1.5 w-[60px] h-[50px] flex items-center justify-center">
                <svg viewBox="0 0 60 40" className="w-full h-full">
                  <rect x="2" y="2" width="56" height="36" rx="3" fill="none" stroke="#003DA5" strokeWidth="1.5"/>
                  <text x="30" y="16" textAnchor="middle" fontSize="8" fill="#003DA5" fontWeight="bold">ANAB</text>
                  <text x="30" y="27" textAnchor="middle" fontSize="6" fill="#666">ACCREDITED</text>
                </svg>
              </div>
              <div className="bg-white rounded p-1.5 w-[50px] h-[50px] flex items-center justify-center">
                <svg viewBox="0 0 50 50" className="w-full h-full">
                  <circle cx="25" cy="25" r="20" fill="none" stroke="#003DA5" strokeWidth="2"/>
                  <text x="25" y="22" textAnchor="middle" fontSize="7" fill="#003DA5" fontWeight="bold">P</text>
                  <text x="25" y="32" textAnchor="middle" fontSize="5" fill="#003DA5">MARK</text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/15 mt-16 pt-6 text-center">
          <p className="text-xs text-white/50">
            Copyright &copy; 株式会社 シンメトリクス システム設計開発・ソリューション・SES All Rights Reserved.
          </p>
          <p className="text-xs text-white/50 mt-1">
            【掲載の記事・写真・イラストなどの無断複写・転載を禁じます】
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
