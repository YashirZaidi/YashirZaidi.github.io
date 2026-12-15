import { Award, Briefcase, Cpu } from 'lucide-react';
import { YASHIR_CAPABILITIES, YASHIR_EXPERIENCE, YASHIR_PROFILE } from '../data/yashirData';

export function CapabilitiesAndExperience() {
  return (
    <>
      {/* About & Capabilities */}
      <section
        id="about"
        className="py-24 md:py-32 border-b border-[#121614]/10 bg-[#F6F4EE] relative z-10"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#0D6E4F] mb-3">
                01 · Engineering &amp; Design Synthesis
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#121614] leading-tight">
                Data pipelines with{' '}
                <span className="font-serif italic font-normal text-[#0D6E4F]">
                  analytical rigor
                </span>{' '}
                and visual clarity.
              </h2>
              <p className="mt-5 text-sm md:text-base text-[#555C58] leading-relaxed">
                Graduating in B.E. Computer Systems Engineering at MUET Jamshoro (3.65 CGPA), I
                bridge two worlds that rarely talk cleanly: deep technical infrastructure (Sentinel-2
                CNNs, XGBoost ensembles, Ethereum Sepolia smart contracts, 24/7 Azure Playwright
                automation) and polished human interfaces (Figma design systems, Streamlit
                geospatial portals, and brand identities).
              </p>

              <div className="mt-6 rounded-2xl bg-white p-5 border border-[#121614]/10 flex items-center gap-4">
                <img
                  src={YASHIR_PROFILE.cutout}
                  alt={YASHIR_PROFILE.shortName}
                  className="w-16 h-16 rounded-xl object-cover bg-[#EDE9DF]"
                />
                <div>
                  <div className="text-sm font-bold text-[#121614]">
                    MLSA Beta &amp; Former ACM MUET Vice Chair
                  </div>
                  <div className="text-xs text-[#555C58] mt-1">
                    Mentoring student engineers in AI, cloud workflows, and creative product craft.
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {YASHIR_CAPABILITIES.map((cap) => (
                <div key={cap.code} className="atelier-card rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-[#C85A32]">
                      LAYER {cap.code}
                    </span>
                    <Cpu className="w-4 h-4 text-[#0D6E4F]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#121614]">{cap.title}</h3>
                  <p className="mt-2 text-xs text-[#555C58] leading-relaxed">{cap.thesis}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cap.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 rounded bg-[#F6F4EE] border border-[#121614]/8 text-[10px] font-mono text-[#121614]"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Credentials Timeline */}
      <section
        id="experience"
        className="py-24 md:py-32 border-b border-[#121614]/10 bg-white/80 relative z-10"
      >
        <div className="max-w-[1360px] mx-auto px-6 md:px-10">
          <div className="pb-12 border-b border-[#121614]/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#0D6E4F] mb-3">
                04 · Experience &amp; Education
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold text-[#121614]">
                Space research, banking QA &amp;{' '}
                <span className="font-serif italic font-normal text-[#C85A32]">
                  150+ deliveries.
                </span>
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F6F4EE] border border-[#121614]/10 text-xs font-mono text-[#121614]">
              <Award className="w-4 h-4 text-[#0D6E4F]" />
              <span>SUPARCO · Bank Alfalah · SAINCUBE · Fiverr · MUET</span>
            </div>
          </div>

          <div className="mt-10 space-y-5">
            {YASHIR_EXPERIENCE.map((exp) => (
              <div
                key={exp.id}
                className="atelier-card rounded-2xl p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#0D6E4F]/10 text-[#0D6E4F] text-[11px] font-mono font-semibold">
                    {exp.badge}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#121614]">{exp.role}</h3>
                  <div className="mt-1 text-sm font-semibold text-[#C85A32]">{exp.organization}</div>
                  <div className="mt-2 flex items-center gap-2 text-xs font-mono text-[#555C58]">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>
                      {exp.period} · {exp.location}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm text-[#121614] font-medium leading-relaxed">
                    {exp.summary}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-xs md:text-sm text-[#555C58]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#0D6E4F] mt-2 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
