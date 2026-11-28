import React from 'react';
import { Link } from 'react-router-dom';
import AtoraxPageShell from '../components/AtoraxPageShell';

const SECTIONS = [
  {
    title: 'Information We Collect',
    items: [
      'Personal Information: We may collect personal information, such as your name, email address, contact details, and other identifiers when you register for an account or enroll in a program.',
      'Usage Data: We collect information about your interactions with our website, including your IP address, browser type, pages visited, and timestamps.',
      'Payment Information: If you make payments for our services, we may collect payment card details or other financial information through secure payment processors.',
    ],
  },
  {
    title: 'How We Use Your Information',
    items: [
      'Provide Services: We use your information to provide, maintain, and improve our services, including course registration, placement services, and customer support.',
      'Communications: We may use your email address to send you important updates, newsletters, and program announcements. You can opt out of marketing communications anytime.',
      'Analytics: We use data analytics to understand usage patterns, improve our curriculum and services, and customize your learning experience.',
    ],
  },
  {
    title: 'Information Sharing',
    items: [
      'Service Providers: We may disclose your information to trusted third-party service providers who assist us in operating our website and delivering our programs.',
      'Legal Compliance: We may share your information to comply with legal obligations, respond to legal requests, or protect our rights, privacy, safety, or property.',
    ],
  },
  {
    title: 'Security',
    items: [
      'We employ reasonable technical and organizational security measures to protect your personal information. However, no data transmission over the internet or storage system can be guaranteed 100% secure.',
    ],
  },
  {
    title: 'Your Choices & Children’s Privacy',
    items: [
      'Your Choices: You can review and update your personal information, opt out of marketing communications, or disable cookies in your browser settings.',
      'Children’s Privacy: Our services are not intended for children under 13. We do not knowingly collect personal information from children. Contact us immediately if you believe a child has provided information.',
      'Changes to Policy: We may update this Privacy Policy for operational, legal, or regulatory reasons by posting the revised policy on this page.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <AtoraxPageShell title="Privacy Policy | Atorax">
      <section style={{ background: 'linear-gradient(135deg, #061A17 0%, #0D352E 55%, #134E4A 100%)', color: '#ffffff', padding: '52px 0' }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: '#6EE7B7' }}>Legal</p>
          <h1 className="font-primary" style={{ marginTop: '8px', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#ffffff' }}>Privacy Policy</h1>
          <p style={{ marginTop: '12px', fontSize: '16px', lineHeight: 1.65, color: '#cbd5e1' }}>
            At Atorax, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          {SECTIONS.map((sec) => (
            <div key={sec.title} style={{ border: '1px solid #e2e8f0', borderRadius: '10px', padding: '24px', backgroundColor: '#ffffff' }}>
              <h2 className="font-primary" style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', marginBottom: '12px' }}>{sec.title}</h2>
              <ul className="flex flex-col gap-2.5">
                {sec.items.map((item, i) => (
                  <li key={i} style={{ fontSize: '14.5px', lineHeight: 1.7, color: '#334155' }}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '32px', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '24px', backgroundColor: '#f8fafc', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div>
            <h3 className="font-secondary" style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>Have Questions?</h3>
            <p style={{ fontSize: '14px', color: '#475569', marginTop: '4px' }}>If you have concerns about our data practices, our team is here to help at support@atorax.com.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/contact" style={{ backgroundColor: '#0052FF', color: '#ffffff', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>Contact Support</Link>
            <Link to="/" style={{ border: '1px solid #cbd5e1', color: '#0f172a', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>Back to Home</Link>
          </div>
        </div>
      </section>
    </AtoraxPageShell>
  );
}
