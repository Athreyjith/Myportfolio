import React, { useEffect, useRef } from 'react'
import '../styles/skills.css'

const skillCategories = [
  { icon: '⌨️', title: 'Languages', tags: ['Java', 'Python', 'SQL'] },
  { icon: '🖥️', title: 'Frontend', tags: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'ReactJS'] },
  { icon: '⚙️', title: 'Backend', tags: ['Spring Boot', 'JDBC', 'Hibernate', 'REST APIs', 'Flask', 'Servlets'] },
  { icon: '🗄️', title: 'Database', tags: ['MySQL', 'PostgreSQL'] },
  { icon: '☁️', title: 'Tools', tags: ['Git', 'GitHub', 'Postman', 'VS Code', 'Linux', 'Eclipse', 'Pycharm'] },
  { icon: '🧠', title: 'Concepts', tags: ['OOP', 'Collections', 'Multi-threading', 'Machine Learning','Naive Bayes','DNS', 
    ,  'Networking Fundamentals', 'OSI Model','TCP/IP Model', 'Subnetting'] },
]

export default function Skills() {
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
    <section id="skills">
      <div className="container fade-in" ref={ref}>
        <div className="section-label">Technical Skills</div>
        <h2 className="section-title">What I <span>Know</span></h2>
        <div className="divider"></div>
        <div className="skills-grid">
          {skillCategories.map(cat => (
            <div className="skill-cat" key={cat.title}>
              <h3>{cat.icon} {cat.title}</h3>
              <div className="skill-tags">
                {cat.tags.map(tag => (
                  <span className="skill-tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
