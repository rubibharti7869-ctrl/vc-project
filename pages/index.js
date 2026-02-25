import data from '../../data/companies.json';

export default function Companies() {
  return (
    <div>
      <h1>Companies</h1>

      {data.map(c => (
        <div key={c.id}>
          <a href={`/companies/${c.id}`}>
            {c.name}
          </a>
        </div>
      ))}
    </div>
  );
}
