import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import Reveal from "@/components/Reveal";
import { ArrowUpRight, Loader2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const REVENUE_OPTIONS = [
  "Under ₹50L / yr",
  "₹50L – ₹2Cr / yr",
  "₹2Cr – ₹10Cr / yr",
  "₹10Cr – ₹50Cr / yr",
  "₹50Cr+ / yr",
];

const INDUSTRY_OPTIONS = [
  "Healthcare",
  "Legal",
  "Real Estate",
  "Professional Services",
  "Premium Brands",
  "Education",
  "Other",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    revenue_range: "",
    industry: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Name, email and message are required.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/leads`, form);
      setSubmitted(true);
      toast.success("We've received your enquiry. You'll hear back within 24 hours.");
      setForm({ name: "", email: "", company: "", revenue_range: "", industry: "", message: "" });
    } catch (err) {
      const detail = err?.response?.data?.detail;
      const msg = Array.isArray(detail) ? detail[0]?.msg : detail;
      toast.error(msg || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <section className="relative bg-black pt-44 md:pt-56 pb-24 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16">
          <Reveal><p className="overline mb-8">Contact</p></Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95] max-w-5xl">
              Let's see what's leaking<br />
              <span className="text-white/40">in your pipeline.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-12 text-white/65 max-w-2xl text-lg leading-relaxed">
              Tell us a little about your business. If we're a fit, we'll set up a
              45-minute strategy call within 48 hours.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="relative bg-black py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 grid md:grid-cols-12 gap-12">
          <Reveal className="md:col-span-4">
            <p className="overline mb-6">Direct</p>
            <ul className="space-y-4 text-white/70">
              <li><span className="text-white/40 block text-xs uppercase tracking-widest mb-1">Email</span>hello@fundamental.co</li>
              <li><span className="text-white/40 block text-xs uppercase tracking-widest mb-1">Cities</span>Mumbai · Bengaluru</li>
              <li><span className="text-white/40 block text-xs uppercase tracking-widest mb-1">Hours</span>Mon — Fri · 10am–7pm IST</li>
            </ul>
            <div className="hairline mt-12 mb-12" />
            <p className="overline mb-4">Selective by design</p>
            <p className="text-white/60 text-sm leading-relaxed">
              We work with a maximum of six businesses at a time. Each engagement
              starts with a paid diagnostic so the conversation is grounded in your reality.
            </p>
          </Reveal>

          <Reveal className="md:col-span-8" delay={0.1}>
            {submitted ? (
              <div className="bg-[#0A0A0A] border border-white/10 p-10 md:p-14" data-testid="contact-success">
                <p className="overline">Received</p>
                <h2 className="font-display text-3xl md:text-5xl mt-4 leading-tight">
                  Thank you. We'll be in touch within 24 hours.
                </h2>
                <p className="mt-6 text-white/65 leading-relaxed max-w-xl">
                  We read every enquiry personally. If we're a fit, you'll get a
                  calendar link for a 45-minute strategy call. If we're not, we'll
                  point you to someone who is.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-ghost mt-10"
                  data-testid="contact-send-another"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={submit}
                className="bg-[#0A0A0A] border border-white/10 p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-6"
                data-testid="contact-form"
              >
                <Field label="Your name" required>
                  <input
                    type="text" required value={form.name} onChange={update("name")}
                    className="input" data-testid="contact-input-name"
                    placeholder="Vikas Pandey"
                  />
                </Field>
                <Field label="Email" required>
                  <input
                    type="email" required value={form.email} onChange={update("email")}
                    className="input" data-testid="contact-input-email"
                    placeholder="you@business.com"
                  />
                </Field>
                <Field label="Company">
                  <input
                    type="text" value={form.company} onChange={update("company")}
                    className="input" data-testid="contact-input-company"
                    placeholder="Your company"
                  />
                </Field>
                <Field label="Industry">
                  <select value={form.industry} onChange={update("industry")} className="input" data-testid="contact-input-industry">
                    <option value="">Select industry</option>
                    {INDUSTRY_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </Field>
                <Field label="Annual revenue range" className="md:col-span-2">
                  <select value={form.revenue_range} onChange={update("revenue_range")} className="input" data-testid="contact-input-revenue">
                    <option value="">Select revenue range</option>
                    {REVENUE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                  </select>
                </Field>
                <Field label="What's leaking in your pipeline?" required className="md:col-span-2">
                  <textarea
                    required rows={5} value={form.message} onChange={update("message")}
                    className="input resize-none" data-testid="contact-input-message"
                    placeholder="Tell us where attention, trust, or follow-up is breaking down."
                  />
                </Field>

                <div className="md:col-span-2 flex items-center justify-between gap-4 pt-4">
                  <p className="text-xs text-white/40 max-w-md">
                    By submitting, you agree we may contact you about your enquiry.
                    We never share your details.
                  </p>
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary disabled:opacity-50"
                    data-testid="contact-submit"
                  >
                    {loading ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending</> : <>Send enquiry <ArrowUpRight className="w-4 h-4" /></>}
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <style>{`
        .input {
          width: 100%;
          background: #000;
          color: #fff;
          border: 1px solid rgba(255,255,255,0.15);
          padding: 14px 16px;
          font-size: 15px;
          font-family: 'Inter', sans-serif;
          transition: border-color 0.3s ease;
          outline: none;
        }
        .input::placeholder { color: rgba(255,255,255,0.30); }
        .input:focus { border-color: #fff; }
        select.input { appearance: none; background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'><path d='M1 1l5 5 5-5' stroke='%23ffffff' stroke-width='1.5' fill='none'/></svg>"); background-repeat: no-repeat; background-position: right 16px center; padding-right: 40px; }
      `}</style>
    </div>
  );
}

function Field({ label, required, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="overline mb-2 block">
        {label}{required ? " *" : ""}
      </span>
      {children}
    </label>
  );
}
