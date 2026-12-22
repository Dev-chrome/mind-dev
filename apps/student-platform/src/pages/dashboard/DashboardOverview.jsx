
import { useState } from 'react'
import styles from './DashboardOverview.module.css'

const courses = [
  {
    id: 1,
    title: 'Complete Web Development',
    category: 'Development',
    progress: 65,
    lessonsCompleted: 13,
    totalLessons: 20,
    image: '/images/web-development.jpg',
  },
  {
    id: 2,
    title: 'UI/UX Design Fundamentals',
    category: 'Design',
    progress: 35,
    lessonsCompleted: 7,
    totalLessons: 20,
    image: '/images/ui-ux-design.jpg',
  },
]

function DashboardOverview() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const closeSidebar = () => setSidebarOpen(false)

  return (
    <div className={styles.dashboard}>
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className={styles.overlay}
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`${styles.sidebar} ${
          sidebarOpen ? styles.sidebarOpen : ''
        }`}
      >
        <div className={`${styles.sidebarHeader} d-flex align-items-center justify-content-between`}>
          <a href="/" className={styles.brand}>
            Mind Developers
          </a>

          <button
            type="button"
            className={`${styles.closeButton} d-lg-none`}
            onClick={closeSidebar}
            aria-label="Close navigation"
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <div className={styles.navLabel}>MENU</div>

        <nav className={styles.navigation}>
          <a href="#overview" className={styles.activeLink} onClick={closeSidebar}>
            <i className="bi bi-grid"></i>
            <span>Overview</span>
          </a>

          <a href="#my-learning" onClick={closeSidebar}>
            <i className="bi bi-journal-bookmark"></i>
            <span>My Learning</span>
          </a>

          <a href="#certificates" onClick={closeSidebar}>
            <i className="bi bi-award"></i>
            <span>Certificates</span>
          </a>

          <a href="#mind-ai" onClick={closeSidebar}>
            <i className="bi bi-stars"></i>
            <span>Mind AI</span>
          </a>
        </nav>

        <div className={styles.navLabel}>ACCOUNT</div>

        <nav className={styles.navigation}>
          <a href="#profile" onClick={closeSidebar}>
            <i className="bi bi-person"></i>
            <span>My Profile</span>
          </a>
        </nav>

        <div className={`${styles.sidebarBottom} mt-auto`}>
          <div className={styles.supportCard}>
            <div className={styles.supportIcon}>
              <i className="bi bi-headset"></i>
            </div>

            <h4>Need help?</h4>
            <p>We're here to support your learning journey.</p>

            <a href="mailto:support@minddevelopers.com">
              Contact support
            </a>
          </div>

          <a href="/" className={styles.logoutLink}>
            <i className="bi bi-box-arrow-left"></i>
            <span>Back to home</span>
          </a>
        </div>
      </aside>

      {/* Main Dashboard */}
      <div className={`${styles.mainArea} flex-grow-1`}>
        {/* Topbar */}
        <header className={`${styles.topbar} d-flex align-items-center justify-content-between`}>
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className={`${styles.menuButton} d-lg-none`}
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
            >
              <i className="bi bi-list"></i>
            </button>

            <div className={styles.breadcrumb}>
              Student Portal
              <i className="bi bi-chevron-right"></i>
              Overview
            </div>
          </div>

          <div className={`${styles.topbarActions} d-flex align-items-center gap-3`}>
            <button
              type="button"
              className={styles.notificationButton}
              aria-label="Notifications"
            >
              <i className="bi bi-bell"></i>
              <span></span>
            </button>

            <div className={`${styles.profile} d-flex align-items-center gap-2`}>
              <div className={styles.avatar}>S</div>

              <div className={`${styles.profileInfo} d-none d-sm-flex flex-column`}>
                <strong>Student</strong>
                <span>My account</span>
              </div>

              <i className={`${styles.profileArrow} bi bi-chevron-down d-none d-sm-block`}></i>
            </div>
          </div>
        </header>

        <main className={`${styles.content} container-fluid`}>
          {/* Welcome Section */}
          <section className={`${styles.welcomeSection} d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3`}>
            <div>
              <span className={styles.eyebrow}>STUDENT OVERVIEW</span>

              <h1>Welcome back, Student!</h1>

              <p>
                Keep learning, stay consistent, and make progress
                towards your goals.
              </p>
            </div>

            <a href="/#courses" className={`${styles.exploreButton} btn`}>
              <i className="bi bi-plus-lg"></i>
              Explore courses
            </a>
          </section>

          {/* Statistics */}
          <section className={`${styles.statsGrid} row g-3 mb-4`}>
            <div className="col-12 col-sm-6 col-xl-4">
              <div className={`${styles.statCard} h-100`}>
                <div className={styles.statIcon}>
                  <i className="bi bi-journal-bookmark"></i>
                </div>

                <span>Enrolled courses</span>
                <h2>4</h2>
                <p>Courses in your library</p>
              </div>
            </div>

            <div className="col-12 col-sm-6 col-xl-4">
              <div className={`${styles.statCard} h-100`}>
                <div className={styles.statIcon}>
                  <i className="bi bi-check-circle"></i>
                </div>

                <span>Completed courses</span>
                <h2>1</h2>
                <p>Courses completed</p>
              </div>
            </div>

            <div className="col-12 col-sm-12 col-xl-4">
              <div className={`${styles.statCard} h-100`}>
                <div className={styles.statIcon}>
                  <i className="bi bi-graph-up-arrow"></i>
                </div>

                <span>Learning progress</span>
                <h2>52%</h2>
                <p>Overall learning progress</p>
              </div>
            </div>
          </section>

          {/* Continue Learning */}
          <section className={styles.learningSection} id="my-learning">
            <div className={`${styles.sectionHeading} d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2`}>
              <div>
                <h2>Continue learning</h2>
                <p>Pick up where you left off.</p>
              </div>

              <a href="/#courses">
                Explore courses
                <i className="bi bi-arrow-right"></i>
              </a>
            </div>

            <div className="row g-3">
              {courses.map((course) => (
                <div className="col-12 col-xl-6" key={course.id}>
                  <article className={`${styles.courseCard} h-100`}>
                    <div className={styles.courseImage}>
                      <img src={course.image} alt={course.title} />
                    </div>

                    <div className={styles.courseInfo}>
                      <span className={styles.courseCategory}>
                        {course.category}
                      </span>

                      <h3>{course.title}</h3>

                      <div className={`${styles.progressInfo} d-flex justify-content-between`}>
                        <span>Progress</span>
                        <strong>{course.progress}%</strong>
                      </div>

                      <div
                        className={styles.progressTrack}
                        role="progressbar"
                        aria-valuenow={course.progress}
                        aria-valuemin="0"
                        aria-valuemax="100"
                        aria-label={`${course.title} progress`}
                      >
                        <div
                          className={styles.progressBar}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>

                      <p className={styles.lessonInfo}>
                        {course.lessonsCompleted} of {course.totalLessons} lessons completed
                      </p>

                      <button
                        type="button"
                        className={`${styles.continueButton} btn`}
                      >
                        Continue learning
                        <i className="bi bi-arrow-right"></i>
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section className={styles.activitySection}>
            <div className={styles.sectionHeading}>
              <h2>Recent activity</h2>
              <p>Your latest learning updates.</p>
            </div>

            <div className={`${styles.activityCard} d-flex align-items-center gap-3`}>
              <div className={styles.activityIcon}>
                <i className="bi bi-play-circle"></i>
              </div>

              <div className="flex-grow-1">
                <strong>Learning activity</strong>
                <p>Your recent course activity will appear here.</p>
              </div>

              <span className={styles.activityStatus}>Demo</span>
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}

export default DashboardOverview
