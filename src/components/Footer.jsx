function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0">&copy; {currentYear} Naresh K. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <div className="d-flex justify-content-center justify-content-md-end gap-3">
              <a
                href="https://www.linkedin.com/in/naresh-kb91964317"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-5"
              >
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="mailto:narishkamal88@gmail.com" className="text-white fs-5">
                <i className="bi bi-envelope-fill"></i>
              </a>
              <a href="tel:+919585558312" className="text-white fs-5">
                <i className="bi bi-telephone-fill"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
