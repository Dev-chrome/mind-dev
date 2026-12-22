import Navbar from '../components/landing/Navbar'
import Hero from '../components/landing/Hero'
import Categories from '../components/landing/Categories'
import FeaturedCourses from '../components/landing/FeaturedCourses'
import WhyMindDevelopers from '../components/landing/WhyMindDevelopers'
import MindAI from '../components/landing/MindAI'
import Testimonials from '../components/landing/Testimonials'
import FinalCTA from '../components/landing/FinalCTA'
import Footer from '../components/landing/Footer'
import Reveal from '../components/common/Reveal'

function LandingPage() {
  return (
    <>
      <Navbar />

      <main>
        <Reveal>
          <Hero />
        </Reveal>

        <Reveal>
          <Categories />
        </Reveal>

        <Reveal>
          <FeaturedCourses />
        </Reveal>

        <Reveal>
          <WhyMindDevelopers />
        </Reveal>

        <Reveal>
          <MindAI />
        </Reveal>

        <Reveal>
          <Testimonials />
        </Reveal>

        <Reveal>
          <FinalCTA />
        </Reveal>
      </main>

      <Footer />
    </>
  )
}

export default LandingPage