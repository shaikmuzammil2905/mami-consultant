import { useState, useRef } from 'react';
import { Hospital, CheckCircle2, Send, ArrowRight, ShieldAlert } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { useSiteContent } from '../context/ContentContext';

const SETUP_SERVICES = [
  'Hospital Establishment Guidance',
  'Clinic Setup Assistance',
  'Healthcare Business Planning',
  'Infrastructure and Operational Guidance',
  'Medical Professional Connections',
  'Strategic Business Support',
];

const FACILITY_TYPES = [
  'Multi-Specialty Hospital',
  'Specialty Hospital',
  'Outpatient Medical Clinic',
  'Diagnostic & Imaging Centre',
  'Physiotherapy & Rehab Centre',
  'Home Care / Healthcare Facility',
];

export default function HospitalClinicSetup() {
  const { submitInquiry } = useSiteContent();
  const [form, setForm] = useState({
    fullName: '',
    organizationName: '',
    mobile: '',
    email: '',
    proposedLocation: '',
    facilityType: FACILITY_TYPES[0],
    projectDescription: '',
    estimatedBudget: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full Name is required.';
    if (form.mobile.replace(/\D/g, '').length < 8) next.mobile = 'Valid Mobile Number is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid Email Address is required.';
    if (!form.proposedLocation.trim()) next.proposedLocation = 'Proposed Location is required.';
    if (!form.projectDescription.trim()) next.projectDescription = 'Project Description is required.';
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
      const res = await submitInquiry({
        name: form.fullName,
        phone: form.mobile,
        email: form.email,
        profession: 'Hospital / Clinic Founder',
        service: `Hospital & Clinic Setup: ${form.facilityType}`,
        country: form.proposedLocation,
        message: `Organization: ${form.organizationName || 'N/A'} | Facility Type: ${form.facilityType} | Budget: ${form.estimatedBudget || 'Not specified'} | Project: ${form.projectDescription}`,
        sourcePage: 'Hospital & Clinic Setup',
      });
      if (!res?.success) throw new Error(res?.error || 'Failed to save enquiry.');
      setSubmitted(true);
      setForm({
        fullName: '',
        organizationName: '',
        mobile: '',
        email: '',
        proposedLocation: '',
        facilityType: FACILITY_TYPES[0],
        projectDescription: '',
        estimatedBudget: '',
      });
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit setup enquiry.');
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  return (
    <>
      <PageSEO
        title="Hospital & Clinic Setup Consultancy | MAMI Consultancy"
        description="Planning to open a hospital, clinic, or healthcare facility? MAMI provides consultancy and connects you with relevant professionals, resources, and business opportunities."
      />

      <PageHero
        badge="Medical Business Consultancy"
        title="HOSPITAL & CLINIC SETUP CONSULTANCY"
        subtitle="Planning to open a hospital, clinic, or healthcare facility? MAMI provides consultancy and connects you with relevant professionals, resources, and business opportunities."
        breadcrumbs={[{ label: 'Hospital & Clinic Setup' }]}
      >
        <button
          type="button"
          onClick={() => document.getElementById('setup-enquiry-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Hospital className="w-4 h-4" />
          <span>Start Your Hospital Setup Enquiry</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </PageHero>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Consultancy Scope */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-mami-soft-cyan border border-[#CFEFF3] p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#CFEFF3] text-[#0799A8] flex items-center justify-center">
                <Hospital className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B3566]">
                Consultancy &amp; Setup Coordination
              </h2>
              <div className="space-y-2.5">
                {SETUP_SERVICES.map((srv) => (
                  <div key={srv} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B3566]">
                    <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0 mt-0.5" />
                    <span>{srv}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3 text-xs text-amber-950">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Consultancy Scope:</strong> MAMI provides business planning, operational guidance, and professional/resource connections. MAMI does not directly issue regulated government approvals or guarantee facility licensing.
              </p>
            </div>
          </div>

          {/* Right: Dedicated Hospital Setup Enquiry Form */}
          <div id="setup-enquiry-form" className="lg:col-span-7 card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3566] mb-1">
              Start Your Hospital Setup Enquiry
            </h2>
            <p className="text-xs sm:text-sm text-[#60758A] mb-6">
              Share your proposed clinic or hospital project details below for our consultancy team.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EAFBFD] text-[#0799A8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-xl font-extrabold text-[#0B3566]">Setup Enquiry Submitted</h3>
                <p className="text-sm text-[#173B63]/85 max-w-md mx-auto">
                  Thank you! Your hospital / clinic setup enquiry has been saved for our consultancy team to review and contact you.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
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
                      placeholder="Your Full Name"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Organization Name (Optional)
                    </label>
                    <input
                      type="text"
                      value={form.organizationName}
                      onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                      placeholder="e.g. MedCare Group"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Mobile Number *</label>
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      placeholder="+91 / +971"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Proposed Location *</label>
                    <input
                      type="text"
                      value={form.proposedLocation}
                      onChange={(e) => setForm({ ...form, proposedLocation: e.target.value })}
                      placeholder="City / Country"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                    {errors.proposedLocation && <p className="text-xs text-rose-600 mt-1">{errors.proposedLocation}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Hospital / Clinic Type *</label>
                    <select
                      value={form.facilityType}
                      onChange={(e) => setForm({ ...form, facilityType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white focus:outline-none focus:border-[#0799A8]"
                    >
                      {FACILITY_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                      Estimated Budget (Optional)
                    </label>
                    <input
                      type="text"
                      value={form.estimatedBudget}
                      onChange={(e) => setForm({ ...form, estimatedBudget: e.target.value })}
                      placeholder="e.g. INR / AED"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Project Description *</label>
                  <textarea
                    rows={4}
                    value={form.projectDescription}
                    onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                    placeholder="Describe your proposed clinic or hospital setup goals, specialty focus, and timeline..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm focus:outline-none focus:border-[#0799A8]"
                  />
                  {errors.projectDescription && <p className="text-xs text-rose-600 mt-1">{errors.projectDescription}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Start Your Hospital Setup Enquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
