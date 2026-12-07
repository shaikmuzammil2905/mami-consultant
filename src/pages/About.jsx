import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Award, Calendar, MessageCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import PageSEO from '../components/PageSEO';
import SectionHeading from '../components/SectionHeading';
import FounderSection from '../components/FounderSection';
import MedicalLeadershipSection from '../components/MedicalLeadershipSection';
import CertificationsSection from '../components/CertificationsSection';
import FounderGallerySection from '../components/FounderGallerySection';
import aboutImg from '../assets/about-doctor-skyline.jpg';
import { siteConfig, getWhatsAppIndiaUrl, getWhatsAppUAEUrl } from '../data/siteConfig';
import { useModal } from '../context/ModalContext';

export default function About() {
  const { openModal } = useModal();

  return (
    <>
      <PageSEO
        title="About Us | MAMI Career Consultant"
        description="Learn about MAMI Career Consultant, Founder Dr. Ramyakrishna Mamidala, our achievements, official certifications, and company contact details."
      />

      <PageHero
        badge="About MAMI Career Consultant"
        title="About the Consultancy"
        subtitle="Empowering doctors, nurses, physiotherapists, and allied healthcare professionals with transparent international licensing, training, career support, and business consultancy."
        breadcrumbs={[{ label: 'About Us' }]}
      />

      {/* A. Company Information Only (Who We Are, Background, Mission, Vision, What We Do) */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <div className="rounded-3xl overflow-hidden border-2 border-[#CFEFF3] shadow-lg">
                <img
                  src={aboutImg}
                  alt="MAMI Career Consultant international healthcare vision"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 space-y-4"
            >
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B3566]">
                Who We <span className="text-[#0799A8]">Are</span> &amp; Company Background
              </h2>
              <p className="text-sm sm:text-base text-[#173B63]/90 leading-relaxed">
                <strong>MAMI Career Consultant</strong> (MAMI Group) is an international healthcare career, licensing, and medical business consultancy connecting healthcare professionals, hospitals, medical entrepreneurs, and investors across India, Dubai, UAE, and global markets.
              </p>
              <p className="text-sm sm:text-base text-[#173B63]/90 leading-relaxed">
                <strong>What We Do:</strong> We provide structured guidance for medical jobs, healthcare licensing (DHA, DOH, MOH, Prometric), exam training, job assistance, hospital and clinic setup consultancy in the UAE, potential investor introductions, and strategic healthcare business growth.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => openModal('counselling', { source: 'About Us Page' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-mami-gradient text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>BOOK CONSULTATION</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-mami rounded-3xl p-6 sm:p-8 space-y-2.5 bg-[#F8FCFD]">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAFBFD] text-[#007C91] text-xs font-extrabold">
                OUR MISSION
              </span>
              <p className="text-sm sm:text-base text-[#173B63] leading-relaxed font-medium">
                To empower healthcare professionals, entrepreneurs, and organizations with genuine career guidance, transparent licensing support, and strategic healthcare business connections.
              </p>
            </div>
            <div className="card-mami rounded-3xl p-6 sm:p-8 space-y-2.5 bg-[#F8FCFD]">
              <span className="inline-block px-3 py-1 rounded-full bg-[#EAFBFD] text-[#007C91] text-xs font-extrabold">
                OUR VISION
              </span>
              <p className="text-sm sm:text-base text-[#173B63] leading-relaxed font-medium">
                To be a trusted international healthcare consultancy recognized for ethical guidance, medical career support, and meaningful hospital &amp; clinic growth across the UAE and global markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B. MEET OUR FOUNDER & DIRECTOR (Separate Section) */}
      <div className="bg-mami-soft-cyan pt-12 text-center px-4">
        <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#CFEFF3] text-[#007C91] text-xs font-extrabold uppercase tracking-wider mb-2">
          Leadership
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-[#0B3566]">
          MEET OUR FOUNDER &amp; DIRECTOR
        </h2>
      </div>
      <FounderSection />
      <MedicalLeadershipSection />

      {/* C. OUR ACHIEVEMENTS */}
      <section id="achievements" className="py-12 sm:py-16 bg-mami-soft-cyan">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading
            badge="Milestones & Recognition"
            title="OUR ACHIEVEMENTS"
            subtitle="International recognition, healthcare leadership awards, and verified global credentials."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl border border-[#CFEFF3] p-6 shadow-xs space-y-2">
              <Award className="w-7 h-7 text-[#0799A8]" />
              <h3 className="text-lg font-extrabold text-[#0B3566]">International Healthcare &amp; Business Leadership Award</h3>
              <p className="text-xs sm:text-sm text-[#60758A]">
                Honored at the International Eminence Excellence Awards (IEEA) in Dubai, UAE on 23rd October 2026.
              </p>
            </div>
            <div className="bg-white rounded-3xl border border-[#CFEFF3] p-6 shadow-xs space-y-2">
              <Award className="w-7 h-7 text-[#0799A8]" />
              <h3 className="text-lg font-extrabold text-[#0B3566]">Dual International Clinical Licensure</h3>
              <p className="text-xs sm:text-sm text-[#60758A]">
                Founder-led consultancy backed by active UK HCPC Physiotherapy registration and Dubai DHA Full-Time licensure.
              </p>
            </div>
            <div className="bg-white rounded-3xl border border-[#CFEFF3] p-6 shadow-xs space-y-2">
              <Award className="w-7 h-7 text-[#0799A8]" />
              <h3 className="text-lg font-extrabold text-[#0B3566]">UAE Registered Establishment</h3>
              <p className="text-xs sm:text-sm text-[#60758A]">
                Officially registered in the United Arab Emirates under MAMI GROUP FZE LLC for HR and consultancy services.
              </p>
            </div>
          </div>
        </div>
        <FounderGallerySection />
      </section>

      {/* D. OUR CERTIFICATIONS */}
      <section id="certifications" className="bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-[#0B3566]">OUR CERTIFICATIONS</h2>
        </div>
        <CertificationsSection />
      </section>

      {/* E. Company Contact Details */}
      <section className="py-12 sm:py-16 bg-mami-soft-cyan">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 space-y-8">
          <SectionHeading
            badge="Contact Information"
            title="Reach MAMI Career Consultant"
            subtitle="Connect with our India and UAE offices for career guidance, licensing, or institutional enquiries."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <a
              href={siteConfig.phoneIndiaHref}
              className="bg-white rounded-2xl border border-[#CFEFF3] p-5 shadow-2xs hover:border-[#0799A8] transition-all block"
            >
              <Phone className="w-5 h-5 text-[#0799A8] mb-2" />
              <p className="text-xs font-bold text-[#007C91] uppercase">India Office</p>
              <p className="text-base font-extrabold text-[#0B3566] mt-1">{siteConfig.phoneIndia}</p>
            </a>

            <a
              href={siteConfig.phoneUAEHref}
              className="bg-white rounded-2xl border border-[#CFEFF3] p-5 shadow-2xs hover:border-[#0799A8] transition-all block"
            >
              <Phone className="w-5 h-5 text-[#0799A8] mb-2" />
              <p className="text-xs font-bold text-[#007C91] uppercase">UAE / Dubai Office</p>
              <p className="text-base font-extrabold text-[#0B3566] mt-1">{siteConfig.phoneUAE}</p>
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="bg-white rounded-2xl border border-[#CFEFF3] p-5 shadow-2xs hover:border-[#0799A8] transition-all block"
            >
              <Mail className="w-5 h-5 text-[#0799A8] mb-2" />
              <p className="text-xs font-bold text-[#007C91] uppercase">Email</p>
              <p className="text-base font-extrabold text-[#0B3566] mt-1 break-all">{siteConfig.email}</p>
            </a>

            <div className="bg-white rounded-2xl border border-[#CFEFF3] p-5 shadow-2xs">
              <MapPin className="w-5 h-5 text-[#0799A8] mb-2" />
              <p className="text-xs font-bold text-[#007C91] uppercase">Address</p>
              <p className="text-xs font-semibold text-[#173B63] mt-1 leading-relaxed">{siteConfig.address}</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={getWhatsAppIndiaUrl('Hello MAMI Career Consultant India office, I would like to connect.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white font-bold text-xs shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp India</span>
            </a>
            <a
              href={getWhatsAppUAEUrl('Hello MAMI Career Consultant UAE office, I would like to connect.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#128C7E] text-white font-bold text-xs shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>WhatsApp UAE</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
