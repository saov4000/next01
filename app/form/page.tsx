import Navbar from "../components/Navbar";

export default function Form() {
  return (
    <div>
      <Navbar />

      <div className="flex justify-center items-center h-screen">
        <form className="bg-white shadow-lg rounded-xl p-8 w-96">
          <h1 className="text-2xl font-bold mb-6 text-center text-indigo-600">
            Contato
          </h1>

          <input
            type="text"
            placeholder="Nome"
            className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <textarea
            placeholder="Mensagem"
            className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 transition"
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  );
}