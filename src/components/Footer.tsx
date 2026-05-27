/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Cpu, Mail, Phone, ChevronUp, ShieldCheck } from 'lucide-react';
import { COMPANY_NAME, COMPANY_ENGLISH, LOCATION_SHORT, LOCATION_FULL } from '../data';
import kbdLogo from '@/assets/kbd-logo.jpg';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-slate-850 pb-12 mb-10">
          
          {/* Logo & Company Profile - Span 5 */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <img src={kbdLogo} alt="凯博迪科技" className="h-10 w-auto object-contain brightness-0 invert" />
              <div>
                <h3 className="font-display font-bold text-base tracking-tight text-white leading-none">
                  深圳凯博迪科技
                </h3>
                <p className="text-[9px] text-slate-400 font-mono tracking-widest uppercase mt-1 leading-none">
                  Shenzhen Kaibodi Technology
                </p>
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm font-sans pt-1">
              坐落于深圳市福田区华强北电子核心圈，深耕精密电子元器件、通用大片IC及通讯零组件的合规配套。崇尚稳健经营，是中小工厂、研发企业常驻身边的可信赖供应支柱。
            </p>

            <div className="inline-flex items-center gap-2 bg-slate-950 p-2.5 rounded-none border border-slate-800">
              <ShieldCheck className="h-4.5 w-4.5 text-blue-500 shrink-0" />
              <p className="text-[10px] text-slate-300 font-sans leading-none">
                一般纳税人资质 ∙ 坚决开具13%增值税发票
              </p>
            </div>
          </div>

          {/* Quick Sections Links - Span 3 */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              网站导航 / Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button 
                  onClick={() => onNavigate('hero')}
                  className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                >
                  网站首页 (Home)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                >
                  关于我们 (About Us)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('business')}
                  className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                >
                  主营范围 (Business Pillars)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('advantages')}
                  className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                >
                  核心优势 (Advantages)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('milestones')}
                  className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                >
                  发展历程 (Milestones)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors duration-150 cursor-pointer text-left"
                >
                  物料快速询价 (BOM Quoting)
                </button>
              </li>
            </ul>
          </div>

          {/* Sourcing Safety Warnings Disclaimer - Span 4 */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              供应链安全保障 / Quality Shield
            </h4>
            <div className="text-xs text-slate-400 bg-slate-950 p-4 rounded-none border border-slate-800 space-y-2 leading-relaxed">
              <p className="font-sans">
                除原厂采购直达外，所有调配器件入库均遵循严格的代理商审查规范，杜绝一切散新、翻新或未检套料上机，保障客户量产阶段的直通合格率。
              </p>
              <div className="text-[10px] text-blue-400 font-mono mt-2 border-t border-slate-900 pt-1.5 flex justify-between">
                <span>100% QUALITY TRACEABLE</span>
                <span>ISO STANDARD</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 text-xs text-slate-500 font-sans">
          
          <div className="space-y-1 text-center md:text-left">
            <p>
              © {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.
            </p>
            <p className="text-[9px] text-slate-600 font-mono tracking-wide">
              {COMPANY_ENGLISH}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 font-sans text-center md:text-right text-[10.5px]">
            <span>一般纳税人实体: 91440300MA5DJ3N99B</span>
            <span className="hidden sm:inline text-slate-800">|</span>
            <span>自备货物流报送 粤ICP备2025081977号-1</span>
          </div>

          {/* Mini Scroll Top button */}
          <button
            onClick={handleScrollToTop}
            aria-label="Scroll to top"
            className="p-2.5 rounded-none bg-slate-800 hover:bg-blue-600 text-white transition-colors group cursor-pointer"
          >
            <ChevronUp className="h-4 w-4 text-white group-hover:-translate-y-0.5 duration-150" />
          </button>
        </div>

      </div>
    </footer>
  );
}
