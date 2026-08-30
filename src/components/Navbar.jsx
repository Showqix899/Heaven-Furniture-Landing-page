import { useEffect, useState } from 'react'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between
        px-[6vw] text-ivory transition-all duration-[400ms] ease-out
        ${scrolled
          ? 'bg-teal/[86%] backdrop-blur-[10px] py-4 border-b border-brass/[28%]'
          : 'py-[26px] border-b border-transparent'}`}
    >
      <div className="font-serif text-[0.9rem] font-medium tracking-[0.09em] sm:text-[1.15rem] sm:tracking-[0.12em]">
       <a href="#hero" className='btn'> HEAVEN <span className="text-brass-light">FURNITURE MART</span></a>
      </div>
      <div className="hidden sm:flex items-center gap-2.5 text-[0.82rem] tracking-[0.04em] text-ivory-2">
        <span>Agrabad, Chattogram</span>
        <span className="w-[5px] h-[5px] rounded-full bg-brass" />
        <span>+880 1960-481983</span>
      </div>
    </header>
  )
}

export default Navbar
