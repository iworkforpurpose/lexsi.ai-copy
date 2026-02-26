import React, { useState } from 'react';
import { ArrowRight, CheckSquare, Github, ArrowUpRight } from 'lucide-react';

const Navbar = () => (
  <nav className="flex justify-between items-center py-6 px-8 border-b border-[#1f1f1f]">
    <div className="flex items-center gap-2">
      <div className="w-4 h-4 bg-[#ff4e00]"></div>
      <span className="font-serif text-xl font-medium tracking-wide">Lexsi.ai</span>
    </div>
    <button className="flex items-center gap-2 bg-white text-black px-4 py-2 text-sm font-medium hover:bg-gray-200 transition-colors">
      Contact Us
      <div className="bg-[#ff4e00] text-white p-0.5">
        <ArrowUpRight size={14} />
      </div>
    </button>
  </nav>
);

const Hero = () => (
  <section className="py-32 px-8 max-w-5xl">
    <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] tracking-tight text-white">
      The AI Engineering Layer That<br />
      Will Define How Machines<br />
      Think for the Next Century.
    </h1>
  </section>
);

const Research = () => (
  <section className="border-t border-dashed border-[#1f1f1f] relative">
    <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none"></div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 p-8 relative z-10">
      <div className="md:col-span-2 space-y-6">
        <div className="flex items-center gap-3 mb-8">
          <CheckSquare className="text-[#ff4e00]" size={24} />
          <h2 className="text-2xl font-serif">Research</h2>
        </div>
        
        <div className="space-y-6 text-[#a0a0a0] text-sm md:text-base leading-relaxed max-w-3xl">
          <p className="flex gap-4">
            <span className="text-[#ff4e00] mt-1">•</span>
            <span>At Lexsi Labs, we believe that the next great leap in Safe Superintelligence will not come from larger models alone — but from making intelligence understandable, aligned, and safe. Our mission is to build the scientific and engineering foundations for AI systems that can reason deeply, transparently, learn responsibly, and act in ways that remain aligned with human values, even as they scale.</span>
          </p>
          <p className="flex gap-4">
            <span className="text-[#ff4e00] mt-1">•</span>
            <span>To achieve this, we are developing a comprehensive research stack that integrates alignment theory, interpretability science, and agentic autonomy into a single continuum — from how models learn, to how they explain, evaluate, and improve themselves. While we solve these, our fundamentals remain to publish and contribute openly.</span>
          </p>
          <p className="flex gap-4">
            <span className="text-[#ff4e00] mt-1">•</span>
            <span>This research from Lexsi labs should translate directly into the platform, Lexsi.ai . The same components—efficient RL, MI-pruning, safety-aware fine-tuning, unlearning, interpretable telemetry, and the AI Engineer loop—power our alignment infrastructure and agentic platform. Teams get reproducible pipelines; serveless, multi-cloud, managed or on-prem deployment; continuous evaluation dashboards; governance audit logs; red-teaming harnesses; and policy packs that compile into executable constraints at inference time. The outcome is practical: faster iteration, lower training cost, narrower failure modes, and systems that can improve themselves while remaining accountable.</span>
          </p>
          <p className="flex gap-4">
            <span className="text-[#ff4e00] mt-1">•</span>
            <span>Our north star is simple and hard: make alignment and interpretability an inherent property of intelligence—and create an autonomous AI engineer to build, ship, and maintain it.</span>
          </p>
        </div>
      </div>
      
      <div className="flex justify-center items-start pt-12">
        <div className="w-48 h-48 rounded-full border border-dashed border-[#333] flex items-center justify-center relative">
           <div className="absolute inset-2 rounded-full border border-dashed border-[#333]"></div>
           <div className="absolute inset-4 rounded-full border border-dashed border-[#333]"></div>
           <div className="text-[#333] text-6xl font-serif">♣</div>
        </div>
      </div>
    </div>
  </section>
);

