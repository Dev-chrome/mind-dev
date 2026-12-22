
import { Link } from 'react-router'
import styles from './LoginPage.module.css'

function LoginPage() {
  const handleGoogleSignIn = () => {
    // Google authentication will be connected later.
    console.log('Google sign-in integration pending.')
  }

  return (
    <main className={styles.loginPage}>
      <div className={styles.loginCard}>
        <Link to="/" className={styles.brand}>
          Mind Developers
        </Link>

        <div className={styles.content}>
          <div className={styles.icon}>
            <i className="bi bi-mortarboard" aria-hidden="true"></i>
          </div>

          <h1>Welcome back</h1>

          <p>
            Sign in to continue your learning journey
            with Mind Developers.
          </p>

          <button
            type="button"
            className={styles.googleButton}
            onClick={handleGoogleSignIn}
          >
            <span className={styles.googleIcon}>
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt=""
              />
            </span>
            Continue with Google
          </button>

          <p className={styles.note}>
            Secure access to your learning space.
          </p>
        </div>

        <Link to="/" className={styles.backLink}>
          <i className="bi bi-arrow-left" aria-hidden="true"></i>
          Back to home
        </Link>
      </div>
    </main>
  )
}

export default LoginPage
