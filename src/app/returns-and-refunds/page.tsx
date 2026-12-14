import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Returns & Refunds | Ssuxuluxe Hair",
  description:
    "Learn about Ssuxuluxe Hair's return, exchange, and refund policy.",
};

export default function ReturnsAndRefundsPage() {
  return (
    <main>
      <Navbar />
      <div className="policy-page" >
      <div className="policy-container">
        <span className="policy-label">SSUXULUXE HAIR</span>

        <h1>Returns & Refunds</h1>

        <p className="policy-updated">
          Last updated: December 2026
        </p>

        <section>
          <h2>1. Our Return Policy</h2>
          <p>
            At Ssuxuluxe Hair, we want you to be happy with your purchase.
            If you are not completely satisfied, you may request a return
            or exchange within 7 days of receiving your order, provided
            the product meets our return conditions.
          </p>
        </section>

        <section>
          <h2>2. Return Eligibility</h2>
          <p>
            To qualify for a return or exchange, products must meet all
            the following conditions:
          </p>

          <ul>
            <li>The return request must be submitted within 7 days of delivery.</li>
            <li>The product must be unused and unworn.</li>
            <li>The product must remain in its original packaging.</li>
            <li>The product must not have been altered, washed, or otherwise modified.</li>
          </ul>

          <p>
            Products that do not meet these conditions may not qualify
            for a standard return or exchange.
          </p>
        </section>

        <section>
          <h2>3. Non-Returnable Products</h2>
          <p>
            For hygiene and product-care reasons, hair products that have
            been worn, used, washed, altered, or removed from their
            original condition are not eligible for standard returns.
          </p>
        </section>

        <section>
          <h2>4. Damaged, Defective, or Incorrect Orders</h2>
          <p>
            If you receive a damaged, defective, or incorrect product,
            please contact us within 7 days of delivery.
          </p>

          <p>
            Include your order number and clear photographs of the
            product where applicable. We will review your request and
            work with you toward an appropriate resolution.
          </p>
        </section>

        <section>
          <h2>5. How to Request a Return</h2>
          <p>
            To request a return or exchange, contact our customer
            support team with:
          </p>

          <ul>
            <li>Your order number.</li>
            <li>The product you wish to return.</li>
            <li>The reason for your request.</li>
            <li>Photographs of the product, where applicable.</li>
          </ul>

          <p>
            Please wait for confirmation and return instructions from
            our team before sending any product back.
          </p>
        </section>

        <section>
          <h2>6. Refunds</h2>
          <p>
            Once an eligible returned product has been received and
            inspected, we will notify you of the outcome of your request.
          </p>

          <p>
            If a refund is approved, the refund method and processing
            details will be communicated to you.
          </p>
        </section>
        <section>
  <h2>7. Return Shipping Costs</h2>

  <p>
    For returns resulting from a change of mind or an incorrect
    order placed by the customer, the customer is responsible
    for the return shipping costs.
  </p>

  <p>
    If a product is damaged, defective, or incorrect due to an
    error on our part, Ssuxuluxe Hair will cover the reasonable
    return shipping costs.
  </p>

  <p>
    Please contact our support team before returning any
    product so we can provide the appropriate instructions.
  </p>
</section>

        <section>
          <h2>8. Exchanges</h2>
          <p>
            Exchanges may be requested within 7 days of delivery,
            provided the product meets our return eligibility conditions.
            Exchange requests are subject to product availability.
          </p>
        </section>

        <section>
          <h2>9. Contact Us</h2>
          <p>
            If you have questions about returns, exchanges, or refunds,
            please visit our{" "}
            <a href="/contact">Contact Us</a> page.
          </p>
        </section>
      </div>
      </div>
      <Footer />
    </main>
  );
}