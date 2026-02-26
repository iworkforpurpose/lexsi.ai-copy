import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckSquare, Github } from 'lucide-react';

const PlusButtonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="none">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10 4.16669V5.83335H11.6667V7.50002H13.3334V9.16669H3.33337V10.8334H13.3334V12.5H11.6667V14.1667H10V15.8334H11.6667V14.1667H13.3334V12.5H15V10.8334H16.6667V9.16669H15V7.50002H13.3334V5.83335H11.6667V4.16669H10Z"
      fill="currentColor"
    />
  </svg>
);

type LexsiAnimatedButtonProps = {
  label: string;
  href?: string;
  variant?: 'primary' | 'secondary' | 'text';
  className?: string;
  icon?: () => React.ReactNode;
};

const LexsiAnimatedButton = ({
  label,
  href,
  variant = 'primary',
  className = '',
  icon = PlusButtonIcon,
}: LexsiAnimatedButtonProps) => {
  const isSecondaryTone = variant === 'secondary' || variant === 'text';
  const classes = `lexsi-btn ${variant === 'secondary' ? 'is-secondary' : ''} ${variant === 'text' ? 'is-text' : ''} ${className}`.trim();
  const content = (
    <>
      <span className="lexsi-btn-text">{label}</span>
      <span className={`lexsi-btn-icon ${isSecondaryTone ? 'is-secondary' : ''}`} aria-hidden="true">
        <span className={`lexsi-btn-icon-embed ${isSecondaryTone ? 'is-secondary' : ''}`}>
          {icon()}
        </span>
        <span className={`lexsi-btn-icon-embed lexsi-btn-icon-embed-alt ${isSecondaryTone ? 'is-secondary' : ''}`}>
          {icon()}
        </span>
      </span>
      <span className="lexsi-btn-corners" aria-hidden="true">
        <span className="lexsi-btn-corner">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" fill="none">
            <path d="M0 8V0H8" stroke="currentColor" />
          </svg>
        </span>
        <span className="lexsi-btn-corner lexsi-btn-corner-tr">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" fill="none">
            <path d="M0 8V0H8" stroke="currentColor" />
          </svg>
        </span>
        <span className="lexsi-btn-corner lexsi-btn-corner-bl">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" fill="none">
            <path d="M0 8V0H8" stroke="currentColor" />
          </svg>
        </span>
        <span className="lexsi-btn-corner lexsi-btn-corner-br">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8" fill="none">
            <path d="M0 8V0H8" stroke="currentColor" />
          </svg>
        </span>
      </span>
    </>
  );

  if (href) {
    return <a href={href} className={classes}>{content}</a>;
  }

  return <button type="button" className={classes}>{content}</button>;
};

const Navbar = () => (
  <nav className="lexsi-nav">
    <div className="lexsi-wrap lexsi-nav-inner">
      <a href="/" aria-label="Lexsi Home" className="lexsi-brand">
        <img
          src="https://cdn.prod.website-files.com/68ffda447d877eb44580fee2/6900589b301f0d687815c381_Lexsi%20Logo.svg"
          alt="Lexsi Logo"
          width={120}
          height={20}
          className="lexsi-brand-logo"
        />
      </a>
      <LexsiAnimatedButton label="Contact Us" href="/contact-us" />
    </div>
  </nav>
);

const Hero = () => (
  <section className="lexsi-home-header">
    <div className="lexsi-nav-spacer" />
    <div className="lexsi-home-content-wrap">
      <div className="lexsi-container">
        <div className="lexsi-home-content">
          <h1>The AI Engineering Layer That Will Define How Machines Think for the Next Century.</h1>
        </div>
      </div>
    </div>
    <div className="lexsi-home-bg">
      <img
        src="/lexsi.jpeg"
        alt="Person standing in a grassy field overlooking a futuristic city under sunset clouds."
        className="lexsi-home-bg-img"
      />
      <div className="lexsi-home-overlay" />
    </div>
  </section>
);

