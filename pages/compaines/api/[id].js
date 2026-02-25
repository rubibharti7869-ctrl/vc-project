import data from '../../data/companies.json';
import { useRouter } from 'next/router';
import { useState } from 'react';

export default function Company() {
  const router = useRouter();
  const { id } = router.query;

  const company = data.find(c => c.id === id);
  const [info, setInfo] = useState(null);

  const enrich = async () => {
    const res = await fetch('/api/enrich', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: company.website })
    });

    const data = await res.json();
    setInfo(data);
  };

  if (!company) return <div>Loading...</div>;

  return (
    <div>
      <h1>{company.name}</h1>
      <p>{company.website}</p>

      <button onClick={enrich}>Enrich</button>

      {info && (
        <div>
          <p>{info.summary}</p>
        </div>
      )}
    </div>
  );
}