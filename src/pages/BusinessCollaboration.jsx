import { useState, useRef } from 'react';
import { Handshake, CheckCircle2, Send, ArrowRight, Users, Sparkles } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { submitCollaborationRequirement } from '../services/submissionService';

const WHO_SHOULD_COLLABORATE = [
  'Healthcare Entrepreneurs',
  'Doctors and Medical Professionals',
  'Healthcare Investors',
  'Existing Hospitals and Clinics',
  'Healthcare Businesses',
  'Businesses Seeking Strategic Growth',
];

const COLLABORATION_SUPPORT = [
  'Business Networking',
  'Potential Investor Introductions',
  'Strategic Business Planning',
  'Business Growth Guidance',
  'Social Media Support',
  'Healthcare Business Development',
];

const BUSINESS_TYPES = [
  'Hospital / Multi-Specialty Hospital',
  'Medical Clinic / Polyclinic',
  'Doctor / Medical Professional',
  'Healthcare Entrepreneur / Startup',
  'Healthcare Investor / Investment Group',
  'Healthcare Service / Equipment Business',
  'Other Healthcare Business',
];

export default function BusinessCollaboration() {
  const [form, setForm] = useState({
    fullName: '',
    organizationName: '',
    contactNumber: '',
    email: '',
    businessType: BUSINESS_TYPES[0],
    supportLookingFor: COLLABORATION_SUPPORT[0],
    additionalMessage: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full Name is required.';
    if (!form.organizationName.trim()) next.organizationName = 'Business / Organization Name is required.';
    if (form.contactNumber.replace(/\D/g, '').length < 8) next.contactNumber = 'Valid Contact Number is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid Email is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submittingRef.current || !validate()) return;

    submittingRef.current = true;
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await submitCollaborationRequirement({
        organizationName: form.organizationName,
        contactPerson: form.fullName,
        designation: 'Collaboration Enquiry',
        email: form.email,
        mobile: form.contactNumber,
        location: 'UAE / India / Global',
        organizationType: form.businessType,
        peopleRequired: 1,
        employeeTypes: form.supportLookingFor,
        jobPosition: form.supportLookingFor,
        qualification: 'Business Collaboration',
        experience: 'N/A',
        preferredLocation: 'UAE / India',
        joiningTimeline: 'Strategic Collaboration',
        additionalRequirements: form.additionalMessage || `Support requested: ${form.supportLookingFor}`,
      });
      setRefId(res.requirementId || 'MAMI-REQ');
      setForm({
        fullName: '',
        organizationName: '',
        contactNumber: '',
        email: '',
        businessType: BUSINESS_TYPES[0],
        supportLookingFor: COLLABORATION_SUPPORT[0],
        additionalMessage: '',
      });
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit collaboration enquiry.');
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  return (
    <>
      <PageSEO
        title="Collaborate With MAMI | Healthcare Business & Strategic Growth Partnerships"
        description="Who should collaborate with MAMI and what support can they expect? Business networking, potential investor introductions, strategic planning, and social media support."
      />

      <PageHero
        badge="Strategic Healthcare Partnerships"
        title="COLLABORATE WITH MAMI"
        subtitle="Who should collaborate with MAMI and what support can they expect? Explore business networking, potential investor introductions, strategic planning, and healthcare business growth."
        breadcrumbs={[{ label: 'Collaborate With MAMI' }]}
      >
        <button
          type="button"
          onClick={() => document.getElementById('collab-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Handshake className="w-4 h-4" />
          <span>Collaborate With MAMI</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </PageHero>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Who Should Collaborate + Actual Support */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-mami-soft-cyan border border-[#CFEFF3] p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-[#0799A8]" />
                <h2 className="text-lg font-extrabold text-[#0B3566]">Who Should Collaborate With MAMI?</h2>
              </div>
              <div className="space-y-2.5">
                {WHO_SHOULD_COLLABORATE.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B3566]">
                    <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-[#0B3566] text-white p-6 sm:p-7 space-y-4 shadow-md">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-5 h-5 text-[#8AD7E0]" />
                <h2 className="text-lg font-extrabold text-white">What Support Can You Expect?</h2>
              </div>
              <div className="space-y-2.5">
                {COLLABORATION_SUPPORT.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-white/95">
                    <CheckCircle2 className="w-4 h-4 text-[#8AD7E0] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Exact Collaboration Enquiry Form */}
          <div id="collab-form" className="lg:col-span-7 card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3566] mb-1">
              Collaboration Enquiry Form
            </h2>
            <p className="text-xs sm:text-sm text-[#60758A] mb-6">
              Share your business details and the support you are looking for. Enquiries are saved directly for our partnership team.
            </p>

            {refId ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#0799A8] mx-auto" />
                <h3 className="text-xl font-extrabold text-[#0B3566]">Collaboration Request Saved</h3>
                <p className="text-sm text-[#173B63]/85">
                  Thank you! Your collaboration enquiry has been saved for our team (Ref: <strong>{refId}</strong>).
                </p>
                <button
                  type="button"
                  onClick={() => setRefId('')}
                  className="px-6 py-2.5 rounded-full bg-mami-gradient text-white font-bold text-xs cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {submitError && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Full Name *</label>
                    <input
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Business / Organization Name *
                    </label>
                    <input
                      type="text"
                      value={form.organizationName}
                      onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.organizationName && <p className="text-xs text-rose-600 mt-1">{errors.organizationName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Contact Number *</label>
                    <input
                      type="tel"
                      value={form.contactNumber}
                      onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.contactNumber && <p className="text-xs text-rose-600 mt-1">{errors.contactNumber}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Email *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Your Business Type *</label>
                    <select
                      value={form.businessType}
                      onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white"
                    >
                      {BUSINESS_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      What Support Are You Looking For? *
                    </label>
                    <select
                      value={form.supportLookingFor}
                      onChange={(e) => setForm({ ...form, supportLookingFor: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white"
                    >
                      {COLLABORATION_SUPPORT.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Additional Message</label>
                  <textarea
                    rows={4}
                    value={form.additionalMessage}
                    onChange={(e) => setForm({ ...form, additionalMessage: e.target.value })}
                    placeholder="Share any details about your healthcare business, goals, or timeline..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Submit Collaboration Enquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
