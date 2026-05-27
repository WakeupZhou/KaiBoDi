/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Info, Calculator, FileText, UploadCloud } from 'lucide-react';
import { COMPANY_NAME, LOCATION_FULL } from '../data';

interface ContactForm {
  clientName: string;
  companyName: string;
  phone: string;
  bomList: string;
  itemType: string;
  volume: string;
  urgency: 'regular' | 'express';
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactForm>({
    clientName: '',
    companyName: '',
    phone: '',
    bomList: '',
    itemType: 'ic',
    volume: '1000',
    urgency: 'regular',
  });

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ContactForm, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const calculateEstimate = () => {
    const volNum = parseInt(formData.volume) || 1000;
    const rateDiscount = volNum > 10000 ? '温和特价级 · 享绿色通道' : '常规标准低利润原价';
    
    return {
      eta: formData.urgency === 'express' ? '30分钟内急速报价' : '1.5小时内精准物料套价描述',
      channel: rateDiscount,
    };
  };

  const estimate = calculateEstimate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name as keyof ContactForm]) {
      setFormErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setFormData(prev => ({
        ...prev,
        bomList: `${prev.bomList}\n[已载入清单文件: ${file.name} - ${(file.size / 1024).toFixed(1)} KB]\n优先为此清单核价...`
      }));
    }
  };

  const validateForm = () => {
    const errors: Partial<Record<keyof ContactForm, string>> = {};
    if (!formData.clientName.trim()) errors.clientName = '请填写您的姓名';
    if (!formData.phone.trim()) {
      errors.phone = '请填写联系电话';
    } else if (!/^1[3-9]\d{9}$/.test(formData.phone.trim()) && formData.phone.length < 7) {
      errors.phone = '请输入有效的电话号码';
    }
    if (!formData.bomList.trim()) errors.bomList = '请填写物料型号或BOM清单描述';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({
      clientName: '',
      companyName: '',
      phone: '',
      bomList: '',
      itemType: 'ic',
      volume: '1000',
      urgency: 'regular',
    });
    setSubmitSuccess(false);
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center md:text-left space-y-2 mb-12">
          <div className="flex items-center gap-2 mb-2 justify-center md:justify-start">
            <span className="w-1.5 h-1.5 bg-blue-600"></span>
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-blue-600 uppercase">
              CONTACT US / 配单合作
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight text-center md:text-left">
            商务合作对接与一键 BOM 物料投单
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-sans max-w-lg leading-relaxed text-center md:text-left">
            深港供应链一站式连接，华强北专业配单团队急速反馈。
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Coordinates & Real Contact Info - Span 5 */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Real Address Card */}
            <div className="bg-slate-50 border border-slate-200 rounded-xs p-6 md:p-8 space-y-6">
              <h3 className="font-display text-[10px] font-mono font-bold tracking-[0.15em] text-slate-400 uppercase leading-none border-b border-slate-200 pb-2">
                Corporate Location
              </h3>

              <div className="space-y-4">
                
                <div className="flex items-start gap-4">
                  <div className="bg-slate-900 text-white p-2 flex items-center justify-center shrink-0">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">公司经营地址</h4>
                    <p className="text-xs text-slate-600 leading-relaxed mt-1 font-sans">
                      {LOCATION_FULL}
                    </p>
                    <span className="inline-block mt-1.5 text-[10px] bg-blue-50 text-blue-700 font-mono font-bold px-2 py-0.5 rounded-none border border-blue-100">
                      深纺大厦（华强北核心地标圈）
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-slate-200">
                  <div className="bg-slate-900 text-white p-2 flex items-center justify-center shrink-0">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">商务直接联系</h4>
                    <p className="text-xs text-slate-800 leading-relaxed mt-1 font-mono font-bold">
                      固话特线: 0755-8335-5928
                    </p>
                    <p className="text-xs text-slate-800 leading-relaxed mt-0.5 font-mono font-bold">
                      手机 / 微信: 135-1033-9188
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-slate-200">
                  <div className="bg-slate-900 text-white p-2 flex items-center justify-center shrink-0">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">企业采购邮箱</h4>
                    <p className="text-xs text-slate-700 font-mono leading-none mt-1">
                      sales@kaibodi-tech.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-4 border-t border-slate-200">
                  <div className="bg-slate-900 text-white p-2 flex items-center justify-center shrink-0">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">对公营业时间</h4>
                    <p className="text-xs text-slate-600 mt-1 font-sans">
                      周一 至 周六 (09:00 — 18:30)
                    </p>
                    <p className="text-[10px] text-emerald-700 font-bold mt-1">
                      ● 现货出库截单时刻：每日 17:30 [优先顺丰速递]
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Custom SVG Map - Clean, high quality street blueprint of Huaqiangbei area */}
            <div className="bg-slate-900 text-white rounded-xs p-6 border border-slate-800 space-y-4">
              <div className="flex justify-between items-center bg-slate-800 p-2.5 rounded-none border border-slate-700">
                <div className="flex items-center gap-2">
                  <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                  <p className="text-xs font-bold">物理交通与商圈节点微指引</p>
                </div>
                <span className="text-[9px] font-mono text-slate-400">VECTOR GRID MAP</span>
              </div>

              {/* HANDCRAFTED MAP LAYOUT */}
              <div className="relative border border-slate-800 bg-slate-950 aspect-[4/3] rounded-none overflow-hidden p-2 flex flex-col justify-between font-mono">
                <div className="absolute inset-0 opacity-15 pointer-events-none">
                  <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern id="minigrid" width="16" height="16" patternUnits="userSpaceOnUse">
                        <path d="M 16 0 L 0 0 0 16" fill="none" stroke="white" strokeWidth="0.5" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#minigrid)" />
                  </svg>
                </div>

                {/* Handcrafted coordinate lines matching modern slate blue layout */}
                <div className="relative w-full h-full text-[9px] text-slate-500">
                  {/* Road Grid */}
                  <div className="absolute left-[33%] top-0 bottom-0 w-[1px] bg-slate-800"></div>
                  <div className="absolute left-0 right-0 top-[42%] h-[1px] bg-slate-800"></div>
                  <div className="absolute left-0 right-0 top-[72%] h-[1px] bg-slate-800"></div>

                  {/* Street text guides */}
                  <span className="absolute left-[36%] top-2 rotate-90 origin-top-left font-bold text-[8px] tracking-wider text-slate-400">华强北路 (Huaqiangbei Rd)</span>
                  <span className="absolute left-2 top-[32%] text-slate-400 font-bold text-[8px]">振华路 (Zhenhua Road)</span>
                  <span className="absolute left-2 top-[62%] text-slate-400 text-[8px]">振中路 (Zhenzhong Road)</span>

                  {/* Landmarks */}
                  <div className="absolute left-[4%] top-[10%] bg-slate-900 border border-slate-800 px-1 py-0.5 text-slate-500 rounded-none text-[8px]">
                    华强电子世界
                  </div>
                  <div className="absolute right-[4%] top-[12%] bg-slate-900 border border-slate-800 px-1 py-0.5 text-slate-500 rounded-none text-[8px]">
                    九方/茂业天地
                  </div>

                  {/* KAIBODI Point - target highlight */}
                  <div className="absolute left-[38%] top-[48%] bg-blue-950/90 border border-blue-600 p-2 text-white rounded-none z-20">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 bg-blue-600 animate-ping"></span>
                      <div>
                        <p className="font-sans font-extrabold text-[9px] text-white">深纺大厦 B座</p>
                        <p className="text-[7.5px] text-blue-400 leading-none">凯博迪科技总部座所</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 leading-relaxed flex gap-2 bg-slate-950 p-3 rounded-none border border-slate-800 font-sans">
                <Info className="h-3.5 w-3.5 text-blue-500 shrink-0 mt-0.5" />
                <p>
                  深纺大厦位于华强北最成熟的电子大集群上盖，乘地铁2号线/7号线/1号线极其便捷。欢迎广大加工制造厂在整批代采或引脚调参时登门指导。
                </p>
              </div>

            </div>

          </div>

          {/* Right Column: Interactive Estimator & BOM Submission - Span 7 */}
          <div id="bom-quoting-card" className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xs p-6 md:p-8">
            
            {submitSuccess ? (
              <div className="py-12 px-4 text-center space-y-5">
                <div className="mx-auto bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-none h-14 w-14 flex items-center justify-center">
                  <CheckCircle className="h-8 w-8 text-emerald-600" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-base font-bold text-slate-900">BOM清单已成功投递</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
                    专职配单部负责人已接收您提交的信息。我们将于 <span className="font-extrabold text-blue-600">{estimate.eta}</span> 与您快速确认细节，并发出精确报价表。
                  </p>
                </div>
                <div className="bg-white border border-slate-200 p-4 rounded-none text-left text-xs max-w-sm mx-auto space-y-1.5">
                  <p className="text-slate-400 font-mono uppercase tracking-widest text-[8px] border-b border-slate-100 pb-1 mb-1">RECEPTION RECORD</p>
                  <p className="text-slate-800"><span className="text-slate-500 font-semibold">采购对接：</span>{formData.clientName} (手机: {formData.phone})</p>
                  {formData.companyName && <p className="text-slate-800"><span className="text-slate-500 font-semibold">公司：</span>{formData.companyName}</p>}
                  <p className="text-slate-800 text-xs truncate"><span className="text-slate-500 font-semibold">明细描述：</span>{formData.bomList}</p>
                </div>
                <button
                  onClick={resetForm}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-semibold rounded-none tracking-wide transition-all duration-150"
                >
                  继续录入并提交新清单
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-slate-200 pb-4">
                  <h3 className="font-display text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Calculator className="h-5 w-5 text-blue-600" />
                    <span>通用电子元器件在线一键快速询价</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 font-sans">
                    填写需求型号或拖入 BOM 清单，后台配单部即时受理报价并核算返盘。
                  </p>
                </div>

                {/* Settings Block */}
                <div className="p-4 bg-white border border-slate-200 rounded-none grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 tracking-wider uppercase">主营大类</label>
                    <select
                      name="itemType"
                      value={formData.itemType}
                      onChange={handleInputChange}
                      className="w-full text-xs border border-slate-200 p-2 rounded-none bg-white text-slate-800 focus:outline-none focus:border-blue-600"
                    >
                      <option value="ic">IC芯片 / 芯片MCU</option>
                      <option value="passive">阻容感常规贴片配件</option>
                      <option value="connector">数码连接器 / 精密公母座</option>
                      <option value="opto">TLP光耦 / 隔离微器件</option>
                      <option value="power">模拟IC / 电源稳压芯片支柱</option>
                      <option value="mixed">BOM综合混合配单体系</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 tracking-wider uppercase">目标采购额度</label>
                    <select
                      name="volume"
                      value={formData.volume}
                      onChange={handleInputChange}
                      className="w-full text-xs border border-slate-200 p-2 rounded-none bg-white text-slate-800 focus:outline-none focus:border-blue-600"
                    >
                      <option value="100">100 Pcs起 (研发前期测样)</option>
                      <option value="1000">1,000 Pcs 左右 (标准代采订单)</option>
                      <option value="10000">10,000 Pcs+ (工厂年约稳定配单)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1 tracking-wider uppercase">应急时效</label>
                    <div className="flex bg-slate-100 p-1 rounded-none gap-1 border border-slate-200">
                      <button
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, urgency: 'regular' }))}
                        className={`flex-1 py-1 text-[11px] font-bold duration-150 ${
                          formData.urgency === 'regular'
                            ? 'bg-white text-slate-900 border border-slate-200'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        常规配价
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData(p => ({ ...p, urgency: 'express' }))}
                        className={`flex-1 py-1 text-[11px] font-bold duration-150 ${
                          formData.urgency === 'express'
                            ? 'bg-slate-900 text-white'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        紧急缺料
                      </button>
                    </div>
                  </div>
                </div>

                {/* Estimated Ribbon */}
                <div className="p-3 bg-blue-50/60 border border-blue-105 rounded-none flex items-center justify-between font-sans">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-blue-600 shrink-0" />
                    <span className="text-xs text-slate-700 font-semibold">预计核价报价回执周期：</span>
                    <span className="text-xs font-bold text-blue-600">{estimate.eta}</span>
                  </div>
                  <span className="text-[10px] bg-white text-slate-600 px-2 py-0.5 border border-slate-200 font-mono font-semibold">
                    {estimate.channel}
                  </span>
                </div>

                {/* Fields Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">您的姓名/联系人 <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      name="clientName"
                      value={formData.clientName}
                      onChange={handleInputChange}
                      placeholder="例：张工 / 项目经理"
                      className={`w-full text-xs font-sans p-2.5 rounded-none border bg-white focus:outline-none focus:border-blue-600 ${
                        formErrors.clientName ? 'border-red-400' : 'border-slate-300'
                      }`}
                    />
                    {formErrors.clientName && (
                      <p className="text-red-500 text-[10px] font-bold mt-1">{formErrors.clientName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">对接单位/公司 (选填)</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="企业/工厂/研发工作室全称"
                      className="w-full text-xs font-sans p-2.5 rounded-none border border-slate-300 bg-white focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">联系人电话 / 接收微信 <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="请输入11位常驻手机号码，核单部将即时建立沟通通道"
                    className={`w-full text-xs font-sans p-2.5 rounded-none border bg-white focus:outline-none focus:border-blue-600 ${
                      formErrors.phone ? 'border-red-400' : 'border-slate-300'
                    }`}
                  />
                  {formErrors.phone && (
                    <p className="text-red-500 text-[10px] font-bold mt-1">{formErrors.phone}</p>
                  )}
                </div>

                {/* Text Area BOM list */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`space-y-1.5 rounded-none p-1 transition-all duration-150 ${
                    dragActive ? 'bg-blue-50 border border-dashed border-blue-400 p-2' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-bold text-slate-700">
                      物料型号、参数及对应数量配置 (BOM 明细) <span className="text-red-500">*</span>
                    </label>
                    <span className="text-[10px] text-slate-400 font-sans hidden sm:inline">
                      支持拖放 Excel 单据至此处 📥
                    </span>
                  </div>

                  <textarea
                    name="bomList"
                    rows={4}
                    value={formData.bomList}
                    onChange={handleInputChange}
                    placeholder="可以直接输入或从 Excel 复制粘入，例如：
1. 主CPU: STM32F103C8T6 * 500只
2. 高速光耦: TLP291 * 1000只 (SOP-4)
并且可在末端注明品牌偏好（如原装 / 国产Pin-to-Pin替换）"
                    className={`w-full text-xs p-3 rounded-none border font-mono bg-white focus:outline-none focus:border-blue-600 ${
                      formErrors.bomList ? 'border-red-400' : 'border-slate-300'
                    }`}
                  ></textarea>
                  
                  {formErrors.bomList && (
                    <p className="text-red-500 text-[10px] font-bold mt-0.5">{formErrors.bomList}</p>
                  )}

                  {/* Drag drop help panel */}
                  <div className="border border-dashed border-slate-300 p-3 bg-white flex items-center justify-center gap-2 text-slate-500 hover:bg-slate-50 transition-colors">
                    <UploadCloud className="h-4 w-4 text-slate-400" />
                    <span className="text-[10px] font-sans font-semibold text-slate-600">
                      支持将整张采购 BOM 表格直接拖拽落入输入框中，系统将智能提取关联型号
                    </span>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-sans text-xs font-bold py-3 px-5 rounded-none transition-all duration-150 tracking-wider disabled:opacity-50 select-none cursor-pointer text-center"
                >
                  {isSubmitting ? (
                    <span>正在进行物料系统校验与上传中...</span>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>立足华强北 ∙ 一键安全提交核价单</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
