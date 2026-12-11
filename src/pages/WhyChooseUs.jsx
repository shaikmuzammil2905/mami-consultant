import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Users,
  CheckCircle2,
  BookOpen,
  Globe,
  HeadphonesIcon,
  Award,
  BriefcaseBusiness,
  Calendar,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import SectionHeading from '../components/SectionHeading';
import { useModal } from '../context/ModalContext';

const COMPANY_STRENGTHS = [
  {
    icon: BriefcaseBusiness,
    title: 'Professional Consultancy Support',
    description:
      'Structured, accurate guidance for healthcare licensing, international registration, career planning, and business setup.',
  },
  {
    icon: Users,
    title: 'Experienced and Supportive Staff',
    description:
      'A dedicated team of healthcare career advisors and coordinators guiding every applicant step by step.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Guidance',
    description:
      'Clear communication regarding documentation requirements, regulatory timelines, eligibility criteria, and fees without unrealistic promises.',
  },
  {
    icon: Award,
    title: 'Career Assistance',
    description:
      'Targeted job assistance, CV optimization, interview preparation, and coordination with reputable healthcare employers.',
  },
  {
    icon: BookOpen,
    title: 'Structured Training Support',
    description:
      'Focused exam coaching and mock test series for DHA, DOH, MOH, and GCC Prometric assessments.',
  },
  {
    icon: Globe,
    title: 'International Opportunities',
    description:
      'Supporting healthcare professionals exploring careers across UAE, Saudi Arabia, Qatar, Oman, UK, Ireland, and India.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Customer Support',
    description:
      'Responsive candidate and institutional support from initial consultation through documentation and placement.',
  },
  {
    icon: CheckCircle2,
    title: 'Professional Service Standards',
    description:
      'Ethical practices, verified documentation workflows, and accountable service delivery tailored to every client profile.',
  },
];

const COMPANY_POLICIES = [
  {
    title: 'Ethical & Honest Communication',
    detail:
      'We provide realistic eligibility assessments and never make guaranteed job or licensing claims. Every pathway depends on regulatory criteria and employer selection.',
  },
  {
    title: 'Confidential Document Handling',
    detail:
      'Candidate CVs, academic transcripts, and verification records are handled strictly for licensing and recruitment coordination.',
  },
  {
    title: 'Candidate-First Advisory Approach',
    detail:
      'Every healthcare professional receives individualized guidance aligned with their qualification, experience, and destination goals.',
  },
];

export default function WhyChooseUs() {
  const { openModal } = useModal();

  return (
    <>
      <PageSEO
        title="Why Choose MAMI Career Consultant | Company Strengths & Professional Standards"
        description="Discover why healthcare professionals and organizations trust MAMI Career Consultant for transparent guidance, structured training, job assistance, and professional service standards."
      />

      <PageHero
        badge="Why Choose Us"
        title="Professional Standards. Transparent Guidance. Dedicated Support."
        subtitle="A company built on ethical consultancy practices, structured exam preparation, reliable documentation support, and international healthcare career assistance."
        breadcrumbs={[{ label: 'Why Choose Us' }]}
      >
        <button
          type="button"
          onClick={() => openModal('counselling', { source: 'Why Choose Us Hero' })}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Calendar className="w-4 h-4" />
          <span>BOOK CONSULTATION</span>
        </button>
      </PageHero>

      {/* Moved Consultation Section: Immediately Below Second Page Introduction */}
      <section className="py-10 sm:py-12 bg-mami-soft-cyan border-b border-[#CFEFF3]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6">
          <div className="rounded-3xl bg-white border-2 border-[#CFEFF3] p-7 sm:p-10 text-center shadow-lg space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mx-auto">
              <BriefcaseBusiness className="w-6 h-6" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B3566]">
              Discuss Your Career in Hospital Setup and Partnership
            </h2>
            <p className="text-sm sm:text-base text-[#60758A] max-w-xl mx-auto">
              Schedule a one-on-one consultation with our advisory team to discuss your healthcare career, hospital or clinic setup plans, or strategic partnership goals.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => openModal('counselling', { source: 'Why Choose Us Consultation' })}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-extrabold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Strengths Grid */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
          <SectionHeading
            badge="Company Strengths"
            title="Why Choose MAMI Career Consultant"
            subtitle="Eight core pillars defining our consultancy approach, staff support, and service quality."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {COMPANY_STRENGTHS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                  className="card-mami rounded-3xl p-6 space-y-3 hover:-translate-y-1 transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-extrabold text-[#0B3566]">{item.title}</h2>
                  <p className="text-xs sm:text-sm text-[#60758A] leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Working Approach & Company Policies */}
      <section className="py-12 sm:py-16 bg-mami-soft-cyan">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading
            badge="Working Approach & Policies"
            title="Our Service Policies & Professional Commitment"
            subtitle="Clear standards that guide every consultation, training program, and recruitment assignment."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY_POLICIES.map((policy) => (
              <div key={policy.title} className="bg-white rounded-3xl border border-[#CFEFF3] p-6 sm:p-7 shadow-xs space-y-2.5">
                <h3 className="text-lg font-extrabold text-[#0B3566]">{policy.title}</h3>
                <p className="text-sm text-[#173B63]/85 leading-relaxed">{policy.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simplified Book Consultation CTA */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <div className="rounded-3xl bg-[#F4FCFD] border-2 border-[#CFEFF3] p-8 sm:p-10 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0B3566]">
              Experience Transparent Healthcare Consultancy
            </h2>
            <p className="text-sm sm:text-base text-[#60758A] max-w-xl mx-auto">
              Book a consultation with our advisory team to discuss licensing, exam training, or international career opportunities.
            </p>
            <button
              type="button"
              onClick={() => openModal('counselling', { source: 'Why Choose Us Bottom' })}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK CONSULTATION</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
