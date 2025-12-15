import { useState, useEffect } from 'react'

function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 20,
        y: (e.clientY / window.innerHeight) * 20
      })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      id="home"
      className="bg-dark text-white min-vh-100 d-flex align-items-center position-relative overflow-hidden"
      style={{
        background: `linear-gradient(135deg, #0d1b2a 0%, #1f3a52 100%)`
      }}
    >
      <div
        className="position-absolute w-100 h-100"
        style={{
          background: `radial-gradient(circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, rgba(13, 110, 253, 0.1) 0%, transparent 50%)`,
          transition: 'background 0.1s ease-out'
        }}
      ></div>

      <div className="container position-relative z-1">
        <div className="row align-items-center">
          <div className="col-lg-8 mx-auto text-center">
            <h1 className="hero-title display-3 mb-3">
              NARESH.K
            </h1>
            <h2 className="hero-subtitle display-6 mb-4 text-info">
              Designing Aspirant
            </h2>
            <p className="hero-description lead mb-4 text-secondary">
              Graphic Designer | 2D Animator | Comic Artist | Game Designer | Video Editor
            </p>
            <div className="hero-buttons d-flex justify-content-center gap-3 mb-4 flex-wrap">
              <a href="#contact" className="btn btn-primary btn-lg">
                <i className="bi bi-envelope-fill me-2"></i>Get In Touch
              </a>
              <a href="#projects" className="btn btn-outline-light btn-lg">
                <i className="bi bi-folder-fill me-2"></i>View Projects
              </a>
            </div>
            <div className="hero-socials d-flex justify-content-center gap-3 mt-4">
              <a
                href="https://www.linkedin.com/in/naresh-kb91964317"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="mailto:narishkamal88@gmail.com" className="social-link">
                <i className="bi bi-envelope-fill"></i>
              </a>
              <a href="tel:+919585558312" className="social-link">
                <i className="bi bi-telephone-fill"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
