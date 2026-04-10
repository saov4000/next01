import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <div>
      <Navbar />

      <div className="p-8 bg-gray-100 min-h-screen">
        <h1 className="text-3xl font-bold text-indigo-600 mb-6">
          Dashboard
        </h1>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">Usuários</h2>
            <p className="text-2xl font-bold">120</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">Vendas</h2>
            <p className="text-2xl font-bold">R$ 8.500</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-gray-500">Acessos</h2>
            <p className="text-2xl font-bold">1.200</p>
          </div>
        </div>

        {/* Área extra */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-lg font-bold mb-4">
            Atividade recente
          </h2>

          <ul className="space-y-2 text-gray-600">
            <li>✔ Novo usuário cadastrado</li>
            <li>✔ Pedido realizado</li>
            <li>✔ Atualização no sistema</li>
          </ul>
        </div>
      </div>
    </div>
  );
}