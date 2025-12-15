function About() {
  return (
    <section id="about" className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <h2 className="text-center mb-5 display-5 fw-bold">About Me</h2>
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <p className="lead text-muted mb-4">
                  I'm Naresh K, a passionate designing aspirant skilled in graphic designing,
                  2D animation, comic art, game designing, and video editing. I love transforming
                  ideas into creative visual experiences and bringing concepts to life through
                  expressive design and storytelling.
                </p>
                <p className="text-muted mb-4">
                  My work focuses on unique artwork, smooth animations, and engaging edits that
                  capture attention. I constantly explore new tools and techniques to improve my
                  craft and deliver high-quality creative output.
                </p>
                <div className="row mt-5">
                  <div className="col-md-6 mb-3">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-geo-alt-fill text-primary fs-4 me-3"></i>
                      <div>
                        <h6 className="mb-0">Location</h6>
                        <p className="mb-0 text-muted">Puducherry, India</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-envelope-fill text-primary fs-4 me-3"></i>
                      <div>
                        <h6 className="mb-0">Email</h6>
                        <p className="mb-0 text-muted">narishkamal88@gmail.com</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-telephone-fill text-primary fs-4 me-3"></i>
                      <div>
                        <h6 className="mb-0">Phone</h6>
                        <p className="mb-0 text-muted">+91 9585558312</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3">
                    <div className="d-flex align-items-center">
                      <i className="bi bi-translate text-primary fs-4 me-3"></i>
                      <div>
                        <h6 className="mb-0">Languages</h6>
                        <p className="mb-0 text-muted">Tamil, English</p>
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

export default About
