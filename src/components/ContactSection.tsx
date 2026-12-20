import { useSiteForm } from "@/components/kit/submitForm";
import { Phone, Mail, MapPin, Send, CheckCircle2, Sparkles, AlertCircle } from "lucide-react";

export default function ContactSection({ title, subtitle }: { title?: string; subtitle?: string }) {
  const form = useSiteForm();
  const phone = "(865) 445-4065";
  const phoneHref = "tel:8654454065";

  return (
    <section id="contact-form" data-webild-section="ContactSection" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">

          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-[#DF4601] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Start Your 2027 Upgrade
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#182848] tracking-tight">
              {title || "Message Us to Start"}
            </h2>

            <p className="text-base text-slate-600 leading-relaxed">
              {subtitle || "Ready to replace outdated systems with high-performing 2027 technology? Tell us what your business needs most and our Baltimore team will build your custom growth plan."}
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#DF4601] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Call Direct</h3>
                  <a href={phoneHref} className="text-lg font-bold text-[#182848] hover:text-[#DF4601] transition-colors">
                    {phone}
                  </a>
                  <p className="text-xs text-slate-500">Available Monday - Saturday, 8am - 7pm EST</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-blue-50 text-[#182848] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Headquarters</h3>
                  <p className="text-base font-bold text-[#182848]">Baltimore, Maryland</p>
                  <p className="text-xs text-slate-500">Serving small businesses nationwide</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#DF4601] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Email Us</h3>
                  <a href="" className="text-base font-bold text-[#182848] hover:text-[#DF4601]">
                    
                  </a>
                  <p className="text-xs text-slate-500">Fast response within 2 hours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-xl border border-slate-200">
              <h3 className="text-xl font-bold text-[#182848] mb-2">
                Send Us a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-6">
                Fill out the form below. Zero pushy sales pitches—just direct answers for your business.
              </p>

              {form.sent ? (
                <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-emerald-900">Message Received!</h4>
                  <p className="text-sm text-emerald-700">
                    Thank you! Our Baltimore team is reviewing your request and will follow up shortly. You can also reach us immediately at <strong className="whitespace-nowrap">{phone}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={form.onSubmit} className="space-y-4">
                  {form.honeypot}

                  {form.failed && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm flex items-center gap-2">
                      <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
                      <span>{form.error || "Form submission encountered an issue. Please call us at (865) 445-4065."}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#DF4601] focus:border-[#DF4601] text-sm text-slate-900 placeholder-slate-400 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Business Name *
                      </label>
                      <input
                        type="text"
                        name="businessName"
                        required
                        placeholder="e.g. Apex Contracting LLC"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#DF4601] focus:border-[#DF4601] text-sm text-slate-900 placeholder-slate-400 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        placeholder="e.g. (865) 445-4065"
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#DF4601] focus:border-[#DF4601] text-sm text-slate-900 placeholder-slate-400 outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. "
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#DF4601] focus:border-[#DF4601] text-sm text-slate-900 placeholder-slate-400 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      What does your business need most? *
                    </label>
                    <select
                      name="need"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#DF4601] focus:border-[#DF4601] text-sm text-slate-900 outline-none transition-all bg-white"
                    >
                      <option value="">Select primary need...</option>
                      <option value="The Black Friday Stack ($748 Total)">The Black Friday Stack ($748 Total — Website + GBP + Google Ads)</option>
                      <option value="Social Media Marketing">Social Media Marketing</option>
                      <option value="Cold Calling & Lead Gen">Cold Calling &amp; Lead Gen</option>
                      <option value="SEO & Local Search">SEO &amp; Local Search</option>
                      <option value="Website Development">Website Development</option>
                      <option value="AI Implementation">AI Implementation &amp; Automation</option>
                      <option value="Virtual Professionals">Virtual Professionals / Assistants</option>
                      <option value="Google Business Profile">Google Business Profile Management</option>
                      <option value="Google & Social Ads">Google / Facebook / Instagram Ads</option>
                      <option value="CRM & Booking Setup">Booking &amp; CRM Setup</option>
                      <option value="Other Business Growth Need">Other Business Growth Need</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Additional Details (Optional)
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      placeholder="Tell us a bit about your current setup or goals..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-[#DF4601] focus:border-[#DF4601] text-sm text-slate-900 placeholder-slate-400 outline-none transition-all"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={form.sending}
                    className="w-full btn-primary bg-[#DF4601] hover:bg-[#c33d01] text-white py-4 rounded-xl font-extrabold text-base flex items-center justify-center gap-2 shadow-lg transition-all duration-200"
                  >
                    {form.sending ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        <span>Message Us to Start</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-400 pt-2">
                    Prefer talking directly? Call us right now at{" "}
                    <a href={phoneHref} className="text-[#DF4601] font-bold underline">{phone}</a>
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
