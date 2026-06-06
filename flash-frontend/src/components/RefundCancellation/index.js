import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiRefreshCw } from "react-icons/fi";
import "./index.css";

export default function RefundCancellationPolicy() {
  const navigate = useNavigate();

  return (
    <div className="refund-page">

      {/* HEADER */}
      <div className="refund-header">

        <button
          className="refund-back-btn"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft size={22} />
        </button>

        <div>
          <h1 className="refund-title">
            Refund & Cancellation Policy
          </h1>

          <p className="refund-subtitle">
            Last updated: May 19, 2026
          </p>
        </div>

      </div>

      {/* HERO */}
      {/* <div className="refund-hero">

        <div className="refund-icon">
          <FiRefreshCw />
        </div>

        <h2>Refund & Cancellation</h2>

        <p>
          This policy explains how cancellations and refunds
          are handled for EV charging sessions on Drivault /
          Rivot Motors.
        </p>

      </div> */}

      {/* CONTENT */}
      <div className="refund-card">

<section className="privacy-section">
  <h3>1. Refund & Cancellation Policy</h3>

  <p>
    This Refund & Cancellation Policy explains the conditions under which
    refunds may be issued for FlashCharge EV charging services.
  </p>
</section>

<section className="privacy-section">
  <h3>2. Prepaid Charging Service</h3>

  <p>
    FlashCharge operates on a prepaid charging model. Users are required to
    complete payment before a charging session can begin.
  </p>

  <p>
    Charging may be purchased based on amount, time, or other charging options
    available at the selected charging station.
  </p>
</section>

<section className="privacy-section">
  <h3>3. Cancellation Policy</h3>

  <p>
    Once a charging session has been successfully initiated, the transaction
    cannot be cancelled.
  </p>

  <p>
    However, users may be eligible for a full or partial refund in situations
    where the charging service cannot be delivered as intended.
  </p>
</section>

<section className="privacy-section">
  <h3>4. Refund Eligibility</h3>

  <p>
    Users may be eligible for a full or partial refund in the following cases:
  </p>

  <ul>
    <li>Charger malfunction or hardware failure</li>
    <li>Power outage during charging</li>
    <li>Network or communication failure</li>
    <li>Technical issues preventing charging completion</li>
    <li>Charging session ending before the purchased service is delivered</li>
    <li>Verified system or operational errors</li>
  </ul>
</section>

<section className="privacy-section">
  <h3>5. Refund Calculation</h3>

  <p>
    Refunds are calculated based on the unused or undelivered portion of the
    charging service.
  </p>

  <p>
    Examples:
  </p>

  <ul>
    <li>If ₹500 is paid and charging worth ₹500 is delivered, no refund applies.</li>
    <li>If ₹500 is paid and charging worth ₹400 is delivered, the remaining ₹100 may be eligible for refund.</li>
    <li>If charging fails completely after payment, the full amount may be eligible for refund.</li>
  </ul>
</section>

<section className="privacy-section">
  <h3>6. Refund Verification</h3>

  <p>
    All refunds are subject to verification by the FlashCharge support team.
  </p>

  <p>
    FlashCharge may review charging session logs, transaction records,
    charger status information, and operational data before approving a refund.
  </p>
</section>

<section className="privacy-section">
  <h3>7. Refund Processing</h3>

  <p>
    Approved refunds are processed manually by FlashCharge.
  </p>

  <p>
    Refunds will be credited to the original payment method used during the
    transaction whenever possible.
  </p>
</section>

<section className="privacy-section">
  <h3>8. Refund Timeline</h3>

  <p>
    Once approved, refunds are generally processed within 5 to 10 business days.
  </p>

  <p>
    Actual credit timelines may vary depending on the customer's bank,
    card issuer, UPI provider, or payment service provider.
  </p>
</section>

<section className="privacy-section">
  <h3>9. Non-Refundable Situations</h3>

  <p>
    Refunds may not be provided in the following situations:
  </p>

  <ul>
    <li>The purchased charging service has been fully delivered.</li>
    <li>Charging session records confirm successful completion.</li>
    <li>Fraudulent, abusive, or unauthorized activity is detected.</li>
    <li>False refund claims are submitted.</li>
  </ul>
</section>

{/* <section className="privacy-section">
  <h3>10. Contact Us</h3>

  <div className="contact-box">
    <p><strong>FlashCharge</strong></p>

    <p>
              1st Cross, 1st Main, 
              Sadashiv Nagar, Belagavi India
            </p>

            <p>Email: support@rivotmotors.com</p>

            <p>Phone:+91 8988984646</p>
  </div>
</section> */}



      </div>

    </div>
  );
}