const Locations = () => (
  <section className="border-t border-dashed border-[#1f1f1f] p-8">
    <div className="mb-8">
      <div className="text-[#ff4e00] font-mono text-sm mb-4">// Locations</div>
      <h3 className="text-xl md:text-2xl font-serif max-w-2xl">
        To Expand and Collaborate with global frontier talent,
        we have carefully established our AI Lab in key locations:
      </h3>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      <div className="space-y-3">
        <div className="aspect-[4/3] bg-[#111] overflow-hidden">
          <img src="https://picsum.photos/seed/paris/800/600" alt="Paris" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
        </div>
        <div className="font-mono text-sm">1. Paris</div>
      </div>
      <div className="space-y-3">
        <div className="aspect-[4/3] bg-[#111] overflow-hidden">
          <img src="https://picsum.photos/seed/mumbai/800/600" alt="Mumbai" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
        </div>
        <div className="font-mono text-sm">2. Mumbai</div>
      </div>
      <div className="space-y-3">
        <div className="aspect-[4/3] bg-[#111] overflow-hidden">
          <img src="https://picsum.photos/seed/london/800/600" alt="London" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
        </div>
        <div className="font-mono text-sm">3. London</div>
      </div>
    </div>
    
    <div className="flex justify-center">
      <button className="flex items-center gap-3 text-sm font-mono uppercase tracking-widest border border-[#333] px-6 py-3 hover:bg-[#111] transition-colors">
        Explore Roles
        <div className="bg-[#ff4e00] text-white p-0.5">
          <ArrowRight size={14} />
        </div>
      </button>
    </div>
    
    <div className="mt-16 h-32 overflow-hidden opacity-10 font-mono text-xs break-all leading-tight">
      {Array(20).fill("010100100110010101110011011001010110000101101100011010010110011101101110011011010110010101101110011101000010000001101001011011100111010001100101011100100111000001110010011001010111010001100001011000100110100101101100011010010111010001111001").join(" ")}
    </div>
  </section>
);

