import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-[#F3EDE0]/60 border-b border-[#E6DEC8]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#7D5A18]">
            Frequently Asked Questions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123C2B] mt-2 text-balance">
            Common Questions from Students &amp; Parents
          </h2>
          <p className="text-sm sm:text-base text-[#3A4D43] mt-3 leading-relaxed">
            Clear answers about online lesson format, trial classes, scheduling, age groups, and learning materials.
          </p>
        </div>

        <div className="divide-y divide-[#E6DEC8] rounded-2xl border border-[#E6DEC8] bg-[#FAF7F0] overflow-hidden">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3 className="m-0">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-7 py-5 text-left hover:bg-[#F3EDE0]/50 transition-colors cursor-pointer"
                  >
                    <span className="font-display text-lg font-semibold text-[#123C2B]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#123C2B] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-7 pb-6 pt-1 space-y-2.5 text-sm sm:text-base text-[#3A4D43] leading-relaxed"
                  >
                    <p>{item.answer}</p>
                    {item.editableNote && (
                      <p className="text-xs sm:text-sm text-[#7D5A18] bg-[#F3EDE0]/65 border border-[#E6DEC8] rounded-lg px-3.5 py-2.5">
                        {item.editableNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
