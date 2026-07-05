import './Footer.css'

const Footer = () => {
  return (
    <footer className="app-footer">
      <div className="app-footer-inner container-fluid-app">
        <div className="app-footer-section app-footer-left">
          <div className="app-footer-brand">
            <i className="bi bi-briefcase-fill" />
            <span>Go Business</span>
          </div>
        </div>

        <div className="app-footer-section app-footer-center">
          <nav className="app-footer-nav" aria-label="Footer">
            <a href="#about">
              <i className="bi bi-info-circle" />
              <span>About</span>
            </a>
            <a href="#contact">
              <i className="bi bi-envelope" />
              <span>Contact</span>
            </a>
            <a href="#privacy">
              <i className="bi bi-shield-lock" />
              <span>Privacy</span>
            </a>
            <a href="#terms">
              <i className="bi bi-file-earmark-text" />
              <span>Terms</span>
            </a>
          </nav>
        </div>

        <div className="app-footer-section app-footer-right">
          <span className="app-footer-copyright">© 2024 Go Business, Inc.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer