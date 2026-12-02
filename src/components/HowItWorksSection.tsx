import { ArrowRight } from 'lucide-react';
import { CLASS_FORMAT_OPTIONS, HOW_IT_WORKS_STEPS } from '../data/siteContent';
import { GeometricDivider } from './IslamicPatterns';

interface HowItWorksSectionProps {
  selectedFormat: string;
  onSelectFormat: (formatId: string) => void;
  onBookTrialClick: () => void;
}

export function HowItWorksSection({
  selectedFormat,
  onSelectFormat,
  onBookTrialClick,
}: HowItWorksSectionProps) {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-[#FAF7F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#7D5A18]">
            How It Works
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123C2B] mt-2 text-balance">
            Simple Steps to Begin Live Online Lessons
          </h2>
          <p className="text-base text-[#3A4D43] mt-3 leading-relaxed">
            Starting lessons is straightforward for parents and adult students alike—begin with a complimentary trial before committing to a weekly routine.
          </p>
        </div>

        <GeometricDivider className="my-8 sm:my-10" />

        {/* 3-Step Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-[#E6DEC8] bg-[#F3EDE0]/50 p-6 sm:p-7"
            >
              <p className="font-display text-2xl font-semibold text-[#7D5A18] tabular-nums">
                {step.number}.
              </p>
              <h3 className="font-display text-xl font-semibold text-[#123C2B] mt-3">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-[#3A4D43] mt-2.5 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Editable Class Format Options */}
        <div className="mt-12 rounded-2xl border border-[#E6DEC8] bg-[#F3EDE0]/75 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E6DEC8]">
            <div>
              <p className="text-xs font-semibold text-[#7D5A18]">
                Lesson Format · Editable Options
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#123C2B] mt-1">
                One-to-One or Small-Group Learning
              </h3>
            </div>
            <p className="text-sm text-[#3A4D43] max-w-md">
              Choose the setting you prefer below to note it on your trial request form. Both options can be updated based on teacher availability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {CLASS_FORMAT_OPTIONS.map((option) => {
              const isSelected = selectedFormat === option.id;
              return (
                <div
                  key={option.id}
                  className={`rounded-xl border p-5 sm:p-6 bg-[#FAF7F0] flex flex-col justify-between transition-colors ${
                    isSelected
                      ? 'border-[#123C2B] ring-1 ring-[#123C2B]/25'
                      : 'border-[#E6DEC8]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold text-[#123C2B]">
                        {option.title}
                      </h4>
                      <span className="text-xs font-medium text-[#7D5A18]">
                        {option.statusLabel}
                      </span>
                    </div>
                    <p className="text-sm text-[#3A4D43] mt-2 leading-relaxed">
                      {option.description}
                    </p>
                    <p className="text-xs text-[#7D5A18] mt-3 leading-relaxed">
                      {option.editablePlaceholder}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E6DEC8]">
                    <button
                      type="button"
                      onClick={() => onSelectFormat(option.id)}
                      className={`text-sm font-semibold transition-colors cursor-pointer py-1 ${
                        isSelected
                          ? 'text-[#123C2B] underline underline-offset-4'
                          : 'text-[#3A4D43] hover:text-[#123C2B]'
                      }`}
                    >
                      {isSelected ? 'Selected for Trial Inquiry' : 'Prefer This Format'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-[#E6DEC8]">
            <p className="text-sm text-[#3A4D43]">
              Ready to discuss a study plan and weekly timing?
            </p>
            <button
              type="button"
              onClick={onBookTrialClick}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#123C2B] text-[#FAF7F0] text-sm font-semibold hover:bg-[#0D2D20] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Book a Free Trial Class</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
