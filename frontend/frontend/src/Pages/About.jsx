import "./About.css";

export default function About() {
  return (
    <div className="about-page">

      <h1>💊 About MediScan</h1>

      <div className="about-card">

        <p>
          <strong>MediScan</strong> is a smart healthcare application designed to
          help users manage their medicines efficiently and safely.With MediScan,
          users can scan medicine labels, track expiry dates,monitor stock levels,
          and receive timely reminders to reorder medicines.
          Our goal is to reduce medicine misuse, prevent expired drug consumption,
          and ensure better health management for individuals and families.
        </p>

      </div>

      <div className="about-features">

        <h2>🚀 Key Features</h2>

        <ul>
          <li>📷 Scan medicines using image recognition</li>
          <li>📊 Track expiry & stock levels</li>
          <li>🔔 Smart refill reminders</li>
          <li>👨‍👩‍👧 Manage family medicines</li>
          <li>⚠️ Detect drug interactions</li>
          <li>🛒 Easy medicine ordering system</li>
        </ul>

      </div>

      <div className="about-footer">
        <p>Made with ❤️ for better healthcare</p>
      </div>

    </div>
  );
}