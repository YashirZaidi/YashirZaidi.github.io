import { useState } from 'react';
import { Expand, ExternalLink, Palette } from 'lucide-react';
import { YASHIR_ARCHIVE, YASHIR_GRAPHIC_PLATES, YASHIR_PROFILE } from '../data/yashirData';

interface GraphicsAndArchiveSectionProps {
  onInspectImage: (src: string, caption: string) => void;
}

export function GraphicsAndArchiveSection({ onInspectImage }: GraphicsAndArchiveSectionProps) {
  const [plateFilter, setPlateFilter] = useState<'All' | 'Logo Identity' | 'Campaign & Print' | 'UI/UX System'>('All');
  const [selectedPlateIdx, setSelectedPlateIdx] = useState(0);

  const plates =
    plateFilter === 'All'
      ? YASHIR_GRAPHIC_PLATES
      : YASHIR_GRAPHIC_PLATES.filter((p) => p.category === plateFilter);

  const currentPlate = plates[selectedPlateIdx] ?? plates[0];

  return (
    <section
      id="studio"
      className="py-24 md:py-32 border-b border-[#121614]/10 bg-[#EDE9DF]/55 relative z-10"
    >
      <div className="max-w-[1360px] mx-auto px-6 md:px-10">
        {/* Part A: Full-Stack, Cloud & CV Archive */}
        <div className="pb-12 border-b border-[#121614]/12">
          <p className="font-mono text-xs uppercase tracking-wider text-[#0D6E4F] mb-3">
            03 · Additional Engineering &amp; Studio Works
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-[#121614]">
              Web marketplaces, cloud scrapers &amp;{' '}
              <span className="font-serif italic font-normal text-[#C85A32]">
                brand design.
              </span>
            </h2>
            <p className="text-sm text-[#555C58] max-w-md">
              Every commercial, internship, and creative deliverable across my Data Engineer, Web
              Developer, and Graphic Design portfolios.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {YASHIR_ARCHIVE.map((work) => (
            <article
              key={work.id}
              className="atelier-card rounded-2xl overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative aspect-[16/10] bg-[#121614] overflow-hidden">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={() => onInspectImage(work.image, `${work.title} — ${work.outcome}`)}
                    className="absolute top-3 right-3 p-2 rounded-lg bg-[#121614]/80 text-white hover:bg-[#0D6E4F] transition-colors cursor-pointer"
                    aria-label={`Inspect ${work.title}`}
                  >
                    <Expand className="w-3.5 h-3.5" />
                  </button>
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-white/90 text-[#121614] text-[10px] font-mono font-semibold">
                    {work.category} · {work.year}
                  </span>
                </div>

                <div className="p-5">
                  <div className="text-[11px] font-mono text-[#0D6E4F] mb-1.5">
                    {work.context}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#121614] leading-snug">
                    {work.title}
                  </h3>
                  <p className="mt-2.5 text-xs text-[#555C58] leading-relaxed">
                    {work.summary}
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#121614] bg-[#F6F4EE] p-2.5 rounded-lg border border-[#121614]/8">
                    {work.outcome}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 flex flex-wrap gap-1.5">
                {work.stack.slice(0, 6).map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded bg-[#EDE9DF] text-[10px] font-mono text-[#121614]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Part B: Interactive 11-Plate Graphics & UI/UX Studio Deck */}
        <div className="mt-20 pt-16 border-t border-[#121614]/12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#C85A32] uppercase tracking-wider mb-2">
                <Palette className="w-4 h-4" />
                <span>Graphics &amp; UI/UX Atelier (11 Studio Plates)</span>
              </div>
              <h3 className="font-display text-2xl md:text-4xl font-bold text-[#121614]">
                Visual identities, posters &amp; product interfaces
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Logo Identity', 'Campaign & Print', 'UI/UX System'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setPlateFilter(c);
                    setSelectedPlateIdx(0);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                    plateFilter === c
                      ? 'bg-[#C85A32] text-white'
                      : 'bg-white border border-[#121614]/12 text-[#555C58] hover:border-[#C85A32]'
                  }`}
                >
                  {c}
                </button>
              ))}
              <a
                href={YASHIR_PROFILE.docs.graphicsPdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#121614] text-[#F6F4EE] text-xs font-mono hover:bg-[#0D6E4F] transition-colors"
              >
                <span>Open Full PDF</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {currentPlate && (
            <div className="atelier-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-8 bg-[#121614] relative group">
                <img
                  src={currentPlate.src}
                  alt={currentPlate.title}
                  className="w-full h-full object-cover aspect-[16/9]"
                />
                <button
                  type="button"
                  onClick={() =>
                    onInspectImage(
                      currentPlate.src,
                      `${currentPlate.title} — ${currentPlate.description}`
                    )
                  }
                  className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#121614]/85 text-white text-xs font-mono hover:bg-[#C85A32] transition-colors cursor-pointer"
                >
                  <Expand className="w-3.5 h-3.5" />
                  <span>Full Resolution</span>
                </button>
              </div>

              <div className="lg:col-span-4 p-6 md:p-8 flex flex-col justify-between bg-white">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#C85A32]/12 text-[#C85A32] text-[11px] font-mono font-semibold">
                    {currentPlate.category}
                  </span>
                  <h4 className="mt-4 font-display text-2xl font-bold text-[#121614]">
                    {currentPlate.title}
                  </h4>
                  <p className="mt-3 text-sm text-[#555C58] leading-relaxed">
                    {currentPlate.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {currentPlate.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded bg-[#F6F4EE] text-[11px] font-mono text-[#121614]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-[#121614]/10">
                  <div className="text-[11px] font-mono text-[#555C58] mb-2.5">
                    SELECT PLATE ({selectedPlateIdx + 1} / {plates.length})
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {plates.map((plate, i) => (
                      <button
                        key={plate.id}
                        type="button"
                        onClick={() => setSelectedPlateIdx(i)}
                        className={`aspect-video rounded-md overflow-hidden border-2 cursor-pointer transition-all ${
                          i === selectedPlateIdx
                            ? 'border-[#C85A32] scale-105'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={plate.src} alt={plate.title} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
