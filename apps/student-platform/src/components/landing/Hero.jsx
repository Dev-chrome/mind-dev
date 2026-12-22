import { Link } from 'react-router'
import styles from './Hero.module.css'

function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`app-container ${styles.container}`}>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            YOUR JOURNEY STARTS HERE
          </span>

          <h1>
            Build skills. Expand possibilities. Shape your future.
          </h1>

          <p>
            Learn practical skills, explore new technologies,
            and grow through learning designed for the digital world.
          </p>

          <div className={styles.actions}>
            <a href="#courses" className={styles.primaryButton}>
              Explore Courses
            </a>

            <Link to="/login" className={styles.secondaryButton}>
              Get Started
            </Link>
          </div>
        </div>

        <div className={styles.visual}>
          {/* Hero illustration goes here */}
        </div>

      </div>
    </section>
  )
}

export default Hero