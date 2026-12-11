import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  MessageCircle,
  Plane,
  ShieldCheck,
} from 'lucide-react';
import { siteConfig, getWhatsAppIndiaUrl } from '../data/siteConfig';
import { useSiteContent } from '../context/ContentContext';

function CurrentOpeningsCard() {
  return (
    <div className="w-full lg:w-[430px] xl:w-[470px] shrink-0 rounded-3xl bg-white/95 backdrop-blur-md border-2 border-[#BFEBF0] shadow-[0_24px_60px_-15px_rgba(11,53,102,0.28)] p-5 sm:p-7 space-y-4">
      <div className="space-y-1.5">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAFBFD] border border-[#BFEBF0] text-[#007C91] text-[11px] font-extrabold uppercase tracking-wider">
          <Plane className="w-3.5 h-3.5" />
          <span>MAMI CONSULTANT BRINGS YOU</span>
        </span>
        <p className="text-xs sm:text-sm font-black uppercase tracking-wider text-[#0799A8] pt-0.5">
          DIRECT EMPLOYMENT VISA
        </p>
        <h2 className="text-xl sm:text-2xl font-black text-[#0B3566] leading-tight">
          CURRENT OPENINGS FOR NURSES
        </h2>
      </div>

      {/* Eligibility Categories */}
      <div className="space-y-2">
        <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#4A607A]">
          Eligibility Categories
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F0FCFD] border border-[#8AD7E0]">
            <ShieldCheck className="w-4 h-4 text-[#0799A8] shrink-0" />
            <span className="text-xs sm:text-sm font-extrabold text-[#0B3566]">
              With DHA License
            </span>
          </div>
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#CFEFF3]">
            <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0" />
            <span className="text-xs sm:text-sm font-extrabold text-[#0B3566]">
              Without DHA License
            </span>
          </div>
        </div>
      </div>

      {/* Primary Salary Highlight (Same for both categories, INR prominent, AED smaller underneath) */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0B3566] to-[#007C91] text-white p-4 sm:p-5 text-center shadow-md space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-widest text-[#8AD7E0]">
          Monthly Salary (Both Categories)
        </p>
        <p className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          ₹1,00,000 PER MONTH
        </p>
        <p className="text-xs sm:text-sm font-semibold text-white/85">
          Equivalent to approx. AED 4,000 / month
        </p>
      </div>

      {/* Processing Time */}
      <div className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[#0B3566] text-xs sm:text-sm font-extrabold">
        <Clock className="w-4 h-4 text-amber-600 shrink-0" />
        <span>Expected Process: 1 Month</span>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
        <Link
          to="/registration"
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-mami-gradient text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all"
        >
          <FileText className="w-4 h-4 shrink-0" />
          <span>Register Now</span>
        </Link>
        <a
          href={getWhatsAppIndiaUrl('Hello MAMI Consultant, I am interested in the Nurse Direct Employment Visa opening (₹1,00,000/month).')}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white font-bold text-xs sm:text-sm shadow-md transition-all"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp Us</span>
        </a>
      </div>
    </div>
  );
}

export default function Hero() {
  const { sections } = useSiteContent();
  const heroDb = sections?.hero;
  const heroSlide = siteConfig.heroSlides[0];

  const badge = heroDb?.badge || heroSlide.badge;
  const headingStart = heroDb?.title ? '' : heroSlide.headingStart;
  const headingHighlight = heroDb?.title
    ? `${heroDb.title.split(' ')[0]} `
    : heroSlide.headingHighlight;
  const headingEnd = heroDb?.title
    ? heroDb.title.split(' ').slice(1).join(' ')
    : heroSlide.headingEnd;
  const tagline = heroDb?.subtitle || heroSlide.tagline;
  const description = heroDb?.description || heroSlide.description;

  return (
    <section
      aria-label="Hero"
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#DFF6FA] via-[#EAFBFD] to-[#FFFFFF]"
    >
      {/* ==================== DESKTOP VIEW HERO (Existing Background + Permanent Right-Side Current Openings) ==================== */}
      <div className="hidden md:flex relative min-h-[580px] lg:min-h-[640px] items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden"
        >
          <img
            src={heroDb?.image_url || siteConfig.heroImages.desktopPrimary}
            alt="MAMI Career Consultant international healthcare team"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#E6F8FB]/88 via-[#E6F8FB]/55 to-[#E6F8FB]/35" />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto w-full px-6 py-12 lg:py-16 flex items-center justify-between gap-8">
          {/* Left Branding & Intro */}
          <div className="max-w-[540px] lg:max-w-[580px]">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-[#BFEBF0] text-[#007C91] text-xs font-semibold tracking-wide mb-4 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#0799A8]" />
              {badge}
            </span>

            <h1 className="text-4xl lg:text-[48px] xl:text-[52px] font-extrabold leading-[1.1] tracking-tight text-[#0B3566]">
              {headingStart}
              <span className="text-[#0799A8]">{headingHighlight}</span>
              {headingEnd}
            </h1>

            <p className="mt-4 text-[15px] lg:text-base font-bold text-[#0B3566]">
              {tagline}
            </p>

            <p className="mt-3 text-base lg:text-[17px] text-[#173B63]/90 leading-relaxed max-w-lg">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to="/registration"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#0799A8] to-[#007C91] text-white font-semibold text-sm lg:text-[15px] shadow-lg shadow-[#0799A8]/25 hover:shadow-xl transition-all group"
              >
                <span>Simple Registration</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/services"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-white/95 border border-[#8AD7E0] text-[#0B3566] font-semibold text-sm lg:text-[15px] hover:bg-[#EAFBFD] hover:border-[#0799A8] transition-all shadow-sm"
              >
                Explore Our Services
              </Link>
            </div>
          </div>

          {/* Right Permanent Current Openings (No carousel, no poster, always visible) */}
          <CurrentOpeningsCard />
        </div>
      </div>

      {/* ==================== MOBILE VIEW HERO (Clean Stacked Layout Over Existing Background) ==================== */}
      <div className="block md:hidden relative py-6 px-4 space-y-5 bg-gradient-to-b from-[#D5F3FE] via-[#E6F8FB] to-[#FFFFFF]">
        <div className="space-y-2.5">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#BFEBF0] text-[#007C91] text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0799A8]" />
            {badge}
          </span>

          <h1 className="text-[28px] leading-[1.14] font-extrabold tracking-tight text-[#0B3566]">
            {headingStart}
            <span className="text-[#0799A8]">{headingHighlight}</span>
            {headingEnd}
          </h1>

          <p className="text-[13.5px] text-[#173B63]/90 leading-snug">
            {description}
          </p>
        </div>

        {/* Permanent Current Openings Card on Mobile */}
        <CurrentOpeningsCard />
      </div>

      {/* Curved Wave Transition */}
      <div className="relative w-full -mt-4 sm:-mt-8 z-20 pointer-events-none leading-none">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-7 sm:h-12 md:h-14 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 36C240 72 480 72 720 44C960 16 1200 0 1440 28V72H0V36Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}

