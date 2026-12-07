import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BriefcaseMedical,
  Hospital,
  Stethoscope,
  ChartNoAxesCombined,
  Handshake,
  BookOpenCheck,
  Plane,
  UserRoundCheck,
  ArrowRight,
} from 'lucide-react';
import SectionHeading from './SectionHeading';

const MAMI_OPPORTUNITIES = [
  {
    id: 'hire-through-mami',
    title: 'Hire Through MAMI',
    description:
      'For hospitals, clinics, and medical institutions seeking qualified doctors, nurses, and allied healthcare staff.',
    to: '/hire-through-mami',
    icon: BriefcaseMedical,
    accent: 'from-[#0799A8] to-[#007C91]',
  },
  {
    id: 'hospital-clinic-setup',
    title: 'Hospital & Clinic Setup',
    description:
      'Consultancy and strategic guidance for doctors, entrepreneurs, and investors planning to establish clinics or hospitals.',
    to: '/hospital-clinic-setup',
    icon: Hospital,
    accent: 'from-[#0B3566] to-[#045B6E]',
  },
  {
    id: 'doctors-professionals',
    title: 'Doctors & Medical Professionals',
    description:
      'Dedicated pathways for specialist doctors and physicians seeking hospital roles, partnerships, or practice setup.',
    to: '/doctors-professionals',
    icon: Stethoscope,
    accent: 'from-[#0799A8] to-[#007C91]',
  },
  {
    id: 'healthcare-investment',
    title: 'Healthcare Investment',
    description:
      'Connecting healthcare investors with hospital/clinic opportunities and helping medical founders find investment partners.',
    to: '/healthcare-investment',
    icon: ChartNoAxesCombined,
    accent: 'from-amber-500 to-amber-600',
  },
  {
    id: 'business-collaboration',
    title: 'Business Collaboration',
    description:
      'Strategic partnerships with hospitals, medical colleges, equipment companies, corporate sponsors, and new businesses.',
    to: '/business-collaboration',
    icon: Handshake,
    accent: 'from-[#0B3566] to-[#045B6E]',
  },
  {
    id: 'training-exam-prep',
    title: 'Training & Exam Preparation',
    description:
      'Structured coaching, mock tests, and interview guidance for DHA, DOH, MOH, and GCC Prometric licensing exams.',
    to: '/training',
    icon: BookOpenCheck,
    accent: 'from-[#0799A8] to-[#007C91]',
  },
  {
    id: 'dubai-home-care',
    title: 'Dubai Home Care Openings',
    description:
      'Active UAE Home Care nursing vacancies with direct employment visa opportunities for qualified nursing staff.',
    to: '/career',
    icon: Plane,
    accent: 'from-[#007C91] to-[#0B3566]',
  },
  {
    id: 'job-assistance',
    title: 'Job Assistance',
    description:
      'International CV preparation, interview coordination, and placement support across UAE, GCC, UK, Ireland, and India.',
    to: '/jobs',
    icon: UserRoundCheck,
    accent: 'from-[#0799A8] to-[#007C91]',
  },
];

export default function ExploreOpportunitiesSection() {
  return (
    <section id="explore-opportunities" className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          badge="Separate Journeys • Tailored Support"
          title="EXPLORE MAMI OPPORTUNITIES"
          subtitle="Choose the pathway built for your goal — whether you are a healthcare professional, hospital employer, doctor, entrepreneur, investor, or business partner."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {MAMI_OPPORTUNITIES.map((item, idx) => {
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
                  <span>Explore More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
