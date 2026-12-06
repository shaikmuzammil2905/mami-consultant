import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Plane,
  Handshake,
  CheckCircle2,
  ArrowRight,
  Send,
  BriefcaseBusiness,
} from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { submitCollaborationRequirement } from '../services/submissionService';

const COLLABORATION_TYPES = [
  'Hospital / Clinic Recruitment Partnership',
  'Healthcare Business Setup Consultancy',
  'Dubai & UAE Branch Expansion',
  'Healthcare Investor & Joint Venture Networking',
  'Training & Institutional Tie-up',
  'Other Business Collaboration',
];

const BUSINESS_SETUP_POINTS = [
  'Business planning & healthcare consultancy',
  'Documentation & regulatory guidance',
  'Clinic & hospital commercial property sourcing',
  'Interior setup & infrastructure coordination',
  'Healthcare branding, marketing & launch support',
  'Dubai & UAE market-entry & investor introductions',
];

export default function ContactBusinessAndCollab() {
  const { openModal } = useModal();

  const [collabForm, setCollabForm] = useState({
    organizationName: '',
    contactPerson: '',
    mobile: '',
    email: '',
    collaborationType: COLLABORATION_TYPES[0],
    message: '',
  });
  const [collabErrors, setCollabErrors] = useState({});
  const [collabSubmitting, setCollabSubmitting] = useState(false);
  const [collabSuccessRef, setCollabSuccessRef] = useState('');
  const [collabErrorMsg, setCollabErrorMsg] = useState('');

  const validateCollab = () => {
    const next = {};
    if (!collabForm.organizationName.trim()) {
      next.organizationName = 'Business / Organization Name is required.';
    }
    if (!collabForm.contactPerson.trim()) {
      next.contactPerson = 'Contact Person name is required.';
    }
    if (!collabForm.mobile.trim() || collabForm.mobile.replace(/\D/g, '').length < 8) {
      next.mobile = 'Please enter a valid mobile number.';
    }
    if (!collabForm.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(collabForm.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!collabForm.message.trim()) {
      next.message = 'Please describe your collaboration requirements.';
    }
    setCollabErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleCollabSubmit = async (e) => {
    e.preventDefault();
    if (!validateCollab()) return;

    setCollabSubmitting(true);
    setCollabErrorMsg('');
    try {
      const res = await submitCollaborationRequirement({
        organizationName: collabForm.organizationName,
        contactPerson: collabForm.contactPerson,
        designation: 'Business Partner',
        email: collabForm.email,
        mobile: collabForm.mobile,
        location: 'Global / India / UAE',
        organizationType: collabForm.collaborationType,
        peopleRequired: 1,
        employeeTypes: collabForm.collaborationType,
        jobPosition: collabForm.collaborationType,
        qualification: 'Business Collaboration',
        experience: 'N/A',
        preferredLocation: 'India / Dubai UAE',
        joiningTimeline: 'Immediate / Planned',
        additionalRequirements: collabForm.message,
      });
      setCollabSuccessRef(res.requirementId || 'MAMI-REQ');
      setCollabForm({
        organizationName: '',
        contactPerson: '',
        mobile: '',
        email: '',
        collaborationType: COLLABORATION_TYPES[0],
        message: '',
      });
    } catch (err) {
      setCollabErrorMsg(err.message || 'Unable to submit collaboration request. Please try again.');
    } finally {
      setCollabSubmitting(false);
    }
  };

  return (
    <>
      {/* ==================== B. BUSINESS SETUP SECTION ==================== */}
      <section id="business-setup" className="py-12 sm:py-16 bg-mami-soft-cyan">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="rounded-3xl bg-white border-2 border-[#CFEFF3] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAFBFD] border border-[#BFEBF0] text-[#007C91] text-xs font-extrabold uppercase tracking-wider">
                <Building2 className="w-3.5 h-3.5" />
                <span>B. Business Setup &amp; UAE Expansion</span>
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0B3566] leading-tight">
                Start a Healthcare Business or Expand Into Dubai &amp; UAE
              </h2>

              <p className="text-sm sm:text-base text-[#173B63]/90 leading-relaxed">
                Whether you are launching a new clinic, diagnostic centre, or multi-specialty hospital, or expanding an established healthcare brand into Dubai and the UAE, we provide coordinated business consultancy, property sourcing, setup guidance, and potential investor introductions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {BUSINESS_SETUP_POINTS.map((point) => (
                  <div key={point} className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-[#0B3566]">
                    <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openModal('enquiry', {
                      title: 'Healthcare Business Setup Enquiry',
                      serviceName: 'Start a New Clinic',
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <BriefcaseBusiness className="w-4 h-4" />
                  <span>Enquire About Business Setup</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <Link
                  to="/business-setup"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#EAFBFD] border border-[#8AD7E0] text-[#007C91] font-bold text-sm hover:bg-[#D8F4F8] transition-all"
                >
                  <Plane className="w-4 h-4" />
                  <span>Explore Setup &amp; UAE Guide</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              <div className="rounded-2xl bg-[#F4FCFD] border border-[#CFEFF3] p-5 space-y-1.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#007C91]">
                  New Healthcare Facilities
                </p>
                <h3 className="text-base font-extrabold text-[#0B3566]">
                  Clinics, Hospitals &amp; Diagnostic Centres
                </h3>
                <p className="text-xs text-[#60758A] leading-relaxed">
                  Coordinated planning from concept and documentation to commercial property selection, interior setup, and launch.
                </p>
              </div>

              <div className="rounded-2xl bg-[#0B3566] text-white p-5 space-y-1.5 shadow-md">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#8AD7E0]">
                  International Growth
                </p>
                <h3 className="text-base font-extrabold text-white">
                  Dubai &amp; UAE Market Entry
                </h3>
                <p className="text-xs text-white/85 leading-relaxed">
                  Branch expansion proposals, location guidance, and introductions to potential investors and business networks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== C. BUSINESS COLLABORATION SECTION ==================== */}
      <section id="collaborate" className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EAFBFD] border border-[#CFEFF3] text-[#007C91] text-xs font-extrabold uppercase tracking-wider">
              <Handshake className="w-3.5 h-3.5" />
              <span>C. Business Collaboration</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0B3566]">
              LET&apos;S COLLABORATE
            </h2>
            <p className="text-sm sm:text-base text-[#173B63]/90 font-medium">
              We are ready to collaborate with new businesses, organizations, and professional partners.
            </p>
          </div>

          <div className="card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            {collabSuccessRef ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-xl font-extrabold text-[#0B3566]">
                  Collaboration Request Submitted!
                </h3>
                <p className="text-sm text-[#173B63]/85 max-w-md mx-auto">
                  Thank you for reaching out. Your collaboration request has been saved for our admin and partnership team (Ref: <strong>{collabSuccessRef}</strong>).
                </p>
                <button
                  type="button"
                  onClick={() => setCollabSuccessRef('')}
                  className="px-6 py-2.5 rounded-full bg-mami-gradient text-white font-bold text-xs shadow-sm cursor-pointer"
                >
                  Submit Another Collaboration Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleCollabSubmit} noValidate className="space-y-4">
                {collabErrorMsg && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                    {collabErrorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Business / Organization Name *
                    </label>
                    <input
                      type="text"
                      value={collabForm.organizationName}
                      onChange={(e) =>
                        setCollabForm({ ...collabForm, organizationName: e.target.value })
                      }
                      placeholder="e.g. Horizon Healthcare Group"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {collabErrors.organizationName && (
                      <p className="text-xs text-rose-600 mt-1">{collabErrors.organizationName}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      value={collabForm.contactPerson}
                      onChange={(e) =>
                        setCollabForm({ ...collabForm, contactPerson: e.target.value })
                      }
                      placeholder="Your Full Name"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {collabErrors.contactPerson && (
                      <p className="text-xs text-rose-600 mt-1">{collabErrors.contactPerson}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={collabForm.mobile}
                      onChange={(e) => setCollabForm({ ...collabForm, mobile: e.target.value })}
                      placeholder="+91 9154605599"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {collabErrors.mobile && (
                      <p className="text-xs text-rose-600 mt-1">{collabErrors.mobile}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={collabForm.email}
                      onChange={(e) => setCollabForm({ ...collabForm, email: e.target.value })}
                      placeholder="partner@organization.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {collabErrors.email && (
                      <p className="text-xs text-rose-600 mt-1">{collabErrors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Type of Collaboration *
                    </label>
                    <select
                      value={collabForm.collaborationType}
                      onChange={(e) =>
                        setCollabForm({ ...collabForm, collaborationType: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white focus:outline-none focus:border-[#0799A8]"
                    >
                      {COLLABORATION_TYPES.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                    Description / Message *
                  </label>
                  <textarea
                    rows={4}
                    value={collabForm.message}
                    onChange={(e) => setCollabForm({ ...collabForm, message: e.target.value })}
                    placeholder="Share your business, organization, partnership goals, or expansion requirements..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                  />
                  {collabErrors.message && (
                    <p className="text-xs text-rose-600 mt-1">{collabErrors.message}</p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={collabSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{collabSubmitting ? 'Submitting...' : 'Submit Collaboration Request'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
