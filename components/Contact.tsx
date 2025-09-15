import React, { useState } from 'react';
import Section from './Section';
import { PERSONAL_INFO } from '../constants';
import { MailIcon, LocationMarkerIcon } from './Icons';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // IMPORTANT: Replace this with your own Access Key from web3forms.com
    const access_key = '27ab1c26-1694-49f9-9310-edefa0b60f01';

    // Create a new object to send, including the access key
    const dataToSend = {
      ...formData,
      access_key: access_key,
      subject: `New Contact Form Submission from ${formData.name}`,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        console.error("Form submission error:", result);
        setError("There was an error sending your message. Please try again later.");
      }
    } catch (err) {
      console.error("Network or fetch error:", err);
      setError("There was a network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <Section id="contact" title="Get In Touch">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-12 bg-slate-800 p-8 rounded-lg shadow-lg border border-slate-700">
        <div className="md:w-1/2">
          <h3 className="text-2xl font-bold mb-4 text-slate-100">Contact Information</h3>
          <p className="text-slate-400 mb-6">Feel free to reach out to me via email or connect with me on social media. I'm always open to discussing new projects, creative ideas, or opportunities.</p>
          <div className="space-y-4">
            <div className="flex items-center">
              <MailIcon className="w-6 h-6 text-teal-400 mr-3"/>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-300 hover:text-teal-400">{PERSONAL_INFO.email}</a>
            </div>
            <div className="flex items-center">
              <LocationMarkerIcon className="w-6 h-6 text-teal-400 mr-3"/>
              <span className="text-slate-300">{PERSONAL_INFO.location}</span>
            </div>
          </div>
        </div>
        <div className="md:w-1/2">
          {submitted ? (
            <div className="flex items-center justify-center h-full bg-green-500/10 text-green-300 p-4 rounded-md">
              <p>Thank you for your message! I'll get back to you soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-300">Full Name</label>
                <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md shadow-sm placeholder-slate-400 text-white focus:outline-none focus:ring-teal-500 focus:border-teal-500"/>
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300">Email Address</label>
                <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md shadow-sm placeholder-slate-400 text-white focus:outline-none focus:ring-teal-500 focus:border-teal-500"/>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-slate-300">Message</label>
                <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md shadow-sm placeholder-slate-400 text-white focus:outline-none focus:ring-teal-500 focus:border-teal-500"></textarea>
              </div>
              {error && <p className="text-red-400 text-sm">{error}</p>}
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-teal-600 text-white font-bold py-3 px-6 rounded-md hover:bg-teal-700 transition-colors shadow-md shadow-teal-500/20 disabled:bg-slate-600 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
};

export default Contact;