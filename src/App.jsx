
//components
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BrandIntro from './components/BrandIntro.jsx'
import WhyChoose from './components/WhyChoose.jsx'
import Categories from './components/Categories.jsx'
import Testimonial from './components/Testimonial'
import Milestones from './components/Milestones'
import Footer from './components/Footer'
import SofaShowcase from './components/SofaShowcase.jsx'
import FurnitureMakingAnimation from './components/FurnitureMakingAnimation.jsx'
import VisitUs from './components/VisitUs.jsx'
import ProductSample from './components/ProductSample.jsx'

//gsap animation 
import Reveal from './hooks/Reveal.jsx'

function App() {
  return (
    
    <main className='w-full overflow-x-hidden'>
      <Navbar />
      {/* Temporary placeholder — real Hero section comes in Step 3 */}
      <div className="min-h-[150vh] bg-teal text-ivory font-serif px-[6vw] py-24 w-full">
        <Hero/>
        <Reveal><BrandIntro/></Reveal>
        <Reveal><WhyChoose/></Reveal>
        <Reveal><SofaShowcase/></Reveal>
        <Reveal><ProductSample/></Reveal>
        <Reveal><FurnitureMakingAnimation/></Reveal>
        <Reveal><Categories/></Reveal>
        <Reveal><Testimonial /></Reveal>
        <Reveal><Milestones /></Reveal>
        <Reveal><VisitUs/></Reveal>
        <Reveal><Footer/></Reveal>
      </div>
    </main>
  
  )
}

export default App
