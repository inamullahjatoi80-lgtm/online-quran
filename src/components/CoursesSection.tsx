import { ArrowRight, Check } from 'lucide-react';
import { COURSES, CourseItem } from '../data/siteContent';

interface CoursesSectionProps {
  selectedCourseId: string;
  onSelectCourseForTrial: (course: CourseItem) => void;
}

export function CoursesSection({
  selectedCourseId,
  onSelectCourseForTrial,
}: CoursesSectionProps) {
  return (
    <section
      id="courses"
      className="py-16 sm:py-24 bg-[#F3EDE0]/75 border-y border-[#E6DEC8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7D5A18]">
              Curriculum &amp; Programs
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123C2B] mt-2 text-balance">
              Structured Quran Courses for Every Stage
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#3A4D43] max-w-md leading-relaxed">
            Each track adapts to the student’s reading foundation, age, and weekly availability. Select any course to pre-fill your trial inquiry.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 2 featured larger spans + 3 balanced cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {COURSES.map((course, index) => {
            const isFeatured = index < 2;
            const isSelected = selectedCourseId === course.id;

            return (
              <article
                key={course.id}
                className={`${
                  isFeatured ? 'lg:col-span-3' : 'lg:col-span-2'
                } rounded-2xl border transition-colors bg-[#FAF7F0] p-6 sm:p-7 flex flex-col justify-between ${
                  isSelected
                    ? 'border-[#123C2B] ring-1 ring-[#123C2B]/30'
                    : 'border-[#E6DEC8] hover:border-[#B88B36]/60'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="text-xs font-semibold text-[#7D5A18] tabular-nums">
                      {course.number}. {course.audience}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#123C2B] mt-2.5">
                    {course.title}
                  </h3>

                  <p className="text-sm sm:text-base text-[#3A4D43] mt-3 leading-relaxed">
                    {course.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E6DEC8] pt-4">
                    {course.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#16241D]"
                      >
                        <Check
                          className="w-4 h-4 text-[#123C2B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E6DEC8] flex flex-col gap-3">
                  <p className="text-xs text-[#7D5A18] leading-snug">
                    {course.schedulePlaceholder}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectCourseForTrial(course)}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg border border-[#123C2B]/25 text-sm font-semibold text-[#123C2B] hover:bg-[#123C2B] hover:text-[#FAF7F0] transition-colors cursor-pointer"
                  >
                    <span>Book Free Trial for {course.title}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
