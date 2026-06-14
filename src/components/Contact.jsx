import React, { useEffect, useRef } from 'react'
import '../styles/contact.css'

const contactItems = [
  { icon: '✉️', label: 'Email', value: 'athreyjith46@gmail.com', href: 'mailto:athreyjith46@gmail.com' },
  { icon: '📞', label: 'Phone', value: '+91 8904848141', href: 'tel:+918904848141' },
  { icon: '🔗', label: 'LinkedIn', value: 'linkedin.com/in/athreyjith', href: 'https://www.linkedin.com/in/athreyjith-j-9713362a2' },
  { icon: '⚡', label: 'GitHub', value: 'github.com/athreyjith', href: 'https://github.com/Athreyjith' },
]

export default function Contact() {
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
    <section id="contact" className="contact">
      <div className="container fade-in" ref={ref}>
        <div className="section-label">Get In Touch</div>
        <h2 className="section-title">Let's <span>Connect</span></h2>
        <div className="divider"></div>
        <div className="contact-grid">
          <div>
            <p className="contact-intro">
              I'm actively looking for entry-level software development opportunities. Whether you
              have a role, project, or just want to chat about tech — feel free to reach out!
            </p>
            <div className="contact-info">
              {contactItems.map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  className="contact-item"
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
                >
                  <div className="ci-icon">{item.icon}</div>
                  <div>
                    <div className="ci-label">{item.label}</div>
                    <div className="ci-value">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