const Research = () => {
  const paragraphRefs = useRef<Array<HTMLParagraphElement | null>>([]);
  const copyRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const splitTextIntoLines = (element: HTMLSpanElement) => {
      const originalText = element.dataset.originalText ?? element.textContent ?? '';
      element.dataset.originalText = originalText;

      const words = originalText.match(/\S+\s*/g);
      if (!words || words.length === 0) {
        element.innerHTML = '';
        return;
      }

      element.innerHTML = '';
      const wordNodes = words.map((word) => {
        const wordSpan = document.createElement('span');
        wordSpan.className = 'research-reading-word';
        wordSpan.textContent = word;
        element.appendChild(wordSpan);
        return wordSpan;
      });

      const lines: string[] = [];
      let currentTop: number | null = null;
      let buffer = '';

      wordNodes.forEach((wordNode) => {
        const top = Math.round(wordNode.offsetTop);
        if (currentTop === null) {
          currentTop = top;
        }

        if (top !== currentTop) {
          lines.push(buffer);
          buffer = wordNode.textContent ?? '';
          currentTop = top;
          return;
        }

        buffer += wordNode.textContent ?? '';
      });

      if (buffer.length > 0) {
        lines.push(buffer);
      }

      element.innerHTML = '';
      const fragment = document.createDocumentFragment();
      lines.forEach((lineText, lineIndex) => {
        const line = document.createElement('span');
        line.className = 'research-reading-line';
        line.textContent = lineText.trimEnd();
        line.dataset.lineIndex = String(lineIndex);
        fragment.appendChild(line);
      });
      element.appendChild(fragment);
    };

    const splitAllParagraphLines = () => {
      copyRefs.current.forEach((copy) => {
        if (!copy) return;
        splitTextIntoLines(copy);
      });
    };

    splitAllParagraphLines();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      paragraphRefs.current.forEach((paragraph, index) => {
        if (!paragraph) return;
        const bullet = paragraph.querySelector<HTMLElement>('.research-reading-bullet');
        if (bullet) {
          bullet.style.opacity = '1';
        }

        const copy = copyRefs.current[index];
        const lines = copy?.querySelectorAll<HTMLElement>('.research-reading-line') ?? [];
        if (lines.length > 0) {
          lines.forEach((line) => {
            line.style.opacity = '1';
            line.style.color = '#ffffff';
          });
        } else if (copy) {
          copy.style.opacity = '1';
          copy.style.color = '#ffffff';
        }
      });
      return;
    }

    let ticking = false;

    const updateParagraphOpacity = () => {
      const viewportHeight = window.innerHeight;
      const paragraphFadeStart = viewportHeight * 0.9;
      const paragraphFadeEnd = viewportHeight * 0.28;

      paragraphRefs.current.forEach((paragraph, index) => {
        if (!paragraph) return;

        const copy = copyRefs.current[index];
        if (!copy) return;

        const paragraphRect = paragraph.getBoundingClientRect();
        const paragraphProgressRaw = (paragraphFadeStart - paragraphRect.top) / (paragraphFadeStart - paragraphFadeEnd);
        const paragraphProgress = Math.max(0, Math.min(1, paragraphProgressRaw));

        const lines = copy.querySelectorAll<HTMLElement>('.research-reading-line');
        let maxLineProgress = 0;

        if (lines.length === 0) {
          const opacity = 0.08 + paragraphProgress * 0.92;
          const tone = Math.round(160 + (255 - 160) * paragraphProgress);

          copy.style.opacity = paragraphProgress >= 0.999 ? '1' : opacity.toFixed(3);
          copy.style.color = paragraphProgress >= 0.999 ? '#ffffff' : `rgb(${tone}, ${tone}, ${tone})`;
          maxLineProgress = paragraphProgress;
        } else {
          lines.forEach((line) => {
            const lineCount = lines.length;
            const lineIndex = Number(line.dataset.lineIndex ?? '0');
            const segmentStart = lineIndex / lineCount;
            const segmentEnd = (lineIndex + 1) / lineCount;
            const localProgressRaw = (paragraphProgress - segmentStart) / (segmentEnd - segmentStart);
            const localProgress = Math.max(0, Math.min(1, localProgressRaw));
            const opacity = 0.08 + localProgress * 0.92;
            const tone = Math.round(160 + (255 - 160) * localProgress);

            line.style.opacity = localProgress >= 0.999 ? '1' : opacity.toFixed(3);
            line.style.color = localProgress >= 0.999 ? '#ffffff' : `rgb(${tone}, ${tone}, ${tone})`;
            maxLineProgress = Math.max(maxLineProgress, localProgress);
          });
        }

        const bullet = paragraph.querySelector<HTMLElement>('.research-reading-bullet');
        if (bullet) {
          const bulletOpacity = 0.24 + maxLineProgress * 0.76;
          bullet.style.opacity = bulletOpacity.toFixed(3);
        }
      });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateParagraphOpacity();
        ticking = false;
      });
    };

    const onResize = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        splitAllParagraphLines();
        updateParagraphOpacity();
        ticking = false;
      });
    };

    updateParagraphOpacity();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let active = true;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!active) return;
        splitAllParagraphLines();
        updateParagraphOpacity();
      });
    }

    return () => {
      active = false;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="border-t border-dashed border-[#1f1f1f] relative">
      <div className="absolute inset-0 bg-dot-pattern opacity-30 pointer-events-none"></div>

      <div className="lexsi-section-shell">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-8 relative z-10">
          <div className="md:col-span-2 space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <CheckSquare className="text-[#ff4e00]" size={24} />
              <h2 className="text-2xl font-serif">Research</h2>
            </div>

            <div className="space-y-6 text-[#a0a0a0] text-sm md:text-base leading-relaxed max-w-3xl">
              <p ref={(element) => { paragraphRefs.current[0] = element; }} className="flex gap-4 research-reading-paragraph">
                <span className="research-reading-bullet text-[#ff4e00] mt-1">•</span>
                <span ref={(element) => { copyRefs.current[0] = element; }} className="research-reading-copy">At Lexsi Labs, we believe that the next great leap in Safe Superintelligence will not come from larger models alone — but from making intelligence understandable, aligned, and safe. Our mission is to build the scientific and engineering foundations for AI systems that can reason deeply, transparently, learn responsibly, and act in ways that remain aligned with human values, even as they scale.</span>
              </p>
              <p ref={(element) => { paragraphRefs.current[1] = element; }} className="flex gap-4 research-reading-paragraph">
                <span className="research-reading-bullet text-[#ff4e00] mt-1">•</span>
                <span ref={(element) => { copyRefs.current[1] = element; }} className="research-reading-copy">To achieve this, we are developing a comprehensive research stack that integrates alignment theory, interpretability science, and agentic autonomy into a single continuum — from how models learn, to how they explain, evaluate, and improve themselves. While we solve these, our fundamentals remain to publish and contribute openly.</span>
              </p>
              <p ref={(element) => { paragraphRefs.current[2] = element; }} className="flex gap-4 research-reading-paragraph">
                <span className="research-reading-bullet text-[#ff4e00] mt-1">•</span>
                <span ref={(element) => { copyRefs.current[2] = element; }} className="research-reading-copy">This research from Lexsi labs should translate directly into the platform, Lexsi.ai . The same components—efficient RL, MI-pruning, safety-aware fine-tuning, unlearning, interpretable telemetry, and the AI Engineer loop—power our alignment infrastructure and agentic platform. Teams get reproducible pipelines; serveless, multi-cloud, managed or on-prem deployment; continuous evaluation dashboards; governance audit logs; red-teaming harnesses; and policy packs that compile into executable constraints at inference time. The outcome is practical: faster iteration, lower training cost, narrower failure modes, and systems that can improve themselves while remaining accountable.</span>
              </p>
              <p ref={(element) => { paragraphRefs.current[3] = element; }} className="flex gap-4 research-reading-paragraph">
                <span className="research-reading-bullet text-[#ff4e00] mt-1">•</span>
                <span ref={(element) => { copyRefs.current[3] = element; }} className="research-reading-copy">Our north star is simple and hard: make alignment and interpretability an inherent property of intelligence—and create an autonomous AI engineer to build, ship, and maintain it.</span>
              </p>
            </div>
          </div>

          <div className="flex justify-center items-start pt-12">
            <img
              src="https://cdn.prod.website-files.com/68ffda447d877eb44580fee2/690754b4ad50d9bd766443a5_Clove%20Leaf.png"
              alt="Pixelated white four-leaf clover icon inside two concentric circular borders on a dark background."
              className="w-52 h-auto max-w-full object-contain"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Locations = () => (
  <section className="border-t border-dashed border-[#1f1f1f]">
    <div className="lexsi-section-shell py-8">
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
            <img src="https://cdn.prod.website-files.com/68ffda447d877eb44580fee2/69007ac183c89bb9212aedbc_Paris.webp" alt="Paris" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
          </div>
          <div className="font-mono text-sm">1. Paris</div>
        </div>
        <div className="space-y-3">
          <div className="aspect-[4/3] bg-[#111] overflow-hidden">
            <img src="https://cdn.prod.website-files.com/68ffda447d877eb44580fee2/69007abf1fe6ec061a00392a_Mumbai.webp" alt="Mumbai" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
          </div>
          <div className="font-mono text-sm">2. Mumbai</div>
        </div>
        <div className="space-y-3">
          <div className="aspect-[4/3] bg-[#111] overflow-hidden">
            <img src="https://cdn.prod.website-files.com/68ffda447d877eb44580fee2/69007ac02aa8c905a04bd826_London.webp" alt="London" className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
          </div>
          <div className="font-mono text-sm">3. London</div>
        </div>
      </div>

      <div className="flex justify-center">
        <LexsiAnimatedButton
          label="Explore Roles"
          variant="secondary"
          className="text-sm uppercase tracking-widest"
          icon={() => <ArrowRight size={14} />}
        />
      </div>
    </div>
  </section>
);

const Models = () => {
  const [activeTab, setActiveTab] = useState('ORION-MSP');
  
  return (
    <section className="lexsi-models-section border-t border-dashed border-[#1f1f1f]">
      <div className="lexsi-section-shell">
        <div className="lexsi-models-intro-block">
          <div className="lexsi-models-intro text-style-balance">
            <div className="lexsi-models-eyebrow">
              <div className="lexsi-models-eyebrow-mark">//</div>
              <div>Research</div>
            </div>
            <h2 className="lexsi-models-intro-title">Specialized Models:</h2>
            <p className="lexsi-models-intro-description">
              As part of our mission to enable <strong>safe and trustworthy superintelligence</strong>, we are developing a suite of <strong>specialized foundation models</strong> — including <strong>tabular, reasoning, and perception models</strong> — that extend the capabilities of our <strong>AI research stack</strong>. These models are designed to provide deep understanding, contextual reasoning, and adaptive learning across domains, ensuring that intelligent systems remain <strong>aligned, interpretable, and controllable</strong> at scale.
            </p>
          </div>
        </div>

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
              <LexsiAnimatedButton
                label="Try Now"
                href="https://huggingface.co/Lexsi/Orion-MSP"
                variant="text"
                className="text-sm"
              />
            </div>
          </div>

          <div className="bg-[#0a0a0a] p-8 flex flex-col">
            <div className="flex-grow flex items-center justify-center relative bg-white">
              <img
                src="https://cdn.prod.website-files.com/68ffda447d877eb44580fee2/690b6b2db3479befbad4d243_Overall%20Benchmarking.svg"
                alt="Orion-MSP overall benchmarking"
                className="relative z-10 w-full h-auto max-h-[26rem] object-contain"
              />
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
      </div>
    </section>
  );
};

const Opensource = () => {
  const [activeOssId, setActiveOssId] = useState<'tt' | 'dlb' | 'xai-evals'>('tt');

  useEffect(() => {
    const sectionIds: Array<'tt' | 'dlb' | 'xai-evals'> = ['tt', 'dlb', 'xai-evals'];

    const updateActiveSection = () => {
      const viewportTrigger = window.innerHeight * 0.32;
      let current: 'tt' | 'dlb' | 'xai-evals' = 'tt';

      sectionIds.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (!section) return;
        if (section.getBoundingClientRect().top <= viewportTrigger) {
          current = sectionId;
        }
      });

      setActiveOssId(current);
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActiveSection();
        ticking = false;
      });
    };

    updateActiveSection();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section className="border-t border-dashed border-[#1f1f1f]">
      <div className="lexsi-section-shell">
        <div className="py-8 border-b border-[#1f1f1f] flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div className="max-w-3xl">
            <div className="text-[#ff4e00] font-mono text-sm mb-4">// OSS</div>
            <h2 className="text-4xl font-serif mb-6">Opensource</h2>
            <p className="text-[#888] text-sm leading-relaxed">
              As part of our mission, our strategy is to opensource all our core components of the platform and build the stack optimized for specialized use cases. We designed these tools to solve some fundamental challenges around the focus areas which include Mechanistic Interpretability, Alignment, Reinforcement Learning, Unlearning, and Tabular Foundational Models (TFMs).
            </p>
          </div>
          <LexsiAnimatedButton
            label="View Github"
            variant="secondary"
            className="text-sm uppercase tracking-widest whitespace-nowrap"
            icon={() => <Github size={14} />}
          />
        </div>

        <div className="lexsi-oss-wrapper">
          <div className="lexsi-oss-left">
            <div className="lexsi-oss-anchor-wrap">
              <a href="#tt" className={`lexsi-oss-anchor-link ${activeOssId === 'tt' ? 'is-active' : ''}`}>
                <div className="lexsi-oss-anchor-number">
                  <div className="lexsi-oss-anchor-number-text">01</div>
                  <span className="lexsi-oss-anchor-bg-circle" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19.75" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                    </svg>
                  </span>
                </div>
                <span className="text-sm font-medium">TabTune(TT)</span>
              </a>
              <a href="#dlb" className={`lexsi-oss-anchor-link ${activeOssId === 'dlb' ? 'is-active' : ''}`}>
                <div className="lexsi-oss-anchor-number">
                  <div className="lexsi-oss-anchor-number-text">02</div>
                  <span className="lexsi-oss-anchor-bg-circle" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19.75" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                    </svg>
                  </span>
                </div>
                <span className="text-sm">DLBacktrace (DLB)</span>
              </a>
              <a href="#xai-evals" className={`lexsi-oss-anchor-link ${activeOssId === 'xai-evals' ? 'is-active' : ''}`}>
                <div className="lexsi-oss-anchor-number">
                  <div className="lexsi-oss-anchor-number-text">03</div>
                  <span className="lexsi-oss-anchor-bg-circle" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" fill="none">
                      <circle cx="20" cy="20" r="19.75" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
                    </svg>
                  </span>
                </div>
                <span className="text-sm">XAI Evals</span>
              </a>
            </div>
          </div>

          <div className="lexsi-oss-right">
            <div id="tt" className="lexsi-oss-block">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <h3 className="text-2xl font-serif">TabTune(TT)</h3>
                <div className="flex flex-wrap gap-4 font-mono text-xs text-white underline decoration-[#333] underline-offset-4">
                  <a href="#" className="hover:text-[#ff4e00]">Github</a>
                  <a href="#" className="hover:text-[#ff4e00]">arXiv</a>
                  <a href="#" className="hover:text-[#ff4e00]">Tutorials</a>
                  <a href="#" className="hover:text-[#ff4e00]">Announcement</a>
                </div>
              </div>
              <p className="text-[#888] text-sm max-w-2xl leading-relaxed">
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

            <div id="dlb" className="lexsi-oss-block">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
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

            <div id="xai-evals" className="lexsi-oss-block is-last">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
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
      </div>
    </section>
  );
};

const papers = [
  {
    title: "AlignTune: Modular Toolkit for Post-Training Alignment of Large Language Models",
    date: "February 23, 2026",
    href: "https://www.lexsi.ai/resources/research-papers/aligntune-modular-toolkit-for-post-training-alignment-of-large-language-models"
  },
  {
    title: "Beyond Uniform Credit: Causal Credit Assignment for Policy Optimization",
    date: "February 13, 2026",
    href: "https://www.lexsi.ai/resources/research-papers/beyond-uniform-credit-causal-credit-assignment-for-policy-optimization"
  },
  {
    title: "Beyond KL Divergence: Policy Optimization with Flexible Bregman Divergences for LLM Reasoning",
    date: "February 4, 2026",
    href: "https://www.lexsi.ai/resources/research-papers/beyond-kl-divergence-policy-optimization-with-flexible-bregman-divergences-for-llm-reasoning"
  },
  {
    title: "C -ΔΘ: Circuit-Restricted Weight Arithmetic for Selective Refusal",
    date: "February 4, 2026",
    href: "https://www.lexsi.ai/resources/research-papers/c--dth-circuit-restricted-weight-arithmetic-for-selective-refusal"
  },
  {
    title: "Orion-Bix: Bi-Axial Attention for Tabular In-Context Learning",
    date: "November 28, 2025",
    href: "https://www.lexsi.ai/resources/research-papers/orion-bix-bi-axial-attention-for-tabular-in-context-learning"
  },
  {
    title: "Orion-MSP: Multi-Scale Sparse Attention for Tabular In-Context Learning",
    date: "November 4, 2025",
    href: "https://www.lexsi.ai/resources/research-papers/orion-msp-multi-scale-sparse-attention-for-tabular-in-context-learning"
  },
  {
    title: "TabTune: A Unified Library for Inference and Fine-Tuning Tabular Foundation Models",
    date: "November 4, 2025",
    href: "https://www.lexsi.ai/resources/research-papers/tabtune-a-unified-library-for-inference-and-fine-tuning-tabular-foundation-models"
  },
  {
    title: "Interpretability as Alignment: Making Internal Understanding a Design Principle",
    date: "September 10, 2025",
    href: "https://www.lexsi.ai/resources/research-papers/interpretability-as-alignment-making-internal-understanding-a-design-principle"
  },
  {
    title: "Interpretability-Aware Pruning for Efficient Medical Image Analysis",
    date: "July 29, 2025",
    href: "https://www.lexsi.ai/resources/research-papers/interpretability-aware-pruning-for-efficient-medical-image-analysis"
  },
  {
    title: "xai_evals : A Framework for Evaluating Post-Hoc Local Explanation Methods",
    date: "February 18, 2025",
    href: "https://www.lexsi.ai/resources/research-papers/xai-evals-a-framework-for-evaluating-post-hoc-local-explanation-methods"
  },
  {
    title: "Bridging the Gap in XAI—The Need for Reliable Metrics in Explainability and Compliance",
    date: "February 12, 2025",
    href: "https://www.lexsi.ai/resources/research-papers/bridging-the-gap-in-xai--the-need-for-reliable-metrics-in-explainability-and-compliance"
  },
  {
    title: "DLBacktrace: Model Agnostic Explainability For Any Deep Learning Models",
    date: "November 20, 2024",
    href: "https://www.lexsi.ai/resources/research-papers/dlbacktrace-a-model-agnostic-explainability-for-any-deep-learning-models"
  }
];

