import ScrollReveal from "@/components/scrollReveal";

export default function ContactFaq() {
  return (
    <section className="contact-faq" id="faq">
      <ScrollReveal delay={200}>
        <p className="contact-eyebrow">NEED MORE INFORMATION?</p>
      </ScrollReveal>

      <ScrollReveal delay={300}>
        <h2>Frequently Asked Questions</h2>
      </ScrollReveal>

      <div className="faq-list">
        <ScrollReveal delay={400}>
          <details>
            <summary>How long does shipping take?</summary>
            <p>
              Delivery timelines depend on your location, selected
              shipping method, and product availability. Please check
              the Shipping & Delivery page for more information.
            </p>
          </details>
        </ScrollReveal>

        <ScrollReveal delay={500}>
          <details>
            <summary>Do you offer international shipping?</summary>
            <p>
              Available shipping destinations may vary. Please contact
              our customer support team to confirm whether we deliver
              to your location.
            </p>
          </details>
        </ScrollReveal>

        <ScrollReveal delay={600}>
          <details>
            <summary>Can I customize my wig?</summary>
            <p>
              Some products offer different lengths, lace types,
              densities, and colours. Check the available options
              on the product page or contact our team for assistance.
            </p>
          </details>
        </ScrollReveal>

        <ScrollReveal delay={700}>
          <details>
            <summary>How can I check my order status?</summary>
            <p>
              You will receive email updates as your order is processed
              and shipped. You can also contact our support team with
              your order number for assistance.
            </p>
          </details>
        </ScrollReveal>

        <ScrollReveal delay={800}>
          <details>
            <summary>What is your return policy?</summary>
            <p>
              You may request a return or exchange within 7 days
              of delivery. Products must be unused, unworn, and
              in their original packaging. Please read our
              Returns & Refunds policy for full details.
            </p>
          </details>
        </ScrollReveal>

        <ScrollReveal delay={900}>
          <details>
            <summary>What if I receive a damaged or incorrect item?</summary>
            <p>
              Please contact us within 7 days of delivery with your
              order number and clear photographs of the item.
              Our team will review the issue and assist you.
            </p>
          </details>
        </ScrollReveal>

        <ScrollReveal delay={1000}>
          <details>
            <summary>Who pays for return shipping?</summary>
            <p>
              Customers cover return shipping for change-of-mind
              returns or incorrect orders placed by the customer.
              Ssuxuluxe Hair covers reasonable return shipping costs
              for damaged, defective, or incorrect products.
            </p>
          </details>
        </ScrollReveal>

        <ScrollReveal delay={1100}>
          <details>
            <summary>How can I contact customer support?</summary>
            <p>
              Visit our Contact page to reach our customer support
              team. Please include your order number when asking
              about an existing order.
            </p>
          </details>
        </ScrollReveal>
      </div>
    </section>
  );
}