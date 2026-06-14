import React, { useEffect, useRef } from 'react'
import '../styles/experience.css'

const experiences = [
  {
    dateStart: 'Jun 2025', dateEnd: 'Sep 2025',
    role: 'Full Stack Developer Intern', company: 'Rama AI · Remote',
    bullets: [
      'Engineered responsive frontend modules and integrated chatbot, Speech-to-Text, and Text-to-Speech systems',
      'Designed and tested REST APIs for seamless backend communication',
      'Resolved production issues and improved application performance through debugging and optimization',
    ],
  },
  {
    dateStart: 'Feb 2025', dateEnd: 'May 2025',
    role: 'Full Stack Developer Internship', company: 'IVIS Labs Pvt. Ltd · Mysore',
    bullets: [
      'Developed multiple responsive web interfaces with backend integration',
      'Implemented API integrations and dynamic data rendering',
      'Annotated 1000+ image records for machine learning datasets',
      'Supported testing, bug fixing, and deployment processes',
    ],
  },
]

const certifications = [
  { icon: '🏆', name: 'Java Full Stack Development Course', issuer: 'DSEdify Pvt Ltd · Mar 2026 – Present' },
  { icon: '☁️', name: 'Oracle Cloud Infrastructure 2025 Foundations Associate', issuer: 'Oracle' },
  { icon: '🌐', name: 'Networking Foundations', issuer: 'LinkedIn Learning' },
]

export default function Experience() {
  const ref = useRef(null)
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return (
    <section id="experience">
      <div className="container fade-in" ref={ref}>
        <div className="section-label">Work History</div>
        <h2 className="section-title">My <span>Experience</span></h2>
        <div className="divider"></div>
        <div className="experience-layout">

          {/* Left: Timeline */}
          <div>
            <div className="col-title">Professional Experience</div>
            <div className="exp-list">
              {experiences.map(exp => (
                <div className="exp-item" key={exp.role}>
                  <div className="exp-date">{exp.dateStart}<br />{exp.dateEnd}</div>
                  <div className="exp-body">
                    <div className="exp-role">{exp.role}</div>
                    <div className="exp-company">{exp.company}</div>
                    <ul className="exp-bullets">
                      {exp.bullets.map((b, i) => <li key={i}>{b}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Certifications + Education */}
          <div>
            <div className="col-title">Certifications</div>
            <div className="cert-grid">
              {certifications.map(cert => (
                <div className="cert-card" key={cert.name}>
                  <div className="cert-icon">{cert.icon}</div>
                  <div>
                    <div className="cert-name">{cert.name}</div>
                    <div className="cert-issuer">{cert.issuer}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="edu-section">
              <div className="col-title">Education</div>
              <div className="edu-card">
                <h4>🎓 B.E. Computer Science Engineering</h4>
                <p>ATME College of Engineering, Mysore</p>
                <span>2021 – 2025</span><br />
                <span>CGPA: 8.06</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
