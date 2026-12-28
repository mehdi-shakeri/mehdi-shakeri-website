import Link from "next/link";

export default function CrawlBotProjectPage() {
  return (
    <main className="project-detail-page">
      <section className="container project-detail-hero">
        <Link href="/projects" className="back-to-projects">
          ← Back to Projects
        </Link>

        <p className="project-detail-category">
          ROBOTICS • INDUSTRIAL INSPECTION
        </p>

        <h1>Crawl Space Inspection Robot</h1>

        <p className="project-detail-intro">
          Design and development of a compact mobile robotic platform for
          inspection, sensing, and mapping in confined and difficult-to-access
          environments.
        </p>

        <div className="project-detail-tags">
          <span>Mobile Robotics</span>
          <span>Mechanical Design</span>
          <span>Control</span>
          <span>Computer Vision</span>
          <span>Sensor Integration</span>
        </div>
      </section>

      <section className="container project-detail-image">
        <img src="/projects/crawlbot.jpg" alt="Crawl Space Inspection Robot" />
      </section>
      <section className="container project-overview-panel">
        <div className="project-overview-info">
          <div className="project-overview-item">
            <span>Period</span>
            <strong>2026 – Present</strong>
          </div>

          <div className="project-overview-item">
            <span>Status</span>
            <strong>Prototype Development</strong>
          </div>

          <div className="project-overview-item">
            <span>Role</span>
            <strong>Robotics Researcher</strong>
          </div>

          <div className="project-overview-item">
            <span>Context</span>
            <strong>University of Regina Research Project</strong>
          </div>
        </div>

        <div className="project-contributions">
          <p className="project-section-label">MY CONTRIBUTIONS</p>

          <h2>Engineering Contributions</h2>

          <ul>
            <li>Robot architecture and mechanical design</li>
            <li>Locomotion and suspension-system development</li>
            <li>Hardware evaluation and component selection</li>
            <li>Sensor and onboard-computing system integration</li>
            <li>Inspection-system design and development</li>
            <li>Prototype development, testing, and validation</li>
          </ul>
        </div>
      </section>

      <section className="container project-detail-content">
        <div className="project-detail-main">
          <section>
            <p className="project-section-label">OVERVIEW</p>
            <h2>Project Overview</h2>

            <p>
              This project focuses on the development of a mobile robotic
              platform for inspecting confined and challenging environments
              where direct human access can be difficult, inefficient, or
              unsafe.
            </p>

            <p>
              The system combines mechanical mobility, sensing, imaging,
              control, and onboard computing to support robotic inspection and
              environmental data collection.
            </p>
          </section>
          <section>
            <p className="project-section-label">TECHNICAL STACK</p>
            <h2>Technologies & Tools</h2>

            <div className="technical-stack">
              <span>ROS 2</span>
              <span>Gazebo</span>
              <span>Raspberry Pi</span>
              <span>Computer Vision</span>
              <span>LiDAR</span>
              <span>RGB Camera</span>
              <span>Embedded Systems</span>
              <span>CAD</span>
              <span>Mobile Robotics</span>
            </div>
          </section>

          <section>
            <p className="project-section-label">SYSTEM ARCHITECTURE</p>
            <h2>Integrated Robotic Platform</h2>

            <p>
              The inspection robot is designed as an integrated robotic platform
              combining mobility, sensing, onboard computing, communication, and
              inspection capabilities. The architecture is organized into
              several interconnected subsystems that work together to support
              operation in confined and challenging environments.
            </p>

            <div className="architecture-grid">
              <div className="architecture-item">
                <span>01</span>
                <h3>Mobility</h3>
                <p>
                  Multi-wheel mobile platform designed for stable locomotion
                  over uneven terrain and obstacles.
                </p>
              </div>

              <div className="architecture-item">
                <span>02</span>
                <h3>Suspension</h3>
                <p>
                  Mechanical suspension architecture developed to improve
                  terrain adaptability and wheel contact.
                </p>
              </div>

              <div className="architecture-item">
                <span>03</span>
                <h3>Onboard Computing</h3>
                <p>
                  Embedded computing platform for sensor processing, robot
                  control, communication, and data management.
                </p>
              </div>

              <div className="architecture-item">
                <span>04</span>
                <h3>Vision & Sensing</h3>
                <p>
                  Cameras and environmental sensors provide visual inspection
                  and information about the surrounding environment.
                </p>
              </div>

              <div className="architecture-item">
                <span>05</span>
                <h3>Communication</h3>
                <p>
                  Communication architecture supports remote operation,
                  monitoring, and transmission of inspection data.
                </p>
              </div>

              <div className="architecture-item">
                <span>06</span>
                <h3>Simulation & Control</h3>
                <p>
                  Robot modeling and simulation support mobility analysis,
                  control development, and testing before physical experiments.
                </p>
              </div>
            </div>
          </section>
          <section>
            <p className="project-section-label">ENGINEERING</p>
            <h2>Design & Development</h2>

            <p>
              The robotic platform is being developed around a compact
              multi-wheel architecture designed for uneven terrain and confined
              environments. The system integrates mechanical suspension, onboard
              sensing, vision, computing, and communication into a single
              inspection platform.
            </p>
          </section>

          <section>
            <p className="project-section-label">CAPABILITIES</p>
            <h2>System Capabilities</h2>

            <ul className="project-capabilities">
              <li>Mobility over uneven and challenging terrain</li>
              <li>Visual inspection of confined environments</li>
              <li>Environmental and distance sensing</li>
              <li>Onboard computing and sensor integration</li>
              <li>Remote monitoring and robotic operation</li>
            </ul>
          </section>
        </div>

        <aside className="project-detail-sidebar">
          <div className="project-info-card">
            <p className="project-section-label">PROJECT INFO</p>

            <div className="project-info-item">
              <span>Area</span>
              <strong>Robotics</strong>
            </div>

            <div className="project-info-item">
              <span>Focus</span>
              <strong>Industrial Inspection</strong>
            </div>

            <div className="project-info-item">
              <span>Role</span>
              <strong>Research & Development</strong>
            </div>

            <div className="project-info-item">
              <span>Status</span>
              <strong>In Development</strong>
            </div>
          </div>
        </aside>
      </section>
    </main>
  );
}
