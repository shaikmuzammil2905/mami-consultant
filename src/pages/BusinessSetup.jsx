import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import {
  WhoWeHelpSection,
  StartHealthcareBusinessSection,
  DubaiExpansionSection,
  InvestorConnectionsSection,
  CompleteSupportServicesSection,
  BusinessProcessSection,
  WhyChooseMamiCareSection,
} from '../components/BusinessSetupSections';
import CTASection from '../components/CTASection';
import { useModal } from '../context/ModalContext';
import { ArrowRight, Building2, Plane } from 'lucide-react';

export default function BusinessSetup() {
  const { openModal } = useModal();

  return (
    <>
      <PageSEO
        title="Healthcare Business Setup, Consultancy & Dubai UAE Expansion | MAMI Care"
        description="From launching your first clinic or hospital to expanding your established healthcare brand into Dubai and the UAE, MAMI Care provides coordinated consultancy and business setup support."
      />

      <PageHero
        badge="Healthcare Business Setup • UAE Expansion • Investor Connections"
        title="Build Your Healthcare Business. Expand Your Vision Globally."
        subtitle="From your first clinic, diagnostic centre, or multi-specialty hospital to expanding your established healthcare brand into Dubai and the UAE."
        breadcrumbs={[{ label: 'Business Setup & UAE Expansion' }]}
      >
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() =>
              openModal('enquiry', {
                title: 'Start Your Healthcare Business',
                serviceName: 'Start a New Clinic',
              })
            }
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <Building2 className="w-4 h-4" />
            <span>Start Your Healthcare Business</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() =>
              openModal('enquiry', {
                title: 'Expand Your Business to Dubai & UAE',
                serviceName: 'Expand Existing Business to Dubai',
                country: 'UAE',
              })
            }
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#8AD7E0] text-[#0B3566] font-bold text-sm hover:bg-[#EAFBFD] transition-all cursor-pointer"
          >
            <Plane className="w-4 h-4 text-[#0799A8]" />
            <span>Expand Your Business to UAE</span>
          </button>
        </div>
      </PageHero>

      <WhoWeHelpSection />
      <StartHealthcareBusinessSection />
      <DubaiExpansionSection />
      <InvestorConnectionsSection />
      <CompleteSupportServicesSection />
      <BusinessProcessSection />
      <WhyChooseMamiCareSection />
      <CTASection />
    </>
  );
}
