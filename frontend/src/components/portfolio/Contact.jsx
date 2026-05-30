import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Send } from "lucide-react";
import { toast } from "sonner";
import { resume } from "@/data/resume";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    setSubmitting(true);
    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\nReply to: ${form.email}`
    );
    window.location.href = `mailto:${resume.email}?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Email client opened — send it through!");
      setForm({ name: "", email: "", message: "" });
    }, 600);
  };

  const copy = (value, label) => {
    navigator.clipboard.writeText(value);
    toast.success(`${label} copied`);
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative py-24 md:py-36 border-t border-[#2a2a2a]"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center gap-3 mb-10">
          <span className="h-px w-8 bg-[#FF5A36]" />
          <span className="text-xs uppercase tracking-[0.28em] text-[#FF5A36]">
            06 · Contact
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-5xl md:text-7xl leading-[0.95] tracking-tighter">
              Let's<br />
              <span className="italic text-[#FF5A36]">talk.</span>
            </h2>
            <p className="mt-6 text-[#a3a3a3] text-base md:text-lg max-w-md leading-relaxed">
              Roles, shifts, or just hello — drop a message and it will reach
              me the same day.
            </p>

            <ul className="mt-10 space-y-5">
              <ContactRow
                icon={<Mail size={16} strokeWidth={1.5} />}
                label="Email"
                value={resume.email}
                onCopy={() => copy(resume.email, "Email")}
                href={`mailto:${resume.email}`}
                testid="contact-email"
              />
              <ContactRow
                icon={<Phone size={16} strokeWidth={1.5} />}
                label="Phone"
                value={resume.phone}
                onCopy={() => copy(resume.phone, "Phone")}
                href={`tel:${resume.phone.replace(/\s/g, "")}`}
                testid="contact-phone"
              />
              <ContactRow
                icon={<MapPin size={16} strokeWidth={1.5} />}
                label="Based in"
                value={resume.location}
                testid="contact-location"
              />
            </ul>
          </div>

          <motion.form
            data-testid="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-8"
          >
            <Field
              id="name"
              label="Your name"
              value={form.name}
              onChange={handleChange}
              testid="contact-name-input"
            />
            <Field
              id="email"
              label="Email address"
              type="email"
              value={form.email}
              onChange={handleChange}
              testid="contact-email-input"
            />
            <Field
              id="message"
              label="Message"
              textarea
              value={form.message}
              onChange={handleChange}
              testid="contact-message-input"
            />
            <div className="flex items-center justify-between gap-4 pt-2">
              <span className="text-xs uppercase tracking-[0.2em] text-[#737373]">
                Replies usually within 24h
              </span>
              <button
                type="submit"
                data-testid="contact-submit-btn"
                disabled={submitting}
                className="group inline-flex items-center gap-3 bg-[#FF5A36] text-[#0a0a0a] px-6 py-3.5 text-sm font-medium rounded-sm hover:bg-[#FF7A5C] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-15px_rgba(255,90,54,0.7)] disabled:opacity-60"
              >
                {submitting ? "Opening..." : "Send message"}
                <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function ContactRow({ icon, label, value, onCopy, href, testid }) {
  return (
    <li
      data-testid={testid}
      className="flex items-center gap-4 border-b border-[#2a2a2a] pb-5"
    >
      <span className="h-10 w-10 inline-flex items-center justify-center rounded-sm bg-[#141414] border border-[#2a2a2a] text-[#FF5A36] flex-shrink-0">
        {icon}
      </span>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] uppercase tracking-[0.22em] text-[#737373]">
          {label}
        </div>
        {href ? (
          <a
            href={href}
            className="block text-base md:text-lg text-[#fafafa] hover:text-[#FF5A36] transition-colors truncate"
          >
            {value}
          </a>
        ) : (
          <span className="block text-base md:text-lg text-[#fafafa] truncate">
            {value}
          </span>
        )}
      </div>
      {onCopy && (
        <button
          type="button"
          onClick={onCopy}
          data-testid={`${testid}-copy`}
          className="text-[#a3a3a3] hover:text-[#FF5A36] transition-colors p-2"
          aria-label={`Copy ${label}`}
        >
          <Copy size={14} />
        </button>
      )}
    </li>
  );
}

function Field({ id, label, value, onChange, type = "text", textarea, testid }) {
  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="block text-[10px] uppercase tracking-[0.22em] text-[#737373] mb-2"
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          id={id}
          name={id}
          rows={4}
          value={value}
          onChange={onChange}
          data-testid={testid}
          className="w-full bg-transparent border-0 border-b border-[#2a2a2a] focus:border-[#FF5A36] focus:outline-none py-3 text-lg text-[#fafafa] placeholder-[#737373] resize-none transition-colors"
          placeholder="Tell me a bit about the role…"
        />
      ) : (
        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          data-testid={testid}
          className="w-full bg-transparent border-0 border-b border-[#2a2a2a] focus:border-[#FF5A36] focus:outline-none py-3 text-lg text-[#fafafa] placeholder-[#737373] transition-colors"
          placeholder={type === "email" ? "you@company.com" : "Jane Smith"}
        />
      )}
    </div>
  );
}
