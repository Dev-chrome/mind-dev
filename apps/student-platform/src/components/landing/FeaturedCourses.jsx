import { Link } from 'react-router'
import styles from './FeaturedCourses.module.css'
import Reveal from '../common/Reveal'

const courses = [
  {
    id: 'web-development',
    title: 'Complete Web Development',
    description: 'Learn to build modern, responsive websites from the ground up.',
    category: 'Development',
    tutor: 'Mind Developers',
    price: '₦25,000',
    image: '/images/web-development.jpg',
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design Fundamentals',
    description: 'Understand design principles and create intuitive digital experiences.',
    category: 'Design',
    tutor: 'Mind Developers',
    price: '₦20,000',
    image: '/images/ui-ux-design.jpg',
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    description: 'Build a strong programming foundation with practical Python skills.',
    category: 'Programming',
    tutor: 'Mind Developers',
    price: '₦18,000',
    image: '/images/python-programming.jpg',
  },
]

function FeaturedCourses() {
  return (
    <section className={styles.courses} id="courses">
      <div className={`app-container ${styles.container}`}>
        <div className={styles.heading}>
          <span>START LEARNING</span>
          <h2>Featured courses</h2>
          <p>
            Explore courses designed to help you develop practical
            skills and grow in the technology space.
          </p>
        </div>

        <div className={styles.grid}>
          {courses.map((course, index) => (
            <Reveal key={course.id} delay={index * 120}>
              <article className={styles.card}>
                <div className={styles.imageWrapper}>
                  <img src={course.image} alt={course.title} />

                  <span className={styles.category}>
                    {course.category}
                  </span>
                </div>

                <div className={styles.cardBody}>
                  <h3>{course.title}</h3>

                  <p className={styles.description}>
                    {course.description}
                  </p>

                  <p className={styles.tutor}>
                    <i
                      className="bi bi-person-circle"
                      aria-hidden="true"
                    ></i>
                    {' '}{course.tutor}
                  </p>

                  <div className={styles.cardFooter}>
                    <strong>{course.price}</strong>

                    <Link
                      to={`/courses/${course.id}`}
                      className={styles.viewButton}
                    >
                      View Course
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <div className={styles.viewAll}>
          <Link to="/courses">
            Explore all courses
            <i className="bi bi-arrow-right" aria-hidden="true"></i>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedCourses