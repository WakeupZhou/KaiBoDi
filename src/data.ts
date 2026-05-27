import { Milestone, BusinessPillar, BrandAdvantage, ComponentSample } from './types';

export const COMPANY_NAME = "深圳凯博迪科技有限公司";
export const COMPANY_ENGLISH = "Shenzhen Kaibodi Technology Co., Ltd.";
export const ESTABLISHED_YEAR = "2015";
export const LOCATION_SHORT = "深圳福田 · 华强北";
export const LOCATION_FULL = "深圳市福田区华强北路深纺大厦B座（华强北电子核心圈）";

export const HERO_SLOGAN_MAIN = "专注电子配套 · 稳定供应链服务";
export const HERO_SLOGAN_SUB = "立足深圳华强北，为通讯、数码、工控行业提供优质电子元器件与配套贸易服务";

export const ABOUT_TEXT_PARAS = [
  "深圳凯博迪科技有限公司坐落于深圳市福田区华强北电子产业核心地带，自 2015 年成立以来，长期深耕电子元器件、数码通讯产品领域。",
  "依托华强北完善的电子产业集群优势，公司专注电子产品技术开发、产品销售与进出口贸易，多年来聚焦细分领域、稳步经营、持续沉淀。",
  "公司主营各类精密电子元器件、通讯设备、机电配套产品，服务覆盖消费电子、智能设备、工控电子等多个行业。始终以货源稳定、品质可控、服务高效为经营核心，为中小工厂、贸易商、研发企业提供靠谱的配套供应链支持，是深圳本地成熟、稳健的电子科技服务商。"
];

export const BUSINESS_PILLARS: BusinessPillar[] = [
  {
    id: "components",
    title: "1. 电子元器件配套供应",
    desc: "主营各类常规及通用型电子元器件、数码配件、通讯产品、机电周边产品，品类齐全，适配民用、商用常规电子设备配套需求。",
    features: [
      "常规电子元器件（电阻/电容/电感等）一站式配单",
      "主流数码通讯配件、连接器与机电组件常备库存储备",
      "适配中小批量、高频采购等多元采购模式"
    ],
    iconName: "Cpu"
  },
  {
    id: "tech",
    title: "2. 电子产品技术开发与系统适配",
    desc: "针对市面主流数码、通讯、电子设备，提供产品选型、适配方案、技术咨询等配套服务，帮助客户匹配合适的电子物料。",
    features: [
      "资深应用工程师（FAE）提供免费电路配套选型咨询",
      "电路板（PCB）通用替换物料匹配与降本优化方案",
      "设备接口与物理参数测试、兼容性适配支持"
    ],
    iconName: "Wrench"
  },
  {
    id: "trade",
    title: "3. 国内贸易与进出口业务",
    desc: "具备正规进出口经营资质，可承接国内批量供货、跨境电子货品贸易业务，流程规范、经营合规。",
    features: [
      "一般纳税人资质，可提供 13% 增值税专用发票",
      "深港跨境高效通关、进出口报关全链条业务支撑",
      "国际主流元器件渠道直接采购，保障原厂品质溯源"
    ],
    iconName: "Globe"
  }
];

export const CORE_ADVANTAGES: BrandAdvantage[] = [
  {
    id: "exp",
    title: "① 深耕行业多年，经验成熟",
    desc: "自 2015 年经营至今，扎根华强北电子核心商圈，熟悉行业产品渠道、市场行情与客户需求，积累了稳定的货源渠道与行业经验。",
    highlight: "扎根华强北 10+ 年，渠道积累扎实，快速响应缺货与冷门型号。",
    badge: "10年行业沉淀"
  },
  {
    id: "source",
    title: "② 货源稳定，品类齐全",
    desc: "依托深圳完整电子产业链资源，产品覆盖常规电子、通讯、机电配套品类，可满足客户常规采购、批量补货需求。",
    highlight: "与国内外大厂及主流代理商保持深度长期信任，常规料件不间断供货。",
    badge: "一站式供应"
  },
  {
    id: "compliance",
    title: "③ 合规经营，信誉稳健",
    desc: "企业存续多年，工商经营状态稳定，证照齐全、经营规范，坚持稳健诚信的经营方式，合作风险低、靠谱度高。",
    highlight: "纳税等级优良，工商无不良记录，长久稳健合作的首选对象。",
    badge: "安全合规"
  },
  {
    id: "flexible",
    title: "④ 灵活配套，服务细致",
    desc: "支持选型咨询、批量采购、常规定制配套服务，响应高效，适配中小企业、工作室、研发团队的采购需求。",
    highlight: "无强制起订量（MOQ）限制，专人为中小微研发团队提供全程对接，体贴周到。",
    badge: "敏捷响应"
  }
];

export const MILESTONES: Milestone[] = [
  {
    year: "2015",
    title: "企业扎根启航",
    description: "深圳凯博迪科技正式注册成立，扎根福田华强北，开启电子元器件及数码周边产品的贸易商路。"
  },
  {
    year: "2018",
    title: "渠道规模拓展",
    description: "全面拓展华南区中小制造工厂客户，搭建成熟规范的配单流程，极大地扩充了供应商产品品类体系。"
  },
  {
    year: "2019",
    title: "进出口资质完备",
    description: "正式打通自营进出口业务链，建立深港两地物流仓储的快捷对接通道，提供一站式跨境电子货品贸易。"
  },
  {
    year: "2022–2025",
    title: "稳健迭代发展",
    description: "持续深耕电子、数码配套细分领域，经历市场行情多次变动依然坚持稳健经营。优化仓储与选型顾问流程，成为客户信赖的压舱石型长期合作伙伴。"
  }
];

export const PHILOSOPHY = {
  concept: "稳健经营 · 品质为本 · 务实服务 · 长期共赢",
  vision: "做细分领域靠谱、专业、值得信赖的电子配套服务商"
};

export const SAMPLE_COMPONENTS: ComponentSample[] = [
  { category: "集成电路 (IC)", name: "STM32F103C8T6", packageType: "LQFP-48", useCase: "智能数码与微控制器处理", stockStatus: "常备现货" },
  { category: "常规元器件", name: "0603 贴片高精度电阻电容叠层", packageType: "Tape & Reel", useCase: "智能消费电子设备贴片", stockStatus: "常备现货" },
  { category: "接口与通讯", name: "USB Type-C 24Pin 优质公母座壳", packageType: "SMD-Dip", useCase: "移动数码设备与电源充电传输", stockStatus: "有现货" },
  { category: "汽车/工控微器件", name: "TLP291 优质高耐压光电耦合器", packageType: "SOP-4", useCase: "工控电气设备信号隔离与反向防护", stockStatus: "稳定供应" },
  { category: "电源及模拟IC", name: "LM2596S-5.0 高精度稳压开关", packageType: "TO-263", useCase: "车载数码电源转换与降压管理", stockStatus: "常备现货" },
  { category: "机电及周边元件", name: "精密滚珠轴机电微型连接器", packageType: "Custom Pin", useCase: "小型工业设备与运动控制接口", stockStatus: "稳定供应" }
];
