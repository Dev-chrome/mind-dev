
import { Link } from 'react-router'
import styles from './MindAI.module.css'

function MindAI() {
  return (
    <section className={styles.mindAI} id="mind-ai">
      <div className={`app-container ${styles.container}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            INTRODUCING MIND AI
          </span>

          <h2>
            Your learning journey,
            <span> with a little more intelligence.</span>
          </h2>

          <p>
            Meet Mind AI, your learning companion for exploring
            concepts, understanding difficult topics, and getting
            help as you learn.
          </p>

          <Link to="/dashboard/mind-ai" className={styles.button}>
            Explore Mind AI
            <i className="bi bi-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>

        <div className={styles.visual}>
          <div className={styles.aiIcon}>
            <i className="bi bi-stars" aria-hidden="true"></i>
          </div>
          <span className={styles.visualLabel}>MIND AI</span>
          <p>Your intelligent learning companion</p>
        </div>
      </div>
    </section>
  )
}

export default MindAI
