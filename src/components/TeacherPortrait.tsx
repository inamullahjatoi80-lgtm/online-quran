import { useEffect, useRef, useState } from 'react';
import { ImagePlus, RotateCcw, User } from 'lucide-react';
import { TEACHER_PROFILE } from '../data/siteContent';

interface TeacherPortraitProps {
  variant: 'compact' | 'feature';
  customPhotoUrl: string | null;
  onPhotoSelect: (url: string | null) => void;
}

export function TeacherPortrait({
  variant,
  customPhotoUrl,
  onPhotoSelect,
}: TeacherPortraitProps) {
  const [defaultExists, setDefaultExists] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Check silently if a static photo file exists at /hafiz-waqar-ahmed.jpg
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) setDefaultExists(true);
    };
    img.onerror = () => {
      if (active) setDefaultExists(false);
    };
    img.src = TEACHER_PROFILE.defaultPhotoSrc;
    return () => {
      active = false;
    };
  }, []);

  const resolvedSrc = customPhotoUrl || (defaultExists ? TEACHER_PROFILE.defaultPhotoSrc : null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onPhotoSelect(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  if (variant === 'compact') {
    return (
      <div className="bg-[#FAF7F0] border border-[#E6DEC8] rounded-xl p-3 shadow-sm flex items-center gap-3.5">
        <div className="relative w-16 h-20 shrink-0 rounded-t-full rounded-b-lg overflow-hidden bg-[#123C2B]/8 border border-[#B88B36]/35 flex items-center justify-center">
          {resolvedSrc ? (
            <img
              src={resolvedSrc}
              alt="Hafiz Waqar Ahmed"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-[#123C2B]/65 p-1 text-center">
              <User className="w-6 h-6 stroke-[1.5]" aria-hidden="true" />
              <span className="text-[9px] font-medium leading-tight mt-0.5">Photo</span>
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-sm font-semibold text-[#123C2B] truncate">
            {TEACHER_PROFILE.name}
          </p>
          <p className="text-xs text-[#3A4D43] leading-snug mt-0.5">
            {resolvedSrc
              ? 'Quran Teacher · Live Online Classes'
              : 'Teacher Portrait Slot · Add photo in About section'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="relative aspect-[4/5] w-full max-w-md mx-auto rounded-t-[10rem] rounded-b-2xl overflow-hidden border border-[#B88B36]/40 bg-[#F3EDE0] p-2.5 shadow-sm">
        <div className="relative w-full h-full rounded-t-[9.25rem] rounded-b-xl overflow-hidden bg-[#FAF7F0] border border-[#E6DEC8] flex items-center justify-center">
          {resolvedSrc ? (
            <img
              src={resolvedSrc}
              alt="Portrait of Hafiz Waqar Ahmed"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="islamic-lattice-bg w-full h-full flex flex-col items-center justify-center px-6 text-center">
              <div className="w-20 h-20 rounded-full bg-[#123C2B]/8 border border-[#B88B36]/40 flex items-center justify-center mb-4">
                <User className="w-9 h-9 text-[#123C2B]/70 stroke-[1.4]" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-semibold text-[#123C2B]">
                Photo Placeholder: Hafiz Waqar Ahmed
              </p>
              <p className="text-sm text-[#3A4D43] mt-2 max-w-xs leading-relaxed">
                Reserved for the real portrait of Hafiz Waqar Ahmed. No AI-generated face or image filters are applied.
              </p>
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#123C2B] text-[#FAF7F0] text-sm font-medium hover:bg-[#0D2D20] transition-colors cursor-pointer whitespace-nowrap"
              >
                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                Preview With Your Photo
              </button>
            </div>
          )}
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="sr-only"
        aria-label="Upload photo of Hafiz Waqar Ahmed for preview"
      />

      {resolvedSrc && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#123C2B] hover:text-[#7D5A18] underline underline-offset-4 cursor-pointer py-1"
          >
            <ImagePlus className="w-3.5 h-3.5" aria-hidden="true" />
            Change Photo
          </button>
          {customPhotoUrl && (
            <button
              type="button"
              onClick={() => onPhotoSelect(null)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#3A4D43] hover:text-[#16241D] cursor-pointer py-1"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      )}
    </div>
  );
}
