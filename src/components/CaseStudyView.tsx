import { ArrowLeft, ArrowRight, CheckCircle2, Expand } from 'lucide-react';
import { FlagshipSystem } from '../data/types';
import { YASHIR_FLAGSHIPS } from '../data/yashirData';

interface CaseStudyViewProps {
  project: FlagshipSystem;
  onBackHome: (sectionId?: string) => void;
  onOpenProject: (slug: string) => void;
  onInspectImage: (src: string, caption: string) => void;
}

export function CaseStudyView({
  project,
  onBackHome,
  onOpenProject,
  onInspectImage,
}: CaseStudyViewProps) {
  const idx = YASHIR_FLAGSHIPS.findIndex((p) => p.slug === project.slug);
  const nextProject = YASHIR_FLAGSHIPS[(idx + 1) % YASHIR_FLAGSHIPS.length];

  return (
    <article className="pt-24 pb-24 bg-[#F6F4EE] relative z-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <button
          type="button"
          onClick={() => onBackHome('systems')}
          className="inline-flex items-center gap-2 text-xs font-mono text-[#0D6E4F] hover:text-[#121614] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Flagship Systems</span>
        </button>

        {/* Hero Block */}
        <header className="pb-12 border-b border-[#121614]/12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#555C58]">
            <span className="font-bold" style={{ color: project.accent }}>
              CASE {project.index}
            </span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.context}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="mt-4 font-display text-4xl md:text-6xl font-extrabold text-[#121614] tracking-tight">
            {project.title}
          </h1>
          <p className="mt-4 font-serif italic text-2xl md:text-3xl text-[#555C58]">
            {project.heroStatement}
          </p>

          {/* Results grid */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {project.results.map((r) => (
              <div key={r.label} className="atelier-card rounded-2xl p-5">
                <div
                  className="font-display text-3xl font-bold tabular-nums"
                  style={{ color: project.accent }}
                >
                  {r.value}
                </div>
                <div className="text-xs font-bold text-[#121614] mt-1">{r.label}</div>
                {r.context && (
                  <div className="text-[11px] text-[#555C58] mt-1 leading-snug">{r.context}</div>
                )}
              </div>
            ))}
          </div>
        </header>

        {/* Problem & Solution */}
        <section className="py-12 grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-[#121614]/12">
          <div className="atelier-card rounded-2xl p-7">
            <div className="font-mono text-xs uppercase text-[#C85A32] mb-2">01 · Problem</div>
            <p className="text-sm md:text-base text-[#555C58] leading-relaxed">{project.problem}</p>
          </div>
          <div className="atelier-card rounded-2xl p-7">
            <div className="font-mono text-xs uppercase text-[#0D6E4F] mb-2">
              02 · Engineered Solution
            </div>
            <p className="text-sm md:text-base text-[#121614] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </section>

        {/* Architecture */}
        <section className="py-12 border-b border-[#121614]/12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#121614] mb-6">
            System Architecture
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {project.architecture.map((node) => (
              <div key={node.stage} className="atelier-card rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[11px] text-[#0D6E4F]">{node.stage}</div>
                  <h3 className="mt-2 font-display text-base font-bold text-[#121614]">
                    {node.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#555C58] leading-relaxed">{node.detail}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#121614]/8 font-mono text-[11px] text-[#C85A32]">
                  {node.badge}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Challenges & Tech Stack */}
        <section className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 border-b border-[#121614]/12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-[#121614] mb-4">
              Key Engineering Challenges
            </h2>
            <ul className="space-y-3">
              {project.challenges.map((c) => (
                <li key={c} className="flex items-start gap-3 text-sm text-[#555C58]">
                  <CheckCircle2 className="w-4 h-4 text-[#0D6E4F] mt-0.5 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-[#121614] mb-4">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1.5 rounded-lg bg-white border border-[#121614]/10 text-xs font-mono text-[#121614]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-[#121614] mb-6">
            Visual Evidence &amp; Product Captures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.screenshots.map((shot) => (
              <figure key={shot.src} className="atelier-card rounded-2xl overflow-hidden group">
                <div className="relative aspect-[16/10] bg-[#EDE9DF]">
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    className="w-full h-full object-cover object-top"
                  />
                  <button
                    type="button"
                    onClick={() => onInspectImage(shot.src, shot.caption)}
                    className="absolute top-3 right-3 p-2 rounded-lg bg-[#121614]/80 text-white hover:bg-[#0D6E4F] cursor-pointer"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                </div>
                <figcaption className="p-4 text-xs text-[#555C58]">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Next Project */}
        <div className="mt-8 pt-8 border-t border-[#121614]/12 flex items-center justify-between">
          <span className="font-mono text-xs text-[#555C58]">NEXT CASE STUDY</span>
          <button
            type="button"
            onClick={() => onOpenProject(nextProject.slug)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#121614] hover:bg-[#0D6E4F] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
