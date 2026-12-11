import Hero from '../components/Hero';
import HowCanWeHelpSection from '../components/HowCanWeHelpSection';
import HomeCollaborationSection from '../components/HomeCollaborationSection';
import PageSEO from '../components/PageSEO';

export default function Home() {
  return (
    <>
      <PageSEO
        title="MAMI Consultancy | Healthcare Careers, Licensing, Hospital & Clinic Setup in UAE"
        description="Explore Medical Jobs, Direct Employment Visa Nurse Openings, Medical Licensing, Hospital & Clinic Setup in UAE, Potential Investor Connections, and Business Growth."
      />

      {/* 1. Hero with Existing Background & Permanent Right-Side Current Openings */}
      <Hero />

      {/* 2. HOW CAN WE HELP YOU? (All 8 Major Services Immediately Visible) */}
      <HowCanWeHelpSection />

      {/* 3. Business & Collaboration Section (UAE Healthcare Opportunities) */}
      <HomeCollaborationSection />
    </>
  );
}
