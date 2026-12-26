import { therapies } from "@/data/therapies";

export default function TherapiesPage() {
  return (
    <section>
      <h2>Therapies</h2>
      <ul>
        {therapies.map((therapy) => (
          <li key={therapy.id}>
            <strong>{therapy.name}</strong>: {therapy.description}
          </li>
        ))}
      </ul>
    </section>
  );
}
