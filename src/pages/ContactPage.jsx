import React, { useState } from 'react';
import axios from 'axios';
import API from '../API';
import AtoraxPageShell from '../components/AtoraxPageShell';

export default function ContactPage() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setSubmitted(false);
    try {
      await axios.post(`${API}/api/adv-leads/submit-adv-form-lead`, {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        domain: 'Contact Inquiry',
        source: 'Website Contact Page',
        remarks: form.message,
      });
      setSubmitted(true);
      setForm({ fullName: '', email: '', phone: '', message: '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to submit right now. Please try again or email support@atorax.com.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AtoraxPageShell title="Contact Us | Atorax">
      <section style={{ background: 'linear-gradient(135deg, #061A17 0%, #0D352E 55%, #134E4A 100%)', color: '#ffffff', padding: '56px 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: '#6EE7B7' }}>Contact Us</p>
          <h1 className="font-primary" style={{ marginTop: '10px', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, color: '#ffffff' }}>
            We’re here to help you with any queries
          </h1>
          <p style={{ marginTop: '14px', maxWidth: '680px', fontSize: '16px', lineHeight: 1.65, color: '#cbd5e1' }}>
            Whether you’re looking for information on our courses, want to know more about our services, or need assistance with your enrollment, our team is ready to assist you.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: How to connect with us */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <h2 className="font-primary" style={{ fontSize: '26px', fontWeight: 700, color: '#0f172a' }}>How to connect with us</h2>
            {[
              { step: '01', title: 'Fill the form', desc: 'Provide your details so our team can connect with you and guide you through your next steps. Start building your future by taking industry-driven courses with Atorax today.' },
              { step: '02', title: 'Register with us', desc: 'Join us today to gain expert guidance, hands-on projects, and real-world industry insights. Your journey to mastering new skills is just a few clicks away.' },
              { step: '03', title: 'Wait for the response', desc: 'Once your registration is complete, our team will review your information and reach out with personalized learning opportunities and updates.' },
            ].map((item) => (
              <div key={item.step} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '20px', backgroundColor: '#f8fafc' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#0052FF', letterSpacing: '1.2px' }}>STEP {item.step}</span>
                <h3 className="font-secondary" style={{ marginTop: '4px', fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>{item.title}</h3>
                <p style={{ marginTop: '6px', fontSize: '14px', lineHeight: 1.6, color: '#475569' }}>{item.desc}</p>
              </div>
            ))}
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '20px', backgroundColor: '#ffffff' }}>
              <h3 className="font-secondary" style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>Our Locations &amp; Support</h3>
              <p style={{ marginTop: '6px', fontSize: '14px', color: '#475569' }}>We serve learners all across India and globally. Email: <strong>support@atorax.com</strong></p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-6">
            <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '32px', backgroundColor: '#ffffff', boxShadow: '0 8px 24px rgba(15,23,42,0.06)' }}>
              <h2 className="font-primary" style={{ fontSize: '24px', fontWeight: 700, color: '#0f172a', marginBottom: '18px' }}>Get In Touch</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Full Name</label>
                  <input type="text" required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Enter your name" style={{ width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Email Address</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" style={{ width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Phone Number</label>
                  <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+91 98765 43210" style={{ width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, color: '#334155', marginBottom: '6px' }}>Message / Query</label>
                  <textarea rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="How can we help you?" style={{ width: '100%', padding: '11px 14px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '14px' }} />
                </div>
                <button type="submit" disabled={submitting} style={{ backgroundColor: '#0052FF', color: '#ffffff', padding: '13px 24px', borderRadius: '8px', fontWeight: 600, fontSize: '15px', border: 'none', cursor: submitting ? 'not-allowed' : 'pointer', opacity: submitting ? 0.7 : 1 }}>
                  {submitting ? 'SUBMITTING...' : 'SUBMIT DETAILS'}
                </button>
                {error && <p style={{ color: '#dc2626', fontWeight: 600, fontSize: '14px' }}>{error}</p>}
                {submitted && (
                  <p style={{ color: '#177548', fontWeight: 600, fontSize: '14px' }}>
                    &#10003; Thank you! Our Atorax team will contact you shortly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </AtoraxPageShell>
  );
}
