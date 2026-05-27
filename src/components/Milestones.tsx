/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Compass, Target } from 'lucide-react';
import { MILESTONES, PHILOSOPHY } from '../data';

export default function Milestones() {
  return (
    <section
      id="milestones"
      className="py-16 md:py-24 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Timeline Panel Index: Span 7 */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 bg-blue-600"></span>
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-blue-600 uppercase">
                  MILESTONES / 发展历程
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                极简真实的成长步骤 ∙ 不包装虚夸神话
              </h2>
              <p className="text-xs text-slate-500 font-sans max-w-lg leading-relaxed font-semibold">
                自 2015 年于华强北生根，我们没有传奇逆袭击败巨头的幻想，只有一步一个脚印的踏实积累。
              </p>
            </div>

            {/* Alternating modern vertical timeline list */}
            <div className="relative border-l border-slate-200 ml-4 pl-6 md:pl-8 space-y-6 pt-4">
              {MILESTONES.map((stone, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Rotate-45 Node Point indicator */}
                  <span className="absolute -left-[31px] md:-left-[39px] top-2 flex h-2.5 w-2.5 rotate-45 bg-slate-950 border border-white group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-150">
                  </span>

                  {/* Bubble content */}
                  <div className="bg-white rounded-xs p-5 border border-slate-200 transition-all duration-150 group-hover:border-slate-400">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 border-b border-slate-100 pb-2 mb-3">
                      <span className="font-display text-base font-extrabold text-blue-600 font-mono tracking-wide">
                        {stone.year}
                      </span>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        {stone.title}
                      </h4>
                    </div>
                    <p className="text-slate-600 text-xs leading-relaxed font-sans">
                      {stone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Belief & Vision Panel: Span 5 */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            
            {/* Philosophy wrapper */}
            <div className="bg-slate-900 text-white rounded-xs p-6 md:p-8 border border-slate-800 shadow-xs space-y-6">
              
              <div className="flex items-center gap-2 mb-2">
                <Compass className="h-4 w-4 text-blue-500" />
                <span className="text-[9px] font-mono tracking-widest font-bold text-blue-500 uppercase leading-none font-sans">
                  Core Philosophy / 核心理念
                </span>
              </div>

              {/* Management Principle */}
              <div className="space-y-2.5">
                <h3 className="text-[10px] text-slate-400 font-sans font-semibold tracking-wider uppercase">企业经营宗旨</h3>
                <p className="text-base sm:text-lg font-bold font-display text-white tracking-tight leading-snug">
                  {PHILOSOPHY.concept}
                </p>
                <div className="h-0.5 w-10 bg-blue-600 pt-0.5"></div>
              </div>

              {/* Company Vision */}
              <div className="space-y-2.5 pt-4 border-t border-slate-800">
                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-sans font-bold uppercase tracking-wider">
                  <Target className="h-3.5 w-3.5 text-blue-500" />
                  <span>企业愿景使命</span>
                </div>
                <p className="text-xs text-slate-300 font-medium font-sans leading-relaxed">
                  做电子制造、通讯配套、智能数码细分领域中最靠谱、专业、值得始终信赖的电子元器件供应链合作伙伴。
                </p>
              </div>

            </div>

            {/* Quick action pointer card to support partner trust */}
            <div className="border border-slate-200 bg-white rounded-xs p-6 text-left flex items-start gap-4 shadow-xs">
              <div className="bg-slate-50 border border-slate-200 p-2.5 shrink-0 rounded-xs">
                <Compass className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-950">十载不渝 ∙ 拒绝空话套话</h4>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  我们相信电子产业的稳健体表不需要虚伪头衔。做大做全不及做专做精，踏实为客户完成每一次高性价比的物料供货与检验。
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
