import React from 'react';
import { Link } from 'react-router-dom';
import AtoraxPageShell from '../components/AtoraxPageShell';

const IMPACT_STATS = [
  { value: '96%', label: 'Career transition rate for the assessed Atorax cohort' },
  { value: '25 LPA', label: 'Overall median CTC post-Atorax, up from ₹9 LPA pre-Atorax' },
  { value: '150%', label: 'Median hike in CTC for learners who completed the program' },
  { value: '₹48 LPA', label: 'Median CTC for the top 25% of the assessed cohort' },
];

const APPROACH_ITEMS = [
  {
    title: 'Wide Range of Courses',
    description:
      'Explore diverse, industry-focused programs spanning Agentic & Generative AI, Software Development, Data Science, Cybersecurity, and Cloud & DevOps.',
    badge: '01',
  },
  {
    title: 'Industry Experts',
    description:
      'Learn directly from experienced engineering leaders and practitioners with real-world production insights and 1-on-1 mentorship.',
    badge: '02',
  },
  {
    title: 'Hands-on Learning',
    description:
      'Work on real-world, production-grade projects and live labs so you build practical experience that hiring managers value.',
    badge: '03',
  },
  {
    title: 'Career Support',
    description:
      'Get personalized placement assistance, mock technical interviews, resume reviews, and hiring referrals to land your ideal role.',
    badge: '04',
  },
];

export default function AboutPage() {
  return (
    <AtoraxPageShell title="About Us | Atorax">
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #061A17 0%, #0D352E 55%, #134E4A 100%)', color: '#ffffff', padding: '56px 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div style={{ maxWidth: '760px' }}>
            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '1.8px', textTransform: 'uppercase', color: '#6EE7B7' }}>
              About Us
            </p>
            <h1 className="font-primary" style={{ marginTop: '10px', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 800, lineHeight: 1.15, color: '#ffffff' }}>
              Your Trusted Partner for Career Growth in Tech
            </h1>
            <p style={{ marginTop: '16px', fontSize: '15.5px', lineHeight: 1.7, color: '#e2e8f0' }}>
              Atorax is your trusted partner for career growth, offering advanced tech courses designed to prepare you for the fast-paced job market. We focus on delivering industry-relevant skills through expert guidance, ensuring that you gain both theoretical knowledge and practical experience.
            </p>
            <p style={{ marginTop: '12px', fontSize: '15.5px', lineHeight: 1.7, color: '#cbd5e1' }}>
              Each course is backed by hands-on projects, allowing you to work on real-world challenges that employers value. Whether you&apos;re starting your career or looking to upskill, our programs in Web Development, Data Science, Agentic AI, and Digital Marketing are tailored to help you succeed.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/review"
                style={{ backgroundColor: '#6EE7B7', color: '#061A17', padding: '12px 22px', borderRadius: '8px', fontWeight: 700, fontSize: '14px', textDecoration: 'none' }}
              >
                View Student Outcomes &rarr;
              </Link>
              <Link
                to="/contact"
                style={{ border: '1px solid rgba(255,255,255,0.35)', color: '#ffffff', padding: '12px 22px', borderRadius: '8px', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Metrics */}
      <section style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', padding: '32px 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <div key={stat.value} style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '10px', padding: '20px' }}>
                <div className="font-primary" style={{ fontSize: '28px', fontWeight: 800, color: '#0D352E' }}>
                  {stat.value}
                </div>
                <p style={{ marginTop: '6px', fontSize: '13px', lineHeight: 1.5, color: '#475569' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Story */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '32px', backgroundColor: '#ffffff' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#0052FF' }}>
              Our Mission
            </span>
            <h2 className="font-primary" style={{ marginTop: '8px', fontSize: '26px', fontWeight: 700, color: '#0f172a' }}>
              Redefining Upskilling Through Practice
            </h2>
            <p style={{ marginTop: '14px', fontSize: '15px', lineHeight: 1.7, color: '#334155' }}>
              We strive to redefine upskilling through transformative learning. By merging academic rigor with practical learning, expert mentorship, and hands-on experiences, we equip individuals with the tools to solve complex challenges, innovate, and lead confidently in their careers.
            </p>
            <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.7, color: '#334155' }}>
              Our commitment extends beyond traditional learning, fostering critical thinking and real-world problem-solving in a supportive environment that inspires growth and success.
            </p>
          </div>

          <div style={{ border: '1px solid #e2e8f0', borderRadius: '12px', padding: '32px', backgroundColor: '#f8fafc' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#177548' }}>
              Our Story
            </span>
            <h2 className="font-primary" style={{ marginTop: '8px', fontSize: '26px', fontWeight: 700, color: '#0f172a' }}>
              Founded in 2024, Built for Global Learners
            </h2>
            <p style={{ marginTop: '14px', fontSize: '15px', lineHeight: 1.7, color: '#334155' }}>
              Founded in 2024, Atorax emerged with a vision to make quality education accessible to all. What started as a small initiative has grown into a leading corporate company trusted by thousands of learners globally.
            </p>
            <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.7, color: '#334155' }}>
              From full-stack web development to AI, data analytics, and cyber security, our programs are carefully curated to align with industry demands. With a focus on practical learning and career readiness, we have successfully guided countless students toward achieving their professional dreams.
            </p>
            <p style={{ marginTop: '12px', fontSize: '15px', lineHeight: 1.7, color: '#334155' }}>
              Today, Atorax continues to innovate, expanding our course offerings and strengthening partnerships with industry leaders to ensure our learners are future-ready.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section style={{ backgroundColor: '#f8fafc', borderTop: '1px solid #e2e8f0', borderBottom: '1px solid #e2e8f0', padding: '56px 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div style={{ maxWidth: '640px', marginBottom: '32px' }}>
            <span style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#0052FF' }}>
              Our Approach
            </span>
            <h2 className="font-primary" style={{ marginTop: '8px', fontSize: '28px', fontWeight: 700, color: '#0f172a' }}>
              How We Prepare You for High-Impact Tech Roles
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {APPROACH_ITEMS.map((item) => (
              <div
                key={item.title}
                style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px' }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: '#EFF6FF',
                    color: '#0052FF',
                    fontWeight: 800,
                    fontSize: '14px',
                  }}
                >
                  {item.badge}
                </span>
                <h3 className="font-primary" style={{ marginTop: '14px', fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>
                  {item.title}
                </h3>
                <p style={{ marginTop: '8px', fontSize: '14px', lineHeight: 1.65, color: '#475569' }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Get in Touch CTA */}
      <section style={{ backgroundColor: '#061A17', color: '#ffffff', padding: '52px 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div style={{ maxWidth: '620px' }}>
            <h2 className="font-primary" style={{ fontSize: '26px', fontWeight: 700, color: '#ffffff' }}>
              Join Atorax Today and Take the Next Step in Your Career
            </h2>
            <p style={{ marginTop: '8px', fontSize: '15px', lineHeight: 1.65, color: '#cbd5e1' }}>
              Have questions about our 4-month or 6-month programs, mentorship, or placement support? Reach out to our team or explore verified learner outcomes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/contact"
              style={{ backgroundColor: '#0052FF', color: '#ffffff', padding: '12px 24px', borderRadius: '8px', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}
            >
              Get in Touch &rarr;
            </Link>
            <Link
              to="/review"
              style={{ border: '1px solid rgba(255,255,255,0.35)', color: '#ffffff', padding: '12px 24px', borderRadius: '8px', fontWeight: 600, fontSize: '14px', textDecoration: 'none' }}
            >
              Alumni Reviews
            </Link>
          </div>
        </div>
      </section>
    </AtoraxPageShell>
  );
}
