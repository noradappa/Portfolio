function Experience() {
  const experiences = [
    {
      company: 'Job Binge',
      role: 'Graphic Design Intern',
      period: '28th May 2025 - 27th August 2025',
      description: 'Designed Posters, Brochures, Banners, Email cards, Blogs, AD campaign videos for Job Binge'
    },
    {
      company: 'Relyce Infotech',
      role: 'Graphic Design Intern',
      period: '28th May 2025 - 27th August 2025',
      description: 'Designed Posters, Certificates, Banners, AD campaigning video, Logo Design for Relyce Infotech'
    }
  ]

  return (
    <section id="experience" className="py-5 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <h2 className="text-center mb-5 display-5 fw-bold">Internships</h2>
            <div className="row g-4">
              {experiences.map((exp, index) => (
                <div key={index} className="col-lg-6">
                  <div className="card h-100 shadow-sm border-0">
                    <div className="card-body p-4">
                      <div className="d-flex align-items-center mb-3">
                        <div className="bg-primary bg-opacity-10 rounded p-3 me-3">
                          <i className="bi bi-briefcase-fill text-primary fs-4"></i>
                        </div>
                        <div>
                          <h5 className="mb-0">{exp.role}</h5>
                          <h6 className="text-primary mb-0">{exp.company}</h6>
                        </div>
                      </div>
                      <p className="text-muted small mb-3">
                        <i className="bi bi-calendar-range me-2"></i>{exp.period}
                      </p>
                      <p className="text-muted mb-0">{exp.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
