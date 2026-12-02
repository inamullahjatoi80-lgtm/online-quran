import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MessageCircle, AlertCircle } from 'lucide-react';
import {
  CLASS_FORMAT_OPTIONS,
  CONTACT_PLACEHOLDERS,
  COURSES,
} from '../data/siteContent';

interface ContactEnrollmentSectionProps {
  selectedCourseId: string;
  selectedFormatId: string;
}

const AGE_RANGES = [
  'Child (4–7 years)',
  'Child (8–12 years)',
  'Teen (13–17 years)',
  'Adult (18+ years)',
];

const COMMON_TIMEZONES = [
  'America/New_York (EST / EDT)',
  'America/Chicago (CST / CDT)',
  'America/Los_Angeles (PST / PDT)',
  'Europe/London (GMT / BST)',
  'Europe/Berlin (CET / CEST)',
  'Asia/Dubai (GST)',
  'Asia/Riyadh (AST)',
  'Asia/Karachi (PKT)',
  'Australia/Sydney (AEST / AEDT)',
];

interface FormErrors {
  studentName?: string;
  contactDetails?: string;
  timeZone?: string;
}

export function ContactEnrollmentSection({
  selectedCourseId,
  selectedFormatId,
}: ContactEnrollmentSectionProps) {
  const [studentName, setStudentName] = useState('');
  const [ageRange, setAgeRange] = useState(AGE_RANGES[1]);
  const [preferredCourse, setPreferredCourse] = useState(
    selectedCourseId || COURSES[0].id
  );
  const [classFormat, setClassFormat] = useState(
    selectedFormatId || CLASS_FORMAT_OPTIONS[0].id
  );
  const [timeZone, setTimeZone] = useState('');
  const [contactDetails, setContactDetails] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  // Sync external course selection from Courses section
  useEffect(() => {
    if (selectedCourseId) {
      setPreferredCourse(selectedCourseId);
    }
  }, [selectedCourseId]);

  // Sync external format selection from How It Works section
  useEffect(() => {
    if (selectedFormatId) {
      setClassFormat(selectedFormatId);
    }
  }, [selectedFormatId]);

  // Pre-fill local browser timezone as a helpful starting value if empty
  useEffect(() => {
    try {
      const detected = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (detected) {
        setTimeZone((prev) => prev || detected);
      }
    } catch {
      // Ignore if Intl timeZone is unavailable
    }
  }, []);

  const selectedCourseTitle =
    COURSES.find((c) => c.id === preferredCourse)?.title || 'Quran Classes';
  const selectedFormatTitle =
    CLASS_FORMAT_OPTIONS.find((f) => f.id === classFormat)?.title ||
    'One-to-One or Small-Group';

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!studentName.trim() || studentName.trim().length < 2) {
      nextErrors.studentName = 'Please enter the student’s full name.';
    }
    if (!timeZone.trim()) {
      nextErrors.timeZone = 'Please enter your city or local time zone.';
    }
    const trimmedContact = contactDetails.trim();
    const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedContact);
    const digitsOnly = trimmedContact.replace(/\D/g, '');
    const looksLikePhone = digitsOnly.length >= 7;

    if (!trimmedContact || (!looksLikeEmail && !looksLikePhone)) {
      nextErrors.contactDetails =
        'Please enter a valid email address or WhatsApp / phone number.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitted(true);
  };

  const buildInquirySummaryText = () => {
    const lines = [
      'Assalamu Alaikum, I would like to book a Free Trial Quran Class with Hafiz Waqar Ahmed.',
      `Student Name: ${studentName.trim()}`,
      `Age Range: ${ageRange}`,
      `Preferred Course: ${selectedCourseTitle}`,
      `Class Format Preference: ${selectedFormatTitle}`,
      `Time Zone: ${timeZone.trim()}`,
      `Contact Details: ${contactDetails.trim()}`,
    ];
    if (notes.trim()) {
      lines.push(`Preferred Days / Notes: ${notes.trim()}`);
    }
    return lines.join('\n');
  };

  const whatsappHref = `https://wa.me/${CONTACT_PLACEHOLDERS.whatsappNumberRaw}?text=${encodeURIComponent(
    submitted
      ? buildInquirySummaryText()
      : 'Assalamu Alaikum, I would like to inquire about online Quran classes and a free trial with Hafiz Waqar Ahmed.'
  )}`;

  const emailHref = `mailto:${CONTACT_PLACEHOLDERS.emailRaw}?subject=${encodeURIComponent(
    `Free Trial Class Inquiry — ${studentName.trim() || 'New Student'}`
  )}&body=${encodeURIComponent(
    submitted
      ? buildInquirySummaryText()
      : 'Assalamu Alaikum,\n\nI would like to inquire about online Quran classes with Hafiz Waqar Ahmed.\n'
  )}`;

  return (
    <section id="enroll" className="py-16 sm:py-24 bg-[#FAF7F0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold tracking-wider text-[#7D5A18]">
            Contact &amp; Enrollment
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#123C2B] mt-2 text-balance">
            Book a Free Trial Class
          </h2>
          <p className="text-base text-[#3A4D43] mt-3 leading-relaxed">
            Complete the short inquiry form below or reach out directly via WhatsApp or email to arrange an introductory session.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Inquiry Form Column */}
          <div className="lg:col-span-7 rounded-2xl border border-[#E6DEC8] bg-[#F3EDE0]/55 p-6 sm:p-8">
            {submitted ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-7 h-7 text-[#123C2B] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#123C2B]">
                      Trial Inquiry Prepared
                    </h3>
                    <p className="text-sm sm:text-base text-[#3A4D43] mt-1.5 leading-relaxed">
                      JazakAllahu Khayran, {studentName}. Your inquiry details are summarized below—please send them directly via WhatsApp or Email so Hafiz Waqar Ahmed can confirm your trial time.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[#E6DEC8] bg-[#FAF7F0] p-5 space-y-2.5 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#E6DEC8] pb-2">
                    <span className="text-[#3A4D43]">Student Name</span>
                    <span className="font-semibold text-[#123C2B] text-right">
                      {studentName}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6DEC8] pb-2">
                    <span className="text-[#3A4D43]">Age Range</span>
                    <span className="font-semibold text-[#123C2B] text-right">
                      {ageRange}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6DEC8] pb-2">
                    <span className="text-[#3A4D43]">Preferred Course</span>
                    <span className="font-semibold text-[#123C2B] text-right">
                      {selectedCourseTitle}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6DEC8] pb-2">
                    <span className="text-[#3A4D43]">Format Preference</span>
                    <span className="font-semibold text-[#123C2B] text-right">
                      {selectedFormatTitle}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E6DEC8] pb-2">
                    <span className="text-[#3A4D43]">Time Zone</span>
                    <span className="font-semibold text-[#123C2B] text-right">
                      {timeZone}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#3A4D43]">Contact Details</span>
                    <span className="font-semibold text-[#123C2B] text-right break-all">
                      {contactDetails}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#123C2B] text-[#FAF7F0] text-sm font-semibold hover:bg-[#0D2D20] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={emailHref}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#123C2B] text-[#123C2B] text-sm font-semibold hover:bg-[#FAF7F0] transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <p className="text-xs text-[#7D5A18]">
                  Note: Direct messaging links currently point to the editable placeholder contacts ({CONTACT_PLACEHOLDERS.whatsappDisplay} / {CONTACT_PLACEHOLDERS.emailDisplay}) until real contact information is added.
                </p>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-medium text-[#123C2B] underline underline-offset-4 hover:text-[#7D5A18] cursor-pointer py-1"
                >
                  Edit inquiry details or submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block text-sm font-semibold text-[#123C2B] mb-1.5"
                    >
                      Student’s Name <span className="text-[#7D5A18]">*</span>
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={studentName}
                      onChange={(e) => {
                        setStudentName(e.target.value);
                        if (errors.studentName) {
                          setErrors((prev) => ({ ...prev, studentName: undefined }));
                        }
                      }}
                      placeholder="Full name of student"
                      required
                      aria-invalid={Boolean(errors.studentName)}
                      className="w-full rounded-lg border border-[#D4C7A9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#16241D] placeholder:text-[#3A4D43]/60 focus:border-[#123C2B] focus:outline-none"
                    />
                    {errors.studentName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8A2C17]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.studentName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="age-range"
                      className="block text-sm font-semibold text-[#123C2B] mb-1.5"
                    >
                      Age Range
                    </label>
                    <select
                      id="age-range"
                      value={ageRange}
                      onChange={(e) => setAgeRange(e.target.value)}
                      className="w-full rounded-lg border border-[#D4C7A9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#16241D] focus:border-[#123C2B] focus:outline-none"
                    >
                      {AGE_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="preferred-course"
                      className="block text-sm font-semibold text-[#123C2B] mb-1.5"
                    >
                      Preferred Course
                    </label>
                    <select
                      id="preferred-course"
                      value={preferredCourse}
                      onChange={(e) => setPreferredCourse(e.target.value)}
                      className="w-full rounded-lg border border-[#D4C7A9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#16241D] focus:border-[#123C2B] focus:outline-none"
                    >
                      {COURSES.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="class-format"
                      className="block text-sm font-semibold text-[#123C2B] mb-1.5"
                    >
                      Class Format (Editable Option)
                    </label>
                    <select
                      id="class-format"
                      value={classFormat}
                      onChange={(e) => setClassFormat(e.target.value)}
                      className="w-full rounded-lg border border-[#D4C7A9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#16241D] focus:border-[#123C2B] focus:outline-none"
                    >
                      {CLASS_FORMAT_OPTIONS.map((option) => (
                        <option key={option.id} value={option.id}>
                          {option.title}
                        </option>
                      ))}
                      <option value="undecided">Undecided — Discuss in Trial</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="time-zone"
                      className="block text-sm font-semibold text-[#123C2B] mb-1.5"
                    >
                      Time Zone <span className="text-[#7D5A18]">*</span>
                    </label>
                    <input
                      id="time-zone"
                      type="text"
                      list="timezone-suggestions"
                      value={timeZone}
                      onChange={(e) => {
                        setTimeZone(e.target.value);
                        if (errors.timeZone) {
                          setErrors((prev) => ({ ...prev, timeZone: undefined }));
                        }
                      }}
                      placeholder="e.g., London (GMT), New York (EST)"
                      required
                      aria-invalid={Boolean(errors.timeZone)}
                      className="w-full rounded-lg border border-[#D4C7A9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#16241D] placeholder:text-[#3A4D43]/60 focus:border-[#123C2B] focus:outline-none"
                    />
                    <datalist id="timezone-suggestions">
                      {COMMON_TIMEZONES.map((tz) => (
                        <option key={tz} value={tz} />
                      ))}
                    </datalist>
                    {errors.timeZone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8A2C17]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.timeZone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="block text-sm font-semibold text-[#123C2B] mb-1.5"
                    >
                      Contact Details (Email or WhatsApp){' '}
                      <span className="text-[#7D5A18]">*</span>
                    </label>
                    <input
                      id="contact-details"
                      type="text"
                      value={contactDetails}
                      onChange={(e) => {
                        setContactDetails(e.target.value);
                        if (errors.contactDetails) {
                          setErrors((prev) => ({
                            ...prev,
                            contactDetails: undefined,
                          }));
                        }
                      }}
                      placeholder="Email address or WhatsApp number"
                      required
                      aria-invalid={Boolean(errors.contactDetails)}
                      className="w-full rounded-lg border border-[#D4C7A9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#16241D] placeholder:text-[#3A4D43]/60 focus:border-[#123C2B] focus:outline-none"
                    />
                    {errors.contactDetails && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#8A2C17]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.contactDetails}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-sm font-semibold text-[#123C2B] mb-1.5"
                  >
                    Preferred Days or Questions (Optional)
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred days, times, or the student's current reading level..."
                    className="w-full rounded-lg border border-[#D4C7A9] bg-[#FAF7F0] px-3.5 py-2.5 text-sm text-[#16241D] placeholder:text-[#3A4D43]/60 focus:border-[#123C2B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-[#123C2B] text-[#FAF7F0] text-base font-semibold hover:bg-[#0D2D20] transition-colors cursor-pointer"
                >
                  Book a Free Trial Class
                </button>
              </form>
            )}
          </div>

          {/* Direct WhatsApp & Email Contact Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-[#E6DEC8] bg-[#FAF7F0] p-6 sm:p-7 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#7D5A18]">
                  Direct Contact · Editable Placeholders
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#123C2B] mt-1">
                  Message Directly
                </h3>
                <p className="text-sm text-[#3A4D43] mt-2 leading-relaxed">
                  Prefer to ask a question first? Connect directly by WhatsApp or email using the editable contact buttons below.
                </p>
              </div>

              <div className="space-y-3.5">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 w-full rounded-xl border border-[#123C2B] bg-[#123C2B] text-[#FAF7F0] px-5 py-4 hover:bg-[#0D2D20] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <MessageCircle className="w-5 h-5 shrink-0 text-[#E5BE70]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">WhatsApp Inquiry</p>
                      <p className="text-xs text-[#E6DEC8] truncate">
                        {CONTACT_PLACEHOLDERS.whatsappDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#E5BE70] shrink-0">
                    Message
                  </span>
                </a>

                <a
                  href={emailHref}
                  className="flex items-center justify-between gap-4 w-full rounded-xl border border-[#D4C7A9] bg-[#F3EDE0]/65 text-[#123C2B] px-5 py-4 hover:bg-[#F3EDE0] transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Mail className="w-5 h-5 shrink-0 text-[#7D5A18]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold">Email Inquiry</p>
                      <p className="text-xs text-[#3A4D43] truncate">
                        {CONTACT_PLACEHOLDERS.emailDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#7D5A18] shrink-0">
                    Email
                  </span>
                </a>
              </div>

              <p className="text-xs text-[#7D5A18] pt-2 border-t border-[#E6DEC8]">
                {CONTACT_PLACEHOLDERS.hoursPlaceholder}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6DEC8] bg-[#F3EDE0]/50 p-6">
              <h3 className="font-display text-lg font-semibold text-[#123C2B]">
                What Happens Next?
              </h3>
              <ol className="mt-3 space-y-2.5 text-sm text-[#3A4D43] list-decimal list-inside leading-relaxed">
                <li>Your student profile and preferred time zone are reviewed.</li>
                <li>A complimentary trial class time is confirmed with you.</li>
                <li>Meet Hafiz Waqar Ahmed live online and choose your weekly plan.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
