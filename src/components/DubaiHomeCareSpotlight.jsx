import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  GraduationCap,
  ArrowRight,
  Plane,
  Heart,
  Briefcase,
} from 'lucide-react';
import dubaiCleanPosterImg from '../assets/dubai-home-care-clean.png';
import { dubaiHomeCareCampaign } from '../data/businessSetup';
import { useSiteContent } from '../context/ContentContext';

export default function DubaiHomeCareSpotlight() {
  const { jobs } = useSiteContent();
  const activeJobs = Array.isArray(jobs)
    ? jobs.filter((j) => j && j.isActive !== false)
    : [];
  const hasOpenings = activeJobs.length > 0;

  return (
    <section
      id="dubai-home-care-nursing"
      className="py-12 sm:py-16 bg-gradient-to-b from-white via-[#F4FCFD] to-[#EAFBFD] overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <div className="rounded-3xl lg:rounded-[36px] bg-white border-2 border-[#CFEFF3] shadow-[0_20px_50px_-15px_rgba(7,153,168,0.16)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left: Uploaded Reference Flyer Photograph */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border-2 border-[#BFEBF0] shadow-lg bg-[#EAFBFD]">
              <img
                src={dubaiCleanPosterImg}
                alt="Your Dubai Dream Starts with MAMI - Exciting Home Care Nursing Opportunities for GNM and BSc Nurses"
                className="w-full h-auto object-contain block"
              />
            </div>
          </div>

          {/* Right: Stable Current Openings Panel (no flashing/blinking animations, no phone numbers) */}
          <div className="lg:col-span-7 space-y-5">
            {hasOpenings ? (
              <>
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

                {/* Salary Tiers with Apply Now Button Below Each Box */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {dubaiHomeCareCampaign.salaryTiers.map((tier) => (
                    <div
                      key={tier.label}
                      className={`rounded-2xl p-5 border-2 flex flex-col justify-between gap-4 ${
                        tier.highlight
                          ? 'bg-[#F0FCFD] border-[#0799A8]'
                          : 'bg-[#F8FAFC] border-[#CFEFF3]'
                      }`}
                    >
                      <div>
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

                      <Link
                        to={`${dubaiHomeCareCampaign.applyPath}%20(${encodeURIComponent(tier.label)})`}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-mami-gradient text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-colors group"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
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
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#173B63] sm:col-span-2">
                    <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                    <span>Your dream career, our mission!</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="rounded-2xl border-2 border-dashed border-[#CFEFF3] bg-[#F8FAFC] p-8 sm:p-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mx-auto">
                  <Briefcase className="w-6 h-6" />
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-[#0B3566]">
                  No Current Openings Available
                </h2>
                <p className="text-sm text-[#4A607A] max-w-md mx-auto">
                  New international healthcare vacancies are updated regularly. Submit your registration and resume to be notified when positions open.
                </p>
                <Link
                  to="/registration"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-mami-gradient text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-colors"
                >
                  <span>Register &amp; Upload Resume</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
