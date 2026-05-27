/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowUpRight, CheckCircle2, Award, ShieldAlert } from 'lucide-react';
import { HERO_SLOGAN_MAIN, HERO_SLOGAN_SUB } from '../data';

// Imported from generated assets
const HERO_IMAGE_PATH = "/src/assets/images/hero_electronics_1779874814766.png";

interface HeroProps {
  onNavigateToContact: () => void;
  onNavigateToBusiness: () => void;
}

export default function Hero({ onNavigateToContact, onNavigateToBusiness }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text Column - Span 7 */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Tagline Badge */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-blue-600"></span>
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-blue-600 uppercase">
                FOCUS • STABLE • PROFESSIONAL
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[46px] font-extrabold text-slate-900 tracking-tight leading-[1.15]">
                专注电子配套 <br />
                <span className="text-blue-600">
                  稳定供应链服务
                </span>
              </h1>
              
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl font-sans font-medium">
                {HERO_SLOGAN_SUB}
              </p>
            </div>

            {/* Minimal trust statements */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-200/60">
              <div className="flex items-center gap-2 text-slate-700 text-[13px] font-medium">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                <span>2015年成立 · 一般纳税人 · 正规发票</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 text-[13px] font-medium">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                <span>华强北完善集群优势 · 极速调拨</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 text-[13px] font-medium">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                <span>进出口报关完备 · 流程严谨合规</span>
              </div>
              <div className="flex items-center gap-2 text-slate-700 text-[13px] font-medium">
                <CheckCircle2 className="h-4 w-4 text-blue-600 shrink-0" />
                <span>无虚高吹嘘 · 专注高性价比配套</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-3">
              <button
                onClick={onNavigateToContact}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-semibold px-5 py-3 rounded-xs transition-all duration-150 cursor-pointer shadow-sm select-none active:scale-98 text-center"
              >
                <span>提交物料清单 (BOM) 快速报价</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              
              <button
                onClick={onNavigateToBusiness}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-sans text-xs font-semibold px-5 py-3 rounded-xs transition-all duration-150 cursor-pointer select-none active:scale-98 text-center"
              >
                <span>查看主营产品范围</span>
              </button>
            </div>

          </div>

          {/* Image & Display Frame Column - Span 5 */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex flex-col items-center justify-center">
            
            {/* Highly detailed modern frame */}
            <div className="relative bg-white p-1.5 rounded-xs border border-slate-200 shadow-xs max-w-full group">
              {/* Inner container with strict sharp borders */}
              <div className="relative overflow-hidden rounded-none aspect-[4/3] w-[340px] max-w-full bg-slate-950">
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Precision Electronics Components"
                  referrerPolicy="no-referrer"
                  className="object-cover w-full h-full opacity-90 transition-transform duration-700 ease-out placeholder-blur"
                />
                
                {/* Embedded live label overlay for pristine authenticity */}
                <div className="absolute bottom-2 left-2 right-2 bg-slate-900/95 backdrop-blur-md rounded-xs p-2.5 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse"></span>
                    <div>
                      <p className="text-[9px] text-gray-400 font-mono leading-none uppercase">Quality Guarantee</p>
                      <p className="text-xs text-white font-bold mt-0.5">严审代理链条 · 货源保真</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Geometric balance circles nested badge strictly taken from design theme instructions */}
            <div className="absolute -bottom-6 -left-6 bg-white border border-slate-200 p-3 shadow-sm hidden md:flex items-center gap-3 rounded-xs">
              <div className="relative w-12 h-12 shrink-0">
                <div className="absolute inset-0 border border-blue-200 rounded-full animate-pulse"></div>
                <div className="absolute inset-2 border border-slate-100 rounded-full"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-0.5 w-4 h-4">
                    <div className="bg-blue-600"></div>
                    <div className="bg-slate-400"></div>
                    <div className="bg-slate-200"></div>
                    <div className="bg-slate-900"></div>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-[9px] text-gray-400 font-bold tracking-widest leading-none uppercase font-mono">RISK CONTROL</p>
                <p className="text-xs text-slate-900 font-bold mt-1">10年零工商诉讼经营</p>
              </div>
            </div>

          </div>

        </div>

        {/* Fact Sheet Ribbon */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-px bg-slate-200 border border-slate-200 mt-16 md:mt-24">
          <div className="bg-white p-6 text-center md:text-left">
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">2015</p>
            <p className="text-xs font-semibold text-slate-500 mt-1">企业注册成立时间</p>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">Est. Operational Year</p>
          </div>
          <div className="bg-white p-6 text-center md:text-left">
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">10年+</p>
            <p className="text-xs font-semibold text-slate-500 mt-1">华强北深耕经验</p>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">Specialized Channel</p>
          </div>
          <div className="bg-white p-6 text-center md:text-left">
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-blue-600 tracking-tight">100%</p>
            <p className="text-xs font-semibold text-slate-500 mt-1">原厂溯源保障</p>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">Inspected Chain Only</p>
          </div>
          <div className="bg-white p-6 text-center md:text-left">
            <p className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">稳定</p>
            <p className="text-xs font-semibold text-slate-500 mt-1">一般纳税人实体</p>
            <p className="text-[10px] text-slate-400 font-mono mt-0.5">Reliable Corp Partner</p>
          </div>
        </div>

      </div>
    </section>
  );
}
