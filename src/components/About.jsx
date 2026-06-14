import React, { useEffect, useRef } from 'react'
import '../styles/about.css'

const infoCards = [
  { icon: '🎓', title: 'Education', main: 'B.E. Computer Science Engineering', sub: ['ATME College of Engineering, Mysore · Graduated 2025', 'CGPA: 8.06'] },
  { icon: '📍', title: 'Location', main: 'Mysore, Karnataka, India', sub: ['Open to remote and on-site roles'] },
  { icon: '📬', title: 'Contact', main: 'athreyjith46@gmail.com', sub: ['+91 8904848141'] },
  { icon: '🎯', title: 'Goal', main: 'Entry-level Software Development Role', sub: ['Java Backend · Full Stack · Python · Networking · Software Development'] },
]

export default function About() {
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
    <section id="about" className="about">
      <div className="container fade-in" ref={ref}>
        <div className="section-label">About Me</div>
        <h2 className="section-title">Who I <span>Am</span></h2>
        <div className="divider"></div>
        <div className="about-grid">
          <div className="about-text">
            <p>I am a Computer Science Engineering graduate (2025) from ATME College of Engineering, Mysore, with a strong foundation in backend development and full-stack engineering.</p>
            <p>I enjoy building applications using Java, Python, Spring Boot, ReactJS, and modern web technologies. I have hands-on internship experience at both Rama AI and IVIS Labs, where I worked on REST APIs, frontend modules, and ML datasets.</p>
            <p>I'm continuously learning cloud computing, automation, and scalable system design — and actively seeking an entry-level software development role where I can contribute to impactful, real-world projects.</p>
            <div className="stat-row">
              <div className="stat-box">
                <div className="stat-num">8.06</div>
                <div className="stat-label">CGPA</div>
              </div>
              <div className="stat-box">
                <div className="stat-num">3+</div>
                <div className="stat-label">Certifications</div>
              </div>
            </div>
          </div>
          <div className="about-cards">
            {infoCards.map(card => (
              <div className="info-card" key={card.title}>
                <h4>{card.icon} {card.title}</h4>
                <p>{card.main}</p>
                {card.sub.map((s, i) => <span key={i}>{s}<br /></span>)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
