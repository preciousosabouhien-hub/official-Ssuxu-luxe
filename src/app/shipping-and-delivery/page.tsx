import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Shipping & Delivery | Ssuxuluxe Hair",
  description:
    "Learn about order processing, shipping methods and delivery information at Ssuxuluxe Hair.",
};

export default function ShippingDelivery() {
  return (
    <main >
      <Navbar />
      <div className="policy-page">
      <div className="policy-container">

        <span className="policy-label">SSUXULUXE HAIR</span>

        <h1>Shipping & Delivery</h1>

        <p className="policy-updated">
          Last updated: December 2026
        </p>

        <section>
          <h2>1. Order Processing</h2>
          <p>
            Once your order has been successfully submitted,
            you will receive an order confirmation email.
          </p>
          <p>
            Orders are reviewed and prepared for dispatch.
            Processing times may vary depending on product
            availability and order requirements.
          </p>
        </section>

        <section>
          <h2>2. Shipping Methods</h2>
          <p>
            We offer available shipping options during
            checkout. Depending on your delivery location,
            different shipping methods may be available.
          </p>
          <p>
            The applicable shipping fee and available
            delivery options will be displayed during
            checkout before you submit your order.
          </p>
        </section>

        <section>
          <h2>3. Delivery Timeframes</h2>
          <p>
            Delivery timeframes may vary depending on
            your location, selected shipping method,
            product availability and courier operations.
          </p>
          <p>
            Any estimated delivery timeframe provided
            during checkout is an estimate and not
            a guaranteed delivery date.
          </p>
        </section>

        <section>
          <h2>4. Order Tracking</h2>
          <p>
            Where tracking information is available,
            customers may receive shipping updates
            through their order notification emails.
          </p>
          <p>
            Please allow time for tracking information
            to become available after dispatch.
          </p>
        </section>

        <section>
          <h2>5. Shipping Address</h2>
          <p>
            Customers are responsible for providing
            accurate and complete delivery information
            when placing an order.
          </p>
          <p>
            Please contact us as soon as possible if
            you notice an error in your shipping address.
            Address changes may not be possible after
            an order has been dispatched.
          </p>
        </section>

        <section>
          <h2>6. Delivery Issues</h2>
          <p>
            If your order is delayed, marked as delivered
            but has not been received, or encounters
            another delivery issue, please contact
            our customer support team.
          </p>
          <p>
            We will work with the applicable delivery
            service to investigate the issue.
          </p>
        </section>

        <section>
          <h2>7. Shipping Fees</h2>
          <p>
            Shipping fees depend on the delivery method
            and destination. The applicable fee will
            be communicated during checkout before
            order submission.
          </p>
        </section>

        <section>
          <h2>8. Contact Us</h2>
          <p>
            If you have questions about your delivery,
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