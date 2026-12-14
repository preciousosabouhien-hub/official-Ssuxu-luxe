import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms & Conditions | Ssuxuluxe Hair",
  description:
    "Read the terms and conditions governing purchases and use of the Ssuxuluxe Hair website.",
};

export default function TermsAndConditions() {
  return (
    <main>
       <Navbar />
    <div className="policy-page">
     
      <div className="policy-container">

        <span className="policy-label">SSUXULUXE HAIR</span>

        <h1>Terms of service</h1>

        <p className="policy-updated">
          Last updated: December 2026
        </p>

        <section>
          <h2>1. Introduction</h2>
          <p>
            Welcome to Ssuxuluxe Hair. These Terms 
            govern your access to and use of our website and
            the purchase of products through our online store.
          </p>
          <p>
            By accessing our website or placing an order,
            you agree to these Terms and Conditions.
          </p>
        </section>

        <section>
          <h2>2. Products and Descriptions</h2>
          <p>
            We aim to ensure that product descriptions,
            photographs, prices and availability information
            are accurate and up to date.
          </p>
          <p>
            However, slight variations in product appearance,
            colour or presentation may occur due to lighting,
            photography and display settings.
          </p>
          <p>
            Product availability may change without notice.
          </p>
        </section>

        <section>
          <h2>3. Pricing and Orders</h2>
          <p>
            All product prices are displayed in the currency
            indicated on our website.
          </p>
          <p>
            When you submit an order, you are making a request
            to purchase the selected products.
          </p>
          <p>
            You will receive an order confirmation email
            after successful order submission. This confirms
            that your order has been received, but does not
            necessarily mean that it has been dispatched.
          </p>
          <p>
            We reserve the right to correct pricing errors,
            cancel orders where necessary and contact customers
            regarding issues affecting their orders.
          </p>
        </section>

        <section>
          <h2>4. Customer Information</h2>
          <p>
            You agree to provide accurate and complete
            information when placing an order, including
            your name, email address, phone number and
            delivery address.
          </p>
          <p>
            We are not responsible for delivery problems
            resulting from incorrect or incomplete
            information supplied by customers.
          </p>
        </section>

        <section>
          <h2>5. Payment</h2>
          <p>
            Available payment methods and payment instructions
            will be displayed on our website when payment
            services are introduced.
          </p>
          <p>
            Orders may remain pending payment until an
            applicable payment process has been completed.
          </p>
        </section>

        <section>
          <h2>6. Shipping and Delivery</h2>
          <p>
            We aim to process and dispatch orders within
            the applicable processing periods.
          </p>
          <p>
            Delivery times may vary depending on the
            customer's location, shipping method and
            delivery service.
          </p>
          <p>
            Customers can review additional delivery
            information on our{" "}
            <a href="/shipping-and-delivery">
              Shipping & Delivery
            </a>{" "}
            page.
          </p>
        </section>

        <section>
          <h2>7. Returns and Refunds</h2>
          <p>
            Returns, exchanges and refund requests are
            subject to our applicable returns and refunds
            policy and any rights available under
            applicable consumer protection laws.
          </p>
          <p>
            Please review our{" "}
            <a href="/returns-and-refunds">
              Returns & Refunds
            </a>{" "}
            page for further information.
          </p>
        </section>

        <section>
          <h2>8. Intellectual Property</h2>
          <p>
            All website content, including text, images,
            graphics, logos, branding and product
            presentations, belongs to Ssuxuluxe Hair
            or its respective rights holders unless
            otherwise stated.
          </p>
          <p>
            You may not reproduce, distribute, modify
            or commercially use our content without
            prior written permission.
          </p>
        </section>

        <section>
          <h2>9. Website Use</h2>
          <p>
            You agree not to misuse our website, interfere
            with its operation, attempt unauthorized access
            or engage in fraudulent activities.
          </p>
          <p>
            We reserve the right to restrict access where
            misuse or suspicious activity is identified.
          </p>
        </section>

        <section>
          <h2>10. Limitation of Liability</h2>
          <p>
            To the extent permitted by applicable law,
            Ssuxuluxe Hair shall not be responsible for
            indirect or consequential losses arising
            from the use of our website or products.
          </p>
          <p>
            Nothing in these Terms excludes or limits
            liability that cannot legally be excluded
            or limited.
          </p>
        </section>

        <section>
          <h2>11. Privacy</h2>
          <p>
            Your use of our website is also subject
            to our{" "}
            <a href="/privacy-policy">
              Privacy Policy
            </a>
            , which explains how we collect and
            handle personal information.
          </p>
        </section>

        <section>
          <h2>12. Changes to These Terms</h2>
          <p>
            We may update these Terms and Conditions
            from time to time. Updated terms will be
            published on this page with a revised
            update date.
          </p>
          <p>
            Your continued use of our website after
            changes are published will be subject
            to the updated terms, to the extent
            permitted by applicable law.
          </p>
        </section>

        <section>
          <h2>13. Contact Us</h2>
          <p>
            If you have questions about these Terms
            and Conditions, please contact us through
            our <a href="/contact">Contact Us</a> page.
          </p>
        </section>

      </div>
      </div>
      <Footer/>
    </main>
  );
}