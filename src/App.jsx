import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BrandIntro from './components/BrandIntro.jsx'
import SofaShowcase from './components/SofaShowcase.jsx'
import SofaMakingAnimation from './components/SofaMakingAnimation.jsx'
import HorizontalFurnitureScrollAuto from './components/HorizontalFurnitureScrollAuto.jsx'
import WhyChooseEnhanced from './components/WhyChooseEnhanced.jsx'
import Categories from './components/Categories.jsx'
import Testimonial from './components/Testimonial'
import Milestones from './components/Milestones'
import Footer from './components/Footer'

function App() {
  return (
    <main className='w-full overflow-x-hidden'>
      <Navbar />
      <Hero/>
      <BrandIntro/>
      <SofaShowcase/>
      <SofaMakingAnimation/>
      <HorizontalFurnitureScrollAuto/>
      <WhyChooseEnhanced/>
      <Categories/>
      <Testimonial />
      <Milestones />
      <Footer/>
    </main>
  )
}

export default App
