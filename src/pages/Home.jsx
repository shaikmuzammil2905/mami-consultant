import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Handshake, ShieldCheck, Calendar, BriefcaseBusiness } from 'lucide-react';
import Hero from '../components/Hero';
import ExploreOpportunitiesSection from '../components/ExploreOpportunitiesSection';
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
        title="MAMI Consultancy | Healthcare Careers, Hospital Setup, Investment & Partnerships"
        description="MAMI Consultancy connects healthcare professionals, hospitals, medical entrepreneurs, and investors through recruitment, exam training, hospital & clinic setup, and healthcare investment opportunities."
      />

      {/* 1. Three-Slide Hero Carousel */}
      <Hero />

      {/* 2. Explore MAMI Opportunities (8 Clickable Shortcut Cards) */}
      <ExploreOpportunitiesSection />

      {/* 3. Dubai Home Care Active Openings Spotlight */}
      <DubaiHomeCareSpotlight />

      {/* 4. Clear Company Introduction */}
      <AboutSection />

      {/* 5. Our Services Preview */}
      <ServiceGrid compact={true} />

      {/* 6. Global Destinations & International Career Pathways */}
      <GlobalOpportunities />

      {/* 7. Training & Exam Preparation Highlight */}
      <TrainingSection />

      {/* 8. Job Assistance & Employer Recruitment Highlights */}
      <CareersPartnershipsSection />

      {/* 9. Client Testimonials */}
      <TestimonialSlider />

      {/* 10. Small Collaboration Glimpse */}
      <section className="py-10 sm:py-12 bg-mami-soft-cyan">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl bg-gradient-to-r from-[#0B3566] via-[#045B6E] to-[#007C91] text-white p-6 sm:p-10 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[#EAFBFD] text-xs font-bold uppercase tracking-wider">
                <Handshake className="w-3.5 h-3.5" />
                <span>Business Collaboration</span>
              </span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-snug">
                Collaborate With Us – We Are Ready to Collaborate With New Businesses.
              </h2>
              <p className="text-xs sm:text-sm text-white/85">
                Hospitals, clinics, medical colleges, healthcare organizations, corporate sponsors, and investors — explore partnership opportunities with MAMI.
              </p>
            </div>

            <Link
              to="/business-collaboration"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#007C91] font-extrabold text-sm shadow-lg hover:bg-[#EAFBFD] transition-all shrink-0 group"
            >
              <span>Explore Collaboration</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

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
