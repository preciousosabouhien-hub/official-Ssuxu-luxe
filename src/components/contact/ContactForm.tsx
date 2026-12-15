"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    setSubmitted(false);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      order: formData.get("order"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to send your message. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact">
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your full name"
            required
            maxLength={100}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Your email address"
            required
            maxLength={254}
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="order">Order Number (optional)</label>
        <input
          id="order"
          name="order"
          type="text"
          placeholder="Enter your order number"
          maxLength={50}
        />
      </div>

      <div className="form-group">
        <label htmlFor="subject">Subject</label>
        <select id="subject" name="subject" required defaultValue="">
          <option value="" disabled>
            Select an enquiry type
          </option>
          <option value="Product Enquiry">Product Enquiry</option>
          <option value="Order Status">Order Status</option>
          <option value="Shipping">Shipping and Delivery</option>
          <option value="Returns">Returns and Exchanges</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="message">Your Message</label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="How can we help you?"
          required
          maxLength={5000}
        />
      </div>

      <button
        type="submit"
        className="contact-submit"
        disabled={loading}
      >
        {loading ? "Sending..." : "Send Message"}
      </button>

      {submitted && (
        <p className="form-success" role="status">
          Thank you for reaching out! We will respond to you as soon as possible.
        </p>
      )}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form></section>
  );
}