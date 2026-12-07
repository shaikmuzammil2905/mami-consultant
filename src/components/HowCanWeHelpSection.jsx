import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BriefcaseMedical,
  FileCheck,
  Hospital,
  Stethoscope,
  HandCoins,
  TrendingUp,
  GraduationCap,
  UserRoundCheck,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

const HOW_WE_HELP_SERVICES = [
  {
    id: 'medical-jobs',
    title: 'Medical Jobs',
    description:
      'Looking for healthcare job opportunities in India, UAE, or international markets? Let MAMI guide you.',
    ctaLabel: 'Explore Medical Jobs',
    to: '/career',
    icon: BriefcaseMedical,
    accent: 'from-[#0799A8] to-[#007C91]',
  },
  {
    id: 'medical-licensing',
    title: 'Medical Licensing',
    description:
      'Need assistance with DHA, DOH, MOH and other healthcare professional licensing requirements?',
    ctaLabel: 'Explore Medical Licensing',
    to: '/services/healthcare-licensing',
    icon: FileCheck,
    accent: 'from-[#0B3566] to-[#045B6E]',
  },
  {
    id: 'hospital-setup-uae',
    title: 'Start Your Hospital in UAE',
    description:
      'Planning to establish your own hospital in Dubai or elsewhere in the UAE? MAMI can support you with healthcare business guidance, relevant professional connections, and setup planning.',
    ctaLabel: 'Explore Hospital Setup',
    to: '/hospital-setup',
    icon: Hospital,
    accent: 'from-[#0799A8] to-[#007C91]',
  },
  {
    id: 'clinic-setup-uae',
    title: 'Start Your Own Clinic in UAE',
    description:
      'Are you a doctor, medical entrepreneur, or healthcare investor planning to open a clinic in Dubai? We help you explore the opportunities and required support.',
    ctaLabel: 'Explore Clinic Setup',
    to: '/clinic-setup',
    icon: Stethoscope,
    accent: 'from-[#0B3566] to-[#045B6E]',
  },
  {
    id: 'investment-support',
    title: 'Looking for Investment to Open a Hospital or Clinic?',
    description:
      'Need financial support to establish your healthcare business? MAMI helps connect healthcare entrepreneurs with potential investors through its professional network.',
    ctaLabel: 'Explore Investment Support',
    to: '/healthcare-investment',
    icon: HandCoins,
    accent: 'from-amber-500 to-amber-600',
  },
  {
    id: 'business-growth',
    title: 'Grow Your Healthcare Business',
    description:
      'Already running a hospital, clinic, or healthcare business? MAMI can support your business growth through strategic planning, business development guidance, networking, and social media support.',
    ctaLabel: 'Explore Business Growth',
    to: '/business-growth',
    icon: TrendingUp,
    accent: 'from-[#0799A8] to-[#007C91]',
  },
  {
    id: 'training-exam-prep',
    title: 'Training & Exam Preparation',
    description:
      'Prepare for healthcare examinations, professional qualifications, and international career opportunities.',
    ctaLabel: 'Explore Training',
    to: '/training',
    icon: GraduationCap,
    accent: 'from-[#0B3566] to-[#045B6E]',
  },
  {
    id: 'job-assistance',
    title: 'Job Assistance',
    description:
      'Get professional guidance and assistance to explore suitable healthcare career opportunities.',
    ctaLabel: 'Get Job Assistance',
    to: '/jobs',
    icon: UserRoundCheck,
    accent: 'from-[#0799A8] to-[#007C91]',
  },
];

export default function HowCanWeHelpSection() {
  return (
    <section id="how-can-we-help" className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          badge="MAMI Service Directory"
          title="HOW CAN WE HELP YOU?"
          subtitle="Explore our services and discover how MAMI can support your healthcare career, medical licensing, hospital setup, and business growth in the UAE."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {HOW_WE_HELP_SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                className="card-mami rounded-3xl p-6 flex flex-col justify-between gap-5 hover:-translate-y-1 transition-all border border-[#CFEFF3] hover:border-[#0799A8]/60 group"
              >
                <div className="space-y-3.5">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.accent} text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B3566] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#60758A] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <Link
                  to={item.to}
                  className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl bg-[#EAFBFD] hover:bg-[#0799A8] text-[#007C91] hover:text-white font-bold text-xs sm:text-sm transition-all"
                >
                  <span>{item.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
