/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldAlert, Award, Layers, Clock, CheckCircle2, Factory } from 'lucide-react';
import { CORE_ADVANTAGES } from '../data';

const WAREHOUSE_IMAGE_PATH = "/src/assets/images/clean_warehouse_1779874854191.png";

export default function Advantages() {
  return (
    <section
      id="advantages"
      className="py-16 md:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-2 mb-12 max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-2 justify-center">
            <span className="w-1.5 h-1.5 bg-blue-600"></span>
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-blue-600 uppercase">
              CORE STRENGTHS / 我们的优势
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            四大基石 ∙ 为什么合作厂家信任凯博迪科技
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-lg mx-auto leading-relaxed">
            我们秉弃不切边际的大厂话术，用脚踏实地、公开透明的可查验实证立信。
          </p>
        </div>

        {/* Bento Board Layout / Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Large Column (Advantage 1 & 2 + Beautiful Warehouse Shot) - Span 7 */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Sourcing card containing image */}
            <div className="bg-slate-900 text-white rounded-xs overflow-hidden border border-slate-800 shadow-xs flex flex-col md:flex-row justify-between group">
              
              <div className="p-6 md:p-8 flex flex-col justify-between space-y-6 md:w-3/5">
                <div className="space-y-3">
                  <div className="inline-block bg-blue-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-none uppercase tracking-wider">
                    {CORE_ADVANTAGES[1].badge}
                  </div>
                  <h3 className="font-display text-base font-bold">
                    {CORE_ADVANTAGES[1].title}
                  </h3>
                  <p className="text-slate-300 text-xs leading-relaxed font-sans">
                    {CORE_ADVANTAGES[1].desc}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-4">
                  <p className="text-xs text-blue-400 font-bold font-sans flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-blue-400 shrink-0" />
                    <span>{CORE_ADVANTAGES[1].highlight}</span>
                  </p>
                </div>
              </div>

              {/* Warehouse photo in panel */}
              <div className="md:w-2/5 aspect-video md:aspect-auto relative min-h-[220px] bg-slate-950 overflow-hidden">
                <img
                  src={WAREHOUSE_IMAGE_PATH}
                  alt="Kaibodi Secure Modular Storage Warehouse"
                  referrerPolicy="no-referrer"
                  className="object-cover w-full h-full opacity-80"
                />
                
                {/* Visual watermark */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-white">
                  <Factory className="h-3.5 w-3.5 text-blue-400" />
                  <span className="text-[9px] font-mono tracking-widest leading-none">SECURE STORAGE</span>
                </div>
              </div>

            </div>

            {/* Experience Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-xs p-6 md:p-8 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-slate-200 text-slate-700 text-[9px] font-bold px-2 py-0.5 rounded-none uppercase tracking-wider">
                    {CORE_ADVANTAGES[0].badge}
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono tracking-wider">ESTABLISHED IN 2015</span>
                </div>
                <h3 className="font-display text-base font-bold text-slate-950">
                  {CORE_ADVANTAGES[0].title}
                </h3>
                <p className="text-slate-650 text-xs leading-relaxed font-sans">
                  {CORE_ADVANTAGES[0].desc}
                </p>
              </div>

              <div className="border-l-2 border-blue-600 pl-3 py-1 bg-white">
                <p className="text-slate-800 text-xs italic font-sans font-medium">
                  "{CORE_ADVANTAGES[0].highlight}"
                </p>
              </div>
            </div>

          </div>

          {/* Right Column (Advantage 3 & 4: Compliance & Flexibility) - Span 5 */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Compliance details */}
            <div className="bg-slate-50 border border-slate-200 rounded-xs p-6 md:p-8 flex flex-col justify-between space-y-4 h-full">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-blue-50 text-blue-600 border border-blue-100 text-[9px] font-bold px-2 py-0.5 rounded-none uppercase tracking-wider">
                    {CORE_ADVANTAGES[2].badge}
                  </span>
                  <ShieldAlert className="h-4 w-4 text-emerald-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-base font-bold text-slate-950">
                    {CORE_ADVANTAGES[2].title}
                  </h3>
                  <p className="text-slate-650 text-xs leading-relaxed font-sans">
                    {CORE_ADVANTAGES[2].desc}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-150">
                <p className="text-xs text-emerald-800 font-bold font-sans flex items-center gap-1.5 bg-emerald-50 border border-emerald-100 p-2 rounded-none">
                  <span>✓</span>
                  <span>{CORE_ADVANTAGES[2].highlight}</span>
                </p>
              </div>
            </div>

            {/* Flexibility details */}
            <div className="bg-slate-50 border border-slate-200 rounded-xs p-6 md:p-8 flex flex-col justify-between space-y-4 h-full">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-block bg-slate-200 text-slate-700 text-[9px] font-bold px-2 py-0.5 rounded-none uppercase tracking-wider">
                    {CORE_ADVANTAGES[3].badge}
                  </span>
                  <Clock className="h-4 w-4 text-blue-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-base font-bold text-slate-950">
                    {CORE_ADVANTAGES[3].title}
                  </h3>
                  <p className="text-slate-650 text-xs leading-relaxed font-sans">
                    {CORE_ADVANTAGES[3].desc}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-150">
                <p className="text-xs text-slate-800 font-bold font-sans flex items-center gap-1.5 bg-white p-2 border border-slate-200 rounded-none">
                  <Layers className="h-3.5 w-3.5 text-blue-650" />
                  <span>{CORE_ADVANTAGES[3].highlight}</span>
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
