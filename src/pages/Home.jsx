import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Calendar, BriefcaseBusiness } from 'lucide-react';
import Hero from '../components/Hero';
import HowCanWeHelpSection from '../components/HowCanWeHelpSection';
import HomeCollaborationSection from '../components/HomeCollaborationSection';
import DubaiHomeCareSpotlight from '../components/DubaiHomeCareSpotlight';
import AboutSection from '../components/AboutSection';
import ServiceGrid from '../components/ServiceGrid';
import GlobalOpportunities from '../components/GlobalOpportunities';
import TrainingSection from '../components/TrainingSection';
import CareersPartnershipsSection from '../components/CareersPartnershipsSection';
import TestimonialSlider from '../components/TestimonialSlider';
import PageSEO from '../components/PageSEO';
import SectionHeading from '../components/SectionHeading';
import { useModal } from '../context/ModalContext';

const WHY_CHOOSE_PREVIEW = [
  'Professional Consultancy',
  'Healthcare Industry Connections',
  'Experienced & Supportive Team',
  'Structured Recruitment Support',
  'Business & Investor Networking',
  'Transparent Communication',
];

export default function Home() {
  const { openModal } = useModal();

  return (
    <>
      <PageSEO
        title="MAMI Consultancy | Healthcare Careers, Licensing, Hospital & Clinic Setup in UAE"
        description="Explore Medical Jobs, Medical Licensing, Hospital & Clinic Setup in UAE, Potential Investor Connections, Business Growth, Training & Exam Preparation, and Job Assistance."
      />

      {/* 1. Three-Slide Hero Carousel */}
      <Hero />

      {/* 2. HOW CAN WE HELP YOU? (All 8 Major Services Immediately Visible) */}
      <HowCanWeHelpSection />

      {/* 3. Rewritten Business & Collaboration Section (UAE Healthcare Opportunities) */}
      <HomeCollaborationSection />

      {/* 4. Dubai Home Care Active Openings Spotlight */}
      <DubaiHomeCareSpotlight />

      {/* 5. Company Introduction */}
      <AboutSection />

      {/* 6. Our Services Preview */}
      <ServiceGrid compact={true} />

      {/* 7. Global Destinations & International Career Pathways */}
      <GlobalOpportunities />

      {/* 8. Training & Exam Preparation Highlight */}
      <TrainingSection />

      {/* 9. Job Assistance & Employer Recruitment Highlights */}
      <CareersPartnershipsSection />

      {/* 10. Client Testimonials */}
      <TestimonialSlider />

      {/* 11. Why Choose Us Preview */}
      <section className="py-12 sm:py-14 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading
            badge="Why Choose Us"
            title="Professional Consultancy & Transparent Support"
            subtitle="Dedicated to healthcare recruitment, structured exam preparation, and strategic medical business connections."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_CHOOSE_PREVIEW.map((item) => (
              <div
                key={item}
                className="card-mami rounded-2xl p-5 flex items-center gap-3 bg-[#F8FCFD]"
              >
                <div className="w-9 h-9 rounded-xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold text-[#0B3566]">{item}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/why-choose-us"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#8AD7E0] text-[#0B3566] font-bold text-sm hover:bg-[#EAFBFD] transition-all"
            >
              <span>Why Choose MAMI</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Simplified Book Consultation CTA Section */}
      <section className="py-12 sm:py-16 bg-mami-soft-cyan">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-white border-2 border-[#CFEFF3] p-8 sm:p-12 text-center shadow-lg space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mx-auto">
              <BriefcaseBusiness className="w-7 h-7" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0B3566]">
              Ready to Discuss Your Career, Hospital Setup, or Partnership?
            </h2>
            <p className="text-sm sm:text-base text-[#60758A] max-w-xl mx-auto">
              Schedule a one-on-one consultation with our advisory team. Pick your preferred date and time, and our admin team will confirm your meeting shortly.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openModal('counselling', { source: 'Home Book Consultation' })}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-mami-gradient text-white font-extrabold text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Calendar className="w-5 h-5" />
                <span>BOOK CONSULTATION</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
