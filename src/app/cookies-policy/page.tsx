import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Cookie Policy | Ssuxuluxe Hair",
  description: "Learn how Ssuxuluxe Hair uses cookies and manages your privacy preferences.",
};

export default function CookiePolicy() {
  return (
    <main >
            <Navbar />
      <div className="policy-page">
      <div className="policy-container">

        <span className="policy-label">SSUXULUXE HAIR</span>

        <h1>Cookie Policy</h1>

        <p className="policy-updated">
          Last updated: December 2026
        </p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            At Ssuxuluxe Hair, we value your privacy and are committed
            to providing a transparent and secure shopping experience.
            This Cookie Policy explains how cookies and similar
            technologies may be used when you visit our website.
          </p>
        </section>

        <section>
          <h2>2. What Are Cookies?</h2>
          <p>
            Cookies are small text files stored on your device when
            you visit a website. They help websites remember
            preferences, maintain functionality and understand
            how visitors interact with their pages.
          </p>
        </section>

        <section>
          <h2>3. Types of Cookies</h2>

          <h3>Essential Cookies</h3>
          <p>
            These are necessary for basic website functionality,
            including shopping cart operations, checkout and
            security-related features.
          </p>

          <h3>Analytics Cookies</h3>
          <p>
            These may help us understand how visitors interact
            with our website so we can improve our services
            and shopping experience.
          </p>

          <h3>Marketing Cookies</h3>
          <p>
            These may be used to support advertising and
            promotional activities, including showing relevant
            content to visitors.
          </p>
        </section>

        <section>
          <h2>4. Managing Your Cookie Preferences</h2>
          <p>
            When you first visit our website, you can choose to
            accept all cookies, reject non-essential cookies
            or customize your preferences.
          </p>

          <p>
            Essential cookies cannot be disabled through our
            consent preferences because they support the basic
            operation of our website.
          </p>
        </section>

        <section>
          <h2>5. Third-Party Cookies</h2>
          <p>
            Certain services integrated into our website may use
            their own cookies or similar technologies. Their use
            is subject to the privacy policies of those providers.
          </p>
        </section>

        <section>
          <h2>6. Changes to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time
            to reflect changes in our website, services or
            applicable privacy requirements.
          </p>
        </section>

        <section>
          <h2>7. Contact Us</h2>
          <p>
            If you have questions about this Cookie Policy or
            our privacy practices, please contact us through
            our <a href="/contact">Contact Us</a> page.
          </p>
        </section>

      </div>
      <Footer />
      </div>
    </main>
  );
}