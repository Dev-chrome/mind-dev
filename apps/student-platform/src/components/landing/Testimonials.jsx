import styles from './Testimonials.module.css'

function Testimonials() {
  return (
    <section className={styles.testimonials} id="testimonials">
      <div className={`app-container ${styles.container}`}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>STUDENT EXPERIENCES</span>
          <h2>Learning stories worth sharing.</h2>
          <p>
            Every learning journey is different. Soon, you'll hear
            from students building their future with Mind Developers.
          </p>
        </div>

        <div className={styles.placeholder}>
          <div className={styles.icon}>
            <i className="bi bi-chat-square-heart" aria-hidden="true"></i>
          </div>

          <h3>Student stories are coming soon.</h3>
          <p>
            We're looking forward to sharing real experiences
            from our learning community.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Testimonials