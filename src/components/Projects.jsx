function Projects() {
  const projects = [
    {
      title: 'Job Binge Design Work',
      slug: 'job-binge',
      description: 'Designed Posters, Brochures, Banners, Email cards, Blogs, AD campaign videos for Job Binge',
      image: 'job binge.jpg',
      drive: 'https://drive.google.com/drive/folders/1i1me69-N-8q1Rmo_29LiB_FkTgEyDHDZ',
      tech: ['Graphic Design', 'Branding', 'Video Editing'],
      featured: true
    },
    {
      title: 'Relyce Infotech Design Work',
      slug: 'relyce-infotech',
      description: 'Designed Posters, Certificates, Banners, AD campaigning video, Logo Design for Relyce Infotech',
      image: 'relyce.jpg',
      drive: 'https://drive.google.com/drive/folders/1foMjPUIuKrzIMeOm2ueORRenTxqtrE6Y',
      tech: ['Logo Design', 'Branding', 'Animation'],
      featured: true
    },
    {
      title: 'Personal Design',
      slug: 'personal-design',
      description: 'Designed Posters of my own practice and creative exploration',
      image: 'personal.jpg',
      drive: 'https://drive.google.com/drive/folders/1KL5xeXcpHaiziOGdnJf4IMmCVDSbVBTh',
      tech: ['Graphic Design', 'Illustration', 'Digital Art']
    },
    {
      title: 'Break Out - Escape Room Game',
      slug: 'break-out',
      description: 'Designed an Escape Room Game using Unity with immersive gameplay mechanics',
      image: 'breakout.png',
      drive: 'https://drive.google.com/file/d/1yMZP1eXJQgxMSJdqbQ5uPMPFdKiSD0zq/view?usp=sharing',
      tech: ['Game Design', 'Unity', '3D Modeling']
    },
    {
      title: 'Web Comic Development',
      slug: 'web-comic',
      description: 'Currently developing an engaging web comic with original characters and storytelling',
      image: 'comic.jpg',
      drive: 'https://drive.google.com/drive/folders/1ZnHgIAJXCxAiUgT6_XT-dBtHpEP6FPNm',
      tech: ['Comic Art', 'Illustration', 'Storytelling']
    }
  ]

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="fw-bold text-center mb-5 section-title">Featured Projects</h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className={`card shadow-sm h-100 project-card border-0 rounded-4 overflow-hidden ${project.featured ? 'featured-project' : ''}`}>
                <div className="project-image-container position-relative overflow-hidden" style={{ height: '250px' }}>
                  <img
                    src={project.image}
                    className="card-img-top project-image w-100 h-100"
                    alt={project.title}
                    style={{ objectFit: 'cover' }}
                  />
                  <div
                    className="project-overlay position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{
                      background: 'rgba(0, 0, 0, 0.7)',
                      opacity: 0,
                      transition: 'opacity 0.3s ease'
                    }}
                  >
                    <div className="project-links text-center">
                      <button
                        type="button"
                        className="btn btn-warning btn-sm me-2 project-btn"
                        onClick={() => {
                          if (project.drive) {
                            window.open(project.drive, '_blank', 'noopener,noreferrer');
                          } else {
                            // fallback: open image if there is no drive link
                            window.open(project.image, '_blank', 'noopener,noreferrer');
                          }
                        }}
                      >
                        <i className="bi bi-link-45deg me-1"></i>View
                      </button>
                    </div>
                  </div>
                </div>
                <div className="card-body p-4">
                  <h5 className="card-title fw-bold mb-3">{project.title}</h5>
                  <p className="card-text text-muted mb-3 small">{project.description}</p>
                  <div className="tech-stack">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="badge bg-primary me-1 mb-1 tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects