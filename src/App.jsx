import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import BrandIntro from './components/BrandIntro.jsx'
import WhyChoose from './components/WhyChoose.jsx'
import Categories from './components/Categories.jsx'
import Testimonial from './components/Testimonial'
import Milestones from './components/Milestones'
import Footer from './components/Footer'

function App() {
  return (
    
    <main className='w-full overflow-x-hidden'>
      <Navbar />
      {/* Temporary placeholder — real Hero section comes in Step 3 */}
      <div className="min-h-[150vh] bg-teal text-ivory font-serif px-[6vw] py-24 w-full">
        <Hero/>
        <BrandIntro/>
        <WhyChoose/>
        <Categories/>
        <Testimonial />
        <Milestones />
        <Footer/>
      </div>
    </main>
  
  )
}

export default App
