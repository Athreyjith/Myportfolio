import React, { useEffect, useRef } from 'react'
import '../styles/projects.css'

const projects = [
  { num: '01', title: 'Online Learning Management System', desc: 'A backend LMS built with Spring Boot using layered architecture (Controller, Service, Repository, DTO) and PostgreSQL. Features secure REST APIs with role-based access control for managing users, courses, enrollments, assignments, and payments.', techs: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs'], link: 'https://github.com/Athreyjith' },
  { num: '02', title: 'Disease Prediction System', desc: 'A machine learning system using Naive Bayes classification to predict diseases based on user-provided symptoms. Includes a recommendation module suggesting medicines based on predicted conditions, processing age, gender, and multi-factor inputs.', techs: ['Python', 'Machine Learning', 'Naive Bayes', 'Pandas', 'scikit-learn'], link: 'https://github.com/Athreyjith' },
  { num: '03', title: 'SMS Spam Detection', desc: 'A Natural Language Processing model for classifying SMS messages as spam or legitimate using Naive Bayes and TF-IDF vectorization, achieving high accuracy with a clean web interface.', techs: ['Python', 'Machine Learning', 'Naive Bayes', 'NLP', 'Pandas', 'NumPy', 'scikit-learn'], link: 'https://github.com/Athreyjith/SMS-Spam-detection' },
  { num: '04', title: 'Geetha Gold – Jewelry Dashboard', desc: 'A web-based dashboard for managing jewelry showroom operations including product catalog, billing, inventory tracking, and customer records — designed to improve retail gold and jewelry business workflows.', techs: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'Claude AI'], link: 'https://github.com/Athreyjith/geetha_gold' },
  { num: '05', title: 'RR Bake & Sweet – Bakery Management', desc: 'A full-stack bakery web application with a React + Vite frontend and MongoDB backend. Supports customer authentication, product browsing, WhatsApp ordering, and admin product control.', techs: ['React', 'Vite', 'MongoDB', 'REST API'], link: 'https://github.com/Athreyjith/RR_Bakery' },
]

export default function Projects() {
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
    <section id="projects" className="projects">
      <div className="container fade-in" ref={ref}>
        <div className="section-label">Portfolio</div>
        <h2 className="section-title">Featured <span>Projects</span></h2>
        <div className="divider"></div>
        <div className="projects-grid">
          {projects.map(p => (
            <div className="project-card" key={p.num}>
              <div className="project-num">{p.num}</div>
              <div className="project-title">{p.title}</div>
              <p className="project-desc">{p.desc}</p>
              <div className="project-techs">
                {p.techs.map(t => <span className="tech-pill" key={t}>{t}</span>)}
              </div>
              <a href={p.link} target="_blank" rel="noreferrer" className="project-link">
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
