import Hero from '../components/Hero';
import ServiceGrid from '../components/ServiceGrid';
import AboutSection from '../components/AboutSection';
import FounderSection from '../components/FounderSection';
import MedicalLeadershipSection from '../components/MedicalLeadershipSection';
import GlobalOpportunities from '../components/GlobalOpportunities';
import TrainingSection from '../components/TrainingSection';
import CareersPartnershipsSection from '../components/CareersPartnershipsSection';
import CertificationsSection from '../components/CertificationsSection';
import FounderGallerySection from '../components/FounderGallerySection';
import TestimonialSlider from '../components/TestimonialSlider';
import CTASection from '../components/CTASection';
import PageSEO from '../components/PageSEO';
import DubaiHomeCareSpotlight from '../components/DubaiHomeCareSpotlight';
import {
  WhoWeHelpSection,
  StartHealthcareBusinessSection,
  DubaiExpansionSection,
  InvestorConnectionsSection,
  CompleteSupportServicesSection,
  BusinessProcessSection,
  WhyChooseMamiCareSection,
} from '../components/BusinessSetupSections';

export default function Home() {
  return (
    <>
      <PageSEO
        title="MAMI Care & Career Consultant | Healthcare Business Setup, UAE Expansion & Global Licensing"
        description="From launching your first clinic or hospital to expanding your established healthcare brand into Dubai and the UAE, MAMI Care provides coordinated consultancy, business setup, licensing, and career support."
      />
      <Hero />
      <DubaiHomeCareSpotlight />
      <WhoWeHelpSection />
      <StartHealthcareBusinessSection />
      <DubaiExpansionSection />
      <InvestorConnectionsSection />
      <CompleteSupportServicesSection />
      <BusinessProcessSection />
      <WhyChooseMamiCareSection />
      <AboutSection />
      <FounderSection />
      <MedicalLeadershipSection />
      <ServiceGrid compact={true} />
      <GlobalOpportunities />
      <TrainingSection />
      <CareersPartnershipsSection />
      <CertificationsSection />
      <FounderGallerySection />
      <TestimonialSlider />
      <CTASection />
    </>
  );
}
