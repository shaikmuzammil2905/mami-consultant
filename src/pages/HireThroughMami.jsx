import { useState, useRef } from 'react';
import { BriefcaseMedical, Building2, CheckCircle2, Send, ArrowRight, Users } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { submitCollaborationRequirement } from '../services/submissionService';

const TARGET_EMPLOYERS = [
  'Hospitals looking to hire healthcare staff',
  'Clinics looking for qualified employees',
  'Healthcare organizations needing recruitment support',
  'Medical institutions looking for suitable candidates',
  'Employers seeking bulk recruitment',
];

export default function HireThroughMami() {
  const [form, setForm] = useState({
    organizationName: '',
    contactPerson: '',
    designation: '',
    email: '',
    mobile: '',
    requiredPosition: '',
    candidatesCount: '1',
    location: '',
    additionalRequirements: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);

  const validate = () => {
    const next = {};
    if (!form.organizationName.trim()) next.organizationName = 'Hospital / Organization Name is required.';
    if (!form.contactPerson.trim()) next.contactPerson = 'Contact Person is required.';
    if (!form.designation.trim()) next.designation = 'Designation is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid Email is required.';
    if (form.mobile.replace(/\D/g, '').length < 8) next.mobile = 'Valid Mobile Number is required.';
    if (!form.requiredPosition.trim()) next.requiredPosition = 'Required Position is required.';
    if (!form.candidatesCount || Number(form.candidatesCount) < 1) {
      next.candidatesCount = 'Please enter number of candidates required.';
    }
    if (!form.location.trim()) next.location = 'Location is required.';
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
        contactPerson: form.contactPerson,
        designation: form.designation,
        email: form.email,
        mobile: form.mobile,
        location: form.location,
        organizationType: 'Hospital / Healthcare Employer',
        peopleRequired: Number(form.candidatesCount),
        employeeTypes: form.requiredPosition,
        jobPosition: form.requiredPosition,
        qualification: 'Employer Recruitment Request',
        experience: 'As per employer criteria',
        preferredLocation: form.location,
        joiningTimeline: 'Immediate / Planned',
        additionalRequirements: form.additionalRequirements,
      });
      setRefId(res.requirementId || 'MAMI-REQ');
      setForm({
        organizationName: '',
        contactPerson: '',
        designation: '',
        email: '',
        mobile: '',
        requiredPosition: '',
        candidatesCount: '1',
        location: '',
        additionalRequirements: '',
      });
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit recruitment request.');
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  const scrollToForm = () => {
    document.getElementById('employer-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageSEO
        title="Hire Through MAMI | Employer & Hospital Recruitment Support"
        description="Looking for qualified healthcare professionals? MAMI helps hospitals, clinics, and healthcare organizations connect with suitable candidates."
      />

      <PageHero
        badge="For Hospitals, Clinics & Healthcare Employers"
        title="HIRE THROUGH MAMI"
        subtitle="Looking for qualified healthcare professionals? MAMI helps hospitals and healthcare organizations connect with suitable candidates."
        breadcrumbs={[{ label: 'Hire Through MAMI' }]}
      >
        <button
          type="button"
          onClick={scrollToForm}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <BriefcaseMedical className="w-4 h-4" />
          <span>Request Healthcare Candidates</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </PageHero>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Employer Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-mami-soft-cyan border border-[#CFEFF3] p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#CFEFF3] text-[#0799A8] flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B3566]">
                Dedicated Recruitment Support for Employers
              </h2>
              <p className="text-sm text-[#173B63]/90 leading-relaxed">
                This portal is built specifically for hospitals, clinics, diagnostic centres, and medical institutions hiring qualified clinicians and staff.
              </p>
              <div className="space-y-2.5 pt-2">
                {TARGET_EMPLOYERS.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B3566]">
                    <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#0B3566] text-white p-6 space-y-2">
              <Building2 className="w-6 h-6 text-[#8AD7E0]" />
              <h3 className="text-base font-extrabold">Single &amp; Bulk Hiring Mandates</h3>
              <p className="text-xs text-white/85 leading-relaxed">
                From specialist doctors and ICU nurses to physiotherapists and allied health teams across India, Dubai, UAE, and GCC.
              </p>
            </div>
          </div>

          {/* Right: Request Healthcare Candidates Form */}
          <div id="employer-form" className="lg:col-span-7 card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3566] mb-1">
              Request Healthcare Candidates
            </h2>
            <p className="text-xs sm:text-sm text-[#60758A] mb-6">
              Submit your staffing requirement below. Our recruitment team will coordinate shortlisted profiles with you.
            </p>

            {refId ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-xl font-extrabold text-[#0B3566]">Candidate Request Recorded</h3>
                <p className="text-sm text-[#173B63]/85 max-w-md mx-auto">
                  Your recruitment request has been saved for our admin and employer recruitment team (Reference: <strong>{refId}</strong>).
                </p>
                <button
                  type="button"
                  onClick={() => setRefId('')}
                  className="px-6 py-2.5 rounded-full bg-mami-gradient text-white font-bold text-xs cursor-pointer"
                >
                  Submit Another Requirement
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
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Hospital / Organization Name *
                    </label>
                    <input
                      type="text"
                      value={form.organizationName}
                      onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                      placeholder="e.g. Al Noor Medical Centre"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.organizationName && <p className="text-xs text-rose-600 mt-1">{errors.organizationName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      value={form.contactPerson}
                      onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                      placeholder="Full Name"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.contactPerson && <p className="text-xs text-rose-600 mt-1">{errors.contactPerson}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Designation *
                    </label>
                    <input
                      type="text"
                      value={form.designation}
                      onChange={(e) => setForm({ ...form, designation: e.target.value })}
                      placeholder="e.g. HR Manager / MD"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.designation && <p className="text-xs text-rose-600 mt-1">{errors.designation}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="hr@hospital.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+971 / +91"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Required Position *
                    </label>
                    <input
                      type="text"
                      value={form.requiredPosition}
                      onChange={(e) => setForm({ ...form, requiredPosition: e.target.value })}
                      placeholder="e.g. DHA Nurses / Doctors"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.requiredPosition && <p className="text-xs text-rose-600 mt-1">{errors.requiredPosition}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Candidates Required *
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={form.candidatesCount}
                      onChange={(e) => setForm({ ...form, candidatesCount: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.candidatesCount && <p className="text-xs text-rose-600 mt-1">{errors.candidatesCount}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Location *
                    </label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Dubai, UAE"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.location && <p className="text-xs text-rose-600 mt-1">{errors.location}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                    Additional Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={form.additionalRequirements}
                    onChange={(e) => setForm({ ...form, additionalRequirements: e.target.value })}
                    placeholder="License requirements, shift details, experience level, or joining timeline..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Request Healthcare Candidates'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
