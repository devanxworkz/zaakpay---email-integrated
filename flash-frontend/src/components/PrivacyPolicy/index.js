import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiShield } from "react-icons/fi";
import "./index.css";

export default function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="privacy-page">

      {/* HEADER */}
      <div className="privacy-header">

        <button
          className="privacy-back-btn"
          onClick={() => navigate(-1)}
        >
          <FiArrowLeft size={22} />
        </button>

        <div>
          <h1 className="privacy-title">Privacy Policy</h1>
          <p className="privacy-subtitle">
            Last updated: May 19, 2026
          </p>
        </div>
      </div>

      {/* HERO */}
      {/* <div className="privacy-hero">

        <div className="privacy-icon">
          <FiShield />
        </div>

        <h2>Your Privacy Matters</h2>

        <p>
         flashCharge is committed to protecting your
          privacy while providing a seamless EV charging experience.
        </p>

      </div> */}

      {/* CONTENT */}
      <div className="privacy-card">

      
<section className="privacy-section">
  <h3>1. About flashCharge</h3>

  <p>
    FlashCharge provides QR-code-based electric vehicle (EV) charging services.
    Users can scan a charger QR code, select a charging preference, complete
    payment securely through Zaakpay, and start charging without creating an account.
  </p>
</section>

<section className="privacy-section">
  <h3>2. Information We Collect</h3>

  <p>
    We collect only the minimum information required to provide charging services
    and process transactions.
  </p>

  <ul>
    <li>Charging Station ID</li>
    <li>Connector ID</li>
    <li>Charging Session Information</li>
    <li>Charging Duration</li>
    <li>Energy Consumed (kWh)</li>
    <li>Transaction Reference Information</li>
    <li>Payment Status Information</li>
    <li>Refund Records (where applicable)</li>
    <li>Basic Device and Browser Information</li>
  </ul>

  <p>
    FlashCharge does not store credit card numbers, debit card numbers,
    CVV numbers, UPI PINs, banking passwords, or other sensitive
    payment credentials.
  </p>
</section>

<section className="privacy-section">
  <h3>3. Guest Charging Service</h3>

  <p>
    Users may access FlashCharge charging services as guests. No account
    registration is required to initiate or complete a charging session.
  </p>
</section>

<section className="privacy-section">
  <h3>4. Payment Processing</h3>

  <p>
    Payments are securely processed through Zaakpay and its associated payment
    infrastructure providers. Sensitive payment information is processed directly
    by the payment gateway and is not stored by FlashCharge.
  </p>
</section>

<section className="privacy-section">
  <h3>5. How We Use Information</h3>

  <ul>
    <li>To initiate and manage charging sessions</li>
    <li>To verify successful payments</li>
    <li>To calculate charging consumption and session summaries</li>
    <li>To determine refund eligibility</li>
    <li>To improve charger reliability and performance</li>
    <li>To monitor charger health and operational status</li>
    <li>To prevent fraud, misuse, and unauthorized activities</li>
    <li>To provide customer support</li>
    <li>To comply with legal and regulatory obligations</li>
  </ul>
</section>

<section className="privacy-section">
  <h3>6. Refund Verification</h3>

  <p>
    If a charging session cannot be fully completed due to charger faults,
    power interruptions, communication failures, network issues, or other
    verified technical problems, FlashCharge may review charging session
    records and transaction information to determine refund eligibility.
  </p>

  <p>
    Approved refunds are processed manually by the FlashCharge support team
    and credited to the original payment method used during the transaction.
  </p>
</section>

<section className="privacy-section">
  <h3>7. Information Sharing</h3>

  <p>
    FlashCharge does not sell, rent, or trade customer information.
  </p>

  <p>
    Information may be shared only when necessary with:
  </p>

  <ul>
    <li>Payment processing partners</li>
    <li>Cloud hosting and infrastructure providers</li>
    <li>EV charging management systems</li>
    <li>Government or regulatory authorities when required by law</li>
  </ul>
</section>

<section className="privacy-section">
  <h3>8. Data Security</h3>

  <p>
    FlashCharge implements reasonable technical and organizational measures
    to protect charging session information, transaction records, and
    operational data from unauthorized access, disclosure, alteration,
    or misuse.
  </p>

  <p>
    While we take appropriate precautions, no internet-based service can
    guarantee absolute security.
  </p>
</section>

<section className="privacy-section">
  <h3>9. Cookies and Technical Logs</h3>

  <p>
    FlashCharge may use essential cookies, session identifiers, and
    technical logs necessary for website functionality, charging session
    management, payment processing, and security monitoring.
  </p>
</section>

<section className="privacy-section">
  <h3>10. Data Retention</h3>

  <p>
    Charging session records, transaction information, and refund-related
    data may be retained for operational, accounting, legal, regulatory,
    and dispute-resolution purposes as required by applicable laws and
    business requirements.
  </p>
</section>

<section className="privacy-section">
  <h3>11. Changes to This Privacy Policy</h3>

  <p>
    FlashCharge may update this Privacy Policy from time to time.
    Any updates will be published on this page with a revised effective date.
  </p>
</section>

<section className="privacy-section">
  <h3>12. Contact Us</h3>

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



