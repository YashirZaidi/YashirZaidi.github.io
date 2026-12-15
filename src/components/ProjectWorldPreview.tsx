import { useState } from 'react';
import { Expand, Layers, ShieldCheck } from 'lucide-react';
import { FlagshipSystem } from '../data/types';

interface ProjectWorldPreviewProps {
  project: FlagshipSystem;
  onInspectImage: (src: string, caption: string) => void;
}

export function ProjectWorldPreview({ project, onInspectImage }: ProjectWorldPreviewProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [geoBand, setGeoBand] = useState<'classification' | 'cnn' | 'zonal'>('classification');
  const [chainRole, setChainRole] = useState<'public' | 'admin' | 'contract'>('public');

  const activeShot = project.screenshots[activeIdx] ?? project.screenshots[0];

  const handleBandSwitch = (mode: 'classification' | 'cnn' | 'zonal') => {
    setGeoBand(mode);
    if (mode === 'classification') setActiveIdx(0);
    if (mode === 'cnn') setActiveIdx(Math.min(5, project.screenshots.length - 1));
    if (mode === 'zonal') setActiveIdx(Math.min(4, project.screenshots.length - 1));
  };

  const handleRoleSwitch = (mode: 'public' | 'admin' | 'contract') => {
    setChainRole(mode);
    if (mode === 'public') setActiveIdx(1);
    if (mode === 'admin') setActiveIdx(2);
    if (mode === 'contract') setActiveIdx(Math.min(7, project.screenshots.length - 1));
  };

  return (
    <div className="atelier-card rounded-2xl overflow-hidden">
      {/* Interactive Top Control Strip */}
      <div className="px-4 py-3 bg-[#121614] text-[#F6F4EE] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
          <span className="uppercase tracking-wider">{project.category}</span>
          <span className="text-white/35">·</span>
          <span className="text-white/75">{project.status}</span>
        </div>

        {project.visualKind === 'suparco-geo' && (
          <div className="flex items-center gap-1">
            {(['classification', 'cnn', 'zonal'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleBandSwitch(m)}
                className={`px-2 py-0.5 rounded text-[10px] uppercase cursor-pointer transition-colors ${
                  geoBand === m
                    ? 'bg-[#0D6E4F] text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {m === 'classification' ? 'Land Cover' : m === 'cnn' ? 'CNN 95%' : 'Zonal Table'}
              </button>
            ))}
          </div>
        )}

        {project.visualKind === 'chaintrace-web3' && (
          <div className="flex items-center gap-1">
            {(['public', 'admin', 'contract'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleRoleSwitch(m)}
                className={`px-2 py-0.5 rounded text-[10px] uppercase cursor-pointer transition-colors ${
                  chainRole === m
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-white/10 text-white/70 hover:bg-white/20'
                }`}
              >
                {m === 'public' ? 'QR Verify' : m === 'admin' ? 'Admin RBAC' : 'SupplyChain.sol'}
              </button>
            ))}
          </div>
        )}

        {project.visualKind !== 'suparco-geo' && project.visualKind !== 'chaintrace-web3' && (
          <div className="flex items-center gap-1.5 text-white/70">
            <Layers className="w-3.5 h-3.5" />
            <span>{project.screenshots.length} Verified Captures</span>
          </div>
        )}
      </div>

      {/* Main Preview Stage */}
      {activeShot && (
        <div className="relative bg-[#EDE9DF] group">
          <div className="aspect-[16/10] w-full overflow-hidden">
            <img
              src={activeShot.src}
              alt={activeShot.caption}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <button
            type="button"
            onClick={() => onInspectImage(activeShot.src, activeShot.caption)}
            aria-label="Inspect full screenshot"
            className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121614]/85 text-[#F6F4EE] text-[11px] font-mono hover:bg-[#0D6E4F] transition-colors cursor-pointer"
          >
            <Expand className="w-3.5 h-3.5" />
            <span>Inspect</span>
          </button>
        </div>
      )}

      {/* Caption & Thumbnail Strip */}
      <div className="p-4 bg-white border-t border-[#121614]/8">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs text-[#555C58] leading-relaxed">{activeShot?.caption}</p>
          <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F6F4EE] text-[#0D6E4F]">
            <ShieldCheck className="w-3 h-3" />
            {activeShot?.kind}
          </span>
        </div>

        {project.screenshots.length > 1 && (
          <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
            {project.screenshots.map((shot, i) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`shrink-0 w-16 h-11 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  i === activeIdx
                    ? 'border-[#0D6E4F] scale-105 shadow-sm'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
              >
                <img src={shot.src} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
