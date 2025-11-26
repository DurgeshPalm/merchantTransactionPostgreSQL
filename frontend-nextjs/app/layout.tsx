import "./globals.css";

export const metadata = {
  title: "Merchant System",
  description: "Merchant Transaction Management System",
};

export default function RootLayout({ children }: any) {
  return (
    <html lang="en">
      <body>
        <header style={{ padding: 20, background: "#1e293b", color: "white" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
            <h2 style={{ margin: 0 }}>Merchant System</h2>

            <nav style={{ display: "flex", gap: "20px" }}>
              <a href="/" style={{ color: "white" }}>Home</a>
              <a href="/merchant" style={{ color: "white" }}>Merchants</a>
              <a href="/merchant/new" style={{ color: "white" }}>New Merchant</a>
              <a href="/transaction/new" style={{ color: "white" }}>New Transaction</a>
            </nav>
          </div>
        </header>

        <main style={{ maxWidth: 1100, margin: "40px auto" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
