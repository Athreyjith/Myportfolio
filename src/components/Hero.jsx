import React from 'react'
import '../styles/hero.css'
import resumeUrl from '../Athreyjithj_resume.pdf'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <span className="blink-dot"></span>
              Open to opportunities
            </div>
            <div className="hero-name">
              Hi, I'm <span>Athreyjith J</span>
            </div>
            <div className="hero-role"></div>
            <p className="hero-desc">
  Computer Science Engineering Graduate (2025) focused on Backend Development,
  Python, Cloud Computing, and automation. Skilled in building scalable web
  applications and APIs using Java, Spring Boot, Flask, ReactJS
  and modern development tools.
</p>
            <div className="btn-row">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href={resumeUrl} download="Athreyjith_Resume.pdf" className="social-link">
                📄 Download Resume
              </a>
            </div>
            <div className="social-row">
              <a href="https://www.linkedin.com/in/athreyjith-j-9713362a2" target="_blank" rel="noreferrer" className="social-link">
                🔗 LinkedIn
              </a>
              <a href="https://github.com/Athreyjith" target="_blank" rel="noreferrer" className="social-link">
                ⚡ GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
