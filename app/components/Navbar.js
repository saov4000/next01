import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-indigo-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-lg">Meu App</h1>
      <div className="flex gap-4">
        <Link href="/">Home</Link>
        <Link href="/tabela">Tabela</Link>
        <Link href="/form">Formulário</Link>
      </div>
    </nav>
  );
}