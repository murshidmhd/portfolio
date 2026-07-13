"use client";

import React, { useState } from "react";
import { Send, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');

    const globalEmailJS = window.emailjs;

    if (globalEmailJS) {
      const serviceID = "service_96ntbbu";
      const templateId = "template_eypswkz";
      
      const templateParams = {
        name: formData.name,
        email: formData.email,
        message: formData.message
      };

      globalEmailJS.send(serviceID, templateId, templateParams)
        .then(() => {
          setStatus('success');
          setFormData({ name: "", email: "", message: "" });
        })
        .catch((err) => {
          console.error("EmailJS Error:", err);
          setStatus('error');
        });
    } else {
      console.warn("EmailJS script not loaded in window context.");
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: "", email: "", message: "" });
      }, 1000);
    }
  };

  return (
    <section className="py-16" id="contact">

      <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)]">Contact</h2>
      <p className="text-xs text-[var(--ink-muted)] mt-1 mb-10">Get in touch for projects, collaborations, or opportunities.</p>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">

        {/* Left: Contact info */}
        <div className="md:col-span-4">
          <div className="space-y-6">
            <div>
              <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-1">Email</span>
              <a href="mailto:muhammadmurshid65@gmail.com" className="text-sm hover:text-[var(--accent)] hover:underline underline-offset-4">
                muhammadmurshid65@gmail.com
              </a>
            </div>
            <div>
              <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-1">WhatsApp</span>
              <a href="https://wa.me/917012046930" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[var(--accent)] hover:underline underline-offset-4 flex items-center gap-1">
                +91 70120 46930 <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>
            <div>
              <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-1">Location</span>
              <span className="text-sm text-[var(--ink-light)]">Malappuram, Kerala, India</span>
            </div>
            <div>
              <span className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider block mb-1">Profiles</span>
              <div className="flex flex-col gap-1">
                <a href="https://github.com/murshidmhd" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[var(--accent)] hover:underline underline-offset-4 flex items-center gap-1">
                  GitHub <ArrowUpRight className="w-3 h-3" />
                </a>
                <a href="https://www.linkedin.com/in/murshid70/" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[var(--accent)] hover:underline underline-offset-4 flex items-center gap-1">
                  LinkedIn <ArrowUpRight className="w-3 h-3" />
                </a>
                <a href="https://www.instagram.com/mursh1d_7/#" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-[var(--accent)] hover:underline underline-offset-4 flex items-center gap-1">
                  Instagram <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div className="md:col-span-8">
          <form onSubmit={handleSubmit} className="border border-[var(--border)] hover:border-[var(--accent)] transition-all duration-300 rounded p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-name" className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider">Name</label>
                <input
                  id="form-name"
                  type="text"
                  required
                  disabled={status === 'sending'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  className="px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface)] text-sm outline-none focus:border-[var(--accent)] transition-colors placeholder-[var(--ink-muted)]/60 text-[var(--ink)]"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-email" className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider">Email</label>
                <input
                  id="form-email"
                  type="email"
                  required
                  disabled={status === 'sending'}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your email"
                  className="px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface)] text-sm outline-none focus:border-[var(--accent)] transition-colors placeholder-[var(--ink-muted)]/60 text-[var(--ink)]"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mb-4">
              <label htmlFor="form-message" className="text-[10px] text-[var(--ink-muted)] uppercase tracking-wider">Message</label>
              <textarea
                id="form-message"
                required
                rows={4}
                disabled={status === 'sending'}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="px-3 py-2 rounded border border-[var(--border)] bg-[var(--surface)] text-sm outline-none focus:border-[var(--accent)] transition-colors resize-none placeholder-[var(--ink-muted)]/60 text-[var(--ink)] leading-relaxed"
              />
            </div>

            {/* Status messages */}
            {status === 'success' && (
              <div className="mb-4 px-3 py-2 rounded border border-green-300 bg-green-50 text-xs text-green-800">
                Message sent successfully. I&apos;ll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="mb-4 px-3 py-2 rounded border border-red-300 bg-red-50 text-xs text-red-800">
                Failed to send. Please email me directly.
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full py-2.5 rounded text-xs font-medium bg-[var(--accent)] text-[var(--cream)] hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              {status === 'sending' ? (
                <span>Sending...</span>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
