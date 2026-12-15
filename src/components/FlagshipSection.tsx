import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { YASHIR_FLAGSHIPS } from '../data/yashirData';
import { DisciplineCategory } from '../data/types';
import { ProjectWorldPreview } from './ProjectWorldPreview';

interface FlagshipSectionProps {
  onOpenProject: (slug: string) => void;
  onInspectImage: (src: string, caption: string) => void;
}

const CATEGORIES: Array<'All' | DisciplineCategory> = [
  'All',
  'Geospatial & AI',
  'Blockchain & Web3',
  'Spatial & 3D AI',
];

export function FlagshipSection({ onOpenProject, onInspectImage }: FlagshipSectionProps) {
  const [filter, setFilter] = useState<'All' | DisciplineCategory>('All');

  const visible =
    filter === 'All'
      ? YASHIR_FLAGSHIPS
      : YASHIR_FLAGSHIPS.filter((p) => p.category === filter);

  return (
    <section
      id="systems"
      className="py-24 md:py-32 border-b border-[#121614]/10 bg-[#F6F4EE]/90 relative z-10"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#121614]/12">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#0D6E4F] mb-3">
              02 · Flagship Systems
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#121614] leading-[1.06]">
              Six technical worlds{' '}
              <span className="font-serif italic font-normal text-[#C85A32]">
                built &amp; documented.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  filter === cat
                    ? 'bg-[#121614] text-[#F6F4EE]'
                    : 'bg-white border border-[#121614]/12 text-[#555C58] hover:border-[#0D6E4F] hover:text-[#121614]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Flagship Projects List */}
        <div className="divide-y divide-[#121614]/10">
          {visible.map((project, idx) => {
            const visualFirst = idx % 2 === 1;
            return (
              <article key={project.slug} className="py-14 md:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                  {/* Narrative */}
                  <div
                    className={`lg:col-span-5 flex flex-col justify-between ${
                      visualFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#555C58]">
                        <span className="font-bold" style={{ color: project.accent }}>
                          {project.index}
                        </span>
                        <span>/</span>
                        <span className="text-[#121614] font-medium">{project.category}</span>
                        <span>·</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="mt-4 font-display text-3xl md:text-4xl font-bold tracking-tight text-[#121614]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 font-serif italic text-xl text-[#555C58] leading-snug">
                        {project.subtitle}
                      </p>

                      <p className="mt-5 text-sm md:text-base text-[#555C58] leading-relaxed">
                        {project.summary}
                      </p>

                      {/* 2 Metrics */}
                      <div className="mt-7 grid grid-cols-2 gap-4 pt-6 border-t border-[#121614]/10">
                        {project.results.slice(0, 2).map((res) => (
                          <div key={res.label} className="rounded-xl bg-white p-3.5 border border-[#121614]/8">
                            <div
                              className="font-display text-2xl font-bold tabular-nums"
                              style={{ color: project.accent }}
                            >
                              {res.value}
                            </div>
                            <div className="text-xs font-medium text-[#121614] mt-0.5">
                              {res.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Stack chips */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 7).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#EDE9DF] text-[11px] font-mono text-[#121614]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-[#121614]/10 flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onOpenProject(project.slug)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#121614] hover:bg-[#0D6E4F] text-[#F6F4EE] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <span>Open Full Case Study</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      <span className="text-[11px] font-mono text-[#555C58]">{project.role}</span>
                    </div>
                  </div>

                  {/* Visual Stage */}
                  <div
                    className={`lg:col-span-7 ${
                      visualFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <ProjectWorldPreview
                      project={project}
                      onInspectImage={onInspectImage}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
