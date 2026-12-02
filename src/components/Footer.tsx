import { CONTACT_PLACEHOLDERS, TEACHER_PROFILE } from '../data/siteContent';
import { GeometricStarMark } from './IslamicPatterns';

export function Footer() {
  return (
    <footer className="bg-[#123C2B] text-[#E6DEC8] border-t border-[#0D2D20]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-[#FAF7F0]/15">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5 text-[#FAF7F0]">
              <GeometricStarMark className="w-5 h-5 text-[#E5BE70]" />
              <span className="font-display text-xl font-semibold">
                {TEACHER_PROFILE.name}
              </span>
            </div>
            <p className="text-sm text-[#E6DEC8]/90 leading-relaxed max-w-sm">
              Online Quran classes for children and adults—covering Noorani Qaida, Quran reading, Tajweed, Hifz, and recitation improvement.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h2 className="font-display text-base font-semibold text-[#FAF7F0]">
              Navigation
            </h2>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm">
              <li>
                <a href="#home" className="hover:text-[#FAF7F0] underline-offset-4 hover:underline">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#FAF7F0] underline-offset-4 hover:underline">
                  About Teacher
                </a>
              </li>
              <li>
                <a href="#courses" className="hover:text-[#FAF7F0] underline-offset-4 hover:underline">
                  Courses
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#FAF7F0] underline-offset-4 hover:underline">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#who-can-join" className="hover:text-[#FAF7F0] underline-offset-4 hover:underline">
                  Who Can Join
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#FAF7F0] underline-offset-4 hover:underline">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h2 className="font-display text-base font-semibold text-[#FAF7F0]">
              Enrollment &amp; Contact
            </h2>
            <p className="text-xs text-[#E6DEC8]/85">
              WhatsApp: {CONTACT_PLACEHOLDERS.whatsappDisplay}
            </p>
            <p className="text-xs text-[#E6DEC8]/85">
              Email: {CONTACT_PLACEHOLDERS.emailDisplay}
            </p>
            <div className="pt-2">
              <a
                href="#enroll"
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#FAF7F0] text-[#123C2B] text-xs font-semibold hover:bg-[#F3EDE0] transition-colors whitespace-nowrap"
              >
                Book a Free Trial Class
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E6DEC8]/75">
          <p>
            © {new Date().getFullYear()} Online Quran Classes with {TEACHER_PROFILE.name}. All rights reserved.
          </p>
          <p>
            Peaceful, family-friendly Quran education online.
          </p>
        </div>
      </div>
    </footer>
  );
}
