import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { useSiteContent } from '../context/ContentContext';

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
      {/* ==================== DESKTOP VIEW HERO (Existing Background) ==================== */}
      <div className="hidden md:flex relative min-h-[540px] lg:min-h-[600px] items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none select-none overflow-hidden"
        >
          <img
            src={heroDb?.image_url || siteConfig.heroImages.desktopPrimary}
            alt="MAMI Career Consultant international healthcare team"
            className="w-full h-full object-cover object-right-bottom"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#E6F8FB]/88 via-[#E6F8FB]/45 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1320px] mx-auto w-full px-6 py-14 lg:py-20">
          {/* Left Branding & Intro */}
          <div className="max-w-[560px] lg:max-w-[600px]">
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
        </div>
      </div>

      {/* ==================== MOBILE VIEW HERO ==================== */}
      <div className="block md:hidden relative pt-6 pb-8 px-4 space-y-4 bg-gradient-to-b from-[#D5F3FE] via-[#E6F8FB] to-[#FFFFFF]">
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

          <p className="text-[13px] font-bold text-[#0B3566]">{tagline}</p>

          <p className="text-[13.5px] text-[#173B63]/90 leading-snug">
            {description}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-2.5">
            <Link
              to="/registration"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#0799A8] to-[#007C91] text-white font-semibold text-xs shadow-md"
            >
              <span>Simple Registration</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <Link
              to="/services"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-full bg-white border border-[#8AD7E0] text-[#0B3566] font-semibold text-xs shadow-xs"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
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

