import './footer.css'
export function Footer(){
    return(
        <>
        <footer className="footer">
  <div className="footer-container">

    <div className="footer-brand">
      <img src="/Plog.png" alt="Pulse Fitness Logo" className="footer-logo" />
      <h3>Pulse Fitness</h3>
      <p>Train smarter. Live stronger.</p>
    </div>

    <div className="footer-links">
      <h4>Quick Links</h4>

      <a href="#hero">Home</a>
      <a href="#programs">Programs</a>
      <a href="#results">Results</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-contact">
      <h4>Contact</h4>

      <p>+91 98765 43210</p>
      <p>hello@pulsefitness.com</p>
      <p>Greater Noida, India</p>
    </div>

  </div>

  <div className="footer-bottom">
    © 2026 Pulse Fitness. All rights reserved.
  </div>
</footer>
        </>
    )
    
}