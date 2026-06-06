import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiFileText } from "react-icons/fi";
import "./index.css";

export default function TermsAndConditions() {
  const navigate = useNavigate();

  return (
    <div className="terms-page">

      {/* HEADER */}
      <div className="terms-header">

        <button
          className="terms-back-btn"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft size={22} />
        </button>

        <div>
          <h1 className="terms-title">Terms & Conditions</h1>
          <p className="terms-subtitle">
            Last updated: May 19, 2026
          </p>
        </div>

      </div>

      {/* HERO */}
      {/* <div className="terms-hero">

        <div className="terms-icon">
          <FiFileText />
        </div>

        <h2>Usage Terms</h2>

        <p>
          By using the Drivault / Rivot Motors EV charging platform,
          you agree to the following terms and conditions.
        </p>

      </div> */}

      {/* CONTENT */}
      <div className="terms-card">

<section className="privacy-section">
  <h3>1. Acceptance of Terms</h3>

  <p>
    By accessing or using FlashCharge EV charging services, you agree to be
    bound by these Terms and Conditions. If you do not agree with any part of
    these terms, you should not use the service.
  </p>
</section>

<section className="privacy-section">
  <h3>2. About FlashCharge</h3>

  <p>
    FlashCharge provides QR-code-based electric vehicle (EV) charging services
    that allow users to initiate charging sessions, make payments, and access
    charging infrastructure through a web-based platform.
  </p>
</section>

<section className="privacy-section">
  <h3>3. Eligibility</h3>

  <p>
    Users must be legally capable of entering into binding transactions and
    must use a compatible electric vehicle and charging connector supported by
    the charging station.
  </p>
</section>

<section className="privacy-section">
  <h3>4. Charging Process</h3>

  <p>
    To start a charging session, users must:
  </p>

  <ul>
    <li>Scan the QR code displayed on the charging station</li>
    <li>Select an available charging option</li>
    <li>Complete payment through the payment gateway</li>
    <li>Connect their vehicle correctly to the charger</li>
  </ul>

  <p>
    Charging will begin only after successful payment confirmation and charger
    availability.
  </p>
</section>

<section className="privacy-section">
  <h3>5. Charging Options</h3>

  <p>
    Depending on charger availability and configuration, users may select:
  </p>

  <ul>
    <li>Amount-Based Charging</li>
    <li>Time-Based Charging</li>
    <li>Range-Based Charging</li>
  </ul>

  <p>
    Available charging options may vary by charging station.
  </p>
</section>

<section className="privacy-section">
  <h3>6. Payments</h3>

  <p>
    All charging sessions are prepaid. Users must complete payment before a
    charging session can begin.
  </p>

  <p>
    Payments are processed securely through Zaakpay and associated payment
    service providers.
  </p>

  <p>
    FlashCharge does not store sensitive payment information such as card
    numbers, CVV numbers, UPI PINs, or banking passwords.
  </p>
</section>

<section className="privacy-section">
  <h3>7. Charging Session Completion</h3>

  <p>
    A charging session may end when:
  </p>

  <ul>
    <li>The selected charging amount is consumed</li>
    <li>The selected charging duration is completed</li>
    <li>The selected charging target is achieved</li>
    <li>The vehicle stops accepting charge</li>
    <li>The user manually stops charging</li>
    <li>A technical interruption occurs</li>
  </ul>
</section>

<section className="privacy-section">
  <h3>8. Refunds</h3>

  <p>
    If a charging session cannot be fully delivered due to charger faults,
    power interruptions, communication failures, network issues, or other
    verified technical problems, users may be eligible for a partial or full
    refund.
  </p>

  <p>
    Refund amounts are calculated based on the undelivered portion of the
    charging service.
  </p>

  <p>
    All refund requests are subject to verification and review by the
    FlashCharge support team.
  </p>

  <p>
    Approved refunds are processed manually and credited to the original
    payment method used during the transaction.
  </p>
</section>

<section className="privacy-section">
  <h3>9. User Responsibilities</h3>

  <ul>
    <li>Use the charger safely and responsibly</li>
    <li>Follow all instructions displayed on the charging station</li>
    <li>Ensure proper connection of the charging cable</li>
    <li>Avoid damaging charging equipment</li>
    <li>Comply with applicable laws and regulations</li>
  </ul>
</section>

<section className="privacy-section">
  <h3>10. Service Availability</h3>

  <p>
    FlashCharge strives to maintain reliable charging services; however,
    uninterrupted availability cannot be guaranteed.
  </p>

  <p>
    Charging services may be temporarily unavailable due to maintenance,
    technical issues, connectivity problems, power outages, or circumstances
    beyond our reasonable control.
  </p>
</section>

<section className="privacy-section">
  <h3>11. Limitation of Liability</h3>

  <p>
    FlashCharge shall not be liable for indirect, incidental, special, or
    consequential damages arising from the use or inability to use charging
    services, except where required by applicable law.
  </p>

  <p>
    FlashCharge is not responsible for vehicle-related issues, battery
    conditions, manufacturer limitations, or damage caused by improper use of
    charging equipment.
  </p>
</section>

<section className="privacy-section">
  <h3>12. Changes to Terms</h3>

  <p>
    FlashCharge reserves the right to modify these Terms and Conditions at any
    time. Updated versions will be published on this page and become effective
    upon publication.
  </p>
</section>

<section className="privacy-section">
  <h3>13. Governing Law</h3>

  <p>
    These Terms and Conditions shall be governed and interpreted in accordance
    with the laws of India. Any disputes shall be subject to the jurisdiction
    of the competent courts in Karnataka, India.
  </p>
</section>

<section className="privacy-section">
  <h3>14. Contact Us</h3>

  <div className="contact-box">
    {/* <p><strong>FlashCharge</strong></p> */}
            <p>
              1st Cross, 1st Main, 
              Sadashiv Nagar, Belagavi India
            </p>

            <p>Email: support@rivotmotors.com</p>

            <p>Phone:+91 8988984646</p>
  </div>
</section>



      </div>

    </div>
  );
}