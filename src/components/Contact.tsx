import { useState, type FormEvent, type ChangeEvent } from 'react';
import emailjs from '@emailjs/browser';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { ArrowUpRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionHeading from './motion/SectionHeading';
import { configuredProfiles } from '../data/profile';

const trackContactSubmission = () => {
  console.log('Contact submission tracked');
};

const trackButtonClick = (buttonName: string) => {
  console.log('Button click tracked:', buttonName);
};

const contactLinks = [
  { label: 'Email', value: 'rakibuddinraki2003@gmail.com', href: 'mailto:rakibuddinraki2003@gmail.com' },
  { label: 'Twitter / X', value: '@UddinRakib97463', href: 'https://x.com/UddinRakib97463' },
  { label: 'LinkedIn', value: 'Rakib Uddin', href: 'https://www.linkedin.com/in/rakib-uddin-4050381b4/' },
  { label: 'GitHub', value: 'MDrakib-uddin', href: 'https://github.com/MDrakib-uddin' },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    trackContactSubmission();
    trackButtonClick('submit_contact');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
    } as Record<string, unknown>;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'Email form keys are not configured. Please email rakibuddinraki2003@gmail.com directly.',
      });
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.send(serviceId, templateId, templateParams, { publicKey });

      setStatus({ type: 'success', message: 'Message sent successfully.' });
      setTimeout(() => setStatus({ type: null, message: '' }), 4000);
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Email send failed:', error);
      setStatus({ type: 'error', message: 'Failed to send message. Please try again.' });
      setTimeout(() => setStatus({ type: null, message: '' }), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-background border-t border-border font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Contact"
          title="Let's collaborate or build together."
          description="Open to AI/ML research collaborations, supervised research tracks, internships, and ML engineering roles."
          className="mb-12"
        />

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column - Links & Academic Profiles */}
          <div className="lg:w-5/12 space-y-8">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-1 shadow-sm">
              {contactLinks.map((link) => (
                <div
                  key={link.label}
                  className="flex justify-between items-center py-3.5 border-b border-border/70 last:border-0 group"
                >
                  <span className="text-muted-foreground font-mono text-xs uppercase tracking-wider">
                    {link.label}
                  </span>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="inline-flex items-center gap-1 text-foreground hover:text-primary transition-colors text-sm font-medium"
                  >
                    {link.value}
                    {link.href.startsWith('http') && <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />}
                  </a>
                </div>
              ))}
            </div>

            {configuredProfiles.length > 0 && (
              <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
                <p className="text-xs font-mono text-primary uppercase tracking-wider mb-4">
                  Academic &amp; Model Profiles
                </p>
                <div className="space-y-3">
                  {configuredProfiles.map((profile) => (
                    <div
                      key={profile.label}
                      className="flex items-baseline justify-between gap-4 border-b border-border/60 last:border-0 pb-2.5 last:pb-0"
                    >
                      <a
                        href={profile.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {profile.label}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      {profile.note && (
                        <span className="text-[11px] font-mono text-muted-foreground">
                          {profile.note}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column - Form */}
          <div className="lg:w-7/12">
            <div className="rounded-2xl bg-surface border border-border p-7 sm:p-10 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-muted-foreground mb-2 uppercase">
                      Full Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Dr. / Eng. Name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 h-11 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-1 focus-visible:ring-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-muted-foreground mb-2 uppercase">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="name@institution.edu"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-background border border-border rounded-xl px-4 py-3 h-11 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-1 focus-visible:ring-primary"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-muted-foreground mb-2 uppercase">
                    Research / Engineering Inquiry
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Share details on a research collaboration, paper, or ML engineering opportunity..."
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-background border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-1 focus-visible:ring-primary resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <div className="flex-1 w-full">
                    {status.type && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className={`text-sm flex items-center gap-2 ${
                          status.type === 'success' ? 'text-emerald-500' : 'text-destructive'
                        }`}
                      >
                        {status.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <span>⚠️</span>}
                        <span>{status.message}</span>
                      </motion.div>
                    )}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto rounded-xl bg-primary text-primary-foreground hover:opacity-90 px-8 h-11 text-sm font-medium transition-opacity shadow-glow-indigo disabled:opacity-50"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
