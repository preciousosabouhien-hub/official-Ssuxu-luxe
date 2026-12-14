import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy | Ssuxuluxe Hair",
  description:
    "Learn how Ssuxuluxe Hair collects, uses, stores and protects your personal information.",
};

export default function PrivacyPolicy() {
  return (<main>
        <Navbar />
    <div className="policy-page">
      <div className="policy-container">

        <span className="policy-label">SSUXULUXE HAIR</span>

        <h1>Privacy Policy</h1>

        <p className="policy-updated">
          Last updated: December 2026
        </p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            At Ssuxuluxe Hair, your privacy is important to us.
            This Privacy Policy explains how we collect, use,
            store and protect your personal information when
            you visit our website or purchase products from us.
          </p>
          <p>
            By using our website, you acknowledge the practices
            described in this policy.
          </p>
        </section>

        <section>
          <h2>2. Information We Collect</h2>
          <p>
            When you use our website or place an order, we may
            collect the following information:
          </p>

          <ul>
            <li>Your first and last name.</li>
            <li>Your email address.</li>
            <li>Your phone number.</li>
            <li>Your shipping address and delivery details.</li>
            <li>Your order details and purchase history.</li>
            <li>Information about how you interact with our website,
              where applicable.</li>
          </ul>
        </section>

        <section>
          <h2>3. How We Use Your Information</h2>
          <p>
            We use the information collected for purposes including:
          </p>

          <ul>
            <li>Processing and managing customer orders.</li>
            <li>Arranging product delivery.</li>
            <li>Sending order confirmations and delivery updates.</li>
            <li>Responding to customer enquiries.</li>
            <li>Maintaining and improving our website.</li>
            <li>Preventing fraudulent or unauthorized activities.</li>
            <li>Meeting applicable legal obligations.</li>
          </ul>
        </section>

        <section>
          <h2>4. How We Store and Process Information</h2>
          <p>
            We use third-party service providers to operate
            our online store and provide our services.
          </p>

          <h3>Supabase</h3>
          <p>
            We use Supabase to manage our store database,
            customer records, product information and order
            information.
          </p>

          <h3>Resend</h3>
          <p>
            We use Resend to send transactional emails,
            including order confirmations and order status
            notifications.
          </p>

          <h3>Vercel</h3>
          <p>
            Our website is hosted using Vercel. Website hosting
            and infrastructure services may involve the processing
            of technical information necessary to operate and
            secure the website.
          </p>
        </section>

        <section>
          <h2>5. Sharing Your Information</h2>
          <p>
            We do not sell your personal information.
            We may share relevant information with trusted
            service providers when necessary to operate our
            store, process orders, provide customer support
            or arrange deliveries.
          </p>
          <p>
            We may also disclose information where required
            by applicable law or to protect our legal rights.
          </p>
        </section>

        <section>
          <h2>6. Payment Information</h2>
          <p>
            Our payment processing arrangements may change
            as our store develops. Where third-party payment
            providers are introduced, their handling of payment
            information will be governed by their applicable
            privacy policies and security practices.
          </p>
        </section>

        <section>
          <h2>7. Cookies and Similar Technologies</h2>
          <p>
            Our website may use cookies and similar technologies
            to support essential website functionality and,
            where enabled with appropriate consent, analytics
            and marketing activities.
          </p>
          <p>
            You can learn more about how we use cookies and
            manage your preferences in our{" "}
            <a href="/cookie-policy">Cookie Policy</a>.
          </p>
        </section>

        <section>
          <h2>8. Data Security</h2>
          <p>
            We take reasonable technical and organizational
            measures to protect personal information against
            unauthorized access, loss, misuse or disclosure.
          </p>
          <p>
            However, no method of electronic storage or
            transmission over the internet can be guaranteed
            to be completely secure.
          </p>
        </section>

        <section>
          <h2>9. Data Retention</h2>
          <p>
            We retain personal information for as long as
            reasonably necessary to fulfil the purposes
            described in this policy, including order
            management, customer support, legal obligations
            and legitimate business requirements.
          </p>
        </section>

        <section>
          <h2>10. Your Privacy Rights</h2>
          <p>
            Depending on your location and applicable privacy
            laws, you may have rights to:
          </p>

          <ul>
            <li>Request access to your personal information.</li>
            <li>Request correction of inaccurate information.</li>
            <li>Request deletion of eligible personal information.</li>
            <li>Object to or restrict certain processing activities.</li>
            <li>Withdraw consent where processing is based on consent.</li>
          </ul>

          <p>
            To make a privacy-related request, please contact us
            through our <a href="/contact">Contact Us</a> page.
          </p>
        </section>

        <section>
          <h2>11. Children's Privacy</h2>
          <p>
            Our website is not intended to knowingly collect
            personal information from children without
            appropriate authorization where required by law.
          </p>
          <p>
            If you believe a child has provided us with
            personal information improperly, please contact us.
          </p>
        </section>

        <section>
          <h2>12. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy from time to time
            to reflect changes in our services, business
            practices or applicable legal requirements.
          </p>
            <p>
            Any updates will be published on this page with
            a revised update date.
          </p>
        </section>

        <section>
          <h2>13. Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy
            or how we handle your personal information,
            please contact us through our{" "}
            <a href="/contact">Contact Us</a> page.
          </p>
        </section>

      </div>
      </div>
      <Footer />
    </main>
  );
}