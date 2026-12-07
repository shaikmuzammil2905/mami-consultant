import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Handshake, Hospital } from 'lucide-react';

const WHO_CAN_APPROACH = [
  'Doctors planning to establish hospitals or clinics',
  'Healthcare entrepreneurs entering the UAE market',
  'Investors interested in healthcare business opportunities',
  'Hospital and clinic owners looking for business growth',
  'Healthcare businesses looking for strategic planning',
  'Businesses looking for social media and digital growth support',
];

export default function HomeCollaborationSection() {
  return (
    <section className="py-12 sm:py-16 bg-mami-soft-cyan">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45 }}
          className="rounded-3xl bg-gradient-to-br from-[#0B3566] via-[#045B6E] to-[#007C91] text-white p-6 sm:p-10 lg:p-12 shadow-xl space-y-8"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Main & Secondary Business Messaging */}
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-[#EAFBFD] text-xs font-extrabold uppercase tracking-wider">
                <Hospital className="w-3.5 h-3.5" />
                <span>UAE Healthcare Business &amp; Collaboration</span>
              </span>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                WANT TO EXPLORE HEALTHCARE BUSINESS OPPORTUNITIES IN THE UAE?
              </h2>

              <h3 className="text-lg sm:text-xl font-extrabold text-[#8AD7E0]">
                Planning to Start Your Own Hospital or Clinic in Dubai?
              </h3>

              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                Whether you are a doctor, healthcare entrepreneur, or investor planning to enter the UAE healthcare market, MAMI is here to support you. From exploring hospital and clinic setup opportunities to connecting with potential investors, strategic business planning, and social media support, we help you take the next step towards your healthcare business goals.
              </p>

              <div className="pt-2 border-t border-white/15 space-y-2">
                <h3 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
                  <Handshake className="w-5 h-5 text-[#8AD7E0]" />
                  <span>COLLABORATE WITH US – LET&apos;S GROW TOGETHER.</span>
                </h3>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                  Are you a healthcare entrepreneur, medical professional, investor, or an existing healthcare business looking for strategic support and meaningful business connections? Let&apos;s explore opportunities together.
                </p>
              </div>
            </div>

            {/* Right: Who Can Approach MAMI + CTAs */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl p-6 space-y-5">
              <h4 className="text-sm font-extrabold uppercase tracking-wider text-[#EAFBFD]">
                Who Can Approach MAMI:
              </h4>

              <div className="space-y-2.5">
                {WHO_CAN_APPROACH.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/95">
                    <CheckCircle2 className="w-4 h-4 text-[#8AD7E0] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  to="/hospital-setup"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#007C91] font-extrabold text-sm shadow-lg hover:bg-[#EAFBFD] transition-all group"
                >
                  <span>Explore Business Support</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/business-collaboration"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-extrabold text-sm shadow-lg transition-all group"
                >
                  <Handshake className="w-4 h-4" />
                  <span>Collaborate With MAMI</span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
