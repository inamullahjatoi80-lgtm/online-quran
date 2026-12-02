import { MessageSquareQuote } from 'lucide-react';
import { TESTIMONIAL_SLOTS } from '../data/siteContent';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-[#FAF7F0] border-b border-[#E6DEC8]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7D5A18]">
              Student &amp; Family Reflections
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123C2B] mt-2 text-balance">
              Testimonials
            </h2>
          </div>
          <p className="text-sm text-[#3A4D43] max-w-md leading-relaxed">
            Real feedback from students and parents will appear here. These clearly marked slots are reserved solely for authentic reviews.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIAL_SLOTS.map((slot) => (
            <article
              key={slot.id}
              className="rounded-2xl border border-dashed border-[#B88B36]/55 bg-[#F3EDE0]/45 p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E6DEC8]">
                  <span className="text-xs font-semibold text-[#7D5A18]">
                    {slot.slotLabel}
                  </span>
                  <MessageSquareQuote
                    className="w-4 h-4 text-[#B88B36]"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-4 text-sm sm:text-base text-[#3A4D43] leading-relaxed italic">
                  {slot.quotePlaceholder}
                </blockquote>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#E6DEC8] text-xs space-y-1">
                <p className="font-semibold text-[#123C2B]">{slot.authorPlaceholder}</p>
                <p className="text-[#7D5A18]">{slot.coursePlaceholder}</p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
