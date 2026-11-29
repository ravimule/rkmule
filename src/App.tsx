import { useEffect, useState } from 'react'

const navItems = [
  ['About', '#about'],
  ['Expertise', '#expertise'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
]

const specialties = [
  ['Commerce systems', 'Magento 2, Adobe Commerce, Magento Cloud'],
  ['Front-end craft', 'React, JavaScript, HTML, CSS, Knockout'],
  ['Reliable delivery', 'PHP, MySQL, REST / SOAP, Git, CI/CD'],
]

const experience = [
  { period: '2021 — now', company: 'Birlasoft Ltd.', title: 'Technical Lead' },
  { period: '2019 — 2021', company: 'BORN Group', title: 'Senior Software Engineer' },
  { period: '2016 — 2019', company: 'NeoSOFT Technologies', title: 'Software Engineer' },
  { period: '2014 — 2016', company: 'STW Services LLP', title: 'Software Trainee Engineer' },
]

function Mark() {
  return <span className="mark" aria-label="Ravikiran Mule">RM<span>.</span></span>
}

function Arrow() {
  return <svg aria-hidden="true" viewBox="0 0 20 20"><path d="M4 10h11M11 5l5 5-5 5" /></svg>
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    )
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('ravimule91@gmail.com')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = 'mailto:ravimule91@gmail.com'
    }
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Back to the top"><Mark /></a>
        <button className="menu-button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
          <span className="sr-only">{menuOpen ? 'Close' : 'Open'} navigation</span>
          <i /><i />
        </button>
        <nav id="site-nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="mailto:ravimule91@gmail.com">Let’s talk <Arrow /></a>
        </nav>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true"><span /><span /><span /><span /></div>
          <div className="hero-copy">
            <p className="eyebrow"><span className="pulse" /> Available for meaningful commerce work</p>
            <h1 id="hero-title">Engineering <em>commerce</em> that feels effortless.</h1>
            <p className="hero-intro">I’m Ravikiran Mule — a Magento-certified lead engineer who turns complex eCommerce requirements into dependable digital experiences.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#journey">Explore my journey <Arrow /></a>
              <a className="text-link" href="mailto:ravimule91@gmail.com">Start a conversation <Arrow /></a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract illustration of connected commerce systems">
            <div className="orb orb-one" /><div className="orb orb-two" />
            <div className="portrait-card">
              <div className="portrait-initials">RM</div>
              <div className="portrait-note"><span>Magento certified</span><strong>Lead Engineer</strong></div>
            </div>
            <div className="signal signal-one"><b>01</b><span>Strategy</span></div>
            <div className="signal signal-two"><b>02</b><span>Build</span></div>
            <div className="signal signal-three"><b>03</b><span>Launch</span></div>
          </div>
          <div className="hero-footer"><span>Based in Pune, India</span><span>Scroll to discover <span className="down">↓</span></span></div>
        </section>

        <section className="about section" id="about" data-reveal aria-labelledby="about-title">
          <div className="section-label"><span>01</span> A considered approach</div>
          <div className="about-content">
            <h2 id="about-title">Built on a decade of <em>curiosity</em> and delivery.</h2>
            <div className="about-body">
              <p>I work across the delivery arc: understanding the need, shaping the technical path, building with care, and seeing a product through to release.</p>
              <p>My foundation is Magento and PHP. My focus continues to grow through modern front-end development, React, Python, and the practical possibilities of AI.</p>
              <a className="text-link" href="#contact">Work with me <Arrow /></a>
            </div>
          </div>
        </section>

        <section className="expertise section" id="expertise" aria-labelledby="expertise-title">
          <div className="section-label"><span>02</span> Where I add value</div>
          <div className="expertise-head" data-reveal><h2 id="expertise-title">Deep technical roots.<br /><em>Product-minded</em> perspective.</h2></div>
          <div className="specialty-list">
            {specialties.map(([title, detail], index) => (
              <article className="specialty" data-reveal key={title} style={{ transitionDelay: `${index * 90}ms` }}>
                <div className="specialty-number">0{index + 1}</div>
                <h3>{title}</h3><p>{detail}</p><span className="specialty-plus">+</span>
              </article>
            ))}
          </div>
          <div className="tools" data-reveal>
            <span className="tools-label">Tools I know well</span>
            <div><span>Magento</span><span>PHP</span><span>React</span><span>JavaScript</span><span>MySQL</span><span>AWS</span><span>Azure DevOps</span></div>
          </div>
        </section>

        <section className="journey section" id="journey" aria-labelledby="journey-title">
          <div className="section-label"><span>03</span> The path so far</div>
          <div className="journey-intro" data-reveal><h2 id="journey-title">Growing through every <em>challenge.</em></h2><p>Each role has sharpened how I think about software: as a craft, a collaboration, and a foundation for better customer experiences.</p></div>
          <ol className="timeline">
            {experience.map((item, index) => (
              <li data-reveal key={item.company} style={{ transitionDelay: `${index * 80}ms` }}>
                <span className="timeline-dot" /><time>{item.period}</time><div><h3>{item.company}</h3><p>{item.title}</p></div><span className="timeline-index">0{index + 1}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-shape" aria-hidden="true" />
          <p className="eyebrow"><span className="pulse" /> Open to conversations</p>
          <h2 id="contact-title">Have a complex problem?<br /><em>Let’s make it clear.</em></h2>
          <a className="contact-email" href="mailto:ravimule91@gmail.com">ravimule91@gmail.com <Arrow /></a>
          <button className="copy-button" onClick={copyEmail}>{copied ? 'Email copied' : 'Copy email address'}</button>
          <p className="contact-location">Pune, Maharashtra · India</p>
        </section>
      </main>

      <footer><Mark /><span>© {new Date().getFullYear()} Ravikiran Mule</span><a href="#top">Back to top ↑</a></footer>
    </div>
  )
}
