import Navbar from "../components/Navbar";

export default function Tabela() {
  const dados = [
    { id: 1, nome: "João", idade: 25 },
    { id: 2, nome: "Maria", idade: 30 },
    { id: 3, nome: "Carlos", idade: 28 },
  ];

  return (
    <div>
      <Navbar />

      <div className="p-10">
        <h1 className="text-3xl font-bold mb-6 text-indigo-600">
          Lista de Usuários
        </h1>

        <table className="w-full border rounded-lg overflow-hidden shadow">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Nome</th>
              <th className="p-3 text-left">Idade</th>
              <th className="p-3">Ações</th>
            </tr>
          </thead>

          <tbody>
            {dados.map((user) => (
              <tr key={user.id} className="border-b hover:bg-gray-100">
                <td className="p-3">{user.nome}</td>
                <td className="p-3">{user.idade}</td>
                <td className="p-3 flex gap-2 justify-center">
                  <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                    Editar
                  </button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}