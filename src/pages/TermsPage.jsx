import React from 'react';
import { Link } from 'react-router-dom';
import AtoraxPageShell from '../components/AtoraxPageShell';

const TERMS_SECTIONS = [
  {
    title: 'General & Eligibility',
    items: [
      'These Terms apply to all users of our platform, services, and programs. We reserve the right to update or modify these Terms at any time without prior notice.',
      'Users must meet the minimum age requirement of 16 years or provide parental consent. Enrollment in certain courses or programs may require prerequisite qualifications.',
    ],
  },
  {
    title: 'Services & Payments',
    items: [
      'We provide educational programs, training, and resources through our platform and partnerships. Program details, schedules, and fees are subject to change.',
      'Fees must be paid in full before accessing any course or program unless specified otherwise. Fees are strictly non-refundable.',
    ],
  },
  {
    title: 'Intellectual Property & Conduct',
    items: [
      'All course materials, content, and resources are owned by Atorax or its licensors. Users may not reproduce, distribute, or share any material without prior written consent.',
      'Users must not engage in any unlawful, disruptive, or harmful activities on the platform. Breach of this conduct policy may result in suspension or termination.',
    ],
  },
  {
    title: 'Liability & Dispute Resolution',
    items: [
      'Atorax is not liable for any direct or indirect damages resulting from the use of our platform or services. We do not guarantee job placement or specific career outcomes beyond program terms.',
      'Any disputes shall be resolved through arbitration, and the decision of the arbitrator shall be final and binding.',
    ],
  },
  {
    title: 'Data Privacy & Cancellations',
    items: [
      'Data Privacy: We are committed to protecting your personal information. Please refer to our Privacy Policy for details on how we collect, use, and store data.',
      'Cancellations: Cancellations must be made in writing within the specified refund window. Outside of this window, no refunds are provided.',
    ],
  },
];

export default function TermsPage() {
  return (
    <AtoraxPageShell title="Terms of Service | Atorax">
      <section style={{ background: 'linear-gradient(135deg, #061A17 0%, #0D352E 55%, #134E4A 100%)', color: '#ffffff', padding: '52px 0' }}>
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: '#6EE7B7' }}>Legal</p>
          <h1 className="font-primary" style={{ marginTop: '8px', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 800, color: '#ffffff' }}>Terms of Service</h1>
          <p style={{ marginTop: '12px', fontSize: '16px', lineHeight: 1.65, color: '#cbd5e1' }}>
            Welcome to Atorax! By accessing or using our services, you agree to comply with and be bound by the following terms and conditions.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6">
          {TERMS_SECTIONS.map((sec) => (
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
            <p style={{ fontSize: '14px', color: '#475569', marginTop: '4px' }}>For any questions or concerns regarding these Terms, contact <strong>support@atorax.com</strong>.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/privacy" style={{ backgroundColor: '#0052FF', color: '#ffffff', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>Privacy Policy</Link>
            <Link to="/" style={{ border: '1px solid #cbd5e1', color: '#0f172a', padding: '10px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 600, textDecoration: 'none' }}>Back to Home</Link>
          </div>
        </div>
      </section>
    </AtoraxPageShell>
  );
}
