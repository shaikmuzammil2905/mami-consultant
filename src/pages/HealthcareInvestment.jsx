import { useState, useRef } from 'react';
import { ChartNoAxesCombined, Building2, CheckCircle2, Send, ShieldAlert, ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import { useSiteContent } from '../context/ContentContext';

export default function HealthcareInvestment() {
  const { submitInquiry } = useSiteContent();
  const [activeTab, setActiveTab] = useState('investor'); // 'investor' | 'founder'

  // Option 1: Investor Enquiry State
  const [investorForm, setInvestorForm] = useState({
    name: '',
    organization: '',
    contactNumber: '',
    email: '',
    investmentInterest: 'Invest in Hospitals',
    preferredLocation: '',
    investmentRange: '',
  });
  const [investorErrors, setInvestorErrors] = useState({});
  const [investorSubmitting, setInvestorSubmitting] = useState(false);
  const [investorSubmitted, setInvestorSubmitted] = useState(false);
  const investorRef = useRef(false);

  // Option 2: Funding Requirement Enquiry State
  const [fundingForm, setFundingForm] = useState({
    name: '',
    projectName: '',
    projectLocation: '',
    projectType: 'Multi-Specialty Hospital',
    fundingRequirement: '',
    projectDetails: '',
    contactInfo: '',
  });
  const [fundingErrors, setFundingErrors] = useState({});
  const [fundingSubmitting, setFundingSubmitting] = useState(false);
  const [fundingSubmitted, setFundingSubmitted] = useState(false);
  const fundingRef = useRef(false);

  const [errorMsg, setErrorMsg] = useState('');

  const handleInvestorSubmit = async (e) => {
    e.preventDefault();
    if (investorRef.current) return;
    const next = {};
    if (!investorForm.name.trim()) next.name = 'Name is required.';
    if (investorForm.contactNumber.replace(/\D/g, '').length < 8) next.contactNumber = 'Valid Contact Number is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(investorForm.email.trim())) next.email = 'Valid Email is required.';
    if (!investorForm.preferredLocation.trim()) next.preferredLocation = 'Preferred Location is required.';
    setInvestorErrors(next);
    if (Object.keys(next).length > 0) return;

    investorRef.current = true;
    setInvestorSubmitting(true);
    setErrorMsg('');
    try {
      const res = await submitInquiry({
        name: investorForm.name,
        phone: investorForm.contactNumber,
        email: investorForm.email,
        profession: `Healthcare Investor (${investorForm.organization || 'Individual'})`,
        service: `Investor Enquiry: ${investorForm.investmentInterest}`,
        country: investorForm.preferredLocation,
        message: `Organization: ${investorForm.organization || 'N/A'} | Interest: ${investorForm.investmentInterest} | Range: ${investorForm.investmentRange || 'Optional / Not specified'}`,
        sourcePage: 'Healthcare Investment – Investor Enquiry',
      });
      if (!res?.success) throw new Error(res?.error || 'Unable to submit investor enquiry.');
      setInvestorSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || 'Submission failed.');
    } finally {
      setInvestorSubmitting(false);
      investorRef.current = false;
    }
  };

  const handleFundingSubmit = async (e) => {
    e.preventDefault();
    if (fundingRef.current) return;
    const next = {};
    if (!fundingForm.name.trim()) next.name = 'Name is required.';
    if (!fundingForm.projectName.trim()) next.projectName = 'Project / Hospital Name is required.';
    if (!fundingForm.projectLocation.trim()) next.projectLocation = 'Project Location is required.';
    if (!fundingForm.fundingRequirement.trim()) next.fundingRequirement = 'Estimated Funding Requirement is required.';
    if (!fundingForm.projectDetails.trim()) next.projectDetails = 'Project Details are required.';
    if (!fundingForm.contactInfo.trim()) next.contactInfo = 'Contact Information is required.';
    setFundingErrors(next);
    if (Object.keys(next).length > 0) return;

    fundingRef.current = true;
    setFundingSubmitting(true);
    setErrorMsg('');
    try {
      const res = await submitInquiry({
        name: fundingForm.name,
        phone: fundingForm.contactInfo,
        email: '',
        profession: 'Healthcare Entrepreneur / Founder',
        service: `Funding Requirement: ${fundingForm.projectType}`,
        country: fundingForm.projectLocation,
        message: `Project: ${fundingForm.projectName} | Type: ${fundingForm.projectType} | Funding Needed: ${fundingForm.fundingRequirement} | Contact: ${fundingForm.contactInfo} | Details: ${fundingForm.projectDetails}`,
        sourcePage: 'Healthcare Investment – Funding Requirement',
      });
      if (!res?.success) throw new Error(res?.error || 'Unable to submit funding requirement.');
      setFundingSubmitted(true);
    } catch (err) {
      setErrorMsg(err.message || 'Submission failed.');
    } finally {
      setFundingSubmitting(false);
      fundingRef.current = false;
    }
  };

  const selectFlow = (flow) => {
    setActiveTab(flow);
    document.getElementById('investment-forms')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageSEO
        title="Healthcare Investment Opportunities | Invest or Find Investment Partners | MAMI"
        description="Explore healthcare investment opportunities in hospitals, clinics, and medical infrastructure, or connect with potential investors for your healthcare project."
      />

      <PageHero
        badge="Healthcare Investment Network"
        title="HEALTHCARE INVESTMENT OPPORTUNITIES"
        subtitle="Connecting financially capable healthcare investors with promising medical ventures, and introducing healthcare founders to strategic investment partners."
        breadcrumbs={[{ label: 'Healthcare Investment' }]}
      >
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => selectFlow('investor')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <ChartNoAxesCombined className="w-4 h-4" />
            <span>I Want to Invest</span>
          </button>
          <button
            type="button"
            onClick={() => selectFlow('founder')}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-[#8AD7E0] text-[#0B3566] font-bold text-sm hover:bg-[#EAFBFD] transition-all cursor-pointer"
          >
            <Building2 className="w-4 h-4 text-[#0799A8]" />
            <span>Find Investment Partners</span>
          </button>
        </div>
      </PageHero>

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-10">
          {/* Two Differentiated Opportunity Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div
              onClick={() => selectFlow('investor')}
              className={`rounded-3xl p-6 sm:p-8 border-2 transition-all cursor-pointer space-y-4 ${
                activeTab === 'investor'
                  ? 'bg-[#F0FCFD] border-[#0799A8] shadow-md'
                  : 'bg-white border-[#CFEFF3] hover:border-[#0799A8]/60'
              }`}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#0B3566] text-white text-xs font-bold">
                A. I WANT TO INVEST IN A HEALTHCARE BUSINESS.
              </span>
              <h2 className="text-2xl font-black text-[#0B3566]">
                Invest in Healthcare. Build the Future.
              </h2>
              <p className="text-sm text-[#173B63]/85">
                For financially capable individuals or organizations looking to invest in hospitals, clinics, healthcare infrastructure, or partner with medical professionals.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0799A8]">
                <span>I Want to Invest</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>

            <div
              onClick={() => selectFlow('founder')}
              className={`rounded-3xl p-6 sm:p-8 border-2 transition-all cursor-pointer space-y-4 ${
                activeTab === 'founder'
                  ? 'bg-[#F0FCFD] border-[#0799A8] shadow-md'
                  : 'bg-white border-[#CFEFF3] hover:border-[#0799A8]/60'
              }`}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#0799A8] text-white text-xs font-bold">
                B. I NEED INVESTMENT TO START MY HOSPITAL OR CLINIC.
              </span>
              <h2 className="text-2xl font-black text-[#0B3566]">
                Looking for Investors to Build Your Hospital?
              </h2>
              <p className="text-sm text-[#173B63]/85">
                MAMI helps connect doctors, healthcare entrepreneurs, and medical infrastructure planners with potential investors and strategic business partners.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#0799A8]">
                <span>Find Investment Partners</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs text-amber-950">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Important Notice:</strong> MAMI facilitates business and investment introductions only. We do not guarantee funding, investment commitment, returns, or hospital establishment. All investment introductions are strictly subject to independent due diligence and mutual agreement between parties.
            </p>
          </div>

          {/* Differentiated Enquiry Form Container */}
          <div id="investment-forms" className="max-w-3xl mx-auto card-mami rounded-3xl p-6 sm:p-8 border-2 border-[#CFEFF3]">
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-700">
                {errorMsg}
              </div>
            )}

            {activeTab === 'investor' ? (
              investorSubmitted ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#0799A8] mx-auto" />
                  <h3 className="text-xl font-extrabold text-[#0B3566]">Investor Enquiry Recorded</h3>
                  <p className="text-sm text-[#173B63]/85">
                    Thank you! Your healthcare investment interest has been saved for our advisory team.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInvestorSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-mami-gradient text-white font-bold text-xs cursor-pointer"
                  >
                    Submit Another Investor Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInvestorSubmit} noValidate className="space-y-4">
                  <h3 className="text-xl font-extrabold text-[#0B3566]">
                    Investor Enquiry Form (I Want to Invest)
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B3566] mb-1">Name *</label>
                      <input
                        type="text"
                        value={investorForm.name}
                        onChange={(e) => setInvestorForm({ ...investorForm, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                      />
                      {investorErrors.name && <p className="text-xs text-rose-600 mt-1">{investorErrors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B3566] mb-1">Organization</label>
                      <input
                        type="text"
                        value={investorForm.organization}
                        onChange={(e) => setInvestorForm({ ...investorForm, organization: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B3566] mb-1">Contact Number *</label>
                      <input
                        type="tel"
                        value={investorForm.contactNumber}
                        onChange={(e) => setInvestorForm({ ...investorForm, contactNumber: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                      />
                      {investorErrors.contactNumber && <p className="text-xs text-rose-600 mt-1">{investorErrors.contactNumber}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B3566] mb-1">Email *</label>
                      <input
                        type="email"
                        value={investorForm.email}
                        onChange={(e) => setInvestorForm({ ...investorForm, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                      />
                      {investorErrors.email && <p className="text-xs text-rose-600 mt-1">{investorErrors.email}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#0B3566] mb-1">Investment Interest *</label>
                      <select
                        value={investorForm.investmentInterest}
                        onChange={(e) => setInvestorForm({ ...investorForm, investmentInterest: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white"
                      >
                        <option>Invest in Hospitals</option>
                        <option>Invest in Clinics</option>
                        <option>Healthcare Infrastructure</option>
                        <option>Partner with Medical Professionals</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B3566] mb-1">Preferred Location *</label>
                      <input
                        type="text"
                        value={investorForm.preferredLocation}
                        onChange={(e) => setInvestorForm({ ...investorForm, preferredLocation: e.target.value })}
                        placeholder="e.g. India / Dubai UAE"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                      />
                      {investorErrors.preferredLocation && <p className="text-xs text-rose-600 mt-1">{investorErrors.preferredLocation}</p>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#0B3566] mb-1">Investment Range (Optional)</label>
                      <input
                        type="text"
                        value={investorForm.investmentRange}
                        onChange={(e) => setInvestorForm({ ...investorForm, investmentRange: e.target.value })}
                        placeholder="Optional"
                        className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={investorSubmitting}
                    className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md cursor-pointer disabled:opacity-60"
                  >
                    <Send className="w-4 h-4" />
                    <span>{investorSubmitting ? 'Submitting...' : 'I Want to Invest'}</span>
                  </button>
                </form>
              )
            ) : fundingSubmitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#0799A8] mx-auto" />
                <h3 className="text-xl font-extrabold text-[#0B3566]">Funding Requirement Submitted</h3>
                <p className="text-sm text-[#173B63]/85">
                  Thank you! Your healthcare project &amp; partner enquiry has been saved for our team.
                </p>
                <button
                  type="button"
                  onClick={() => setFundingSubmitted(false)}
                  className="px-6 py-2.5 rounded-full bg-mami-gradient text-white font-bold text-xs cursor-pointer"
                >
                  Submit Another Project
                </button>
              </div>
            ) : (
              <form onSubmit={handleFundingSubmit} noValidate className="space-y-4">
                <h3 className="text-xl font-extrabold text-[#0B3566]">
                  Funding Requirement Form (Find Investment Partners)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Name *</label>
                    <input
                      type="text"
                      value={fundingForm.name}
                      onChange={(e) => setFundingForm({ ...fundingForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {fundingErrors.name && <p className="text-xs text-rose-600 mt-1">{fundingErrors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Project / Hospital Name *</label>
                    <input
                      type="text"
                      value={fundingForm.projectName}
                      onChange={(e) => setFundingForm({ ...fundingForm, projectName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {fundingErrors.projectName && <p className="text-xs text-rose-600 mt-1">{fundingErrors.projectName}</p>}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Project Location *</label>
                    <input
                      type="text"
                      value={fundingForm.projectLocation}
                      onChange={(e) => setFundingForm({ ...fundingForm, projectLocation: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {fundingErrors.projectLocation && <p className="text-xs text-rose-600 mt-1">{fundingErrors.projectLocation}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Project Type *</label>
                    <select
                      value={fundingForm.projectType}
                      onChange={(e) => setFundingForm({ ...fundingForm, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#CFEFF3] text-sm bg-white"
                    >
                      <option>Multi-Specialty Hospital</option>
                      <option>Specialty Clinic</option>
                      <option>Diagnostic Centre</option>
                      <option>Medical Infrastructure Expansion</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B3566] mb-1">Estimated Funding *</label>
                    <input
                      type="text"
                      value={fundingForm.fundingRequirement}
                      onChange={(e) => setFundingForm({ ...fundingForm, fundingRequirement: e.target.value })}
                      placeholder="e.g. INR / AED"
                      className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                    />
                    {fundingErrors.fundingRequirement && <p className="text-xs text-rose-600 mt-1">{fundingErrors.fundingRequirement}</p>}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Contact Information (Phone / Email) *</label>
                  <input
                    type="text"
                    value={fundingForm.contactInfo}
                    onChange={(e) => setFundingForm({ ...fundingForm, contactInfo: e.target.value })}
                    placeholder="Phone Number & Email Address"
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                  />
                  {fundingErrors.contactInfo && <p className="text-xs text-rose-600 mt-1">{fundingErrors.contactInfo}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B3566] mb-1">Project Details *</label>
                  <textarea
                    rows={3}
                    value={fundingForm.projectDetails}
                    onChange={(e) => setFundingForm({ ...fundingForm, projectDetails: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#CFEFF3] text-sm"
                  />
                  {fundingErrors.projectDetails && <p className="text-xs text-rose-600 mt-1">{fundingErrors.projectDetails}</p>}
                </div>
                <button
                  type="submit"
                  disabled={fundingSubmitting}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-mami-gradient text-white font-bold text-sm shadow-md cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-4 h-4" />
                  <span>{fundingSubmitting ? 'Submitting...' : 'Find Investment Partners'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
