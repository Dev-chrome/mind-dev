import styles from './Categories.module.css'
import Reveal from '../common/Reveal'

const categories = [
  { name: 'Web Development', icon: 'bi-code-slash', count: 'Explore courses' },
  { name: 'UI/UX Design', icon: 'bi-palette', count: 'Explore courses' },
  { name: 'Data Science', icon: 'bi-bar-chart', count: 'Explore courses' },
  { name: 'Cybersecurity', icon: 'bi-shield-lock', count: 'Explore courses' },
  { name: 'Mobile Development', icon: 'bi-phone', count: 'Explore courses' },
  { name: 'Artificial Intelligence', icon: 'bi-robot', count: 'Explore courses' },
]

function Categories() {
  return (
    <section className={styles.categories} id="categories">
      <div className={`app-container ${styles.container}`}>
        <div className={styles.heading}>
          <span>EXPLORE YOUR INTERESTS</span>
          <h2>Find your path in technology</h2>
          <p>
            Discover learning opportunities across different areas
            of technology and build skills that move you forward.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((category, index) => (
            <Reveal key={category.name} delay={index * 100}>
              <article className={styles.card}>
                <div className={styles.icon}>
                  <i
                    className={`bi ${category.icon}`}
                    aria-hidden="true"
                  ></i>
                </div>

                <h3>{category.name}</h3>
                <p>{category.count}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Categories