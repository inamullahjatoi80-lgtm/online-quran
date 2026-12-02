import { useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import heroQuranImg from '../assets/images/quran_study_rehal_1794771308424.jpg';
import { GeometricStarMark } from './IslamicPatterns';
import { TeacherPortrait } from './TeacherPortrait';

interface HeroSectionProps {
  onBookTrialClick: () => void;
  customPhotoUrl: string | null;
  onPhotoSelect: (url: string | null) => void;
}

export function HeroSection({
  onBookTrialClick,
  customPhotoUrl,
  onPhotoSelect,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#FAF7F0] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-[#E6DEC8]"
    >
      {/* Subtle geometric background accent on the right half */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-1/2 islamic-lattice-bg opacity-65"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Headline, Welcome Message, Primary CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wide text-[#7D5A18]">
              <GeometricStarMark className="w-4 h-4 text-[#B88B36]" />
              <span>Peaceful Online Quran Instruction for Families</span>
            </div>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-[#123C2B] text-balance">
              Learn the Quran Online with Hafiz Waqar Ahmed
            </h1>

            <p className="text-base sm:text-lg text-[#3A4D43] leading-relaxed max-w-xl">
              Thoughtful, patient, and structured online Quran lessons from the comfort of your home. Whether your child is beginning Noorani Qaida or you are an adult seeking stronger Tajweed and fluency, every session moves at a calm, supportive pace.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onBookTrialClick}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#123C2B] text-[#FAF7F0] text-base font-semibold hover:bg-[#0D2D20] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Book a Free Trial Class</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#courses"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-lg border border-[#D4C7A9] text-[#123C2B] text-base font-medium hover:bg-[#F3EDE0] transition-colors whitespace-nowrap"
              >
                Explore Courses
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Quran Still Life + Compact Teacher Portrait */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-[#E6DEC8] bg-[#F3EDE0] aspect-[4/3] shadow-sm">
                {!imgError ? (
                  <img
                    src={heroQuranImg}
                    alt="Open Holy Quran resting on a carved wooden rehal in warm morning sunlight"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="islamic-lattice-bg w-full h-full flex flex-col items-center justify-center p-8 text-center">
                    <BookOpen className="w-10 h-10 text-[#123C2B]/70 mb-3" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-[#123C2B]">
                      Live Online Quran Lessons
                    </p>
                    <p className="text-sm text-[#3A4D43] mt-1">
                      Noorani Qaida · Reading · Tajweed · Hifz
                    </p>
                  </div>
                )}
              </div>

              {/* Compact Teacher Portrait Inset */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-5 sm:w-72">
                <TeacherPortrait
                  variant="compact"
                  customPhotoUrl={customPhotoUrl}
                  onPhotoSelect={onPhotoSelect}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Calm Summary Strip (zero fake metrics, plain factual pillars) */}
        <div className="mt-14 lg:mt-16 pt-8 border-t border-[#E6DEC8] grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="font-display font-semibold text-[#123C2B] text-base">Children &amp; Adults</p>
            <p className="text-[#3A4D43] mt-1">Welcoming beginners and continuing learners</p>
          </div>
          <div>
            <p className="font-display font-semibold text-[#123C2B] text-base">5 Core Programs</p>
            <p className="text-[#3A4D43] mt-1">Qaida, Nazra, Tajweed, Hifz &amp; Refinement</p>
          </div>
          <div>
            <p className="font-display font-semibold text-[#123C2B] text-base">Flexible Scheduling</p>
            <p className="text-[#3A4D43] mt-1">Arranged across time zones where available</p>
          </div>
          <div>
            <p className="font-display font-semibold text-[#123C2B] text-base">Free Trial Lesson</p>
            <p className="text-[#3A4D43] mt-1">Meet the teacher before regular enrollment</p>
          </div>
        </div>
      </div>
    </section>
  );
}
