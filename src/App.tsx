import './App.css'

function App() {
  const tools = [
    { name: 'Docker', description: 'Containerization platform' },
    { name: 'Kubernetes', description: 'Container orchestration' },
    { name: 'Jenkins', description: 'CI/CD automation' },
    { name: 'Terraform', description: 'Infrastructure as Code' },
    { name: 'Ansible', description: 'Configuration management' },
    { name: 'Prometheus', description: 'Monitoring & alerting' },
  ]

  return (
    <div className="landing-page">
      <header className="hero">
        <h1>DevOps Practice Hub</h1>
        <p className="tagline">
          Learn, Practice, and Master DevOps Tools & Techniques
        </p>
        <div className="hero-buttons">
          <button className="btn-primary">Get Started</button>
          <button className="btn-secondary">Learn More</button>
        </div>
      </header>

      <section className="features">
        <h2>What You'll Learn</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>CI/CD Pipelines</h3>
            <p>Build automated deployment workflows</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📦</div>
            <h3>Containerization</h3>
            <p>Package applications with Docker</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">☸️</div>
            <h3>Orchestration</h3>
            <p>Scale with Kubernetes clusters</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Monitoring</h3>
            <p>Observe and alert on metrics</p>
          </div>
        </div>
      </section>

      <section className="tools">
        <h2>Popular DevOps Tools</h2>
        <div className="tools-grid">
          {tools.map((tool) => (
            <div key={tool.name} className="tool-card">
              <h3>{tool.name}</h3>
              <p>{tool.description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <p>DevOps Practice Project &copy; 2025</p>
      </footer>
    </div>
  )
}

export default App
