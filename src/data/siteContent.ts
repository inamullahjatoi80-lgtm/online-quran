export interface CourseItem {
  id: string;
  number: string;
  title: string;
  audience: string;
  summary: string;
  focusPoints: string[];
  schedulePlaceholder: string;
}

export interface StepItem {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialSlot {
  id: string;
  slotLabel: string;
  quotePlaceholder: string;
  authorPlaceholder: string;
  coursePlaceholder: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  editableNote?: string;
}

export const TEACHER_PROFILE = {
  name: 'Hafiz Waqar Ahmed',
  defaultPhotoSrc: '/hafiz-waqar-ahmed.jpg',
  qualificationsPlaceholder:
    '[Editable Placeholder: Add Hafiz-ul-Quran certification, Tajweed or Qira’at Ijazah, seminary/madrasa credentials, and academic background.]',
  experiencePlaceholder:
    '[Editable Placeholder: Add years of teaching experience, student age groups taught, and online teaching background.]',
  languagesPlaceholder:
    '[Editable Placeholder: List languages spoken fluently during lessons (for example: English, Urdu, Arabic).]',
  personalMessagePlaceholder:
    '[Editable Placeholder: Add a personal message from Hafiz Waqar Ahmed describing his calm teaching approach, patience with beginners and children, and commitment to accurate Quran recitation.]',
};

export const COURSES: CourseItem[] = [
  {
    id: 'noorani-qaida',
    number: '01',
    title: 'Noorani Qaida',
    audience: 'Beginners & Young Children',
    summary:
      'A step-by-step foundation in Arabic letters, correct pronunciation from the throat and mouth (Makharij), vowel marks, and joining letters into words.',
    focusPoints: [
      'Letter recognition and clear sound articulation',
      'Short vowels, Tanween, Sukoon, and Shaddah',
      'Smooth transition into independent Mushaf reading',
    ],
    schedulePlaceholder: '[Editable: Add typical lesson length and weekly frequency]',
  },
  {
    id: 'quran-reading',
    number: '02',
    title: 'Quran Reading (Nazra)',
    audience: 'Children & Adult Learners',
    summary:
      'Guided reading directly from the Holy Quran to build steady fluency, confidence, and rhythm from Surah Al-Fatihah onward.',
    focusPoints: [
      'Consistent, unhurried reading practice line by line',
      'Gentle correction of common pronunciation slips',
      'Building comfort reading independently at home',
    ],
    schedulePlaceholder: '[Editable: Add typical lesson length and weekly frequency]',
  },
  {
    id: 'tajweed',
    number: '03',
    title: 'Tajweed',
    audience: 'Intermediate & Dedicated Readers',
    summary:
      'Focused instruction in the rules of Tajweed so every letter is given its proper right, elongation, nasalization, and stopping etiquette.',
    focusPoints: [
      'Makharij (articulation points) and Sifaat (letter qualities)',
      'Noon Sakinah, Meem Sakinah, and Madd rules in practice',
      'Practical application directly within daily recitation',
    ],
    schedulePlaceholder: '[Editable: Add typical lesson length and weekly frequency]',
  },
  {
    id: 'hifz',
    number: '04',
    title: 'Quran Memorization (Hifz)',
    audience: 'Full-Time or Part-Time Memorizers',
    summary:
      'Structured memorization of selected Surahs, Juz Amma, or the complete Quran with balanced new lessons and steady revision.',
    focusPoints: [
      'Manageable daily memorization targets (Sabaq)',
      'Recent and long-term revision cycles (Sabqi & Manzil)',
      'Retention checks without rushing accuracy',
    ],
    schedulePlaceholder: '[Editable: Add typical lesson length and weekly frequency]',
  },
  {
    id: 'recitation-improvement',
    number: '05',
    title: 'Recitation Improvement',
    audience: 'Existing Readers & Adults',
    summary:
      'Tailored refinement for students who already read the Quran and want cleaner pronunciation, steadier pacing, and stronger confidence.',
    focusPoints: [
      'Individual assessment of current reading habits',
      'Correcting subtle vowel length and consonant errors',
      'Refining cadence, pausing (Waqf), and clarity',
    ],
    schedulePlaceholder: '[Editable: Add typical lesson length and weekly frequency]',
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Choose a Course',
    description:
      'Select Noorani Qaida, Quran Reading, Tajweed, Hifz, or Recitation Improvement—or ask for guidance during your introductory trial.',
  },
  {
    number: '02',
    title: 'Arrange a Schedule',
    description:
      'Share your preferred days and local time zone so a calm, consistent weekly lesson slot can be arranged around school or work.',
  },
  {
    number: '03',
    title: 'Learn Through Live Online Lessons',
    description:
      'Join live online sessions with real-time listening, shared on-screen Quran pages, and attentive, encouraging feedback.',
  },
];

export const CLASS_FORMAT_OPTIONS = [
  {
    id: 'one-to-one',
    title: 'One-to-One Lessons',
    statusLabel: 'Editable Option',
    description:
      'Individual live attention tailored to a single student’s pace, comfort level, and learning goals.',
    editablePlaceholder: '[Editable Placeholder: Confirm availability, session duration, and details for 1-on-1 lessons.]',
  },
  {
    id: 'small-group',
    title: 'Small-Group Classes',
    statusLabel: 'Editable Option',
    description:
      'Shared learning in a calm small-group setting, such as siblings or students at a similar reading stage.',
    editablePlaceholder: '[Editable Placeholder: Confirm availability, maximum group size, and eligible courses.]',
  },
];

export const TESTIMONIAL_SLOTS: TestimonialSlot[] = [
  {
    id: 'review-1',
    slotLabel: 'Student Review Placeholder 01',
    quotePlaceholder:
      '[Editable Placeholder: Insert a real parent or student quote sharing their experience learning with Hafiz Waqar Ahmed.]',
    authorPlaceholder: '[Student or Parent Name — Editable]',
    coursePlaceholder: '[Course & Location — Editable]',
  },
  {
    id: 'review-2',
    slotLabel: 'Student Review Placeholder 02',
    quotePlaceholder:
      '[Editable Placeholder: Insert verified feedback about lesson clarity, patience, or progress in Tajweed or Quran reading.]',
    authorPlaceholder: '[Student or Parent Name — Editable]',
    coursePlaceholder: '[Course & Location — Editable]',
  },
  {
    id: 'review-3',
    slotLabel: 'Student Review Placeholder 03',
    quotePlaceholder:
      '[Editable Placeholder: Insert a genuine family review noting scheduling convenience or a child’s confidence in class.]',
    authorPlaceholder: '[Student or Parent Name — Editable]',
    coursePlaceholder: '[Course & Location — Editable]',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'lesson-format',
    question: 'How are the online classes conducted?',
    answer:
      'Lessons take place live online with direct audio/video interaction and shared Quran or Qaida pages on screen so students can follow along clearly from home.',
    editableNote:
      '[Editable Placeholder: Specify preferred video platform (e.g., Zoom, Google Meet, Microsoft Teams) and whether one-to-one or small-group formats are currently open.]',
  },
  {
    id: 'trial-class',
    question: 'What happens during the free trial class?',
    answer:
      'The free trial is a relaxed introductory meeting for the student (and parents, for younger learners) to meet Hafiz Waqar Ahmed, discuss learning goals, gently assess current reading level, and recommend a suitable starting course.',
    editableNote:
      '[Editable Placeholder: Add typical trial class length (e.g., 20–30 minutes) and any preparation notes.]',
  },
  {
    id: 'scheduling',
    question: 'How does scheduling work across different time zones?',
    answer:
      'Flexible scheduling is offered where available so families in different regions can find consistent morning, afternoon, evening, or weekend slots.',
    editableNote:
      '[Editable Placeholder: Add exact teaching days, available time windows, and your rescheduling/cancellation policy.]',
  },
  {
    id: 'age-groups',
    question: 'What age groups can join?',
    answer:
      'Both children and adults are warmly welcome. Beginners starting from the alphabet, school-aged children, teenagers, and adult learners seeking to begin or refine their recitation can all enroll.',
    editableNote:
      '[Editable Placeholder: Mention minimum recommended age for independent or parent-assisted young learners.]',
  },
  {
    id: 'materials',
    question: 'What books or materials do students need?',
    answer:
      'A quiet study space, a reliable internet connection, and a device with a clear microphone are all that is needed to begin. Digital pages of Noorani Qaida and the Mushaf can be displayed on screen.',
    editableNote:
      '[Editable Placeholder: Specify preferred Mushaf script (e.g., 13-line/15-line Indo-Pak or Uthmani Madani script) and whether students should keep a printed copy.]',
  },
  {
    id: 'fees',
    question: 'What are the tuition fees and enrollment terms?',
    answer:
      'Tuition details and monthly plan options are shared transparently before regular classes begin, with no obligation during the free trial session.',
    editableNote:
      '[Editable Placeholder: Add your actual monthly tuition rates, sibling discounts, and accepted payment methods here.]',
  },
];

export const CONTACT_PLACEHOLDERS = {
  whatsappDisplay: '[Editable: +00 000 000 0000]',
  whatsappNumberRaw: '00000000000',
  emailDisplay: '[Editable: contact@example.com]',
  emailRaw: 'contact@example.com',
  hoursPlaceholder: '[Editable: Add response time & preferred inquiry hours]',
};
