import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  Phone,
  MessageCircle,
  ArrowRight,
  Plane,
  Heart,
} from 'lucide-react';
import { dubaiHomeCareCampaign } from '../data/businessSetup';
import { getWhatsAppIndiaUrl } from '../data/siteConfig';

export default function DubaiHomeCareSpotlight() {
  return (
    <section
      id="dubai-home-care-nursing"
      className="py-12 sm:py-16 bg-gradient-to-b from-white via-[#F4FCFD] to-[#EAFBFD] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="rounded-3xl lg:rounded-[36px] bg-white border-2 border-[#CFEFF3] shadow-[0_20px_50px_-15px_rgba(7,153,168,0.16)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Uploaded Reference Flyer Photograph (clean, unobstructed, full aspect ratio) */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden border-2 border-[#BFEBF0] shadow-lg bg-[#EAFBFD]">
              <img
                src={dubaiHomeCareCampaign.image}
                alt="Your Dubai Dream Starts with MAMI - Exciting Home Care Nursing Opportunities for GNM and BSc Nurses"
                className="w-full h-auto object-contain block"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right: Structured Campaign Details & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-5"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAFBFD] border border-[#BFEBF0] text-[#007C91] text-xs font-black uppercase tracking-wider">
              <Plane className="w-3.5 h-3.5" />
              <span>{dubaiHomeCareCampaign.badge}</span>
            </span>

            <div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0B3566] leading-tight">
                {dubaiHomeCareCampaign.title}
              </h2>
              <p className="text-base sm:text-xl font-extrabold text-[#0799A8] mt-1">
                {dubaiHomeCareCampaign.subtitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B3566] text-white text-xs sm:text-sm font-bold shadow-xs">
              <GraduationCap className="w-4 h-4 text-amber-300" />
              <span>Eligibility: {dubaiHomeCareCampaign.eligibility}</span>
            </div>

            {/* Salary Tiers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {dubaiHomeCareCampaign.salaryTiers.map((tier) => (
                <div
                  key={tier.label}
                  className={`rounded-2xl p-4 border-2 ${
                    tier.highlight
                      ? 'bg-[#F0FCFD] border-[#0799A8]'
                      : 'bg-[#F8FAFC] border-[#CFEFF3]'
                  }`}
                >
                  <p className="text-xs font-extrabold uppercase tracking-wider text-[#007C91]">
                    {tier.label}
                  </p>
                  <p className="text-2xl sm:text-3xl font-black text-[#0B3566] mt-1">
                    {tier.aed}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-[#60758A] mt-0.5">
                    {tier.inr}
                  </p>
                </div>
              ))}
            </div>

            {/* Key Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#173B63]">
                <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0" />
                <span>Direct Employment Visa</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#173B63]">
                <Clock className="w-4 h-4 text-[#0799A8] shrink-0" />
                <span>Expected Process: 1 Month</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#173B63]">
                <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Your dream career, our mission!</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#173B63]">
                <Phone className="w-4 h-4 text-[#0799A8] shrink-0" />
                <span>Helpline: {dubaiHomeCareCampaign.contactNumber}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to={dubaiHomeCareCampaign.applyPath}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all group"
              >
                <span>Apply Now</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href={`tel:${dubaiHomeCareCampaign.contactNumber.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-[#8AD7E0] text-[#0B3566] font-bold text-sm hover:bg-[#EAFBFD] transition-all"
              >
                <Phone className="w-4 h-4 text-[#0799A8]" />
                <span>{dubaiHomeCareCampaign.contactNumber}</span>
              </a>

              <a
                href={getWhatsAppIndiaUrl(
                  'Hello MAMI Career Consultant, I am a GNM/BSc Nurse interested in the Dubai Home Care Nursing Direct Employment Visa opportunity.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-sm shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Apply</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
