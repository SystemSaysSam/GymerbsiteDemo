import { Aboutpage } from './aboutme'
import { WhyJoinUs } from './components/whyjoinus'
import { useRef,useEffect } from 'react'
import gsap from 'gsap'
import './homepage.css'
export function Homepage(){
    const heroRef = useRef(null)
    const titleRef = useRef(null)
    const descRef = useRef(null)
    const buttonsRef = useRef(null)
    const imageRef = useRef(null)
    const glowRef = useRef(null)
    useEffect(() => {
  const ctx = gsap.context(() => {
    if (
      !heroRef.current ||
      !titleRef.current ||
      !descRef.current ||
      !buttonsRef.current ||
      !imageRef.current ||
      !glowRef.current
    ) {
      return;
    }

    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    tl.from(glowRef.current, {
      opacity: 0,
      scale: 0.7,
      duration: 0.8,
    })
      .from(
        titleRef.current.children,
        {
          opacity: 0,
          x: -60,
          duration: 0.7,
          stagger: 0.12,
        },
        "-=0.5"
      )
      .from(
        descRef.current,
        {
          opacity: 0,
          y: 24,
          duration: 0.55,
        },
        "-=0.25"
      )
      .from(
        buttonsRef.current.children,
        {
          opacity: 0,
          y: 24,
          duration: 0.5,
          stagger: 0.12,
        },
        "-=0.2"
      )
      .from(
        imageRef.current,
        {
          opacity: 0,
          x: 90,
          scale: 0.95,
          duration: 0.9,
        },
        "-=0.8"
      );
  }, heroRef);

  return () => ctx.revert();
}, []);
    return (
        <>
        <div className="hero-section" ref={heroRef}>
            <div className="hero-gradient"></div>
            <div className="hero-glow" ref={glowRef}></div>
            <img src="/gym1.png" alt="" className="hero-bg-desktop" />
            <div className="hero-content">
                <div className="hero-details">
                    <div ref={titleRef}>
                        <p className="hero-title" >PUSH</p>
                    <p className="hero-title">UPTO</p>
                    <p className="hero-title hero-title--accent">LIMITS</p>
                    </div>
                    <p className="hero-description" ref={descRef}>Push your limits with expert coaching and modern equipment.</p>
                    <div className="hero-cta-group" >             
                        <button className="hero-cta-primary" ref={buttonsRef}>Join Now</button>
                        <button className="hero-cta-secondary" ref={buttonsRef}>Explore Programs</button>
                    </div>
                </div>
                <div className="hero-photo" ref={imageRef}>
                    <div className="athlete-overlay"></div>
                    <img src="/pose1.png" alt="" className="hero-image"  />
                </div>
            </div>
        </div>
        <Aboutpage/>
        <WhyJoinUs />
        </>
    )
}