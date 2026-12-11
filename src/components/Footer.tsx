 import ScrollReveal from "./scrollReveal";
 import { useEffect, useState } from "react";

const socialLinks = [
{
name: "Instagram",
href: "https://www.instagram.com/yourusername/",
},
{
name: "TikTok",
href: "https://www.tiktok.com/@yourusername",
},
{
name: "Facebook",
href: "https://www.facebook.com/yourusername",
},
{
name: "Pinterest",
href: "https://www.pinterest.com/yourusername/",
},
];

export default function Footer() {
  const [year, setYear] = useState("2026");
  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

return (
      <footer className="footer" id="contact">
    <div className="footer-container">
    {/* Brand */}
    <ScrollReveal delay={200}>
      <div className="footer-brand">
        <a href="/" className="logo">
          <div className="footer-icon">
            <img
              src="/Ssuxuluxe-hair.png"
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
          <li><a href="/faq">Frequently Asked Questions</a></li>
          <li><a href="/shipping-and-delivery">Shipping & Delivery</a></li>
          <li><a href="/returns-and-refunds">Returns & Refunds</a></li>
        </ul>
      </div>
    </ScrollReveal>
    {/* Information */}
    <ScrollReveal delay={400}>
      <div className="footer-column">
        <h3>Information</h3>
        <ul>
          <li><a href="/terms-and-conditions">Terms & Conditions</a></li>
          <li><a href="/privacy-policy">Privacy Policy</a></li>
          <li><a href="/cookie-policy">Cookie Policy</a></li>
        </ul>
      </div>
    </ScrollReveal>
    {/* Social Media */}
    <ScrollReveal delay={500}>
      <div className="footer-column">
        <h3>Follow Us</h3>
        <ul>
          {socialLinks.map((social) => (
            <li key={social.name}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </ScrollReveal>
  </div>
  <div className="footer-bottom">
    <p>
      © {year} Ssuxuluxe Hair. All rights reserved.
    </p>
  </div>
</footer>

);
}