import React, { useState, useEffect } from 'react';
import { 
  Terminal, Database, Brain, BarChart, MessageSquare, 
  Award, Code, ChevronRight, Github, Mail, Search, 
  Zap, Shield, Target, ExternalLink, Cpu, Layout, Eye
} from 'lucide-react';

// --- 1. 打字机组件 ---
const Typewriter = ({ phrases }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === phrases[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % phrases.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, phrases]);

  return (
    <span className="text-blue-500 border-r-4 border-blue-600 pr-2 animate-pulse drop-shadow-[0_0_12px_rgba(37,99,235,0.6)]">
      {phrases[index].substring(0, subIndex)}
    </span>
  );
};

// --- 2. 媒体展示组件 (已修改为完全纵向排版) ---
const MediaWindow = ({ project }) => {
  const [viewMode, setViewMode] = useState('images');

  return (
    <div className="space-y-8 w-full max-w-full">
      {/* 媒体交互控制条 - 优化适配逻辑 */}
      {project.figmaUrl && (
        <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-900/60 p-3 rounded-2xl border border-white/5 backdrop-blur-md gap-4 w-full overflow-hidden">
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] whitespace-nowrap">
            Media Interaction / 媒体交互
          </span>
          <div className="flex gap-2 w-full sm:w-auto">
            <button 
              onClick={() => setViewMode('images')}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-[10px] font-black transition-all ${viewMode === 'images' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              截图列表
            </button>
            <button 
              onClick={() => setViewMode('figma')}
              className={`flex-1 sm:flex-none px-6 py-2 rounded-xl text-[10px] font-black transition-all ${viewMode === 'figma' ? 'bg-[#ff7262] text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'}`}
            >
              FIGMA 原型
            </button>
          </div>
        </div>
      )}

      <div className="w-full overflow-hidden">
        {viewMode === 'images' ? (
          /* 修改点：无论多少张图，均采用 flex-col 纵向单列排版 */
          <div className="flex flex-col gap-10">
            {project.images.map((img, idx) => (
              <div key={idx} className="relative w-full rounded-2xl overflow-hidden border border-white/5 bg-[#0d1117] shadow-2xl group">
                <img 
                  src={img} 
                  alt={`Evidence ${idx + 1}`} 
                  className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.01]" 
                />
                <div className="absolute top-4 right-4 px-3 py-1 bg-black/40 backdrop-blur-md rounded-lg text-[9px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  CASE STUDY 0{idx + 1}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="w-full h-[500px] md:h-[650px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black">
            <iframe 
              className="w-full h-full"
              src={project.figmaUrl} 
              allowFullScreen
              title="Figma Preview"
            />
          </div>
        )}
      </div>
    </div>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('radar');

  // --- 3. 数据配置中心 ---
  const projects = {
    radar: {
      id: 'radar',
      navLabel: "Radar AI", // 按钮显示的文字
      title: "雷达领域垂直AI 知识检索与分析平台",
      subtitle: "高精溯源检索引擎",
      tags: ["SLM", "all-MiniLM-L12-v2", "RAG"],
      icon: <Brain className="w-8 h-8" />,
      images: ["/IMG_7106.JPG"], 
      situation: "雷达工程领域专业参数极多，通用模型幻觉严重且无法溯源，无法满足科研级严谨性需求。",
      actions: [
        { point: "模型选型：all-MiniLM-L12-v2", why: "权衡推理成本与垂直精度，33.4M 参数支持毫秒级响应并满足研究所内网部署需求。" },
        { point: "设计‘OPEN’一键溯源系统", why: "解决 AI 信任问题。每条回答强制绑定原刊 PDF，点击直接定位句子级原文。" }
      ],
      result: "事实检索准确度优于 GPT-4，推理成本降至 1/1000。"
    },
    companion: {
      id: 'companion',
      navLabel: "Companion AI", // 按钮显示的文字
      title: "陪伴型 AI 聊天机器人用户意愿调研",
      subtitle: "正大杯省级一等奖作品",
      tags: ["K-means", "SEM建模", "数据挖掘"],
      icon: <BarChart className="w-8 h-8" />,
      images: [
        "/3-1.png",
        "/3-2.png",
      ],
      situation: "大学生群体中陪伴类 AI 存在‘回复套路化严重’痛点，导致用户生命周期短。",
      actions: [
        { point: "构建 SEM 结构方程模型", why: "量化产品决策优先级。论证了‘社会吸引力’是核心留存因子，建议优先优化拟人化逻辑。" },
        { point: "定义四类核心画像", why: "实现精准精细化运营。通过 K-means 识别出高潜力群体，优化获客成本。" }
      ],
      result: "产出 67 页深度分析报告，结论被相关企业采用作为产品迭代决策参考。"
    },
    assessment: {
      id: 'assessment',
      navLabel: "Assessment Platform", // 按钮显示的文字
      title: "AI 智能化编程测评平台",
      subtitle: "Golang + React 全栈闭环",
      tags: ["MVP产品", "Prompt", "Vibe Coding", "JSON Schema"],
      icon: <Code className="w-8 h-8" />,
      images: [
        "/1.JPG",
        "/2.JPG",
        "/3.JPG",
        "/4.JPG"
      ],
      figmaUrl: "https://embed.figma.com/proto/MGtrhK4Bwoo7dJecPHwIJY/AI%E5%87%BA%E9%A2%98%E5%B7%A5%E5%85%B7?node-id=17-2&p=f&viewport=243%2C73%2C0.18&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=17%3A2&show-proto-sidebar=1&page-id=0%3A1&embed-host=share",
      situation: "传统命题效率低且格式不统一，需要一个可结构化输出、自动持久化的智能命题工具。",
      actions: [
        { point: "Prompt 强约束设计", why: "确保工程鲁棒性。通过 JSON Schema 约束模型输出，解决 AI 随机性导致的前端解析难题。" },
        { point: "Vibe Coding 敏捷交付", why: "PM 主导全栈开发，在 1 个月内完成 MVP，验证了 AI 时代下 PM 的快速原型交付能力。" }
      ],
      result: "实现从‘语义输入’到‘结构化存储’的完整闭环，显著提升了命题人效。"
    }
  };

  const current = projects[activeTab];

  return (
    <div className="min-h-screen bg-[#0a0c10] text-slate-300 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 max-w-7xl mx-auto">
        <div className="absolute top-12 left-6 z-20 flex items-center space-x-3 text-white font-black tracking-[0.4em] uppercase text-[10px] opacity-80">
          <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse shadow-[0_0_10px_rgba(37,99,235,1)]" />
          <span>REN JINGRU | AI PRODUCT MANAGER</span>
        </div>
        
        <div className="relative z-20">
          <h1 className="text-5xl md:text-8xl font-black !text-white mb-10 tracking-tighter leading-[1.15]">
            <span className="block mb-2 text-slate-400">我是任靖茹，</span>
            <Typewriter phrases={["AI 时代的探索者", "Vibe Coding 实践者", "数据驱动的产品人"]} />
          </h1>
          <p className="max-w-5xl text-lg md:text-xl text-slate-400 leading-relaxed mb-14 border-l-4 border-blue-600/30 pl-8">
            华中农业大学 2027 届数据科学背景。擅长用底层技术审美驱动产品逻辑落地，
            致力于构建 <span className="text-white font-black underline decoration-blue-600 decoration-4 underline-offset-8">输出稳定、决策可追溯、效果可量化</span> 的智能应用。
          </p>
          <a href="#projects" className="w-fit px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl transition-all flex items-center shadow-[0_20px_50px_rgba(37,99,235,0.3)]">
            查看项目实战 <ChevronRight className="w-5 h-5 ml-3" />
          </a>
        </div>
        <div className="absolute -right-40 top-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-40 bg-[#0c0f16] border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col items-center text-center mb-24 gap-8">
            <h2 className="text-5xl font-black text-white tracking-tighter uppercase">项目实战项目库</h2>
            {/* 项目导航 - 使用 navLabel 进行渲染 */}
            <div className="flex flex-wrap justify-center gap-4 p-2 bg-slate-900/50 rounded-3xl border border-white/10 backdrop-blur-3xl z-30">
              {Object.keys(projects).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`px-8 py-3.5 rounded-2xl text-[11px] font-black uppercase tracking-[0.25em] transition-all duration-500 ${
                    activeTab === key ? 'bg-blue-600 text-white shadow-xl scale-105' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                   {projects[key].navLabel}
                </button>
              ))}
            </div>
          </div>

          {/* 项目内容 - 纵向堆叠排版 */}
          <div className="flex flex-col gap-28">
            
            {/* 逻辑描述与挑战场景 */}
            <div className="w-full space-y-16">
              <div className="flex flex-col md:flex-row md:items-center gap-6">
                <div className="w-fit p-6 bg-blue-600/10 rounded-3xl border border-blue-500/20 text-blue-500">
                  {current.icon}
                </div>
                <div>
                  <h3 className="text-4xl font-black text-white tracking-tight leading-tight mb-2">{current.title}</h3>
                  <p className="text-blue-500 font-black text-[10px] uppercase tracking-[0.4em] mt-2 opacity-80">{current.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <div className="relative pl-10">
                  <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-600 to-transparent opacity-50" />
                  <div className="absolute left-[-5px] top-0 w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_20px_rgba(37,99,235,1)]" />
                  <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] mb-4">挑战场景 (Situation)</h4>
                  <p className="text-slate-300 text-base leading-[1.8] font-medium italic">{current.situation}</p>
                </div>
                
                <div className="p-8 bg-blue-600/5 rounded-3xl border border-blue-500/20 backdrop-blur-sm">
                  <h4 className="text-[10px] font-black text-blue-500 uppercase tracking-[0.5em] mb-4">核心产出 (Impact)</h4>
                  <p className="text-slate-100 text-base font-black italic tracking-wide">“{current.result}”</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {current.actions.map((act, i) => (
                  <div key={i} className="group p-8 bg-slate-900/30 rounded-[2rem] border border-white/5 hover:border-blue-500/40 transition-all shadow-xl">
                    <p className="text-white font-black mb-3 text-lg flex items-center">
                       <Zap className="w-5 h-5 text-blue-600 mr-4" />
                       {act.point}
                    </p>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      <span className="text-blue-500 font-black mr-2 italic">Why:</span>{act.why}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 纵向图片排版区域 */}
            <div className="w-full space-y-10 border-t border-white/5 pt-20">
              <div className="flex items-center gap-4 mb-10">
                <div className="h-px flex-1 bg-slate-800" />
                <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[1em] whitespace-nowrap">Evidence & Prototype / 实践证据与原型</h4>
                <div className="h-px flex-1 bg-slate-800" />
              </div>
              
              <MediaWindow project={current} />
              
              <div className="flex flex-wrap gap-4 justify-center mt-12">
                {current.tags.map(t => (
                  <span key={t} className="text-[9px] font-black bg-slate-900 text-slate-400 px-5 py-2 rounded-xl border border-white/5 uppercase tracking-[0.2em]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-32 text-center bg-[#0a0c10] border-t border-white/5">
        <p className="text-slate-700 text-[11px] font-black tracking-[0.6em] uppercase mb-10">Ren Jingru | AI PM Portfolio</p>
        <p className="text-slate-500 font-black text-sm px-6">以技术审美，重新定义智能产品的边界。</p>
      </footer>
    </div>
  );
};

export default App;