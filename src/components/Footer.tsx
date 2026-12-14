 import ScrollReveal from "./scrollReveal";
 import {FacebookIcon, InstagramIcon, TikTokIcon, PinterestIcon, } from "./SocialIcons";

export default function Footer() {
return (
      <footer className="footer" id="contact">
    <div className="footer-container">
    {/* Brand */}
    <ScrollReveal delay={200}>
      <div className="footer-brand">
        <a href="/" className="logo">
          <div className="footer-icon">
            <img
              src="/ssuxuluxe_hair.svg"
              alt="Ssuxuluxe Hair"
            />
          </div>
        </a>
        <p className="footer-tagline">
          Your beauty. Your confidence. Your crown.
        </p>
        <p className="footer-description">
          Discover luxury hair designed to elevate your beauty,
          confidence and individuality.
        </p>
      </div>
    </ScrollReveal>
    {/* Customer Care */}
    <ScrollReveal delay={300}>
      <div className="footer-column">
        <h3>Customer Care</h3>
        <ul>
          <li><a href="/contact">Contact Us</a></li>
          <li><a href="/contact#faq">Frequently Asked Questions</a></li>
          <li><a href="/shipping-and-delivery">Shipping & Delivery Policy</a></li>
          <li><a href="/returns-and-refunds">Returns & Refunds Policy</a></li>
        </ul>
      </div>
    </ScrollReveal>
    {/* Information */}
    <ScrollReveal delay={400}>
      <div className="footer-column">
        <h3>Information</h3>
        <ul>
          <li><a href="/terms-and-conditions">Terms of service</a></li>
          <li><a href="/privacy-policy">Privacy Policy</a></li>
          <li><a href="/cookies-policy">Cookie Policy</a></li>
        </ul>
      </div>
    </ScrollReveal>
    {/* Social Media */}
    <ScrollReveal delay={500}>
      <div className="footer-column">
        <h3>Follow Us</h3>
        <a href="https://www.instagram.com/ssuxu_luxury_hair/" target="_blank" rel="noopener noreferrer" className="footer-icons"> 
         <InstagramIcon size={20} /></a>
         <a href="#" target="_blank" rel="noopener noreferrer" className="footer-icons">
          <FacebookIcon size={20} /></a>
          <a href="#" target="_blank" rel="noopener noreferrer" className="footer-icons"> 
            <TikTokIcon size={20} /></a>
           <a href="#" target="_blank" rel="noopener noreferrer" className="footer-icons">
            <PinterestIcon size={20} /></a>
      </div>
    </ScrollReveal>
  </div>
  <div className="footer-bottom">
    <p>
      © 2026 Ssuxuluxe Hair. All rights reserved.
    </p>
  </div>
</footer>

);
}