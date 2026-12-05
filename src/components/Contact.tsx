import { useState, type FormEvent, type ChangeEvent } from 'react';
import emailjs from '@emailjs/browser';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { configuredProfiles } from '../data/profile';

const trackContactSubmission = () => {
  console.log('📊 Contact submission tracked');
};

const trackButtonClick = (buttonName: string) => {
  console.log('📊 Button click tracked:', buttonName);
};

const contactLinks = [
  { label: 'Email', value: 'rakibuddinraki2003@gmail.com', href: 'mailto:rakibuddinraki2003@gmail.com' },
  { label: 'Twitter', value: '@UddinRakib97463', href: 'https://x.com/UddinRakib97463' },
  { label: 'LinkedIn', value: 'Rakib Uddin', href: 'https://www.linkedin.com/in/rakib-uddin-4050381b4/' },
  { label: 'Github', value: 'MDrakib-uddin', href: 'https://github.com/MDrakib-uddin' },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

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
      message: formData.message
    } as Record<string, unknown>;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message: 'The form is not configured. Please email me directly instead.',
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
    <section id="contact" className="py-24 sm:py-32 bg-black border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column - Header & Links */}
          <div className="lg:w-5/12 space-y-12">
            <div>
              <h2 className="text-sm font-mono text-zinc-500 tracking-widest uppercase mb-4">
                Contact
              </h2>
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white mb-6">
                Let's start a conversation.
              </h3>
              <p className="text-zinc-400 text-base leading-relaxed">
                I welcome research collaborations, internship opportunities,
                and conversations about AI/ML or software development. Use the
                form or contact me directly by email.
              </p>
            </div>

            <div className="space-y-4">
              {contactLinks.map((link) => (
                <div key={link.label} className="flex justify-between items-center py-4 border-b border-white/10 group">
                  <span className="text-zinc-500 font-mono text-sm">{link.label}</span>
                  <a
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="text-white hover:text-zinc-300 transition-colors text-sm"
                  >
                    {link.value}
                  </a>
                </div>
              ))}
            </div>

            {configuredProfiles.length > 0 && (
              <div>
                <p className="text-xs font-mono text-zinc-600 uppercase tracking-widest mb-4">
                  Academic profiles
                </p>
                <div className="space-y-3">
                  {configuredProfiles.map((profile) => (
                    <div
                      key={profile.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/5 pb-2"
                    >
                      <a
                        href={profile.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm text-zinc-300 hover:text-white transition-colors"
                      >
                        {profile.label}
                      </a>
                      {profile.note && (
                        <span className="text-[11px] font-mono text-zinc-600">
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
            <div className="bg-white/5 border border-white/10 p-8 sm:p-12">
              <form onSubmit={handleSubmit} className="space-y-8">
                
                <div className="space-y-8">
                  <div className="relative">
                    <label htmlFor="name" className="block text-xs font-mono text-zinc-500 mb-2 uppercase">Full Name</label>
                    <Input 
                      id="name" name="name" type="text" required placeholder="John Doe" value={formData.name} onChange={handleChange}
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 h-12 text-sm text-white placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-white transition-all shadow-none"
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="email" className="block text-xs font-mono text-zinc-500 mb-2 uppercase">Email Address</label>
                    <Input 
                      id="email" name="email" type="email" required placeholder="john@example.com" value={formData.email} onChange={handleChange}
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 h-12 text-sm text-white placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-white transition-all shadow-none"
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="message" className="block text-xs font-mono text-zinc-500 mb-2 uppercase">Message</label>
                    <Textarea 
                      id="message" name="message" required placeholder="Tell me about your project..." rows={5} value={formData.message} onChange={handleChange}
                      className="w-full bg-black border border-white/10 rounded-none px-4 py-3 text-sm text-white placeholder:text-zinc-700 focus-visible:ring-1 focus-visible:ring-white transition-all shadow-none resize-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
                  <div className="flex-1 w-full">
                    {status.type && (
                      <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className={`text-sm flex items-center gap-2 ${status.type === 'success' ? 'text-white' : 'text-red-400'}`}
                      >
                        {status.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <span>⚠️</span>}
                        <span>{status.message}</span>
                      </motion.div>
                    )}
                  </div>

                  <Button 
                    type="submit" disabled={isSubmitting}
                    className="w-full sm:w-auto rounded-none bg-white text-black hover:bg-zinc-200 px-8 h-12 text-sm font-medium transition-colors disabled:opacity-50"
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