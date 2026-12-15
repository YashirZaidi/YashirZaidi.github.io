import { useState } from 'react';
import { ArrowLeft, ChevronDown, FileText, Palette } from 'lucide-react';
import { YASHIR_PROFILE } from '../data/yashirData';

interface NavbarProps {
  isCaseStudy: boolean;
  onNavigateHome: (sectionId?: string) => void;
}

export function Navbar({ isCaseStudy, onNavigateHome }: NavbarProps) {
  const [docsOpen, setDocsOpen] = useState(false);

  const navItems = [
    { id: 'about', label: 'Profile' },
    { id: 'systems', label: 'Flagship Systems' },
    { id: 'studio', label: 'Design & Archive' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#F6F4EE]/85 backdrop-blur-md border-b border-[#121614]/10">
      <div className="max-w-[1360px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {isCaseStudy ? (
            <button
              type="button"
              onClick={() => onNavigateHome('systems')}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#0D6E4F] hover:text-[#121614] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Portfolio</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <span className="w-8 h-8 rounded-lg bg-[#0D6E4F] text-[#F6F4EE] font-display font-bold text-sm flex items-center justify-center group-hover:bg-[#C85A32] transition-colors">
                YR
              </span>
              <div>
                <div className="font-display font-bold text-sm tracking-tight text-[#121614]">
                  Yashir Raza
                </div>
                <div className="font-mono text-[10px] text-[#555C58] tracking-wide">
                  DATA · AI · WEB · DESIGN
                </div>
              </div>
            </button>
          )}
        </div>

        <nav className="hidden md:flex items-center gap-7">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigateHome(item.id)}
              className="text-xs font-mono uppercase tracking-wider text-[#555C58] hover:text-[#0D6E4F] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="relative flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDocsOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#121614]/15 bg-white/80 hover:border-[#0D6E4F] text-xs font-mono text-[#121614] transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[#0D6E4F]" />
            <span>CVs &amp; Folio</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#555C58]" />
          </button>

          {docsOpen && (
            <div
              onMouseLeave={() => setDocsOpen(false)}
              className="absolute right-0 top-12 w-64 rounded-xl bg-white border border-[#121614]/12 shadow-xl p-2 z-50"
            >
              <a
                href={YASHIR_PROFILE.docs.dataEngineerCv}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#F6F4EE] text-xs text-[#121614]"
              >
                <FileText className="w-4 h-4 text-[#0D6E4F]" />
                <div>
                  <div className="font-semibold">Data Engineer CV</div>
                  <div className="text-[11px] text-[#555C58]">PDF · SUPARCO, Azure, BiPOP</div>
                </div>
              </a>
              <a
                href={YASHIR_PROFILE.docs.dataWebCv}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#F6F4EE] text-xs text-[#121614]"
              >
                <FileText className="w-4 h-4 text-[#0D6E4F]" />
                <div>
                  <div className="font-semibold">Data &amp; Web Developer CV</div>
                  <div className="text-[11px] text-[#555C58]">PDF · SPHERE, Django, Full-Stack</div>
                </div>
              </a>
              <a
                href={YASHIR_PROFILE.docs.graphicsPdf}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg hover:bg-[#F6F4EE] text-xs text-[#121614]"
              >
                <Palette className="w-4 h-4 text-[#C85A32]" />
                <div>
                  <div className="font-semibold">Graphics &amp; UI/UX Portfolio</div>
                  <div className="text-[11px] text-[#555C58]">13-Plate Visual Folio PDF</div>
                </div>
              </a>
            </div>
          )}

          <button
            type="button"
            onClick={() => onNavigateHome('contact')}
            className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#121614] text-[#F6F4EE] hover:bg-[#0D6E4F] text-xs font-semibold transition-colors cursor-pointer"
          >
            Hire / Collaborate
          </button>
        </div>
      </div>
    </header>
  );
}
