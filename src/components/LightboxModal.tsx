import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  image: { src: string; caption: string } | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      className="fixed inset-0 z-[120] bg-[#121614]/90 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-6xl w-full bg-[#121614] rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 z-10 p-2 rounded-lg bg-black/70 text-white hover:bg-[#C85A32] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="max-h-[80vh] overflow-auto bg-black flex items-center justify-center">
          <img
            src={image.src}
            alt={image.caption}
            className="w-full h-auto max-h-[80vh] object-contain"
          />
        </div>
        <div className="px-5 py-3.5 text-xs font-mono text-white/85 border-t border-white/10">
          {image.caption}
        </div>
      </div>
    </div>
  );
}
