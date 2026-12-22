
import { Link, useParams } from 'react-router'
import styles from './CourseDetailsPage.module.css'

const courses = [
  {
    id: 'web-development',
    title: 'Complete Web Development',
    category: 'Development',
    tutor: 'Mind Developers',
    price: '₦25,000',
    image: '/images/web-development.jpg',
    description:
      'Learn to build modern, responsive websites from the ground up. Develop practical skills and understand the technologies behind the web.',
    outcomes: [
      'Understand HTML, CSS and JavaScript.',
      'Build responsive websites.',
      'Understand modern web development fundamentals.',
    ],
    curriculum: [
      {
        title: 'Introduction to Web Development',
        lessons: ['How the web works', 'Understanding websites and browsers'],
      },
      {
        title: 'HTML Fundamentals',
        lessons: ['HTML structure', 'Elements and attributes'],
      },
      {
        title: 'CSS Fundamentals',
        lessons: ['Styling web pages', 'Layouts and responsiveness'],
      },
      {
        title: 'JavaScript Fundamentals',
        lessons: ['Introduction to JavaScript', 'Working with interactivity'],
      },
    ],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design Fundamentals',
    category: 'Design',
    tutor: 'Mind Developers',
    price: '₦20,000',
    image: '/images/ui-ux-design.jpg',
    description:
      'Understand design principles and learn how to create intuitive, user-friendly digital experiences.',
    outcomes: [
      'Understand UI and UX principles.',
      'Learn the basics of user-centered design.',
      'Understand digital interface design.',
    ],
    curriculum: [
      {
        title: 'Introduction to UI/UX',
        lessons: ['Understanding UI and UX', 'The design process'],
      },
      {
        title: 'Design Fundamentals',
        lessons: ['Color and typography', 'Layout and visual hierarchy'],
      },
      {
        title: 'User Experience',
        lessons: ['Understanding users', 'Introduction to wireframing'],
      },
    ],
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    category: 'Programming',
    tutor: 'Mind Developers',
    price: '₦18,000',
    image: '/images/python-programming.jpg',
    description:
      'Build a strong programming foundation with practical Python skills and understand how to write useful programs.',
    outcomes: [
      'Understand Python syntax.',
      'Work with variables and data types.',
      'Write basic Python programs.',
    ],
    curriculum: [
      {
        title: 'Getting Started with Python',
        lessons: ['Introduction to Python', 'Installing Python'],
      },
      {
        title: 'Python Fundamentals',
        lessons: ['Variables and data types', 'Operators and expressions'],
      },
      {
        title: 'Control Flow',
        lessons: ['Conditional statements', 'Loops'],
      },
    ],
  },
]

function CourseDetailsPage() {
  const { courseId } = useParams()

  const course = courses.find((item) => item.id === courseId)

  if (!course) {
    return (
      <main className={styles.notFound}>
        <h1>Course not found</h1>
        <p>We couldn't find the course you're looking for.</p>
        <Link to="/">Return to home</Link>
      </main>
    )
  }

  return (
    <main className={styles.coursePage}>
      <div className={`app-container ${styles.container}`}>
        <Link to="/" className={styles.backLink}>
          <i className="bi bi-arrow-left" aria-hidden="true"></i>
          Back to courses
        </Link>

        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <span className={styles.category}>{course.category}</span>

            <h1>{course.title}</h1>

            <p className={styles.description}>
              {course.description}
            </p>

            <p className={styles.tutor}>
              <i className="bi bi-person-circle" aria-hidden="true"></i>
              Taught by {course.tutor}
            </p>
          </div>

          <div className={styles.imageWrapper}>
            <img src={course.image} alt={course.title} />
          </div>
        </section>

        <div className={styles.contentGrid}>
          <div className={styles.mainContent}>
            <section className={styles.section}>
              <h2>What you'll learn</h2>

              <div className={styles.outcomes}>
                {course.outcomes.map((outcome) => (
                  <div key={outcome} className={styles.outcome}>
                    <i className="bi bi-check-circle-fill" aria-hidden="true"></i>
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className={styles.section}>
              <h2>Course curriculum</h2>

              <div className={styles.curriculum}>
                {course.curriculum.map((module, index) => (
                  <div key={module.title} className={styles.module}>
                    <div className={styles.moduleHeading}>
                      <span className={styles.moduleNumber}>
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <h3>{module.title}</h3>

                      <span className={styles.lessonCount}>
                        {module.lessons.length} lessons
                      </span>
                    </div>

                    <div className={styles.lessons}>
                      {module.lessons.map((lesson) => (
                        <div key={lesson} className={styles.lesson}>
                          <i className="bi bi-play-circle" aria-hidden="true"></i>
                          {lesson}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className={styles.purchaseCard}>
            <div className={styles.purchaseImage}>
              <img src={course.image} alt="" />
            </div>

            <div className={styles.purchaseContent}>
              <span className={styles.priceLabel}>Course price</span>
              <h2>{course.price}</h2>

              <button
                type="button"
                className={styles.enrollButton}
                disabled
              >
                Enrollment coming soon
              </button>

              <p className={styles.purchaseNote}>
                Online learning at your own pace.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}

export default CourseDetailsPage
