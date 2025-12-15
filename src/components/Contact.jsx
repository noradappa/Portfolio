function Contact() {
  return (
    <section id="contact" className="py-5 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <h2 className="text-center mb-5 display-5 fw-bold">Get In Touch</h2>
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-primary text-white rounded-circle p-3 me-3">
                        <i className="bi bi-envelope-fill fs-4"></i>
                      </div>
                      <div>
                        <h5 className="mb-2">Email</h5>
                        <a href="mailto:narishkamal88@gmail.com" className="text-decoration-none text-muted">
                          narishkamal88@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-success text-white rounded-circle p-3 me-3">
                        <i className="bi bi-telephone-fill fs-4"></i>
                      </div>
                      <div>
                        <h5 className="mb-2">Phone</h5>
                        <a href="tel:+919585558312" className="text-decoration-none text-muted">
                          +91 9585558312
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-info text-white rounded-circle p-3 me-3">
                        <i className="bi bi-geo-alt-fill fs-4"></i>
                      </div>
                      <div>
                        <h5 className="mb-2">Location</h5>
                        <p className="text-muted mb-0">Puducherry, India</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-start">
                      <div className="bg-warning text-white rounded-circle p-3 me-3">
                        <i className="bi bi-linkedin fs-4"></i>
                      </div>
                      <div>
                        <h5 className="mb-2">LinkedIn</h5>
                        <a
                          href="https://www.linkedin.com/in/naresh-kb91964317"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-decoration-none text-muted"
                        >
                          View Profile
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
