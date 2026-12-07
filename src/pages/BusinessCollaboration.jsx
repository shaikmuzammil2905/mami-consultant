import { useState, useRef } from 'react';
import { Handshake, CheckCircle2, Send, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { submitCollaborationRequirement } from '../services/submissionService';

const PARTNERSHIP_TYPES = [
  'Hospital Partnerships',
  'Clinic Partnerships',
  'Healthcare Recruitment Partnerships',
  'Medical Institution Partnerships',
  'Corporate Sponsorships',
  'Strategic Investments',
  'Healthcare Business Collaborations',
];

const ORGANIZATION_TYPES = [
  'Hospital',
  'Clinic',
  'Medical College',
  'Healthcare Group',
  'Medical Equipment Company',
  'Healthcare Service Provider',
  'Corporate Sponsor / Investor',
  'New Healthcare Business',
];

export default function BusinessCollaboration() {
  const [form, setForm] = useState({
    organizationName: '',
    contactPerson: '',
    designation: '',
    email: '',
    mobile: '',
    organizationType: ORGANIZATION_TYPES[0],
    collaborationInterest: PARTNERSHIP_TYPES[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [refId, setRefId] = useState('');
  const [submitError, setSubmitError] = useState('');
  const submittingRef = useRef(false);

  const validate = () => {
    const next = {};
    if (!form.organizationName.trim()) next.organizationName = 'Organization / Company Name is required.';
    if (!form.contactPerson.trim()) next.contactPerson = 'Contact Person is required.';
    if (!form.designation.trim()) next.designation = 'Designation is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Valid Email Address is required.';
    if (form.mobile.replace(/\D/g, '').length < 8) next.mobile = 'Valid Mobile Number is required.';
    if (!form.message.trim()) next.message = 'Message is required.';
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
        location: 'Global / India / UAE',
        organizationType: form.organizationType,
        peopleRequired: 1,
        employeeTypes: form.collaborationInterest,
        jobPosition: form.collaborationInterest,
        qualification: 'Partnership',
        experience: 'N/A',
        preferredLocation: 'India / UAE / Global',
        joiningTimeline: 'Partnership Discussion',
        additionalRequirements: form.message,
      });
      setRefId(res.requirementId || 'MAMI-REQ');
      setForm({
        organizationName: '',
        contactPerson: '',
        designation: '',
        email: '',
        mobile: '',
        organizationType: ORGANIZATION_TYPES[0],
        collaborationInterest: PARTNERSHIP_TYPES[0],
        message: '',
      });
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit partnership request.');
    } finally {
      setSubmitting(false);
      submittingRef.current = false;
    }
  };

  return (
    <>
      <PageSEO
        title="Business Collaboration | Partner With MAMI Consultancy"
        description="We welcome hospitals, clinics, healthcare organizations, medical professionals, investors, sponsors, and new businesses interested in building meaningful healthcare partnerships."
      />

      <PageHero
        badge="Partnerships • Sponsorships • Institutional Tie-Ups"
        title="LET'S COLLABORATE WITH MAMI"
        subtitle="We welcome hospitals, clinics, healthcare organizations, medical professionals, investors, sponsors, and new businesses interested in building meaningful healthcare partnerships."
        breadcrumbs={[{ label: 'Business Collaboration' }]}
      >
        <button
          type="button"
          onClick={() => document.getElementById('partner-form')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Handshake className="w-4 h-4" />
          <span>Become a MAMI Partner</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </PageHero>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-mami-soft-cyan border border-[#CFEFF3] p-6 sm:p-8 space-y-4">
              <Handshake className="w-8 h-8 text-[#0799A8]" />
              <h2 className="text-2xl font-extrabold text-[#0B3566]">
                MAMI is Open to Strategic Partnerships
              </h2>
              <div className="space-y-2.5">
                {PARTNERSHIP_TYPES.map((p) => (
                  <div key={p} className="flex items-start gap-2.5 text-sm font-semibold text-[#0B3566]">
                    <CheckCircle2 className="w-4 h-4 text-[#0799A8] shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div id="partner-form" className="lg:col-span-7 card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B3566] mb-1">
              Become a MAMI Partner
            </h2>
            <p className="text-xs sm:text-sm text-[#60758A] mb-6">
              Submit your organization details below. All collaboration enquiries are saved for our admin partnership team.
            </p>

            {refId ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#0799A8] mx-auto" />
                <h3 className="text-xl font-extrabold text-[#0B3566]">Partnership Request Recorded</h3>
                <p className="text-sm text-[#173B63]/85">
                  Thank you! Your collaboration request has been saved (Ref: <strong>{refId}</strong>).
                </p>
                <button
                  type="button"
                  onClick={() => setRefId('')}
                  className="px-6 py-2.5 rounded-full bg-mami-gradient text-white font-bold text-xs cursor-pointer"
                >
                  Submit Another Request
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
                      Organization / Company Name *
                    </label>
                    <input
                      type="text"
                      value={form.organizationName}
                      onChange={(e) => setForm({ ...form, organizationName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.organizationName && <p className="text-xs text-rose-600 mt-1">{errors.organizationName}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Contact Person *</label>
                    <input
                      type="text"
                      value={form.contactPerson}
                      onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.contactPerson && <p className="text-xs text-rose-600 mt-1">{errors.contactPerson}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Designation *</label>
                    <input
                      type="text"
                      value={form.designation}
                      onChange={(e) => setForm({ ...form, designation: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {errors.designation && <p className="text-xs text-rose-600 mt-1">{errors.designation}</p>}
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Organization Type *</label>
                    <select
                      value={form.organizationType}
                      onChange={(e) => setForm({ ...form, organizationType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white"
                    >
                      {ORGANIZATION_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Collaboration Interest *</label>
                    <select
                      value={form.collaborationInterest}
                      onChange={(e) => setForm({ ...form, collaborationInterest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white"
                    >
                      {PARTNERSHIP_TYPES.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Message *</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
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
                  <span>{submitting ? 'Submitting...' : 'Become a MAMI Partner'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
