import { Link } from 'react-router-dom';
import {
  Stethoscope,
  HeartPulse,
  Activity,
  Microscope,
  BriefcaseMedical,
  UserRoundCheck,
  BookOpenCheck,
  Hospital,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import ServiceGrid from '../components/ServiceGrid';
import TrainingSection from '../components/TrainingSection';
import CTASection from '../components/CTASection';
import SectionHeading from '../components/SectionHeading';

const SERVICE_CATEGORIES = [
  {
    icon: BriefcaseMedical,
    title: 'Healthcare Recruitment',
    items: ['Hire Through MAMI', 'Candidate Sourcing', 'Hospital Recruitment Support'],
    to: '/hire-through-mami',
    cta: 'Explore Employer Recruitment',
  },
  {
    icon: UserRoundCheck,
    title: 'Career Support',
    items: ['Job Assistance', 'Career Guidance', 'International Opportunities'],
    to: '/jobs',
    cta: 'Explore Job Assistance',
  },
  {
    icon: BookOpenCheck,
    title: 'Training',
    items: ['Training Programs', 'Exam Preparation', 'Professional Development'],
    to: '/training',
    cta: 'Explore Training Programs',
  },
  {
    icon: Hospital,
    title: 'Medical Business Consultancy',
    items: ['Hospital Setup', 'Clinic Setup', 'Healthcare Business Guidance'],
    to: '/hospital-clinic-setup',
    cta: 'Explore Business Consultancy',
  },
];

const targetGroups = [
  {
    icon: Stethoscope,
    title: 'Doctors',
    desc: 'General Practitioners, Specialists, and Medical Officers targeting UAE, GCC, UK & Ireland.',
  },
  {
    icon: HeartPulse,
    title: 'Nurses',
    desc: 'B.Sc & GNM Registered Nurses preparing for DHA, DOH, MOH, SCFHS, NMBI & NMC.',
  },
  {
    icon: Activity,
    title: 'Physiotherapists',
    desc: 'BPT & MPT physiotherapists pursuing DHA, DOH, MOH, HCPC UK & CORU Ireland.',
  },
  {
    icon: Microscope,
    title: 'Allied Healthcare Professionals',
    desc: 'Pharmacists, Radiographers, Lab Technologists, Optometrists & Rehab Therapists.',
  },
];

export default function Services() {
  return (
    <>
      <PageSEO
        title="Our Services | MAMI Career Consultant"
        description="Explore Healthcare Recruitment, Career Support, Training & Exam Preparation, and Medical Business Consultancy services at MAMI."
      />
      <PageHero
        badge="Comprehensive Consultancy & Career Services"
        title="Our Services"
        subtitle="Structured consultancy solutions across Healthcare Recruitment, Career Support, Training & Exam Preparation, and Medical Business Consultancy."
        breadcrumbs={[{ label: 'Our Services' }]}
      />

      {/* 4 Organized Service Categories */}
      <section className="py-12 sm:py-16 bg-mami-soft-cyan">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
          <SectionHeading
            badge="Core Service Pillars"
            title="Consultancy & Professional Services"
            subtitle="Organized pathways for healthcare professionals, employers, and medical entrepreneurs."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SERVICE_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <div
                  key={cat.title}
                  className="bg-white rounded-3xl p-6 border border-[#CFEFF3] shadow-xs flex flex-col justify-between gap-5 hover:-translate-y-1 transition-all"
                >
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-lg font-extrabold text-[#0B3566]">{cat.title}</h2>
                    <div className="space-y-2">
                      {cat.items.map((item) => (
                        <div key={item} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#173B63]">
                          <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link
                    to={cat.to}
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#EAFBFD] hover:bg-[#0799A8] text-[#007C91] hover:text-white font-bold text-xs transition-all"
                  >
                    <span>{cat.cta}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceGrid compact={false} />

      <TrainingSection />

      <section className="py-12 sm:py-14 bg-mami-soft-cyan">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
          <SectionHeading
            title="Who We Support"
            subtitle="Specialized pathways tailored for every category of medical and allied healthcare professional."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {targetGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.title} className="card-mami rounded-2xl p-6">
                  <div className="w-12 h-12 rounded-xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mb-3.5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#0B3566]">{group.title}</h3>
                  <p className="text-sm text-[#60758A] mt-1.5 leading-relaxed">{group.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
