import { Link } from 'react-router-dom';
import {
  Building2,
  Handshake,
  ArrowRight,
  Calendar,
  BriefcaseMedical,
  ChartNoAxesCombined,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';

export default function ContactBusinessAndCollab() {
  const { openModal } = useModal();

  return (
    <section className="py-12 sm:py-16 bg-mami-soft-cyan">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Consultation Booking & Business Enquiry Card */}
        <div className="bg-white rounded-3xl border border-[#CFEFF3] p-6 sm:p-8 shadow-xs flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B3566]">
              Book a Consultation or Business Enquiry
            </h2>
            <p className="text-sm text-[#60758A] leading-relaxed">
              Schedule a one-on-one consultation with our advisory team or explore our dedicated portals for Hospital &amp; Clinic Setup, Employer Recruitment, and Healthcare Investment.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <Link
                to="/hire-through-mami"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EAFBFD] text-[#007C91] text-xs font-bold hover:bg-[#D5F4F8]"
              >
                <BriefcaseMedical className="w-3.5 h-3.5" />
                <span>Hire Through MAMI</span>
              </Link>
              <Link
                to="/hospital-clinic-setup"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EAFBFD] text-[#007C91] text-xs font-bold hover:bg-[#D5F4F8]"
              >
                <Building2 className="w-3.5 h-3.5" />
                <span>Hospital &amp; Clinic Setup</span>
              </Link>
              <Link
                to="/healthcare-investment"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EAFBFD] text-[#007C91] text-xs font-bold hover:bg-[#D5F4F8]"
              >
                <ChartNoAxesCombined className="w-3.5 h-3.5" />
                <span>Healthcare Investment</span>
              </Link>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => openModal('counselling', { source: 'Contact Us Page' })}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>BOOK CONSULTATION</span>
            </button>
          </div>
        </div>

        {/* Dedicated Business Collaboration Link Card */}
        <div
          id="collaborate"
          className="rounded-3xl bg-gradient-to-br from-[#0B3566] via-[#045B6E] to-[#007C91] text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-6"
        >
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/25 text-[#EAFBFD] flex items-center justify-center">
              <Handshake className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">
              LET&apos;S COLLABORATE WITH MAMI
            </h2>
            <p className="text-sm text-white/90 leading-relaxed">
              We welcome hospitals, clinics, healthcare organizations, medical professionals, investors, sponsors, and new businesses interested in building meaningful healthcare partnerships.
            </p>
          </div>

          <div>
            <Link
              to="/business-collaboration"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#007C91] font-extrabold text-sm shadow-lg hover:bg-[#EAFBFD] transition-all group"
            >
              <span>Become a MAMI Partner</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
