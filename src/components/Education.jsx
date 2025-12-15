function Education() {
  return (
    <section id="education" className="py-5">
      <div className="container">
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <h2 className="text-center mb-5 display-5 fw-bold">Education</h2>
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <div className="d-flex align-items-start">
                  <div className="bg-primary text-white rounded-circle p-3 me-4">
                    <i className="bi bi-mortarboard-fill fs-3"></i>
                  </div>
                  <div className="flex-grow-1">
                    <h4 className="mb-2">Bachelor of Engineering</h4>
                    <h5 className="text-primary mb-2">B.E CSE Specialization with AI</h5>
                    <h6 className="text-muted mb-2">Sathyabama Institute of Science and Technology</h6>
                    <p className="text-muted mb-0">
                      <i className="bi bi-calendar-event me-2"></i>2023 - 2027
                    </p>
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

export default Education
