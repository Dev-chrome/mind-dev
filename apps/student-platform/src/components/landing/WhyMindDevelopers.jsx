import styles from './WhyMindDevelopers.module.css'
import Reveal from '../common/Reveal'

const benefits = [
  {
    icon: 'bi-laptop',
    title: 'Practical Learning',
    description:
      'Develop useful skills through courses focused on real-world knowledge and application.',
  },
  {
    icon: 'bi-diagram-3',
    title: 'Multiple Tech Paths',
    description:
      'Explore different areas of technology and discover the path that interests you.',
  },
  {
    icon: 'bi-person-workspace',
    title: 'Learn at Your Pace',
    description:
      'Access your purchased courses and learn at a pace that works for your schedule.',
  },
  {
    icon: 'bi-lightbulb',
    title: 'Smarter Learning Support',
    description:
      'Get introduced to Mind AI, our learning companion designed to support your journey.',
  },
]

function WhyMindDevelopers() {
  return (
    <section className={styles.why} id="about">
      <div className={`app-container ${styles.container}`}>
        <Reveal>
          <div className={styles.intro}>
            <span>WHY MIND DEVELOPERS?</span>
            <h2>More than learning. A space to grow.</h2>
            <p>
              Technology keeps evolving. We provide a place to explore,
              develop practical skills, and prepare yourself for new
              opportunities in the digital world.
            </p>
          </div>
        </Reveal>

        <div className={styles.benefits}>
          {benefits.map((benefit, index) => (
            <Reveal key={benefit.title} delay={index * 120}>
              <article className={styles.benefit}>
                <div className={styles.icon}>
                  <i
                    className={`bi ${benefit.icon}`}
                    aria-hidden="true"
                  ></i>
                </div>

                <div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyMindDevelopers