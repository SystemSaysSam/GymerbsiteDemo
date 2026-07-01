import './navbar.css'
import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap'
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate();
  const goToSection = (sectionId) => {
    // Navigate to the route and pass the target ID via state
    navigate(`/#${sectionId}`); 
  };
  const navbarRef = useRef(null)
  const logoRef = useRef(null)
  const linksRef = useRef(null)
  const buttonRef = useRef(null)
  useEffect(() => {
  if (!navbarRef.current || !logoRef.current || !linksRef.current || !buttonRef.current) {
    return;
  }

  const ctx = gsap.context(() => {
    gsap.from(navbarRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.7,
      ease: "power3.out",
      clearProps: "all",
    });

    gsap.from(logoRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.6,
      delay: 0.2,
      ease: "power3.out",
      clearProps: "all",
    });

    gsap.from(linksRef.current.children, {
      opacity: 0,
      y: 50,
      duration: 0.5,
      delay: 0.35,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "all",
    });

    gsap.from(buttonRef.current, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      delay: 0.25,
      ease: "power3.out",
      clearProps: "all",
    });
  });

  return () => ctx.revert();
}, []);
  return (
    <>
    
    <div className="navbar" ref={navbarRef}>
      <div className="logo" ref={logoRef} style={{cursor:"pointer"}} onClick={()=>navigate('/')}><img src='./logo.png' /></div>
      
      <div ref={linksRef} className={`nav-contents  ${menuOpen ? 'nav-open' : ''}` }>
        <a className="hashclick" onClick={() =>{
          goToSection('about-section')
          setMenuOpen(false)
        }  }>About Gym</a>
        <a className="hashclick" href="/membership" onClick={() => setMenuOpen(false)}>Buy Membership</a>
        <a className="hashclick" href="/equipments" onClick={() => setMenuOpen(false)}>Available Equipments</a>
        <a className="hashclick" onClick={() =>{
          goToSection('whyjoin')
          setMenuOpen(false)
        }}>Why Join Us</a>
      </div>

      <div className="navbar-right">
        <div className="tryusbutton" ref={buttonRef} onClick={()=>navigate("/membership")}>Try Us</div>
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
    </>
    
  )
}