import { useState } from "react";
import Link from "next/link";
import companies from "../../data component/companies.json";

export default function Companies() {
  const [search, setSearch] = useState("");

  const filteredCompanies = companies.filter((company) =>
    company.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>VC Scout – Companies</h1>

      <input
        type="text"
        placeholder="Search companies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <div style={styles.grid}>
        {filteredCompanies.map((company) => (
          <div key={company.id} style={styles.card}>
            <h3>{company.name}</h3>
            <p><strong>Industry:</strong> {company.industry}</p>
            <p><strong>Location:</strong> {company.location}</p>

            <Link href={`/companies/${company.id}`}>
              <button style={styles.button}>View Details</button>
            </Link>
          </div>
        ))}
      </div>

      {filteredCompanies.length === 0 && (
        <p style={{ marginTop: "20px" }}>No companies found.</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    fontFamily: "Arial",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
  },
  title: {
    marginBottom: "20px",
  },
  search: {
    padding: "10px",
    width: "300px",
    marginBottom: "30px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "20px",
  },
  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
  },
  button: {
    marginTop: "10px",
    padding: "8px 12px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: "#0070f3",
    color: "white",
    cursor: "pointer",
  },
};