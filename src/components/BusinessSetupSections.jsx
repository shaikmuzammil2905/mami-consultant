import { motion } from 'framer-motion';
import {
  Rocket,
  Stethoscope,
  Building2,
  Hospital,
  Globe,
  Handshake,
  CheckCircle2,
  ArrowRight,
  BriefcaseBusiness,
  FileText,
  MapPin,
  KeyRound,
  Wrench,
  Megaphone,
  Plane,
  Users,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import {
  businessHeroHighlights,
  whoWeHelpList,
  businessSetupJourney,
  startBusinessFacilityTypes,
  startBusinessSupportPoints,
  dubaiExpansionData,
  investorConnectionsData,
  completeSupportServices,
  processSteps,
  whyChooseMamiCare,
} from '../data/businessSetup';
import { useModal } from '../context/ModalContext';
import { getWhatsAppIndiaUrl, getWhatsAppUAEUrl } from '../data/siteConfig';

const WHO_WE_HELP_ICONS = {
  rocket: Rocket,
  stethoscope: Stethoscope,
  building: Building2,
  hospital: Hospital,
  globe: Globe,
  handshake: Handshake,
};

const SUPPORT_ICONS = {
  briefcase: BriefcaseBusiness,
  file: FileText,
  mapPin: MapPin,
  key: KeyRound,
  wrench: Wrench,
  megaphone: Megaphone,
  plane: Plane,
  users: Users,
  trendingUp: TrendingUp,
};

export function WhoWeHelpSection() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          badge="Who We Help"
          title="Built for Healthcare Founders, Clinicians & Investors"
          subtitle={businessHeroHighlights.bottomStatement}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {whoWeHelpList.map((item, idx) => {
            const Icon = WHO_WE_HELP_ICONS[item.iconKey] || Building2;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
                className="card-mami rounded-3xl p-6 flex flex-col gap-3.5 hover:-translate-y-1 transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#EAFBFD] border border-[#CFEFF3] text-[#0799A8] flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B3566]">{item.title}</h3>
                <p className="text-sm text-[#173B63]/85 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function StartHealthcareBusinessSection() {
  const { openModal } = useModal();

  return (
    <section id="start-healthcare-business" className="py-12 sm:py-16 bg-mami-soft-cyan">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          badge="Start Your Healthcare Business"
          title="From Idea to Launch: Complete Clinic & Hospital Setup Support"
          subtitle="We coordinate business planning, documentation guidance, commercial property sourcing, facility setup, branding, and marketing for your new healthcare venture."
        />

        {/* Facility Types Pill Row */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {startBusinessFacilityTypes.map((type) => (
            <span
              key={type}
              className="px-4 py-2 rounded-full bg-white border border-[#BFEBF0] text-xs sm:text-sm font-bold text-[#0B3566] shadow-2xs"
            >
              {type}
            </span>
          ))}
        </div>

        {/* 8-Step Visual Setup Journey */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {businessSetupJourney.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              className="bg-white rounded-2xl p-5 border border-[#CFEFF3] shadow-xs flex flex-col gap-2"
            >
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-[#EAFBFD] text-[#007C91] text-xs font-black">
                  Step {item.step}
                </span>
                <ArrowRight className="w-4 h-4 text-[#0799A8]/50 hidden sm:block" />
              </div>
              <h3 className="text-base font-extrabold text-[#0B3566]">{item.title}</h3>
              <p className="text-xs text-[#60758A] leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* 12 Coordinated Support Points Card */}
        <div className="bg-white rounded-3xl border border-[#CFEFF3] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EAFBFD] pb-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B3566]">
                Coordinated Healthcare Business Setup Support
              </h3>
              <p className="text-xs sm:text-sm text-[#60758A] mt-1">
                Delivered as coordinated consultancy and partner-facilitated services tailored to your healthcare facility.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openModal('enquiry', {
                  title: 'Start Your Healthcare Business',
                  serviceName: 'Start a New Clinic / Hospital Setup',
                })
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-mami-gradient text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer shrink-0"
            >
              <span>Start Your Healthcare Business</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {startBusinessSupportPoints.map((point) => (
              <div
                key={point}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-[#F8FCFD] border border-[#E5F6F9]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm font-semibold text-[#173B63]">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function DubaiExpansionSection() {
  const { openModal } = useModal();

  return (
    <section id="uae-expansion" className="py-12 sm:py-16 bg-gradient-to-br from-[#0B3566] via-[#045B6E] to-[#007C91] text-white overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-5"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-[#EAFBFD] text-xs font-bold uppercase tracking-wider">
            <Plane className="w-3.5 h-3.5" />
            <span>{dubaiExpansionData.badge}</span>
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black leading-tight tracking-tight text-white">
            {dubaiExpansionData.headline}
          </h2>

          <p className="text-sm sm:text-base text-white/90 leading-relaxed">
            {dubaiExpansionData.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {dubaiExpansionData.points.map((pt) => (
              <div key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-white/95">
                <CheckCircle2 className="w-4 h-4 text-[#8AD7E0] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>

          <p className="text-[11px] sm:text-xs text-white/75 italic border-l-2 border-[#8AD7E0]/60 pl-3">
            {dubaiExpansionData.disclaimer}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                openModal('enquiry', {
                  title: 'Explore Dubai & UAE Expansion',
                  serviceName: 'Expand Existing Business to Dubai',
                  country: 'UAE',
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#007C91] font-extrabold text-sm shadow-lg hover:bg-[#EAFBFD] transition-all cursor-pointer"
            >
              <span>{dubaiExpansionData.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={getWhatsAppUAEUrl(
                'Hello Mami Care UAE Desk, I want to explore expanding our healthcare brand into Dubai / UAE.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-lg transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp UAE Desk</span>
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl overflow-hidden border-4 border-white/20 shadow-2xl bg-white/10">
            <img
              src={dubaiExpansionData.image}
              alt="Expand your healthcare brand into Dubai and the UAE"
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function InvestorConnectionsSection() {
  const { openModal } = useModal();

  return (
    <section id="investor-connections" className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="rounded-3xl bg-gradient-to-br from-[#F4FCFD] via-white to-[#EAFBFD] border-2 border-[#CFEFF3] p-6 sm:p-10 shadow-sm space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white border border-[#BFEBF0] text-[#007C91] text-xs font-extrabold uppercase tracking-wider">
              <Handshake className="w-3.5 h-3.5" />
              <span>{investorConnectionsData.badge}</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-[#0B3566] leading-tight">
              {investorConnectionsData.headline}
            </h2>
            <p className="text-sm sm:text-base text-[#173B63]/90 leading-relaxed">
              {investorConnectionsData.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {investorConnectionsData.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl p-5 border border-[#CFEFF3] shadow-2xs space-y-2"
              >
                <Sparkles className="w-5 h-5 text-[#0799A8]" />
                <h3 className="text-base font-extrabold text-[#0B3566]">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-[#60758A] leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#CFEFF3]">
            <p className="text-xs text-[#60758A] max-w-2xl">{investorConnectionsData.disclaimer}</p>
            <button
              type="button"
              onClick={() =>
                openModal('enquiry', {
                  title: 'Discuss Investment Opportunities',
                  serviceName: 'Find Potential Investors',
                })
              }
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer shrink-0"
            >
              <span>{investorConnectionsData.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CompleteSupportServicesSection() {
  return (
    <section className="py-12 sm:py-16 bg-mami-soft-cyan">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          badge="Our Complete Support Services"
          title="Coordinated Solutions Across Every Stage of Healthcare Growth"
          subtitle="Comprehensive consultancy, property sourcing, setup coordination, branding, and international market-entry support."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {completeSupportServices.map((srv, idx) => {
            const Icon = SUPPORT_ICONS[srv.iconKey] || BriefcaseBusiness;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                className="bg-white rounded-3xl p-6 border border-[#CFEFF3] shadow-xs hover:shadow-md hover:-translate-y-1 transition-all space-y-3"
              >
                <div className="w-11 h-11 rounded-xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-extrabold text-[#0B3566]">{srv.title}</h3>
                <p className="text-xs sm:text-sm text-[#60758A] leading-relaxed">{srv.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function BusinessProcessSection() {
  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
        <SectionHeading
          badge="How Our Process Works"
          title="A Structured 5-Step Consultancy Journey"
          subtitle="Clear, transparent coordination from your initial business vision through launch and expansion."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="card-mami rounded-2xl p-5 flex flex-col gap-2.5 bg-gradient-to-b from-white to-[#F6FDFE]"
            >
              <span className="w-9 h-9 rounded-xl bg-mami-gradient text-white font-black text-sm flex items-center justify-center shadow-xs">
                {step.number}
              </span>
              <h3 className="text-base font-extrabold text-[#0B3566]">{step.title}</h3>
              <p className="text-xs text-[#60758A] leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseMamiCareSection() {
  return (
    <section className="py-12 sm:py-16 bg-mami-soft-cyan">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
        <SectionHeading
          badge="Why Choose Mami Care"
          title="One Coordinated Partner for Healthcare Business & Expansion"
          subtitle="Dedicated healthcare business consultancy built around transparency, strategic planning, and practical coordination."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {whyChooseMamiCare.map((reason) => (
            <div
              key={reason}
              className="bg-white rounded-2xl p-5 border border-[#CFEFF3] shadow-2xs flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span className="text-sm font-bold text-[#0B3566]">{reason}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
