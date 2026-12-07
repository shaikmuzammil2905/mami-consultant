import { useState, useRef } from 'react';
import { TrendingUp, CheckCircle2, Send, ArrowRight, Megaphone } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { useSiteContent } from '../context/ContentContext';

const GROWTH_PILLARS = [
  'Strategic Business Planning',
  'Business Growth Guidance',
  'Social Media Support',
  'Digital Visibility',
  'Healthcare Business Networking',
  'Business Development Support',
];

export default function BusinessGrowth() {
  const { submitInquiry } = useSiteContent();
  const [form, setForm] = useState({
    fullName: '',
    businessName: '',
    mobile: '',
    email: '',
    location: '',
    supportArea: GROWTH_PILLARS[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);

  const validate = () => {
    const next = {};
    if (!form.fullName.trim()) next.fullName = 'Full Name is required.';
    if (!form.businessName.trim()) next.businessName = 'Hospital / Clinic / Business Name is required.';
    if (form.mobile.replace(/\D/g, '').length < 8) next.mobile = 'Valid Contact Number is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid Email is required.';
    if (!form.message.trim()) next.message = 'Please describe your business growth goals.';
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
        profession: `Healthcare Business (${form.businessName})`,
        service: `Business Growth: ${form.supportArea}`,
        country: form.location || 'UAE / India',
        message: `Business: ${form.businessName} | Support Focus: ${form.supportArea} | Goals: ${form.message}`,
        sourcePage: 'Business Growth Page',
      });
      if (!res?.success) throw new Error(res?.error || 'Unable to save enquiry.');
      setSubmitted(true);
      setForm({
        fullName: '',
        businessName: '',
        mobile: '',
        email: '',
        location: '',
        supportArea: GROWTH_PILLARS[0],
        message: '',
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
        title="Grow Your Healthcare Business | Strategic Planning & Social Media Support | MAMI"
        description="Already running a hospital, clinic, or healthcare business? MAMI supports your business growth through strategic planning, business development guidance, networking, and social media support."
      />

      <PageHero
        badge="For Existing Hospitals, Clinics & Healthcare Brands"
        title="Grow Your Healthcare Business"
        subtitle="Already running a hospital, clinic, or healthcare business? MAMI can support your business growth through strategic planning, business development guidance, networking, and social media support."
        breadcrumbs={[{ label: 'Business Growth' }]}
      >
        <button
          type="button"
          onClick={() => document.getElementById('growth-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <TrendingUp className="w-4 h-4" />
          <span>Discuss Business Growth Support</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </PageHero>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-mami-soft-cyan border border-[#CFEFF3] p-6 sm:p-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-white border border-[#CFEFF3] text-[#0799A8] flex items-center justify-center">
                <Megaphone className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#0B3566]">
                Growth &amp; Strategic Support Pillars
              </h2>
              <div className="space-y-2.5 pt-1">
                {GROWTH_PILLARS.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B3566]">
                    <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div id="growth-form" className="lg:col-span-7 card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3566] mb-1">
              Request Business Growth &amp; Social Media Support
            </h2>
            <p className="text-xs sm:text-sm text-[#60758A] mb-6">
              Tell us about your existing clinic, hospital, or healthcare organization and the growth areas you want to focus on.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#0799A8] mx-auto" />
                <h3 className="text-xl font-extrabold text-[#0B3566]">Business Growth Enquiry Recorded</h3>
                <p className="text-sm text-[#173B63]/85 max-w-md mx-auto">
                  Thank you! Our business growth team will review your requirements and reach out shortly.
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
                      Hospital / Clinic / Business Name *
                    </label>
                    <input
                      type="text"
                      value={form.businessName}
                      onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.businessName && <p className="text-xs text-rose-600 mt-1">{errors.businessName}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Contact Number *</label>
                    <input
                      type="tel"
                      value={form.mobile}
                      onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.mobile && <p className="text-xs text-rose-600 mt-1">{errors.mobile}</p>}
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
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">City / Country</label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="Dubai / India"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">
                    Primary Growth Support Needed *
                  </label>
                  <select
                    value={form.supportArea}
                    onChange={(e) => setForm({ ...form, supportArea: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white"
                  >
                    {GROWTH_PILLARS.map((p) => (
                      <option key={p}>{p}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Your Growth Goals *</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your clinic/hospital growth goals, social media support needs, or networking objectives..."
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                  />
                  {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Submitting...' : 'Explore Business Growth'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
