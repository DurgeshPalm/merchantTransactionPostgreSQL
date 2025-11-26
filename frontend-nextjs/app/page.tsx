export default function HomePage() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          width: "100%",
          background: "white",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
          border: "1px solid #e5e7eb",
          backgroundImage:
            "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: 700,
            color: "#1e293b",
            marginBottom: "20px",
          }}
        >
          Welcome 👋
        </h1>

        <p style={{ fontSize: "18px", color: "#475569", marginBottom: "30px" }}>
          Manage merchants and their transactions with a fast, modern, and
          intuitive dashboard.
        </p>

        <div
          style={{
            display: "grid",
            gap: "20px",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          }}
        >
          {/* Card 1 */}
          <a
            href="/merchant"
            style={cardStyle}
            className="hover-card"
          >
            <h3 style={cardTitle}>📄 View Merchants</h3>
            <p style={cardText}>
              View and manage all merchants with transaction summaries.
            </p>
          </a>

          {/* Card 2 */}
          <a
            href="/merchant/new"
            style={cardStyle}
            className="hover-card"
          >
            <h3 style={cardTitle}>🏪 Add New Merchant</h3>
            <p style={cardText}>
              Register a new merchant with secure validation and server actions.
            </p>
          </a>

          {/* Card 3 */}
          <a
            href="/transaction/new"
            style={cardStyle}
            className="hover-card"
          >
            <h3 style={cardTitle}>💳 Create Transaction</h3>
            <p style={cardText}>
              Add new merchant transactions with validation and clean UI.
            </p>
          </a>
        </div>
      </div>

      {/* CSS for Hover Animation */}
      <style>
        {`
          .hover-card {
            transition: transform 0.2s ease, box-shadow 0.2s ease;
          }

          .hover-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.12);
          }
        `}
      </style>
    </div>
  );
}

const cardStyle: React.CSSProperties = {
  textDecoration: "none",
  padding: "20px",
  borderRadius: "12px",
  background: "white",
  border: "1px solid #e2e8f0",
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
  display: "block",
};

const cardTitle: React.CSSProperties = {
  color: "#1e293b",
  marginBottom: "8px",
  fontWeight: 600,
  fontSize: "18px",
};

const cardText: React.CSSProperties = {
  color: "#64748b",
  fontSize: "15px",
  lineHeight: "22px",
};
  