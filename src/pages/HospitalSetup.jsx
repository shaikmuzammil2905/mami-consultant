import { useState, useRef } from 'react';
import { Hospital, CheckCircle2, Send, ArrowRight, ShieldAlert } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { useSiteContent } from '../context/ContentContext';

const HOSPITAL_SETUP_SUPPORT = [
  'Healthcare Business Planning',
  'Setup Guidance',
  'Medical Professional Connections',
  'Potential Investor Introductions',
  'Strategic Planning',
  'Business Development Support',
];

const HOSPITAL_TYPES = [
  'Multi-Specialty Hospital',
  'Specialty Hospital',
  'Surgical / Day-Care Hospital',
  'Rehabilitation & Long-Term Care Hospital',
  'Diagnostic & Medical Hub',
];

export default function HospitalSetup() {
  const { submitInquiry } = useSiteContent();
  const [form, setForm] = useState({
    fullName: '',
    organizationName: '',
    mobile: '',
    email: '',
    proposedLocation: 'Dubai, UAE',
    hospitalType: HOSPITAL_TYPES[0],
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
        profession: 'Hospital Founder / Entrepreneur',
        service: `Hospital Setup in UAE: ${form.hospitalType}`,
        country: form.proposedLocation,
        message: `Organization: ${form.organizationName || 'N/A'} | Hospital Type: ${form.hospitalType} | Budget: ${form.estimatedBudget || 'Optional'} | Plan: ${form.projectDescription}`,
        sourcePage: 'Hospital Setup Page',
      });
      if (!res?.success) throw new Error(res?.error || 'Unable to save enquiry.');
      setSubmitted(true);
      setForm({
        fullName: '',
        organizationName: '',
        mobile: '',
        email: '',
        proposedLocation: 'Dubai, UAE',
        hospitalType: HOSPITAL_TYPES[0],
        projectDescription: '',
        estimatedBudget: '',
      });
    } catch (err) {
      setSubmitError(err.message || 'Submission failed.');
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  return (
    <>
      <PageSEO
        title="Start Your Hospital in UAE | Hospital Setup Consultancy | MAMI"
        description="Planning to establish your own hospital in Dubai or elsewhere in the UAE? MAMI supports you with healthcare business guidance, professional connections, and setup planning."
      />

      <PageHero
        badge="UAE Healthcare Establishment • Dubai & Emirates"
        title="Start Your Hospital in UAE"
        subtitle="Planning to establish your own hospital in Dubai or elsewhere in the UAE? MAMI can support you with healthcare business guidance, relevant professional connections, and setup planning."
        breadcrumbs={[{ label: 'Hospital Setup' }]}
      >
        <button
          type="button"
          onClick={() => document.getElementById('hospital-setup-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Hospital className="w-4 h-4" />
          <span>Discuss Your Hospital / Clinic Setup Plans</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </PageHero>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-mami-soft-cyan border border-[#CFEFF3] p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#CFEFF3] text-[#0799A8] flex items-center justify-center">
                <Hospital className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B3566]">
                How MAMI Supports Your Hospital Setup
              </h2>
              <p className="text-sm text-[#173B63]/85 leading-relaxed">
                Designed for doctors, healthcare entrepreneurs, and founders planning to launch a hospital in Dubai or across the UAE.
              </p>
              <div className="space-y-2.5 pt-1">
                {HOSPITAL_SETUP_SUPPORT.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B3566]">
                    <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-start gap-3 text-xs text-amber-950">
              <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>Consultancy Disclaimer:</strong> MAMI provides business planning, setup guidance, and professional/investor introductions. MAMI does not promise guaranteed regulatory approvals, licensing, funding, or hospital establishment.
              </p>
            </div>
          </div>

          <div id="hospital-setup-form" className="lg:col-span-7 card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3566] mb-1">
              Discuss Your Hospital Setup Plans
            </h2>
            <p className="text-xs sm:text-sm text-[#60758A] mb-6">
              Share your proposed UAE hospital vision below. Our consultancy team will connect with you to discuss next steps.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#0799A8] mx-auto" />
                <h3 className="text-xl font-extrabold text-[#0B3566]">Hospital Setup Enquiry Recorded</h3>
                <p className="text-sm text-[#173B63]/85 max-w-md mx-auto">
                  Thank you! Our consultancy team has received your hospital setup enquiry and will reach out shortly.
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
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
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
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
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
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Email Address *</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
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
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.proposedLocation && <p className="text-xs text-rose-600 mt-1">{errors.proposedLocation}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Hospital Type *</label>
                    <select
                      value={form.hospitalType}
                      onChange={(e) => setForm({ ...form, hospitalType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white"
                    >
                      {HOSPITAL_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Estimated Budget (Optional)</label>
                    <input
                      type="text"
                      value={form.estimatedBudget}
                      onChange={(e) => setForm({ ...form, estimatedBudget: e.target.value })}
                      placeholder="AED / USD"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Project Description *</label>
                  <textarea
                    rows={4}
                    value={form.projectDescription}
                    onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
                    placeholder="Share your hospital project vision, specialties, and support required..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                  />
                  {errors.projectDescription && <p className="text-xs text-rose-600 mt-1">{errors.projectDescription}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Discuss Your Hospital / Clinic Setup Plans'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
