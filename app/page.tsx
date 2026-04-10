import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div>
      <Navbar />

      <div className="flex flex-col items-center justify-center text-center p-10">
        <img
          src="https://picsum.photos/400/300"
          alt="tech"
          className="rounded-xl shadow-lg mb-6"
        />

        <h1 className="text-4xl font-bold mb-4 text-indigo-600">
          Bem-vindo ao Projeto
        </h1>

        <p className="text-gray-600 max-w-md">
          Este é um exemplo de aplicação em Next.js com Tailwind CSS.
          Interface moderna, responsiva e organizada.
        </p>
      </div>
    </div>
  );
}