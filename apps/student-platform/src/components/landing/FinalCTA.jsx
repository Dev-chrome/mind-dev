import { Link } from 'react-router'
import styles from './FinalCTA.module.css'
import Reveal from '../common/Reveal'

function FinalCTA() {
  return (
    <section className={styles.cta}>
      <div className={`app-container ${styles.container}`}>
        <Reveal>
          <div className={styles.content}>
            <span className={styles.eyebrow}>
              YOUR NEXT CHAPTER STARTS HERE
            </span>

            <h2>
              Ready to become a
              <span> Mind Developer?</span>
            </h2>

            <p>
              Take the next step in your learning journey.
              Explore new skills, discover your interests,
              and build towards your future in technology.
            </p>

            <div className={styles.actions}>
              <Link to="/login" className={styles.primaryButton}>
                Get Started
                <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </Link>

              <a href="#courses" className={styles.secondaryButton}>
                Explore Courses
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default FinalCTA