const Papers = () => (
  <section className="lexsi-publications border-t border-dashed border-[#1f1f1f]">
    <div className="lexsi-section-shell">
      <div className="lexsi-publications-grid">
        <div className="lexsi-publications-left">
          <div className="lexsi-publications-eyebrow">
            <span className="lexsi-publications-eyebrow-mark">//</span>
            <span>Publications</span>
          </div>
          <h2 className="lexsi-publications-title">Research Papers</h2>
          <div className="lexsi-publications-cta">
            <LexsiAnimatedButton
              label="View All"
              href="https://www.lexsi.ai/resources/research-papers"
              variant="text"
              className="text-sm"
            />
          </div>
        </div>

        <div className="lexsi-publications-right">
          {papers.map((paper) => (
            <a key={paper.title} href={paper.href} target="_blank" rel="noreferrer" className="lexsi-publication-tile">
              <div className="lexsi-publication-content">
                <div className="lexsi-publication-meta">
                  <span className="lexsi-publication-category">Research</span>
                </div>
                <h3 className="lexsi-publication-headline">{paper.title}</h3>
                <div className="lexsi-publication-date">{paper.date}</div>
              </div>
              <span className="lexsi-publication-icon" aria-hidden="true">
                <span className="lexsi-publication-icon-embed">
                  <PlusButtonIcon />
                </span>
                <span className="lexsi-publication-icon-embed lexsi-publication-icon-embed-alt">
                  <PlusButtonIcon />
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Cta = () => (
  <section className="lexsi-cta-section">
    <div className="lexsi-cta-content">
      <div className="lexsi-section-shell">
        <div className="lexsi-cta-copy">
          <h2 className="lexsi-cta-title">
            Building or Deploying
            <br />
            AI Solutions for
            <br />
            Mission-Critical
            <br />
            Use Cases?
          </h2>
          <p className="lexsi-cta-description">
            Work with Lexsi Labs to leverage the frontier AI research in building ‘AI’ that is interpretable, aligned, and safe to scale.
          </p>
          <div className="lexsi-cta-button">
            <LexsiAnimatedButton label="Learn More" href="/contact-us" />
          </div>
        </div>
      </div>
    </div>
    <div className="lexsi-cta-bg">
      <img
        src="https://cdn.prod.website-files.com/68ffda447d877eb44580fee2/6909372ef4aa4b9a5975c418_Lexsi%20CTA%20BG.webp"
        alt="Person sitting on a grassy hill watching a futuristic city skyline at sunset."
        className="lexsi-cta-bg-img"
      />
      <div className="lexsi-cta-bg-overlay" />
    </div>
  </section>
);

const Footer = () => (
  <footer className="border-t border-dashed border-[#1f1f1f]">
    <div className="lexsi-section-shell lexsi-footer-shell">
      <div className="lexsi-footer-top">
        <div className="lexsi-footer-left">
          <a href="/" className="lexsi-footer-logo-link" aria-label="Lexsi Home">
            <img
              src="https://cdn.prod.website-files.com/68ffda447d877eb44580fee2/6900589b301f0d687815c381_Lexsi%20Logo.svg"
              alt="Lexsi Logo"
              width={140}
              height={24}
              className="lexsi-footer-logo"
            />
          </a>
          <p className="lexsi-footer-description">
            Lexsi Labs is dedicated to building the foundations for Safe Superintelligence — uniting alignment theory, interpretability science, and agentic autonomy into one research continuum to make AI aligned, interpretable and fit for the future.
          </p>
        </div>

        <div className="lexsi-footer-right">
          <div className="lexsi-footer-col">
            <h4 className="lexsi-footer-title">Navigation</h4>
            <ul className="lexsi-footer-links">
              <li><a href="/" className="lexsi-footer-link">Home</a></li>
              <li><a href="https://app.screenloop.com/careers/aryaxai/" target="_blank" rel="noreferrer" className="lexsi-footer-link">Careers</a></li>
              <li><a href="/contact-us" className="lexsi-footer-link">Contact Us</a></li>
            </ul>
          </div>

          <div className="lexsi-footer-col">
            <h4 className="lexsi-footer-title">Resources</h4>
            <ul className="lexsi-footer-links">
              <li><a href="https://www.lexsi.ai/resources" className="lexsi-footer-link">All Resources</a></li>
              <li><a href="https://www.lexsi.ai/resources/articles" className="lexsi-footer-link">Articles</a></li>
              <li><a href="https://www.lexsi.ai/resources/research-papers" className="lexsi-footer-link">Research Papers</a></li>
            </ul>
          </div>

          <div className="lexsi-footer-col">
            <h4 className="lexsi-footer-title">SOCIALS</h4>
            <ul className="lexsi-footer-links">
              <li><a href="https://x.com/Lexsi_labs" target="_blank" rel="noreferrer" className="lexsi-footer-link">Twitter</a></li>
              <li><a href="https://www.linkedin.com/company/lexsi-labs/" target="_blank" rel="noreferrer" className="lexsi-footer-link">LinkedIn</a></li>
            </ul>
          </div>

          <div className="lexsi-footer-col">
            <h4 className="lexsi-footer-title">Get in touch</h4>
            <ul className="lexsi-footer-links">
              <li><a href="mailto:hello@lexsi.ai" className="lexsi-footer-link">hello@lexsi.ai</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="lexsi-footer-bottom">
        <div className="lexsi-footer-bottom-text">© 2026 Lexsi. All rights reserved.</div>
        <div className="lexsi-footer-legal">
          <a href="#" className="lexsi-footer-legal-link">Terms and Conditions</a>
          <a href="#" className="lexsi-footer-legal-link">Privacy Policy</a>
          <a href="#" className="lexsi-footer-legal-link">Data and Protection Addendum</a>
          <a href="#" className="lexsi-footer-legal-link">Payments and Refunds Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen text-white selection:bg-[#ff4b0a] selection:text-white">
      <div className="lexsi-page-lines-wrapper" aria-hidden="true">
        <div className="lexsi-page-lines" />
      </div>
      <Navbar />
      <main>
        <Hero />
        <Research />
        <Locations />
        <Models />
        <Opensource />
        <Papers />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
