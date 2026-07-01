import './aboutme.css'
import gsap from 'gsap'
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef,useEffect } from 'react';
gsap.registerPlugin(ScrollTrigger)
export function Aboutpage(){
  const aboutHeadingRef = useRef(null)
  const aboutContentRef = useRef(null)
  const exerciseRef = useRef(null)
  const statsRef = useRef(null)
  useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.from(aboutHeadingRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.7,
      ease: "power3.out",
      scrollTrigger: {
        trigger: aboutHeadingRef.current,
        start: "top 80%",
      },
    })

    gsap.from(aboutContentRef.current.children, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      stagger: 0.18,
      ease: "power3.out",
      scrollTrigger: {
        trigger: aboutContentRef.current,
        start: "top 75%",
      },
    })

    gsap.from(exerciseRef.current.children, {
    opacity: 0,
    duration: 0.7,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: exerciseRef.current,
      start: "top 75%",
    },
  })

    gsap.from(statsRef.current.children, {
      opacity: 0,
      y: 45,
      duration: 0.65,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: statsRef.current,
        start: "top 78%",
      },
    })
  })

  return () => ctx.revert()
}, [])
    return (
        <>
          <section id='about-section'>
            </section>  
          <div className="extramargin" style={{marginTop:"50px"}}></div>
          <div className="aboutme" ref={aboutHeadingRef}>About Gym</div>
        
        <div className="about-section" >
            <div className="about-content" ref={aboutContentRef}>
            <div className="about-image"><img src="./aboutsectionpic1.jpg" alt="" className="about-img" /></div>
            <div className="about-details">
                <div className="about-title">Welcome to Pulse Fitness</div>
                <div className="about-description">Pulse Fitness is more than just a room filled with iron and machines it’s a modern-day arena where intent meets action. It is a dedicated space designed to strip away the noise of the outside world, allowing you to focus entirely on personal progression, strength, and resilience. From the sharp clink of free weights to the rhythmic hum of the cardio deck, the environment at Pulse Fitness is engineered to push you past comfort zones and elevate your baseline.</div>
            </div>
        </div>
        
        
        </div>
        
        <div className="exercise-section">
            <div className="aboutme">Your health is our priority</div>
            <div className="exercise-photos" ref={exerciseRef}>
                <div className="photos-details">
                    <div className="exercise-image">
                        <img src="./crossover.png" alt="" className="exercise-img" />
                        <div className="phototags">Improve strength, mobility, and everyday performance with dynamic full-body workouts.</div>
                    </div>
                </div>
                <div className="photos-details">
                    <div className="exercise-image">
                        <img src="./personaltraining.png" alt="" className="exercise-img" />
                        <div className="phototags">Train one-on-one with certified coaches who build plans around your goals and progress.</div>
                    </div>
                    
                </div>
                <div className="photos-details">
                    <div className="exercise-image">
                        <img src="./womendoingexercise.png" alt="" className="exercise-img" />
                        <div className="phototags">High-intensity workouts designed to build endurance, power, and mental resilience.</div>
                    </div>
                    
                </div>
            </div>
        </div>   
        <div className="happiness-section">
  <div className="happiness-header">
    <p className="happiness-tag">Our Progress</p>
    <h2>Results That Speak</h2>
  </div>

  <div className="happiness-stats" ref={statsRef}>
    <div className="stat-card">
      <h3>500+</h3>
      <p>Happy Members</p>
    </div>

    <div className="stat-card">
      <h3>20+</h3>
      <p>Expert Trainers</p>
    </div>

    <div className="stat-card">
      <h3>12+</h3>
      <p>Years Experience</p>
    </div>

    <div className="stat-card">
      <h3>98%</h3>
      <p>Satisfaction Rate</p>
    </div>
  </div>
</div>    

        </>
    )
}