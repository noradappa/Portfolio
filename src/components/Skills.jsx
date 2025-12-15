import { useState } from 'react'

function Skills() {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const skills = [
    { name: 'Graphic Designing', icon: 'bi-brush-fill', color: 'primary', level: 50 },
    { name: '2D Animation', icon: 'bi-film', color: 'success', level: 50 },
    { name: 'Comic Artist', icon: 'bi-book-fill', color: 'warning', level: 50 },
    { name: 'Game Designing', icon: 'bi-controller', color: 'danger', level: 50 },
    { name: 'Video Editing', icon: 'bi-camera-video-fill', color: 'info', level: 50 }
  ]

  return (
    <section id="skills" className="py-5 bg-light">
      <div className="container">
        <div className="row">
          <div className="col-lg-10 mx-auto">
            <h2 className="section-title text-center mb-5 display-5 fw-bold">Skills</h2>
            <div className="row g-4">
              {skills.map((skill, index) => (
                <div key={index} className="col-md-6 col-lg-4">
                  <div
                    className="skill-card card h-100 shadow-sm border-0 text-center"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    style={{
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                  >
                    <div className="card-body p-4">
                      <div className="mb-4">
                        <i className={`bi ${skill.icon} text-${skill.color} fs-1 skill-icon`}></i>
                      </div>
                      <h5 className="card-title mb-3">{skill.name}</h5>

                      {hoveredIndex === index && (
                        <div className="fade-in-up">
                          <div className="mb-2">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                              <span className="small">Proficiency</span>
                              <span className="small fw-bold">{skill.level}%</span>
                            </div>
                            <div className="progress" style={{ height: '8px' }}>
                              <div
                                className={`progress-bar bg-${skill.color}`}
                                role="progressbar"
                                style={{
                                  width: `${skill.level}%`,
                                  transition: 'width 0.6s ease'
                                }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      )}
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

export default Skills
