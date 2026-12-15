import { ArrowDownRight, Download, Github, Linkedin, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { YASHIR_PROFILE } from '../data/yashirData';

interface HeroAtelierProps {
  onExploreSystems: () => void;
  onExploreStudio: () => void;
}

export function HeroAtelier({ onExploreSystems, onExploreStudio }: HeroAtelierProps) {
  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 border-b border-[#121614]/10 topo-grid-bg"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#121614]/12 text-xs font-mono text-[#0D6E4F] mb-6 shadow-xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#0D6E4F] animate-pulse" />
              <span>24.86°N 67.00°E · KARACHI &amp; JAMSHORO</span>
              <span className="text-[#121614]/25">|</span>
              <span className="text-[#C85A32]">MLSA BETA · MUET ’26</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="font-display text-4xl sm:text-5xl lg:text-[64px] font-extrabold tracking-[-0.03em] text-[#121614] leading-[1.02]"
            >
              Engineering{' '}
              <span className="font-serif italic font-normal text-[#0D6E4F]">
                satellite intelligence,
              </span>{' '}
              blockchain trust &amp;{' '}
              <span className="font-serif italic font-normal text-[#C85A32]">
                human-grade
              </span>{' '}
              software.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="mt-6 text-base md:text-lg text-[#555C58] max-w-2xl leading-relaxed"
            >
              I&apos;m <strong className="text-[#121614] font-semibold">{YASHIR_PROFILE.fullName}</strong> — a
              Data Engineer, AI/ML Researcher, Full-Stack Web Developer &amp; Brand Designer. From
              Sentinel-2 CNN land cover pipelines at <strong>SUPARCO</strong> and banking QA at{' '}
              <strong>Bank Alfalah</strong> to Ethereum Sepolia supply-chain ledgers and{' '}
              <strong>150+ client deliveries</strong>, I build systems where rigorous data meets
              sharp visual craft.
            </motion.p>

            {/* Primary Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={onExploreSystems}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0D6E4F] hover:bg-[#09533b] text-[#F6F4EE] text-sm font-semibold transition-all shadow-lg shadow-[#0D6E4F]/20 cursor-pointer"
              >
                <span>Explore 6 Flagship Systems</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onExploreStudio}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-[#EDE9DF] border border-[#121614]/15 text-[#121614] text-sm font-semibold transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#C85A32]" />
                <span>Graphics &amp; UI/UX Studio</span>
              </button>

              <a
                href={YASHIR_PROFILE.docs.dataEngineerCv}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#121614]/15 bg-white/70 hover:border-[#0D6E4F] text-xs font-mono text-[#121614] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#0D6E4F]" />
                <span>Data Eng CV</span>
              </a>

              <a
                href={YASHIR_PROFILE.docs.dataWebCv}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#121614]/15 bg-white/70 hover:border-[#0D6E4F] text-xs font-mono text-[#121614] transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>Data &amp; Web CV</span>
              </a>
            </motion.div>

            {/* Social Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-5 text-xs font-mono text-[#555C58]">
              <a
                href={YASHIR_PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#0D6E4F] transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>github.com/YashirZaidi</span>
              </a>
              <a
                href={YASHIR_PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#0D6E4F] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>linkedin.com/in/syedyashir</span>
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C85A32]" />
                <span>{YASHIR_PROFILE.location}</span>
              </span>
            </div>
          </div>

          {/* Right Portrait & Telemetry Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="atelier-card rounded-3xl p-5 md:p-6 relative"
            >
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#121614]/10 font-mono text-[11px] text-[#555C58]">
                <span>DOSSIER // SYED YASHIR RAZA</span>
                <span className="px-2 py-0.5 rounded-full bg-[#0D6E4F]/10 text-[#0D6E4F] font-medium">
                  CGPA 3.65 · MUET
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden bg-[#EDE9DF] aspect-[4/4.2]">
                <img
                  src={YASHIR_PROFILE.portrait}
                  alt={YASHIR_PROFILE.fullName}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#121614]/88 backdrop-blur-md text-[#F6F4EE] p-3.5 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-mono text-[#7CE4B8]">
                      SUPARCO · BANK ALFALAH · SAINCUBE
                    </div>
                    <div className="text-xs font-medium mt-0.5">
                      Data Pipelines, Spatial AI &amp; Brand Systems
                    </div>
                  </div>
                  <span className="shrink-0 px-2.5 py-1 rounded-lg bg-[#C85A32] text-white font-mono text-[11px] font-semibold">
                    4.9 ★ Fiverr
                  </span>
                </div>
              </div>

              {/* 4 Compact Stat Cells */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                {YASHIR_PROFILE.heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl bg-[#F6F4EE] border border-[#121614]/8 p-3.5"
                  >
                    <div className="font-display text-2xl font-bold text-[#121614] tabular-nums">
                      {stat.value}
                    </div>
                    <div className="text-[11px] text-[#555C58] leading-snug mt-1">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
