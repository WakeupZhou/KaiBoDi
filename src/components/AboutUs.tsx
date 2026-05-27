/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MapPin, ShieldCheck, Building, Landmark } from 'lucide-react';
import { COMPANY_NAME, COMPANY_ENGLISH, ABOUT_TEXT_PARAS, LOCATION_SHORT } from '../data';

const ABOUT_IMAGE_PATH = "/src/assets/images/futian_cbd_1779874834602.png";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-white border-b border-slate-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center md:text-left space-y-2 mb-12">
          <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
            <span className="w-1.5 h-1.5 bg-blue-600"></span>
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-blue-600 uppercase">
              ABOUT US / 关于我们
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            深耕深圳华强北 ∙ 成熟稳健的电子配套商
          </h2>
          <p className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">
            {COMPANY_ENGLISH}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image/Card (5 columns) */}
          <div className="lg:col-span-5 relative">
            <div className="relative p-1 bg-white border border-slate-200 rounded-xs aspect-video lg:aspect-square bg-slate-950 shadow-xs">
              <img
                src={ABOUT_IMAGE_PATH}
                alt="Shenzhen Futian District Skyline"
                referrerPolicy="no-referrer"
                className="object-cover w-full h-full opacity-90 hover:opacity-100 transition-opacity duration-300"
              />
              {/* Blur focus card */}
              <div className="absolute top-4 left-4 bg-slate-900/95 rounded-xs p-3 text-white max-w-xs border border-slate-800 hidden sm:block">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-3.5 w-3.5 text-blue-500" />
                  <span className="text-[9px] font-bold uppercase tracking-widest font-mono">Location</span>
                </div>
                <p className="text-[11px] font-medium text-slate-300 leading-relaxed">
                  毗邻深圳华强北茂业天地与深纺大厦，畅享华东/华南及全球优质电子分销集群网络。
                </p>
              </div>
            </div>
            
            {/* Absolute offset badge representing compliance */}
            <div className="absolute -bottom-6 -right-3 bg-slate-50 border border-slate-200 p-4 rounded-xs shadow-xs flex items-center gap-3.5 max-w-xs">
              <div className="bg-emerald-600 text-white p-2.5 rounded-none">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-950">存续稳健 ∙ 资金无风险</h4>
                <p className="text-[10px] text-slate-500 mt-1">一般纳税人实体，坚持合规记账纳税，客户资金往来安全有保障。</p>
              </div>
            </div>
          </div>

          {/* Right Column: Copywriting & Pillars (7 columns) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Dynamic Intro para */}
            <div className="space-y-4">
              {ABOUT_TEXT_PARAS.map((para, idx) => (
                <p 
                  key={idx}
                  className="text-slate-600 text-xs md:text-sm leading-relaxed font-sans first-of-type:text-slate-900 first-of-type:text-base first-of-type:font-semibold"
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Structured localized assets review */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-slate-200 border border-slate-200">
              
              <div className="p-4 bg-slate-50 hover:bg-white transition-all duration-150 flex gap-3">
                <div className="text-blue-600 shrink-0 mt-0.5">
                  <Landmark className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 leading-snug">实体注册 ∙ 一般纳税人</h3>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    可开具 13% 增值税专用发票，保障企业正规采购查验与抵扣流程。
                  </p>
                </div>
              </div>

              <div className="p-4 bg-slate-50 hover:bg-white transition-all duration-150 flex gap-3">
                <div className="text-blue-600 shrink-0 mt-0.5">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-slate-900 leading-snug">华强北配套网络</h3>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    极速调拔，急单保障，常规电子物料可实现当天下单，当天顺丰极速发出。
                  </p>
                </div>
              </div>

            </div>

            {/* A quiet, elegant commitment on true business code */}
            <div className="p-4 bg-slate-50 border-l-2 border-blue-600 text-left">
              <span className="text-[9px] font-mono text-blue-600 font-bold uppercase tracking-widest block mb-1">Our Commitment / 我们的承诺</span>
              <p className="text-xs text-slate-700 leading-relaxed font-sans">
                “我们坚信实体贸易的生命力在于靠谱、合规与长期陪伴。深圳凯博迪科技不包装浮夸神话，对客户承诺品质保真、交期明确，以务实的工匠态度当好广大制造工厂与研发团队的配套供应链压舱石。”
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
