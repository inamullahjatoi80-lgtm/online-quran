/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutTeacherSection } from './components/AboutTeacherSection';
import { ContactEnrollmentSection } from './components/ContactEnrollmentSection';
import { CoursesSection } from './components/CoursesSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhoCanJoinSection } from './components/WhoCanJoinSection';
import { CLASS_FORMAT_OPTIONS, COURSES, CourseItem } from './data/siteContent';

export default function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(COURSES[0].id);
  const [selectedFormatId, setSelectedFormatId] = useState<string>(
    CLASS_FORMAT_OPTIONS[0].id
  );
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string | null>(null);

  const scrollToEnrollment = () => {
    const el = document.getElementById('enroll');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCourseForTrial = (course: CourseItem) => {
    setSelectedCourseId(course.id);
    scrollToEnrollment();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#16241D]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#123C2B] focus:text-[#FAF7F0] focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header onBookTrialClick={scrollToEnrollment} />

      <main id="main-content" className="flex-1">
        <HeroSection
          onBookTrialClick={scrollToEnrollment}
          customPhotoUrl={customPhotoUrl}
          onPhotoSelect={setCustomPhotoUrl}
        />

        <AboutTeacherSection
          customPhotoUrl={customPhotoUrl}
          onPhotoSelect={setCustomPhotoUrl}
          onBookTrialClick={scrollToEnrollment}
        />

        <CoursesSection
          selectedCourseId={selectedCourseId}
          onSelectCourseForTrial={handleSelectCourseForTrial}
        />

        <HowItWorksSection
          selectedFormat={selectedFormatId}
          onSelectFormat={setSelectedFormatId}
          onBookTrialClick={scrollToEnrollment}
        />

        <WhoCanJoinSection onBookTrialClick={scrollToEnrollment} />

        <TestimonialsSection />

        <FaqSection />

        <ContactEnrollmentSection
          selectedCourseId={selectedCourseId}
          selectedFormatId={selectedFormatId}
        />
      </main>

      <Footer />
    </div>
  );
}
