import { Link } from 'react-router'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`app-container ${styles.container}`}>
        <div className={styles.main}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              Mind Developers
            </Link>

            <p>
              Learn practical skills, explore technology,
              and build the knowledge to shape your future.
            </p>

            <div className={styles.socials}>
              <a href="#" aria-label="Instagram">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" aria-label="Facebook">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" aria-label="LinkedIn">
                <i className="bi bi-linkedin"></i>
              </a>
              <a href="#" aria-label="X">
                <i className="bi bi-twitter-x"></i>
              </a>
            </div>
          </div>

          <div className={styles.links}>
            <div className={styles.column}>
              <h3>Explore</h3>
              <a href="#categories">Categories</a>
              <a href="#courses">Featured Courses</a>
              <a href="#mind-ai">Mind AI</a>
            </div>

            <div className={styles.column}>
              <h3>Platform</h3>
              <Link to="/login">Student Login</Link>
              <a href="#about">About Us</a>
              <a href="#testimonials">Student Experiences</a>
            </div>

            <div className={styles.column}>
              <h3>Get Started</h3>
              <Link to="/login">Join Mind Developers</Link>
              <a href="#courses">Start Learning</a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} Mind Developers. All rights reserved.
          </p>

          <p>Built for curious minds and future innovators.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer