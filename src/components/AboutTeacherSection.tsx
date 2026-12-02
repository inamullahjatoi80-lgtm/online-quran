import { ArrowRight } from 'lucide-react';
import { TEACHER_PROFILE } from '../data/siteContent';
import { GeometricDivider } from './IslamicPatterns';
import { TeacherPortrait } from './TeacherPortrait';

interface AboutTeacherSectionProps {
  customPhotoUrl: string | null;
  onPhotoSelect: (url: string | null) => void;
  onBookTrialClick: () => void;
}

export function AboutTeacherSection({
  customPhotoUrl,
  onPhotoSelect,
  onBookTrialClick,
}: AboutTeacherSectionProps) {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#FAF7F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#7D5A18]">
            About the Teacher
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123C2B] mt-2 text-balance">
            Meet {TEACHER_PROFILE.name}
          </h2>
          <p className="text-base text-[#3A4D43] mt-3 leading-relaxed">
            Dedicated to helping children and adults build a steady, respectful, and confident connection with the Book of Allah.
          </p>
        </div>

        <GeometricDivider className="my-8 sm:my-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <TeacherPortrait
              variant="feature"
              customPhotoUrl={customPhotoUrl}
              onPhotoSelect={onPhotoSelect}
            />
          </div>

          {/* Bio & Editable Placeholders Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-xl border border-[#E6DEC8] bg-[#F3EDE0]/60 p-5">
                <h3 className="font-display text-lg font-semibold text-[#123C2B]">
                  Qualifications
                </h3>
                <p className="text-sm text-[#3A4D43] mt-2 leading-relaxed">
                  {TEACHER_PROFILE.qualificationsPlaceholder}
                </p>
              </div>

              <div className="rounded-xl border border-[#E6DEC8] bg-[#F3EDE0]/60 p-5">
                <h3 className="font-display text-lg font-semibold text-[#123C2B]">
                  Teaching Experience
                </h3>
                <p className="text-sm text-[#3A4D43] mt-2 leading-relaxed">
                  {TEACHER_PROFILE.experiencePlaceholder}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#E6DEC8] bg-[#F3EDE0]/60 p-5">
              <h3 className="font-display text-lg font-semibold text-[#123C2B]">
                Languages
              </h3>
              <p className="text-sm text-[#3A4D43] mt-2 leading-relaxed">
                {TEACHER_PROFILE.languagesPlaceholder}
              </p>
            </div>

            <div className="rounded-xl border border-[#B88B36]/35 bg-[#FAF7F0] p-6">
              <h3 className="font-display text-lg font-semibold text-[#123C2B]">
                Personal Message from Hafiz Waqar Ahmed
              </h3>
              <p className="text-base text-[#16241D] mt-2.5 leading-relaxed italic">
                {TEACHER_PROFILE.personalMessagePlaceholder}
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookTrialClick}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#123C2B] hover:text-[#7D5A18] underline underline-offset-4 transition-colors cursor-pointer py-1"
              >
                <span>Schedule an introductory free trial with Hafiz Waqar Ahmed</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