const Models = () => {
  const [activeTab, setActiveTab] = useState('ORION-MSP');
  
  return (
    <section className="border-t border-dashed border-[#1f1f1f]">
      <div className="flex border-b border-[#1f1f1f]">
        <button 
          className={`flex items-center gap-2 px-8 py-4 font-mono text-sm ${activeTab === 'ORION-MSP' ? 'bg-white text-black' : 'text-[#888] hover:text-white'}`}
          onClick={() => setActiveTab('ORION-MSP')}
        >
          <div className={`w-2 h-2 rounded-full ${activeTab === 'ORION-MSP' ? 'bg-[#00ff00]' : 'bg-[#333]'}`}></div>
          ORION-MSP
        </button>
        <button 
          className={`flex items-center gap-2 px-8 py-4 font-mono text-sm ${activeTab === 'ORION-BIX' ? 'bg-white text-black' : 'text-[#888] hover:text-white'}`}
          onClick={() => setActiveTab('ORION-BIX')}
        >
          <div className={`w-2 h-2 rounded-full ${activeTab === 'ORION-BIX' ? 'bg-[#00ff00]' : 'bg-[#333]'}`}></div>
          ORION-BIX
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
        <div className="p-8 md:p-12 flex flex-col justify-between border-r border-[#1f1f1f]">
          <div>
            <div className="flex justify-between items-start mb-16">
              <h2 className="text-3xl md:text-4xl font-serif tracking-wide">ORION-MSP</h2>
              <span className="text-[#ff4e00] font-mono text-sm">// 01</span>
            </div>
            
            <div className="space-y-4 max-w-md">
              <h4 className="text-lg font-medium">Outperforming the industry best on multiple datasets</h4>
              <p className="text-[#888] text-sm leading-relaxed">
                Orion-MSP is a tabular foundation model for in-context learning. 
                It uses multi-scale sparse attention and Perceiver-style memory 
                to process tabular data at multiple granularities, capturing both 
                local feature interactions and global dataset-level patterns.
              </p>
              <p className="text-[#888] text-sm pt-4">
                Try them today using our 'TabTune'.
              </p>
            </div>
          </div>
          
          <div className="mt-12">
            <button className="flex items-center gap-3 text-sm font-mono uppercase tracking-widest">
              Try Now
              <div className="bg-[#ff4e00] text-white p-0.5">
                <ArrowRight size={14} />
              </div>
            </button>
          </div>
        </div>
        
        <div className="bg-[#0a0a0a] p-8 flex flex-col">
          <div className="flex-grow flex items-center justify-center relative">
            <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
            <div className="w-full h-64 border-b border-l border-[#333] relative">
              <div className="absolute bottom-0 left-[10%] w-[15%] h-[40%] bg-[#222]"></div>
              <div className="absolute bottom-0 left-[30%] w-[15%] h-[60%] bg-[#333]"></div>
              <div className="absolute bottom-0 left-[50%] w-[15%] h-[85%] bg-white"></div>
              <div className="absolute bottom-0 left-[70%] w-[15%] h-[50%] bg-[#222]"></div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 mt-8 pt-4 border-t border-[#1f1f1f] text-xs font-mono text-[#666]">
            <button className="text-white">1. Overall Benchmarking</button>
            <button className="hover:text-white transition-colors">2. Medical datasets</button>
            <button className="hover:text-white transition-colors">3. Finance datasets</button>
            <button className="hover:text-white transition-colors">4. Balanced datasets</button>
            <button className="hover:text-white transition-colors">5. Imbalanced datasets</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Opensource = () => (
  <section className="border-t border-dashed border-[#1f1f1f]">
    <div className="p-8 border-b border-[#1f1f1f] flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
      <div className="max-w-3xl">
        <div className="text-[#ff4e00] font-mono text-sm mb-4">// OSS</div>
        <h2 className="text-4xl font-serif mb-6">Opensource</h2>
        <p className="text-[#888] text-sm leading-relaxed">
          As part of our mission, our strategy is to opensource all our core components of the platform and build the stack optimized for specialized use cases. We designed these tools to solve some fundamental challenges around the focus areas which include Mechanistic Interpretability, Alignment, Reinforcement Learning, Unlearning, and Tabular Foundational Models (TFMs).
        </p>
      </div>
      <button className="flex items-center gap-3 text-sm font-mono uppercase tracking-widest border border-[#333] px-6 py-3 hover:bg-[#111] transition-colors whitespace-nowrap">
        View Github
        <div className="bg-[#ff4e00] text-white p-0.5">
          <Github size={14} />
        </div>
      </button>
    </div>
    
    <div className="grid grid-cols-1 md:grid-cols-12 min-h-[600px]">
      <div className="md:col-span-3 border-r border-[#1f1f1f] p-8 space-y-6">
        <div className="flex items-center gap-4 text-white">
          <div className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center text-xs font-mono">01</div>
          <span className="text-sm font-medium">TabTune(TT)</span>
        </div>
        <div className="flex items-center gap-4 text-[#666]">
          <div className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center text-xs font-mono">02</div>
          <span className="text-sm">DLBacktrace (DLB)</span>
        </div>
        <div className="flex items-center gap-4 text-[#666]">
          <div className="w-8 h-8 rounded-full border border-[#333] flex items-center justify-center text-xs font-mono">03</div>
          <span className="text-sm">XAI Evals</span>
        </div>
      </div>
      
      <div className="md:col-span-9 p-8 md:p-12 space-y-16">
        <div>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <h3 className="text-2xl font-serif">TabTune(TT)</h3>
            <div className="flex flex-wrap gap-4 font-mono text-xs text-white underline decoration-[#333] underline-offset-4">
              <a href="#" className="hover:text-[#ff4e00]">Github</a>
              <a href="#" className="hover:text-[#ff4e00]">arXiv</a>
              <a href="#" className="hover:text-[#ff4e00]">Tutorials</a>
              <a href="#" className="hover:text-[#ff4e00]">Announcement</a>
            </div>
          </div>
          <p className="text-[#888] text-sm max-w-2xl mb-8 leading-relaxed">
            A single, uniformed tool for inference and fine-tuning tabular foundational models (TFMs) and the TFM lifecycle management, from model-aware preprocessing to flexible adaptation (Zero-Shot, Meta-Learning, PEFT).
          </p>
          
          <div className="space-y-4">
            <h4 className="text-sm font-medium">Finetune:</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['TabICL', 'TabPFNv2', 'TabDPT', 'Mitra', 'ContextTab', 'Orion-MSP', 'Orion-BiX'].map(tag => (
                <div key={tag} className="border border-[#333] p-4 flex items-center gap-2 text-sm font-mono hover:border-[#666] transition-colors cursor-pointer">
                  <div className="w-1.5 h-1.5 bg-[#333]"></div>
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#1f1f1f]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <h3 className="text-2xl font-serif">DLBacktrace (DLB)</h3>
            <div className="flex flex-wrap gap-4 font-mono text-xs text-white underline decoration-[#333] underline-offset-4">
              <a href="#" className="hover:text-[#ff4e00]">Github</a>
              <a href="#" className="hover:text-[#ff4e00]">arXiv</a>
              <a href="#" className="hover:text-[#ff4e00]">Tutorials</a>
            </div>
          </div>
          <p className="text-[#888] text-sm max-w-2xl leading-relaxed">
            A model-agnostic explainability library that works across text, image, and tabular deep learning models. Unlike traditional surrogate methods, DL Backtrace calculates relevance directly from model weights and inputs, ensuring consistency and faithfulness.
          </p>
        </div>

        <div className="pt-8 border-t border-[#1f1f1f]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
            <h3 className="text-2xl font-serif">XAI Evals</h3>
            <div className="flex flex-wrap gap-4 font-mono text-xs text-white underline decoration-[#333] underline-offset-4">
              <a href="#" className="hover:text-[#ff4e00]">Github</a>
              <a href="#" className="hover:text-[#ff4e00]">arXiv</a>
            </div>
          </div>
          <p className="text-[#888] text-sm max-w-2xl leading-relaxed">
            A comprehensive framework to benchmark and compare explainability techniques. It standardizes metrics for fidelity, robustness, and interpretability, making it easier for enterprises to choose the right method for regulators, auditors, and customers.
          </p>
        </div>

      </div>
    </div>
  </section>
);

const papers = [
  {
    title: "AlignTune: Modular Toolkit for Post-Training Alignment of Large Language Models",
    date: "February 23, 2026",
    authors: "R E Zera • Marveen Lyngkhoi • Chirag Chawla • Pratinav Seth • Utsav Avaiya • Soham Bhattacharjee • Mykola Khandoga • Rui Yuan • Vinay Kumar Sankarapu"
  },
  {
    title: "Beyond Uniform Credit: Causal Credit Assignment for Policy Optimization",
    date: "February 13, 2026",
    authors: ""
  },
  {
    title: "Beyond KL Divergence: Policy Optimization with Flexible Bregman Divergences for LLM Reasoning",
    date: "February 4, 2026",
    authors: "Rui Yuan • Mykola Khandoga • Vinay Kumar Sankarapu"
  },
  {
    title: "C -ΔΘ: Circuit-Restricted Weight Arithmetic for Selective Refusal",
    date: "February 4, 2026",
    authors: "Aditya Kasliwal • Pratinav Seth • Vinay Kumar Sankarapu"
  },
  {
    title: "Orion-Bix: Bi-Axial Attention for Tabular In-Context Learning",
    date: "November 28, 2025",
    authors: "Mohamed Bouadi • Pratinav Seth • Aditya Tanna • Vinay Kumar Sankarapu"
  },
  {
    title: "Orion-MSP: Multi-Scale Sparse Attention for Tabular In-Context Learning",
    date: "November 4, 2025",
    authors: "Mohamed Bouadi • Pratinav Seth • Aditya Tanna • Vinay Kumar Sankarapu"
  },
  {
    title: "TabTune: A Unified Library for Inference and Fine-Tuning Tabular Foundation Models",
    date: "November 4, 2025",
    authors: "Aditya Tanna • Pratinav Seth • Mohamed Bouadi • Utsav Avaiya • Vinay Kumar Sankarapu"
  },
  {
    title: "Interpretability as Alignment: Making Internal Understanding a Design Principle",
    date: "September 10, 2025",
    authors: "Aadit Sengupta • Pratinav Seth • Vinay Kumar Sankarapu"
  },
  {
    title: "Interpretability-Aware Pruning for Efficient Medical Image Analysis",
    date: "July 29, 2025",
    authors: "Nikita Malik • Pratinav Seth • Neeraj Kumar Singh • Chintan Chitroda • Vinay Kumar Sankarapu"
  },
  {
    title: "xai_evals : A Framework for Evaluating Post-Hoc Local Explanation Methods",
    date: "February 18, 2025",
    authors: "Pratinav Seth • Yashwardhan Rathore • Neeraj Kumar Singh • Chintan Chitroda • Vinay Kumar Sankarapu"
  },
  {
    title: "Bridging the Gap in XAI—The Need for Reliable Metrics in Explainability and Compliance",
    date: "February 12, 2025",
    authors: "Pratinav Seth • Vinay Kumar Sankarapu"
  },
  {
    title: "DLBacktrace: Model Agnostic Explainability For Any Deep Learning Models",
    date: "November 20, 2024",
    authors: "Vinay Kumar Sankarapu • Chintan Chitroda • Yashwardhan Rathore • Neeraj Kumar Singh • Pratinav Seth"
  }
];

const Papers = () => (
  <section className="border-t border-dashed border-[#1f1f1f] bg-grid-pattern">
    <div className="max-w-4xl mx-auto border-x border-[#1f1f1f] bg-[#050505]">
      {papers.map((paper, idx) => (
        <div key={idx} className="border-b border-[#1f1f1f] p-8 md:p-10 group hover:bg-[#0a0a0a] transition-colors cursor-pointer flex justify-between items-start gap-8">
          <div className="space-y-4">
            <div className="text-[#ff4e00] font-mono text-xs tracking-widest uppercase">Research</div>
            <h3 className="text-xl md:text-2xl font-serif group-hover:text-white text-[#e0e0e0] transition-colors">{paper.title}</h3>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#666] font-mono">
              <span>{paper.date}</span>
              {paper.authors && (
                <>
                  <span className="text-[#333]">|</span>
                  <span className="leading-relaxed">{paper.authors}</span>
                </>
              )}
            </div>
          </div>
          <div className="bg-white text-black p-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-2">
            <ArrowRight size={16} />
          </div>
        </div>
      ))}
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-dashed border-[#1f1f1f] pt-16 pb-8 px-8">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-24 max-w-6xl mx-auto">
      <div className="space-y-6">
        <h4 className="text-[#ff4e00] font-mono text-xs tracking-widest uppercase">Navigation</h4>
        <ul className="space-y-3 text-sm text-[#888]">
          <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
        </ul>
      </div>
      <div className="space-y-6">
        <h4 className="text-[#ff4e00] font-mono text-xs tracking-widest uppercase">Resources</h4>
        <ul className="space-y-3 text-sm text-[#888]">
          <li><a href="#" className="hover:text-white transition-colors">All Resources</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Articles</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Research Papers</a></li>
        </ul>
      </div>
      <div className="space-y-6">
        <h4 className="text-[#ff4e00] font-mono text-xs tracking-widest uppercase">Socials</h4>
        <ul className="space-y-3 text-sm text-[#888]">
          <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
          <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
        </ul>
      </div>
      <div className="space-y-6">
        <h4 className="text-[#ff4e00] font-mono text-xs tracking-widest uppercase">Get in Touch</h4>
        <ul className="space-y-3 text-sm text-[#888]">
          <li><a href="mailto:hello@lexsi.ai" className="hover:text-white transition-colors">hello@lexsi.ai</a></li>
        </ul>
      </div>
    </div>
    
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-[#1f1f1f] text-xs text-[#666] font-mono">
      <div>© 2026 Lexsi. All rights reserved.</div>
      <div className="flex flex-wrap gap-4 md:gap-8">
        <a href="#" className="hover:text-white transition-colors">Terms and Conditions</a>
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Data and Protection Addendum</a>
        <a href="#" className="hover:text-white transition-colors">Payments and Refunds Policy</a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#ff4e00] selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Research />
        <Locations />
        <Models />
        <Opensource />
        <Papers />
      </main>
      <Footer />
    </div>
  );
}
