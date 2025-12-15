import React, { useEffect, useState } from 'react';

function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    let ticking = false;

    function onScroll() {
      const current = window.scrollY || window.pageYOffset;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // If navbar menu is open, keep it visible
          const navCollapse = document.getElementById('navbarNav');
          const isMenuOpen = navCollapse && navCollapse.classList.contains('show');

          if (isMenuOpen) {
            setHidden(false);
            setLastScroll(current);
            ticking = false;
            return;
          }

          // Always show near the top
          if (current <= 50) {
            setHidden(false);
          } else if (current > lastScroll) {
            // scrolling down -> hide
            setHidden(true);
          } else {
            // scrolling up -> show
            setHidden(false);
          }

          setLastScroll(current);
          ticking = false;
        });
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lastScroll]);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow transition-nav ${hidden ? 'nav-hidden' : ''}`}
    >
      <div className="container">
        <a className="navbar-brand fw-bold fs-4" href="#home">NARESH.K</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#about">About</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#skills">Skills</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#education">Education</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#experience">Experience</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#projects">Projects</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;