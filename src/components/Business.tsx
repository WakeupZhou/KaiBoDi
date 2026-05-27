/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Cpu, Wrench, Globe, Check, Eye, HelpCircle, AlertCircle, Sparkles } from 'lucide-react';
import { BUSINESS_PILLARS, SAMPLE_COMPONENTS } from '../data';

export default function Business() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSample, setSelectedSample] = useState<typeof SAMPLE_COMPONENTS[0] | null>(null);
  const [inquirySentFlag, setInquirySentFlag] = useState<boolean>(false);

  // Derive helper icon
  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className="h-5 w-5 text-blue-600" />;
      case 'Wrench':
        return <Wrench className="h-5 w-5 text-blue-600" />;
      case 'Globe':
        return <Globe className="h-5 w-5 text-blue-600" />;
      default:
        return <Cpu className="h-5 w-5 text-blue-600" />;
    }
  };

  const categories = ['all', '集成电路 (IC)', '常规元器件', '接口与通讯', '汽车/工控微器件', '电源及模拟IC', '机电及周边元件'];

  const filteredSamples = selectedCategory === 'all' 
    ? SAMPLE_COMPONENTS 
    : SAMPLE_COMPONENTS.filter(s => s.category === selectedCategory);

  const handleInquiryQuickSim = (item: string) => {
    setInquirySentFlag(true);
    // Auto reset state
    setTimeout(() => {
      setInquirySentFlag(false);
    }, 2500);
  };

  return (
    <section
      id="business"
      className="py-16 md:py-24 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-2 mb-12 max-w-3xl mx-auto">
          <div className="flex items-center gap-2 mb-2 justify-center">
            <span className="w-1.5 h-1.5 bg-blue-600"></span>
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-blue-600 uppercase">
              BUSINESS STRUCTURE / 主营业务
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
            稳健经营 ∙ 贴合国家核准工商执照的业务结构
          </h2>
          <p className="text-xs md:text-sm text-slate-500 font-sans max-w-2xl mx-auto leading-relaxed">
            公司主营精密电子元器件、通讯设备及配套进出口。不盲目跨界，合规做事，诚信交往。
          </p>
        </div>

        {/* 3 Main Pillars Display Grid - STRICT GEOMETRIC SPLIT FROM THEME */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-slate-200 border border-slate-200 mb-16 shadow-xs">
          {BUSINESS_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white p-6 md:p-8 hover:bg-slate-50/80 transition-colors duration-150 flex flex-col justify-between group"
            >
              <div className="space-y-5">
                {/* Icon block */}
                <div className="bg-slate-50 border border-slate-200 p-2.5 inline-block rounded-xs">
                  {renderIcon(pillar.iconName)}
                </div>

                {/* Card Title & Desc */}
                <div className="space-y-2">
                  <h3 className="font-display text-base font-bold text-slate-900 group-hover:text-blue-650 transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-600 text-xs leading-relaxed font-sans">
                    {pillar.desc}
                  </p>
                </div>

                {/* Bulleted checklist */}
                <ul className="space-y-2 pt-3 border-t border-slate-100">
                  {pillar.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed font-sans">
                      <Check className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Minimal sub indicator */}
              <div className="pt-4 mt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[9px] text-slate-400 font-mono tracking-widest uppercase">
                  SECTION {pillar.id.toUpperCase()}
                </span>
                <span className="text-[10px] text-blue-600 font-bold tracking-wider">
                  标准合规服务
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Components showcase & substitution matching helper */}
        <div className="bg-white border border-slate-200 rounded-xs overflow-hidden shadow-xs">
          
          {/* Header Banner */}
          <div className="bg-slate-900 px-6 py-6 md:px-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-blue-650 text-white text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded-none leading-none">
                  FAE LIST
                </span>
                <h3 className="text-sm font-bold text-white">常备电子元器件配套与替换名录 (示例)</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1 font-sans">
                依托深圳华强北茂盛资源库，畅销片源极速响应。专人提供替代降本方案。
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs bg-slate-800 border border-slate-700 p-2 text-emerald-400 font-mono">
              <Sparkles className="h-3.5 w-3.5" />
              <span>支持免费引脚对引脚 (Pin-to-Pin) 替代选型</span>
            </div>
          </div>

          <div className="p-6 md:p-8 bg-white">
            {/* Category selection */}
            <div className="flex flex-wrap gap-1 mb-6 border-b border-slate-150 pb-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedSample(null);
                  }}
                  className={`px-3 py-1.5 rounded-xs text-[11px] font-bold cursor-pointer transition-all duration-150 uppercase tracking-wider ${
                    selectedCategory === cat
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {cat === 'all' ? '全部物料' : cat}
                </button>
              ))}
            </div>

            {/* Layout with grid: left list, right detail info */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Item list - 7 columns */}
              <div className="lg:col-span-7 space-y-2">
                <div className="overflow-x-auto min-w-full">
                  <table className="min-w-full divide-y divide-slate-200 border border-slate-200">
                    <thead>
                      <tr className="bg-slate-50 text-left">
                        <th className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">规格分类</th>
                        <th className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">典型料号 / 系列</th>
                        <th className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">封装类型</th>
                        <th className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans">库存储备</th>
                        <th className="px-3 py-2 text-right text-[10px] font-bold text-slate-500 uppercase tracking-wider font-sans">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {filteredSamples.map((item, idx) => (
                        <tr 
                          key={idx}
                          onClick={() => setSelectedSample(item)}
                          className={`hover:bg-slate-50 cursor-pointer transition-colors ${
                            selectedSample?.name === item.name ? 'bg-blue-50/80 border-l-2 border-blue-600' : ''
                          }`}
                        >
                          <td className="px-3 py-3 text-xs font-semibold text-slate-900 whitespace-nowrap">{item.category}</td>
                          <td className="px-3 py-3 text-xs font-mono text-blue-800 font-bold whitespace-nowrap">{item.name}</td>
                          <td className="px-3 py-3 text-[11px] text-slate-500 whitespace-nowrap">{item.packageType}</td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <span className="inline-block bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-none border border-emerald-200 font-mono">
                              {item.stockStatus}
                            </span>
                          </td>
                          <td className="px-3 py-3 text-right">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedSample(item);
                              }}
                              className="text-[10px] font-semibold text-slate-700 hover:text-blue-600 border border-slate-250 rounded-xs px-2 py-1 bg-white inline-flex items-center gap-1"
                            >
                              <Eye className="h-3 w-3" />
                              <span>详情</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Right panel selected info - 5 columns */}
              <div className="lg:col-span-5 bg-slate-50 p-5 border border-slate-200 rounded-xs relative">
                {selectedSample ? (
                  <div className="space-y-4">
                    <div className="border-b border-slate-200 pb-3">
                      <span className="text-[9px] font-mono text-slate-400 uppercase">SPEC DETAIL VIEW</span>
                      <h4 className="text-sm font-extrabold text-slate-900 font-display mt-0.5 tracking-tight flex items-center justify-between">
                        <span>{selectedSample.name}</span>
                        <span className="text-[10px] text-blue-705 font-bold bg-white border border-slate-200 px-2 py-0.5">
                          {selectedSample.category}
                        </span>
                      </h4>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                        <span className="text-slate-500">封装形式</span>
                        <span className="font-mono font-bold text-slate-800">{selectedSample.packageType}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                        <span className="text-slate-500">典型适配场景</span>
                        <span className="text-slate-700 text-right max-w-[200px]">{selectedSample.useCase}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-dashed border-slate-200">
                        <span className="text-slate-500">供货稳定性</span>
                        <span className="text-emerald-700 font-bold">{selectedSample.stockStatus}（深圳华强仓）</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-slate-500">最小起订 (MOQ)</span>
                        <span className="text-slate-800 font-bold">无起订设限 (按需配样)</span>
                      </div>
                    </div>

                    <div className="bg-white border border-slate-200 p-3 rounded-xs text-[11px] flex gap-2 text-slate-600">
                      <AlertCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-slate-900 block mb-0.5">FAE 国产化代采方案:</span>
                        若遇到原装采购价格偏高或生产交期过长，我们能够免费为您引荐相同电气特性的优质国产 Pin-to-Pin 替代型号。
                      </div>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={() => handleInquiryQuickSim(selectedSample.name)}
                        disabled={inquirySentFlag}
                        className={`w-full py-2.5 rounded-none text-xs font-bold text-center duration-150 tracking-wider ${
                          inquirySentFlag
                            ? 'bg-emerald-600 text-white'
                            : 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
                        }`}
                      >
                        {inquirySentFlag ? '✓ 已添加此型号至快速配单区' : '向凯博迪客服提配本片采购需求'}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400 space-y-3 min-h-[290px]">
                    <HelpCircle className="h-9 w-9 text-slate-300" />
                    <div>
                      <p className="text-xs font-semibold text-slate-700 font-sans">选择左侧列表料号</p>
                      <p className="text-[11px] text-slate-500 mt-1 max-w-[200px] leading-relaxed">
                        点击物料行对应料号详情，即可在此处精确获取参数、替代方案和起订规则。
                      </p>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
