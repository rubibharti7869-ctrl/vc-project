import { useRouter } from "next/router";
import companies from "../../data/companies.json";

export default function CompanyProfile() {
  const router = useRouter();
  const { id } = router.query;

  const company = companies.find((c) => c.id === id);

  if (!company) return <div style={{ padding: "40px" }}>Loading...</div>;

  return (
    <div style={{ padding: "40px" }}>
      <h1>{company.name}</h1>
      <p><strong>Sector:</strong> {company.sector}</p>
      <p><strong>Stage:</strong> {company.stage}</p>
      <p>{company.description}</p>
    </div>
  );
}