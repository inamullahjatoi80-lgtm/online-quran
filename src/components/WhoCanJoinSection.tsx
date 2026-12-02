import { CalendarClock, Users } from 'lucide-react';
import { GeometricStarMark } from './IslamicPatterns';

interface WhoCanJoinSectionProps {
  onBookTrialClick: () => void;
}

export function WhoCanJoinSection({ onBookTrialClick }: WhoCanJoinSectionProps) {
  return (
    <section
      id="who-can-join"
      className="relative overflow-hidden py-16 sm:py-24 bg-[#123C2B] text-[#FAF7F0]"
    >
      <div
        className="pointer-events-none absolute inset-0 islamic-lattice-dark"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#E5BE70]">
              <GeometricStarMark className="w-4 h-4 text-[#E5BE70]" />
              <span>Who Can Join</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF7F0] text-balance leading-tight">
              Welcoming Both Children and Adult Learners
            </h2>

            <p className="text-base text-[#E6DEC8] leading-relaxed">
              Whether a young child is learning their very first Arabic letters or an adult is returning to refine pronunciation and fluency, lessons are structured around respect, patience, and steady encouragement.
            </p>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookTrialClick}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#FAF7F0] text-[#123C2B] text-sm font-semibold hover:bg-[#F3EDE0] transition-colors cursor-pointer whitespace-nowrap"
              >
                Book a Free Trial Class
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-[#FAF7F0]/20 bg-[#0D2D20]/80 p-6 sm:p-7">
              <div className="w-10 h-10 rounded-lg bg-[#FAF7F0]/10 flex items-center justify-center text-[#E5BE70] mb-4">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#FAF7F0]">
                Children &amp; Young Students
              </h3>
              <p className="text-sm sm:text-base text-[#E6DEC8] mt-2.5 leading-relaxed">
                Warm, structured guidance starting from Noorani Qaida through fluent Quran reading and early memorization. Parents are welcome to stay informed about progress and weekly goals.
              </p>
              <p className="text-xs text-[#E5BE70] mt-4">
                [Editable: Add recommended starting age or parent involvement notes]
              </p>
            </div>

            <div className="rounded-2xl border border-[#FAF7F0]/20 bg-[#0D2D20]/80 p-6 sm:p-7">
              <div className="w-10 h-10 rounded-lg bg-[#FAF7F0]/10 flex items-center justify-center text-[#E5BE70] mb-4">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-semibold text-[#FAF7F0]">
                Adults &amp; Returning Learners
              </h3>
              <p className="text-sm sm:text-base text-[#E6DEC8] mt-2.5 leading-relaxed">
                A respectful, judgment-free environment for adults beginning from scratch, improving daily recitation, or studying Tajweed rules alongside work and family responsibilities.
              </p>
              <p className="text-xs text-[#E5BE70] mt-4">
                [Editable: Specify any preferences or policies for adult classes]
              </p>
            </div>

            <div className="sm:col-span-2 rounded-2xl border border-[#E5BE70]/35 bg-[#0D2D20]/90 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center gap-5">
              <div className="w-11 h-11 rounded-lg bg-[#E5BE70]/15 flex items-center justify-center text-[#E5BE70] shrink-0">
                <CalendarClock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-[#FAF7F0]">
                  Flexible Scheduling Where Available
                </h3>
                <p className="text-sm text-[#E6DEC8] mt-1 leading-relaxed">
                  Class times can be coordinated across international time zones—including weekday evenings and weekends where slots are open.
                </p>
                <p className="text-xs text-[#E5BE70] mt-2">
                  [Editable Placeholder: Insert exact weekly teaching hours, days off, and time-zone windows]
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
