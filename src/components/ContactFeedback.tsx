import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FormState {
  name: string;
  email: string;
  message: string;
}

export default function ContactFeedback() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!form.name.trim()) {
      setErrorMsg('Please provide your name.');
      return;
    }
    if (!form.email.trim() || !form.email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!form.message.trim()) {
      setErrorMsg('Please write a message.');
      return;
    }

    // Trigger loading spinner
    setIsSubmitting(true);
    setErrorMsg(null);

    // Simulate sending data to server
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setForm({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white dark:bg-zinc-950 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <h2 className="text-xs font-bold text-purple-600 dark:text-purple-400 tracking-widest uppercase">
                Connect With Us
              </h2>
              <h3 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
                Get in Touch & Give Feedback
              </h3>
              <div className="h-1 w-12 bg-purple-600 dark:bg-purple-500 rounded-full" />
            </div>
            
            <p className="text-zinc-600 dark:text-zinc-300 font-light text-sm leading-relaxed">
              Have suggestions for adding safety helplines? Want us to review another security app, or coordinate a local self-defense awareness workshop? Drop us a note! Your feedback is pivotal in building a safer tomorrow.
            </p>

            {/* Note about Privacy */}
            <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-zinc-900/30 border border-purple-100/30 dark:border-purple-950/10 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed font-light">
              <strong className="text-purple-900 dark:text-purple-300 font-bold block mb-0.5">Privacy Assured:</strong>
              Any details or feedback you submit via this channel are entirely confidential. We do not sell or share contact details with marketing third-parties.
            </div>
          </div>

          {/* Form Card Column */}
          <div className="lg:col-span-7">
            <div className="bg-purple-50/35 dark:bg-zinc-900/40 p-6 sm:p-10 rounded-3xl border border-purple-100/50 dark:border-purple-950/10 shadow-xl shadow-purple-900/[0.01]">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    id="feedback-form"
                    noValidate
                  >
                    {errorMsg && (
                      <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/25 border border-red-100 dark:border-red-900/20 text-red-700 dark:text-red-400 text-xs font-semibold flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label htmlFor="form-name" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="form-name"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          disabled={isSubmitting}
                          className="w-full px-4 py-3 rounded-xl border border-purple-100 dark:border-purple-950/20 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-zinc-400"
                        />
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label htmlFor="form-email" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="form-email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          disabled={isSubmitting}
                          className="w-full px-4 py-3 rounded-xl border border-purple-100 dark:border-purple-950/20 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-zinc-400"
                        />
                      </div>
                    </div>

                    {/* Message input */}
                    <div className="space-y-1.5">
                      <label htmlFor="form-message" className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
                        Message or Feedback
                      </label>
                      <textarea
                        id="form-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write your feedback, requests, or workshops queries here..."
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 rounded-xl border border-purple-100 dark:border-purple-950/20 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-zinc-400 resize-y"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      id="form-submit-btn"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white font-semibold text-xs tracking-wider uppercase transition-all shadow-md shadow-purple-500/10 flex items-center justify-center gap-2 hover:scale-[1.02] cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Feedback
                        </>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="form-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-center py-8 space-y-5"
                    id="feedback-success-message"
                  >
                    <div className="inline-flex p-4 rounded-full bg-green-100 text-green-600 dark:bg-green-950/40 dark:text-green-400 animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="text-xl font-bold text-zinc-950 dark:text-white">
                        Feedback Submitted Successfully!
                      </h4>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 max-w-md mx-auto font-light leading-relaxed">
                        Thank you for your valuable response. We have received your query and will review it meticulously. Together, we build safer spaces for everyone.
                      </p>
                    </div>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      id="form-reset-btn"
                      className="px-5 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 text-xs font-bold border border-purple-100 dark:border-purple-900/40 hover:bg-purple-100 transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
