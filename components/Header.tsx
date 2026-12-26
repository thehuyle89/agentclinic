import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <h1>AgentClinic</h1>
      <nav>
        <Link href="/agents">Agents</Link>
        {" | "}
        <Link href="/therapies">Therapies</Link>
        {" | "}
        <Link href="/book">Book</Link>
        {" | "}
        <Link href="/staff">Staff Dashboard</Link>
      </nav>
    </header>
  );
}
